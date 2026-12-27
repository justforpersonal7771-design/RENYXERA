"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { Crown, RotateCcw, Swords } from "lucide-react";
import { battleTopic, sendDuel, useDuelChannel } from "@/lib/battles/duel-channel";
import { useToastStore } from "@/store/use-toast-store";

export type LivePlayer = { id: string; name: string; answered: number; total: number; done: boolean; score: number | null; max: number | null; you: boolean; owner: boolean };

/** The live room: read again the moment the other player does something (realtime), and every `ms` as a fallback. */
export function useBattleLive(battleId: string | null | undefined, ms = 4000) {
  const [players, setPlayers] = useState<LivePlayer[] | null>(null);
  const [bump, setBump] = useState(0);
  useDuelChannel(battleId ? battleTopic(battleId) : null, (m) => { if (m.event === "progress" || m.event === "start" || m.event === "joined") setBump((n) => n + 1); });
  useEffect(() => {
    if (!battleId) return;
    let alive = true;
    const tick = async () => {
      if (document.visibilityState !== "visible") return;
      const r = await fetch(`/api/battles/${battleId}/live`, { cache: "no-store" }).catch(() => null);
      if (r?.ok && alive) setPlayers(((await r.json()) as { players: LivePlayer[] }).players);
    };
    void tick();
    const t = setInterval(tick, ms);
    return () => { alive = false; clearInterval(t); };
  }, [battleId, ms, bump]);
  return players;
}

const initials = (n: string) => n.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase() || "?";

const EMOTES = ["Good luck", "Nice one", "Too easy", "Hurry up", "Well played"];

/** The opponent inside a citadel round: their progress as it happens, and quick messages both ways. */
export function DuelStrip({ battleId, myAnswered, myTotal }: { battleId: string; myAnswered: number; myTotal: number }) {
  const players = useBattleLive(battleId);
  const [said, setSaid] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const [open, setOpen] = useState(false);
  const last = useRef(-Infinity);
  useDuelChannel(battleTopic(battleId), (m) => {
    const text = m.event === "emote" ? EMOTES[Number(m.payload.k)] : undefined;
    if (text) setSaid((p) => ({ text, mine: false, key: (p?.key ?? 0) + 1 }));
  });
  useEffect(() => { if (!said) return; const t = setTimeout(() => setSaid(null), 2600); return () => clearTimeout(t); }, [said]);
  const other = (players ?? []).find((p) => !p.you);
  if (!other) return null;
  const say = (k: number, at: number) => {
    setOpen(false);
    if (at - last.current < 1500) return;
    last.current = at;
    sendDuel(battleTopic(battleId), "emote", { k });
    setSaid((p) => ({ text: EMOTES[k], mine: true, key: (p?.key ?? 0) + 1 }));
  };
  const bar = (name: string, value: number, total: number, done: boolean, tone: string) => (
    <div className="min-w-0 flex-1">
      <p className="flex justify-between gap-2 text-xs font-extrabold"><span className="truncate">{name}</span><span className="g-num">{done ? "Done" : `${value}/${total}`}</span></p>
      <span className="duel-bar"><span style={{ width: `${Math.min(100, (value / Math.max(1, total)) * 100)}%`, background: tone }} /></span>
    </div>
  );
  return (
    <div className="duel-strip" aria-live="polite">
      {bar("You", myAnswered, myTotal, false, "var(--g-brass-hi)")}
      <Swords className="h-4 w-4 shrink-0 text-[var(--g-brass-hi)]" aria-hidden />
      {bar(other.name, other.answered, other.total, other.done, "#e0654a")}
      <button type="button" className="duel-say" aria-expanded={open} onClick={() => setOpen((o) => !o)}>Say</button>
      {open && <div className="duel-emotes">{EMOTES.map((e, k) => <button key={e} type="button" onClick={(ev) => say(k, ev.timeStamp)}>{e}</button>)}</div>}
      {said && !open && <p key={said.key} className={`duel-bubble ${said.mine ? "is-mine" : ""}`}>{said.text}</p>}
    </div>
  );
}

