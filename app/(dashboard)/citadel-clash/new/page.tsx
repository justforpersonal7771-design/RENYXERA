"use client";

/**
 * Set up a battle without leaving the game (owner rule: once in Citadel Clash, nothing sends the player to the app).
 * Live duel and Play later: pick subjects, topics, length, friend and time here. Beat my score: pick a finished test here.
 */
import { Suspense, useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence } from "motion/react";
import { CalendarClock, Check, History, Link2, Loader2, Radio, Swords } from "lucide-react";
import { useAuthStore } from "@/store/use-auth-store";
import { useAuthModalStore } from "@/store/use-auth-modal-store";
import { useDataStore } from "@/store/use-data-store";
import { useToastStore } from "@/store/use-toast-store";
import { QuestionRepository } from "@/lib/repository/question-repository";
import { IDBManager } from "@/lib/repository/storage/idb-manager";
import { Round, type RoundSpec } from "@/components/game/round";
import { GamePortal } from "@/components/game/game-shell";
import { LiveLobby } from "@/components/friends/live-lobby";
import { DatePicker } from "@/components/ui/date-picker";
import { TimePicker } from "@/components/ui/time-picker";
import { istDateStr } from "@/lib/time/ist";
import { sfx } from "@/lib/game/sound";
import type { ExamSession } from "@/types/exam-runtime.types";

type Mode = "live" | "later" | "beat";
type Friend = { id: string; name: string; presence: string };
type Past = { id: string; title: string; when: string; score: number; max: number; questions: number };
type Made = { id: string; ids: string[]; title: string; sentTo: string | null };

const MODES = [
  { id: "live", label: "Live duel", icon: Radio, line: "Start together. One countdown, both players' progress on screen." },
  { id: "later", label: "Play later", icon: CalendarClock, line: "Send it now or for a set time in the next 7 days." },
  { id: "beat", label: "Beat my score", icon: History, line: "Dare a friend to beat marks you already scored." },
] as const;
/** The tables: pick one, then tap a friend to play. */
const ARENAS = [
  { n: 5, name: "Quick table", line: "A fast face-off" },
  { n: 10, name: "Classic table", line: "The usual duel" },
  { n: 15, name: "Long table", line: "For a steady head" },
  { n: 20, name: "Grand table", line: "The full contest" },
];

function shuffle<T>(list: T[]): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  return out;
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" aria-pressed={on} onClick={() => { sfx("select"); onClick(); }}
      className={`inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-xl border-2 px-3.5 text-sm font-extrabold ${on ? "border-[var(--g-brass)] bg-[var(--g-brass)] text-[var(--g-ink)]" : "border-[var(--g-line-strong)] bg-[var(--g-felt-deep)] text-[var(--g-text)]"}`}>
      {on && <Check className="h-4 w-4" aria-hidden />}{children}
    </button>
  );
}

const Panel = ({ title, note, children }: { title: string; note?: string; children: ReactNode }) => (
  <section aria-label={title} className="rounded-[22px] bg-[var(--g-surface)] p-4 sm:p-5">
    <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2"><h2 className="g-title text-xl">{title}</h2>{note && <span className="text-xs g-muted">{note}</span>}</div>
    {children}
  </section>
);

