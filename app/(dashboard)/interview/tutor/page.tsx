"use client";

/** Tutor: a mock interviewer (a real question from your bank, your typed answer scored against the book's model answer) and a free chat. */
import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Loader2, RotateCcw, Sparkles, Target } from "lucide-react";
import { CustomDropdown } from "@/components/ui/custom-dropdown";
import { IvTutorPanel, type TutorSeed } from "@/components/interview/iv-tutor-panel";
import { IvMarkdown } from "@/components/interview/iv-markdown";
import { useIvLibrary } from "@/components/interview/use-iv-library";
import { TRACKS, bookIdOf } from "@/lib/interview/tracks";

type Q = { id: string; book: string; bookTitle: string; ch: string; question: string };
type Res = { score: number; verdict: string; good: string[]; missing: string[]; better: string };
const BEHAVIOURAL = [
  "Tell me about a time you fixed a bug that nobody else could find.", "Describe a disagreement with a teammate and how it ended.", "Tell me about a deadline you almost missed. What did you do?",
  "Describe something you learned very fast to finish a task.", "Tell me about a mistake you made at work or in a project and what you changed afterwards.", "Describe a time you took the lead without being asked.",
  "Tell me about feedback that was hard to hear. What did you do with it?", "Describe a time you had to explain something technical to a non-technical person.", "Tell me about a project you are proud of and your exact part in it.",
  "Describe a time you had too much to do. How did you choose what to do first?",
];
const HR = [
  "Tell me about yourself.", "Why do you want to join this company?", "Why are you leaving your current job, or why are you looking now?", "What are your strengths and one weakness?",
  "Where do you see yourself in five years?", "Why should we hire you over other candidates?", "What salary do you expect, and how did you decide that number?", "Do you have any questions for us?",
  "How do you handle pressure or a very tight deadline?", "Are you willing to relocate or work in shifts?",
];
const ROUNDS = [{ label: "Technical: questions from your books", value: "tech" }, { label: "Behavioural: STAR answers", value: "behavioural" }, { label: "HR round", value: "hr" }];
const HIST_KEY = "renyxera_iv_mock_history";
type Past = { at: string; track: string; n: number; avg: number; pass: number; secs: number };
const readPast = (): Past[] => { try { return JSON.parse(localStorage.getItem(HIST_KEY) ?? "[]") as Past[]; } catch { return []; } };
const norm = (s: string) => s.toLowerCase().replace(/^\d+[_\s-]*/, "").replace(/[^a-z0-9]+/g, "");