/** One tap: a new table with the same questions, and the opponent is asked right away. */
export function RematchButton({ battleId }: { battleId: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  return (
    <button type="button" disabled={busy} className="g-play" onClick={async () => {
      setBusy(true);
      try {
        const r = await fetch(`/api/battles/${battleId}/rematch`, { method: "POST" });
        const j = (await r.json().catch(() => ({}))) as { id?: string; error?: string };
        if (r.ok && j.id) { router.push(`/citadel-clash/match/${j.id}`); return; }
        useToastStore.getState().show(j.error ?? "Couldn't start the rematch.", "error");
      } catch { useToastStore.getState().show("You look offline. Try again.", "error"); }
      setBusy(false);
    }}>
      <RotateCcw className="h-5 w-5" aria-hidden /> {busy ? "Setting up…" : "Rematch"}
    </button>
  );
}

/**
 * The live VS strip inside the exam screen: you and your opponent(s), how many each has answered, and a flash when someone finishes.
 * Phones: a slim bar under the exam header. Desktop: the top of the right-hand panel. Never over the question or the options. Your own count is live from this device; theirs refreshes every 4 s.
 */
export function BattleLiveStrip({ battleId, myAnswered, myTotal }: { battleId: string; myAnswered: number; myTotal: number }) {
  const players = useBattleLive(battleId);
  const [flash, setFlash] = useState<string | null>(null);
  const seenDone = useRef<Set<string>>(new Set());
  useEffect(() => {
    for (const p of players ?? []) {
      if (p.done && !p.you && !seenDone.current.has(p.id)) {
        seenDone.current.add(p.id);
        setFlash(`${p.name} finished`);
        const t = setTimeout(() => setFlash(null), 4000);
        return () => clearTimeout(t);
      }
    }
  }, [players]);
  const others = (players ?? []).filter((p) => !p.you).slice(0, 2);
  const rows = [{ id: "me", name: "You", answered: myAnswered, total: myTotal, done: false, you: true }, ...others];
  return (
    <div className="pointer-events-none fixed inset-x-2 top-[60px] z-[70] lg:inset-x-auto lg:right-4 lg:top-[72px] lg:w-[19rem]" aria-live="polite">
      <AnimatePresence>
        {flash && (
          <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
            className="mb-2 w-fit rounded-full bg-amber-400 px-3 py-1 text-xs font-extrabold text-[#1b1530] shadow-lg">{flash}</motion.p>
        )}
      </AnimatePresence>
      <div className="pointer-events-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 p-3 shadow-[0_18px_40px_-18px_rgba(40,20,120,.55)] backdrop-blur">
        <p className="mb-2 flex items-center gap-1.5 text-xs font-extrabold text-[var(--text-secondary)]"><Swords className="h-3.5 w-3.5" aria-hidden /> Live battle</p>
        <ul className="space-y-2">
          {rows.map((p) => {
            const pct = Math.min(100, Math.round((p.answered / Math.max(1, p.total)) * 100));
            return (
              <li key={p.id} className="flex items-center gap-2">
                <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-[10px] font-black text-white ${p.you ? "bg-[var(--brand-violet,#6d28d9)]" : "bg-[linear-gradient(135deg,#f43f5e,#fb923c)]"}`}>{p.you ? "ME" : initials(p.name)}</span>
                <span className="min-w-0 flex-1">
                  <span className="flex justify-between gap-2 text-xs font-bold text-[var(--text-primary)]"><span className="truncate">{p.name}</span><span className="tabular-nums">{p.done ? "Done" : `${p.answered}/${p.total}`}</span></span>
                  <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-[var(--surface-secondary)]"><motion.span className={`block h-full rounded-full ${p.you ? "bg-[var(--brand-violet,#6d28d9)]" : "bg-rose-500"}`} animate={{ width: `${p.done ? 100 : pct}%` }} transition={{ type: "spring", stiffness: 140, damping: 22 }} /></span>
                </span>
              </li>
            );
          })}
        </ul>
        {players === null && <p className="mt-1 text-[11px] text-[var(--text-muted)]">Connecting…</p>}
      </div>
    </div>
  );
}

/** Result screen: everyone's score side by side, the winner crowned, and who is still playing (it updates live). */
export function BattleResultBoard({ battleId }: { battleId: string }) {
  const players = useBattleLive(battleId, 5000);
  if (!players) return null;
  const done = players.filter((p) => p.done && p.score !== null && p.max);
  const pct = (p: LivePlayer) => (p.score ?? 0) / (p.max || 1);
  const best = done.length > 1 ? Math.max(...done.map(pct)) : null;
  const tie = best !== null && done.filter((p) => pct(p) === best).length > 1;
  return (
    <section className="mt-6" aria-label="Battle result">
      <div className={`grid gap-3 ${players.length > 2 ? "sm:grid-cols-3" : "grid-cols-2"}`}>
        {players.map((p, i) => {
          const win = best !== null && !tie && p.done && pct(p) === best;
          return (
            <motion.div key={p.id} initial={{ opacity: 0, y: 14, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: i * 0.12, type: "spring", stiffness: 260, damping: 22 }}
              className={`duel-card relative rounded-2xl border-2 p-4 text-center ${win ? "border-amber-400 bg-[var(--surface)]" : "border-[var(--border)] bg-[var(--surface)]"}`}>
              {win && <Crown className="absolute -top-3 left-1/2 h-6 w-6 -translate-x-1/2 text-amber-400" aria-label="Winner" />}
              <span className={`mx-auto grid h-12 w-12 place-items-center rounded-full text-sm font-black text-white ${p.you ? "bg-[var(--brand-violet,#6d28d9)]" : "bg-[linear-gradient(135deg,#f43f5e,#fb923c)]"}`}>{p.you ? "ME" : initials(p.name)}</span>
              <p className="mt-2 truncate text-sm font-extrabold text-[var(--text-primary)]">{p.you ? "You" : p.name}</p>
              {p.done && p.score !== null ? (
                <p className="font-display text-3xl font-extrabold tabular-nums text-[var(--text-primary)]">{p.score}<span className="text-base text-[var(--text-muted)]"> / {p.max}</span></p>
              ) : (
                <p className="mt-1 text-sm font-semibold text-[var(--text-secondary)]">Still playing · {p.answered}/{p.total}</p>
              )}
              <p className="text-xs font-bold text-[var(--text-secondary)]">{win ? "Winner · +30 Arena points" : tie && p.done && pct(p) === best ? "Tie · +15 Arena points" : p.done && best !== null ? "+8 Arena points" : ""}</p>
            </motion.div>
          );
        })}
      </div>
      {players.some((p) => !p.done) && <p className="mt-3 text-center text-xs text-[var(--text-muted)]">This updates by itself as others finish.</p>}
    </section>
  );
}