function Setup() {
  const router = useRouter();
  const params = useSearchParams();
  const user = useAuthStore((s) => s.user);
  const openAuth = useAuthModalStore((s) => s.open);
  const bankReady = useDataStore((s) => s.isInitialized);
  const initData = useDataStore((s) => s.initializeData);
  useEffect(() => { if (!bankReady) void initData(); }, [bankReady, initData]);

  const [mode, setMode] = useState<Mode>(() => { const m = params.get("mode"); return m === "later" || m === "beat" ? m : "live"; });
  const [subjects, setSubjects] = useState<string[]>([]);
  const [topics, setTopics] = useState<string[]>([]);
  const [count, setCount] = useState(10);
  const [to, setTo] = useState<string | null>(params.get("to"));
  const [when, setWhen] = useState<"now" | "set">("now");
  const [date, setDate] = useState(() => istDateStr());
  const [time, setTime] = useState("20:00");
  const [friends, setFriends] = useState<Friend[] | null | "error">(null);
  const [past, setPast] = useState<Past[] | null>(null);
  const [pastId, setPastId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [made, setMade] = useState<Made | null>(null);
  const [round, setRound] = useState<RoundSpec | null>(null);

  useEffect(() => {
    if (!user) return;
    let live = true;
    fetch("/api/friends", { cache: "no-store" }).then((r) => (r.ok ? r.json() : Promise.reject(new Error()))).then((j: { friends: Friend[] }) => { if (live) setFriends(j.friends); }).catch(() => { if (live) setFriends("error"); });
    void IDBManager.getAllExamSessions().then((recs) => {
      if (!live) return;
      setPast(recs.map((r) => r.sessionData as ExamSession).filter((s) => s.status === "SUBMITTED" && s.serverStored && s.totalQuestions >= 3)
        .sort((a, b) => b.startedAt.localeCompare(a.startedAt)).slice(0, 15)
        .map((s) => ({ id: s.id, title: s.draftConfig?.config?.title ?? "Practice set", when: new Date(s.startedAt).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short" }), score: s.serverScore ?? 0, max: s.serverMaxScore ?? 0, questions: s.totalQuestions })));
    }).catch(() => { if (live) setPast([]); });
    return () => { live = false; };
  }, [user]);

  // Official papers only, the same pool the citadel's own rounds use: their keys are checked by the server.
  const bank = useMemo(() => (bankReady ? QuestionRepository.getAllQuestions().filter((q) => q.question_id.startsWith("GATE_") && q.options) : []), [bankReady]);
  const allSubjects = useMemo(() => [...new Set(bank.map((q) => q.subject))].sort(), [bank]);
  const allTopics = useMemo(() => [...new Set(bank.filter((q) => subjects.includes(q.subject)).map((q) => q.topic).filter(Boolean))].sort(), [bank, subjects]);
  const chosenTopics = topics.filter((t) => allTopics.includes(t));
  const pool = useMemo(() => bank.filter((q) => (!subjects.length || subjects.includes(q.subject)) && (!chosenTopics.length || chosenTopics.includes(q.topic))), [bank, subjects, chosenTopics]);
  const n = Math.min(count, pool.length);

  const toggle = (list: string[], set: (v: string[]) => void, v: string) => set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  const friend = Array.isArray(friends) ? friends.find((f) => f.id === to) ?? null : null;
  const copy = async (id: string) => {
    try { await navigator.clipboard.writeText(`${window.location.origin}/challenge/${id}`); useToastStore.getState().show("Battle link copied. Paste it to your friend.", "success"); }
    catch { useToastStore.getState().show("Couldn't copy the link. It is also in Matches.", "error"); }
  };

  const post = async (url: string, body: object) => {
    const r = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
    return { ok: r.ok, j: (await r.json().catch(() => ({}))) as { id?: string; error?: string; sent?: boolean } };
  };

  const create = async (opponent: string | null = to) => {
    if (!user) { openAuth("signup"); return; }
    setBusy(true); setErr(null); sfx("lock");
    try {
      let ids: string[] = [];
      const title = mode === "beat" ? "" : `${subjects.length === 1 ? subjects[0] : subjects.length ? `${subjects.length} subjects` : "Mixed"} battle`.replace(/[^\p{L}\p{N} .,'&-]/gu, "").slice(0, 80);
      if (mode !== "beat") {
        ids = shuffle(pool).slice(0, n).map((q) => q.question_id);
      }
      const together = mode === "live"; // a live duel is made and sent in one request
      const made = await post("/api/battles", mode === "beat" ? { attempt_id: pastId } : { question_ids: ids, title, ...(together ? { live: true, ...(opponent ? { invite: opponent } : {}) } : {}) });
      if (!made.ok || !made.j.id) { setErr(made.j.error ?? "Couldn't start the battle. Try again."); return; }
      const id = made.j.id;
      if (together) {
        if (opponent && !made.j.sent) useToastStore.getState().show("The table is ready, but the invite did not go. Copy the link instead.", "error");
      } else if (opponent) {
        const at = mode === "later" && when === "set" ? new Date(`${date}T${time}:00+05:30`) : null;
        const sent = await post(`/api/battles/${id}/invite`, { userIds: [opponent], ...(at && !Number.isNaN(at.getTime()) ? { scheduledAt: at.toISOString() } : { playNow: true }) });
        if (!sent.ok) useToastStore.getState().show(sent.j.error ?? "The battle is ready, but the invite did not go. Copy the link instead.", "error");
      }
      setMade({ id, ids, title, sentTo: (Array.isArray(friends) ? friends.find((f) => f.id === opponent)?.name : null) ?? null });
    } catch { setErr("Couldn't reach the server. Check your connection."); }
    finally { setBusy(false); }
  };

  const play = () => { if (made) setRound({ kind: "set", title: made.title, questionIds: made.ids, battleId: made.id, owner: true, auto: mode === "live" }); };
  const blocked = mode === "beat" ? !pastId : n < 3;

  if (made) {
    return (
      <>
        <div className="mx-auto max-w-2xl space-y-4 text-center">
          <h1 className="g-title text-3xl sm:text-5xl">{mode === "live" ? "At the table" : "Challenge ready"}</h1>
          <p className="g-text-2">{made.sentTo ? `Sent to ${made.sentTo}. ` : "Send the link to a friend. "}{mode === "live" ? "Stay here: the match starts when they accept." : mode === "later" ? "You can play your turn now or later from Matches." : "They play the same questions and try to beat your marks."}</p>
          {mode === "live" && <LiveLobby battleId={made.id} isOwner canPlay={bankReady} onStart={play} opponent={made.sentTo} />}
          <div className="flex flex-wrap justify-center gap-3">
            {mode === "later" && <button type="button" onClick={play} className="g-play !min-h-[56px] !px-8 !text-xl">Play my turn</button>}
            <button type="button" onClick={() => void copy(made.id)} className="g-btn-quiet"><Link2 className="h-4 w-4" aria-hidden /> Copy the link</button>
            <button type="button" onClick={() => router.push("/citadel-clash/matches")} className="g-btn-quiet">See Matches</button>
          </div>
        </div>
        <GamePortal><AnimatePresence>{round && <Round key={made.id} spec={round} onClose={() => { setRound(null); router.push("/citadel-clash/matches"); }} />}</AnimatePresence></GamePortal>
      </>
    );
  }

  return (
    <div className="w-full space-y-4 pb-8">
      <header className="text-center">
        <h1 className="g-title text-3xl sm:text-5xl">Set up your battle</h1>
        <p className="mt-2 g-text-2">{MODES.find((m) => m.id === mode)!.line}</p>
      </header>
      <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Battle mode">
        {MODES.map((m) => <Chip key={m.id} on={mode === m.id} onClick={() => { setMode(m.id); setErr(null); }}><m.icon className="h-4 w-4" aria-hidden />{m.label}</Chip>)}
      </div>

      {mode !== "beat" ? (
        <>
          <Panel title="Subjects" note={subjects.length ? `${subjects.length} chosen` : "None chosen means all subjects"}>
            {!bankReady ? <p className="text-sm g-text-2" role="status">Loading questions…</p> : <div className="flex flex-wrap gap-2">{allSubjects.map((s) => <Chip key={s} on={subjects.includes(s)} onClick={() => toggle(subjects, setSubjects, s)}>{s}</Chip>)}</div>}
          </Panel>
          {subjects.length > 0 && (
            <Panel title="Topics" note={chosenTopics.length ? `${chosenTopics.length} chosen` : "None chosen means all topics"}>
              <div className="flex flex-wrap gap-2">{allTopics.map((t) => <Chip key={t} on={chosenTopics.includes(t)} onClick={() => toggle(chosenTopics, setTopics, t)}>{t}</Chip>)}</div>
            </Panel>
          )}
          <Panel title="Pick a table" note={bankReady ? `${pool.length} questions available · win 30 Arena points` : "Win 30 Arena points"}>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">{ARENAS.map((a) => (
              <button key={a.n} type="button" aria-pressed={count === a.n} onClick={() => { sfx("select"); setCount(a.n); }} className="duel-arena">
                <b className="g-num">{a.n}</b><span className="duel-arena-name">{a.name}</span><span className="duel-note">{a.line}</span>
              </button>
            ))}</div>
          </Panel>
        </>
      ) : (
        <Panel title="Your finished tests" note="Tests saved to your account on this device">
          {!user ? <p className="text-sm g-text-2">Sign in to see your tests.</p> : past === null ? <p className="text-sm g-text-2" role="status">Loading your tests…</p> : past.length === 0 ? (
            <p className="text-sm g-text-2">No finished test yet. Play a Blitz Rush from the <Link href="/citadel-clash" className="font-bold underline">citadel</Link>, then come back and dare a friend.</p>
          ) : (
            <ul className="grid gap-2 sm:grid-cols-2">{past.map((p) => (
              <li key={p.id}><button type="button" aria-pressed={pastId === p.id} onClick={() => { sfx("select"); setPastId(p.id); }} className={`flex w-full cursor-pointer items-center gap-3 rounded-xl border-2 p-3 text-left ${pastId === p.id ? "border-[var(--g-brass)] bg-[var(--g-surface-3)]" : "border-[var(--g-line)] bg-[var(--g-felt-deep)]"}`}>
                <span className="min-w-0 flex-1"><span className="block truncate text-sm font-extrabold text-[var(--g-text)]">{p.title}</span><span className="block text-xs g-muted">{p.when} · {p.questions} questions</span></span>
                <b className="g-num text-lg text-[var(--g-brass-hi)]">{Math.round(p.score * 100) / 100}/{p.max}</b>
              </button></li>
            ))}</ul>
          )}
        </Panel>
      )}

      <Panel title="Opponent" note="Or skip this and share the link">
        {!user ? <p className="text-sm g-text-2">Sign in to challenge friends.</p> : friends === null ? <p className="text-sm g-text-2" role="status">Loading friends…</p> : friends === "error" ? <p className="text-sm g-text-2" role="alert">Couldn&apos;t load your friends. You can still share the link.</p> : friends.length === 0 ? (
          <p className="text-sm g-text-2">No friends yet. <Link href="/citadel-clash/social" className="font-bold underline">Add friends</Link>, or share the link after you create the battle.</p>
        ) : mode === "live" ? (
          <ul className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">{[...friends].sort((a, b) => Number(b.presence === "online") - Number(a.presence === "online")).map((f) => (
            <li key={f.id} className="duel-friend">
              <span className={`duel-dot ${f.presence === "online" ? "is-on" : ""}`} aria-hidden />
              <span className="min-w-0 flex-1"><span className="block truncate text-sm font-extrabold">{f.name}</span><span className="duel-note block">{f.presence === "online" ? "Online" : "Offline"}</span></span>
              <button type="button" className="duel-play" disabled={busy || n < 3} onClick={() => { setTo(f.id); void create(f.id); }}>Play</button>
            </li>
          ))}</ul>
        ) : <div className="flex flex-wrap gap-2">{friends.map((f) => <Chip key={f.id} on={to === f.id} onClick={() => setTo(to === f.id ? null : f.id)}>{f.name}{f.presence === "online" ? " · online" : ""}</Chip>)}</div>}
        {mode === "later" && to && (
          <div className="mt-4">
            <div className="flex gap-2" role="group" aria-label="When to play"><Chip on={when === "now"} onClick={() => setWhen("now")}>Send now</Chip><Chip on={when === "set"} onClick={() => setWhen("set")}>Set a time</Chip></div>
            {when === "set" && <div className="mt-3 grid max-w-md grid-cols-2 gap-2"><DatePicker value={date} onChange={setDate} min={istDateStr()} placeholder="Day" /><TimePicker value={time} onChange={setTime} /></div>}
          </div>
        )}
      </Panel>

      {err && <p role="alert" className="rounded-xl bg-[#8e2f1f] px-4 py-3 text-sm font-bold text-[#fbe7df]">{err}</p>}
      <div className="flex justify-center">
        <button type="button" onClick={() => void create(mode === "live" ? null : to)} disabled={busy || (!!user && blocked)} className="g-play !min-h-[60px] !px-10 !text-xl disabled:opacity-50">
          {busy ? <Loader2 className="h-6 w-6 animate-spin motion-reduce:animate-none" aria-label="Creating" /> : <><Swords className="h-6 w-6" aria-hidden /> {!user ? "Sign in to battle" : mode === "beat" ? "Send the challenge" : mode === "live" ? "Open the lobby" : "Create the challenge"}</>}
        </button>
      </div>
    </div>
  );
}

export default function NewBattlePage() {
  return <Suspense fallback={null}><Setup /></Suspense>;
}