function Mock({ initialTrack }: { initialTrack: string }) {
  const { docs } = useIvLibrary();
  const [track, setTrack] = useState(initialTrack);
  const [round, setRound] = useState("tech");
  const [usedOpen, setUsedOpen] = useState<string[]>([]);
  const [q, setQ] = useState<Q | null>(null);
  const [answer, setAnswer] = useState("");
  const [res, setRes] = useState<Res | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [log, setLog] = useState<number[]>([]);
  const [total, setTotal] = useState("5");                       // questions in one mock session ("1" = one at a time)
  const [misses, setMisses] = useState<{ q: string; m: string[] }[]>([]);
  const [report, setReport] = useState(false);
  const [past, setPast] = useState<Past[]>([]);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- past sessions are kept on this device and read once after mount
  useEffect(() => { setPast(readPast()); }, []);
  const finishSession = () => {
    if (log.length) { const row: Past = { at: new Date().toISOString(), track, n: log.length, avg: Math.round((log.reduce((a, c) => a + c, 0) / log.length) * 10) / 10, pass: log.filter((x) => x >= 6).length, secs: times.length ? Math.round(times.reduce((a, c) => a + c, 0) / times.length) : 0 }; const all = [row, ...readPast()].slice(0, 20); try { localStorage.setItem(HIST_KEY, JSON.stringify(all)); } catch { /* private mode */ } setPast(all); }
    setReport(true);
  };
  const [secs, setSecs] = useState(0);                            // time spent on the current question
  const [times, setTimes] = useState<number[]>([]);
  const goal = Number(total);
  const thinking = !!q && !res && !report;
  // eslint-disable-next-line react-hooks/set-state-in-effect -- the timer restarts with each new question
  useEffect(() => { if (!q) return; setSecs(0); }, [q]);
  useEffect(() => { if (!thinking) return; const id = setInterval(() => setSecs((x) => x + 1), 1000); return () => clearInterval(id); }, [thinking]);
  const clock = (n: number) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`;
  const sessionDone = goal > 1 && log.length >= goal;

  const next = async () => {
    setBusy(true); setRes(null); setAnswer(""); setErr("");
    if (round !== "tech") {
      const pool = (round === "hr" ? HR : BEHAVIOURAL); const fresh = pool.filter((x) => !usedOpen.includes(x)); const pick = (fresh.length ? fresh : pool)[Math.floor(Math.random() * (fresh.length ? fresh.length : pool.length))];
      setUsedOpen((u) => [...u, pick]); setQ({ id: `open-${round}`, book: "", bookTitle: round === "hr" ? "HR round" : "Behavioural round", ch: "", question: pick }); setBusy(false); return;
    }
    const books = track === "all" ? undefined : TRACKS.find((t) => t.id === track)?.books.join(",");
    try {
      const r = await fetch("/api/interview/ai", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mode: "mock_next", track: books }) });
      const d = (await r.json()) as { card?: Q; error?: string };
      if (d.card) setQ(d.card); else setErr(d.error ?? "No question came back.");
    } catch { setErr("Could not reach the server."); } finally { setBusy(false); }
  };
  const score = async () => {
    if (!q || !answer.trim()) return;
    setBusy(true); setErr("");
    try {
      const r = await fetch("/api/interview/ai", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(round === "tech" ? { mode: "mock_score", cardId: q.id, answer } : { mode: "mock_open", track: round, text: q.question, answer }) });
      const d = (await r.json()) as Res & { error?: string };
      if (d.error) setErr(d.error); else { setRes(d); setLog((l) => [...l, d.score]); setTimes((x) => [...x, secs]); if (d.missing?.length) setMisses((x) => [...x, { q: q.question, m: d.missing }]); }
    } catch { setErr("Could not reach the server."); } finally { setBusy(false); }
  };
  const lesson = q && docs.find((d) => d.book === q.book && d.kind === "chapter" && (norm(q.ch).includes(norm(d.title).slice(0, 24)) || norm(d.title).includes(norm(q.ch).slice(0, 24))));
  const avg = log.length ? Math.round((log.reduce((a, b) => a + b, 0) / log.length) * 10) / 10 : null;

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
      <div className="space-y-4">
        {report ? (
          <section className="space-y-4" aria-live="polite">
            <div className="card-pastel p-6 sm:p-8" data-tint={avg != null && avg >= 6 ? "mint" : "rose"}>
              <span className="section-label"><Target className="h-3.5 w-3.5" /> Mock report</span>
              <p className="mt-3 font-display text-5xl font-extrabold text-[var(--text-primary)]">{avg}<span className="text-xl text-[var(--text-muted)]"> / 10 average</span></p>
              <p className="mt-2 text-[var(--text-secondary)]">{log.length} questions · best {Math.max(...log)} · lowest {Math.min(...log)} · {log.filter((x) => x >= 6).length} you would pass</p>
            </div>
            <div className="card-pastel p-6" data-tint="butter">
              <p className="font-bold text-[var(--text-primary)]">What to work on before the real one</p>
              {misses.length ? <ul className="mt-3 space-y-3">{misses.map((x, i) => <li key={i} className="text-sm"><p className="font-semibold text-[var(--text-primary)]">{x.q}</p><ul className="mt-1 list-disc pl-5 text-[var(--text-secondary)]">{x.m.map((m, j) => <li key={j}>{m}</li>)}</ul></li>)}</ul> : <p className="mt-2 text-sm text-[var(--text-secondary)]">Nothing major was missing. Try a harder track next.</p>}
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => { setReport(false); setTimes([]); setLog([]); setMisses([]); setQ(null); setRes(null); }} className="btn-main">Start another mock</button>
              <Link href="/interview/progress" className="pill-soft">See all mistakes</Link>
            </div>
          </section>
        ) : !q ? (
          <section className="card-pastel p-6 sm:p-8" data-tint="mint">
            <span className="section-label"><Target className="h-3.5 w-3.5" /> Mock interview</span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-[var(--text-primary)]">Answer like it is the real thing.</h2>
            <p className="mt-2 max-w-xl text-[var(--text-secondary)]">Pick a round: technical questions from your books, behavioural (STAR) or HR. Type the answer you would say. The tutor scores it from 0 to 10, tells you what you missed, and adds misses to your fix list.</p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <CustomDropdown className="w-56" value={total} onChange={setTotal} options={[{ label: "5-question mock", value: "5" }, { label: "10-question mock", value: "10" }, { label: "One at a time", value: "1" }]} />
              <CustomDropdown className="w-72" value={round} onChange={(v) => { setRound(v); setUsedOpen([]); }} options={ROUNDS} />
              {round === "tech" && <CustomDropdown className="w-72" value={track} onChange={setTrack} options={[{ label: "All tracks", value: "all" }, ...TRACKS.map((t) => ({ label: t.title, value: t.id }))]} />}
              <button type="button" onClick={() => void next()} disabled={busy} className="btn-main">{busy ? <Loader2 className="h-4 w-4 animate-spin" /> : null}Ask me a question</button>
            </div>
            {err && <p className="mt-3 text-sm font-bold text-rose-600">{err}</p>}
            {past.length > 0 && (
              <div className="mt-6"><p className="text-xs font-extrabold uppercase tracking-[.14em] text-[var(--text-secondary)]">Your last mocks</p>
                <ul className="mt-2 grid gap-2 sm:grid-cols-2">{past.slice(0, 6).map((p) => <li key={p.at} className="flex items-center justify-between gap-3 rounded-2xl bg-[var(--surface)] p-3 text-sm"><span><b className="font-num">{p.avg}</b>/10 · {p.pass} of {p.n} passed</span><span className="text-xs text-[var(--text-secondary)]">{new Date(p.at).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short" })}</span></li>)}</ul></div>
            )}
          </section>
        ) : (
          <>
            <section className="card-pastel p-6" data-tint="mint">
              <p className="text-xs font-bold text-[var(--text-muted)]">{q.bookTitle}</p>
              <h2 className="mt-1 font-display text-2xl font-extrabold leading-snug text-[var(--text-primary)]">{q.question}</h2>
            </section>
            {!res ? (
              <section className="space-y-3">
                <textarea value={answer} onChange={(e) => setAnswer(e.target.value)} rows={7} placeholder="Type your answer the way you would say it…" aria-label="Your answer" className="card-pastel w-full resize-y p-4 text-[15px] leading-relaxed outline-none" data-tint="sky" />
                <div className="flex flex-wrap gap-2"><button type="button" onClick={() => void score()} disabled={busy || !answer.trim()} className="btn-main">{busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}Score my answer</button><button type="button" onClick={() => void next()} disabled={busy} className="btn-soft">Skip</button></div>
                {err && <p className="text-sm font-bold text-rose-600">{err}</p>}
              </section>
            ) : (
              <section className="space-y-3" aria-live="polite">
                <div className="card-pastel flex items-center gap-5 p-5" data-tint={res.score >= 6 ? "mint" : "rose"}>
                  <span className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-[var(--surface)] font-display text-3xl font-extrabold">{res.score}<span className="text-base text-[var(--text-muted)]">/10</span></span>
                  <p className="font-display text-xl font-extrabold text-[var(--text-primary)]">{res.verdict}</p>
                </div>
                <div className="grid gap-3 md:grid-cols-2">
                  <div className="card-pastel p-5" data-tint="mint"><p className="font-bold">What you got right</p><ul className="mt-2 list-disc space-y-1 pl-5 text-sm">{res.good.length ? res.good.map((g, i) => <li key={i}>{g}</li>) : <li>Nothing yet. Read the model answer below.</li>}</ul></div>
                  <div className="card-pastel p-5" data-tint="rose"><p className="font-bold">What was missing</p><ul className="mt-2 list-disc space-y-1 pl-5 text-sm">{res.missing.length ? res.missing.map((g, i) => <li key={i}>{g}</li>) : <li>Nothing. Well answered.</li>}</ul></div>
                </div>
                <div className="card-pastel p-5" data-tint="butter"><p className="font-bold">A stronger answer</p><div className="mt-2 text-sm"><IvMarkdown body={res.better} /></div></div>
                <div className="flex flex-wrap gap-2">{sessionDone ? <button type="button" onClick={finishSession} className="btn-main">See your report<ArrowRight className="h-4 w-4" /></button> : <button type="button" onClick={() => void next()} className="btn-main">{goal > 1 ? `Question ${log.length + 1} of ${goal}` : "Next question"}<ArrowRight className="h-4 w-4" /></button>}<button type="button" onClick={() => { setRes(null); setAnswer(""); }} className="btn-soft"><RotateCcw className="h-4 w-4" />Try again</button>{lesson && <Link href={`/interview/read?doc=${encodeURIComponent(lesson.id)}`} className="pill-soft">Read the lesson</Link>}<button type="button" onClick={() => { setQ(null); setRes(null); }} className="pill-soft">Change track</button></div>
              </section>
            )}
          </>
        )}
      </div>
      <aside className="card-pastel h-fit p-5 lg:sticky lg:top-24" data-tint="butter" aria-label="This session">
        <p className="text-sm font-semibold text-[var(--text-secondary)]">This session</p>
        <p className="mt-1 font-display text-3xl font-extrabold">{avg ?? "–"}<span className="text-base text-[var(--text-muted)]"> avg</span></p>
        <p className="text-sm text-[var(--text-secondary)]">{log.length} answered</p>
        {thinking && <p className="mt-1 font-num text-sm font-bold text-[var(--text-secondary)]" aria-label="Time on this question">Time on this question: {clock(secs)}</p>}
        {times.length > 0 && <p className="text-xs text-[var(--text-secondary)]">Average {clock(Math.round(times.reduce((a, c) => a + c, 0) / times.length))} per answer</p>}
        <div className="mt-3 flex flex-wrap gap-1.5">{log.map((s, i) => <span key={i} className={`grid h-8 w-8 place-items-center rounded-full text-xs font-bold ${s >= 6 ? "bg-emerald-500/20 text-emerald-700" : "bg-rose-500/20 text-rose-700"}`}>{s}</span>)}</div>
        <Link href="/interview/progress" className="pill-soft mt-4 inline-flex">See all mistakes</Link>
      </aside>
    </div>
  );
}

function Tutor() {
  const sp = useSearchParams();
  const tab: "mock" | "chat" = sp.get("mode") === "chat" ? "chat" : "mock";
  const seed = useMemo<TutorSeed>(() => ({ key: "free", mode: "chat" }), []);
  return (
    <div className="space-y-4">
      {tab === "mock" ? <Mock initialTrack={TRACKS.some((t) => t.id === sp.get("track")) ? sp.get("track")! : "all"} />
        : <section className="card-pastel h-[calc(100vh-260px)] min-h-[420px] p-5" data-tint="sky"><IvTutorPanel seed={seed} className="h-full" /></section>}
    </div>
  );
}
export default function TutorPage() { return <Suspense fallback={null}><Tutor /></Suspense>; }
