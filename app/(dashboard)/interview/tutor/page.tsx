"use client";

/**
 * Mock Room: pick a round, answer against the clock, get a scorecard. Content is the score against the model answer;
 * Coverage is how many of the expected points you hit; Delivery is measured from your own words (length when spoken, filler words).
 * Also the free tutor chat (?mode=chat).
 */
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Check, Loader2, Mic, Square, RotateCcw, X } from "lucide-react";
import { Bar } from "@/components/interview/studio-ui";
import { CustomDropdown } from "@/components/ui/custom-dropdown";
import { IvTutorPanel, type TutorSeed } from "@/components/interview/iv-tutor-panel";
import { IvMarkdown } from "@/components/interview/iv-markdown";
import { useIvLibrary } from "@/components/interview/use-iv-library";
import { TRACKS, bookIdOf } from "@/lib/interview/tracks";
import { EdHead } from "@/components/ui/editorial";
import { BANKS, bankOf, withCompany, type BankQ, type QKind } from "@/lib/interview/company-banks";
import { buildJdRound, readJd } from "@/lib/interview/skills";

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
const FILLERS = /\b(um+|uh+|basically|actually|literally|you know|kind of|sort of|like)\b/gi;
/** Delivery from the answer text itself: words, seconds when spoken at about 150 words a minute, filler words. */
const delivery = (text: string) => {
  const words = text.trim() ? text.trim().split(/\s+/).length : 0, spoken = Math.round(words / 2.5), fillers = (text.match(FILLERS) ?? []).length;
  const lenScore = spoken < 20 ? 3 : spoken < 45 ? 6 : spoken <= 120 ? 10 : spoken <= 180 ? 7 : 5;
  return { words, spoken, fillers, score: Math.max(0, Math.min(10, lenScore - Math.min(4, fillers))) };
};
const ROUND_INFO: Record<string, { title: string; text: string; mins: string }> = {
  tech: { title: "Technical", text: "Questions from your books, scored against the model answer.", mins: "about 3 min a question" },
  behavioural: { title: "Behavioural", text: "Tell-me-about-a-time questions. Answer in STAR: situation, task, action, result.", mins: "60 to 90 seconds an answer" },
  hr: { title: "HR", text: "Why this company, strengths, salary, five years from now.", mins: "about a minute an answer" },
  company: { title: "Company style", text: "Pick the kind of employer and type the company name. A mixed round in the style that employer leans on.", mins: "about 2 min an answer" },
  jd: { title: "Your resume and job", text: "Paste the job description and your resume. Questions follow the skills it names and the lines you wrote.", mins: "about 2 min an answer" },
};
const dateIst = (iso: string) => new Date(iso).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
/* Speaking an answer: the browser's own speech recognition (Chrome, Edge, Safari), Indian English. Nothing is recorded or uploaded
   by us; the text lands in the answer box and you can edit it. Where the browser has no speech recognition the button is hidden. */
type Rec = { lang: string; continuous: boolean; interimResults: boolean; start: () => void; stop: () => void; onresult: ((e: { resultIndex: number; results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }> }) => void) | null; onend: (() => void) | null; onerror: (() => void) | null };
type RecCtor = new () => Rec;
const recCtor = (): RecCtor | null => { if (typeof window === "undefined") return null; const w = window as unknown as { SpeechRecognition?: RecCtor; webkitSpeechRecognition?: RecCtor }; return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null; };
function useSpeech(onText: (t: string) => void) {
  const [can, setCan] = useState(false);
  const [on, setOn] = useState(false);
  const [secs, setSecs] = useState(0);
  const rec = useRef<Rec | null>(null), started = useRef(0), cb = useRef(onText);
  useEffect(() => { cb.current = onText; });
  // eslint-disable-next-line react-hooks/set-state-in-effect -- feature detection needs the browser
  useEffect(() => { setCan(!!recCtor()); }, []);
  const stop = () => { rec.current?.stop(); };
  const start = () => {
    const C = recCtor(); if (!C || on) return;
    const r = new C(); r.lang = "en-IN"; r.continuous = true; r.interimResults = false;
    r.onresult = (e) => { let t = ""; for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) t += e.results[i][0].transcript; if (t.trim()) cb.current(t.trim()); };
    r.onend = () => { setOn(false); setSecs((x) => x + Math.round((Date.now() - started.current) / 1000)); rec.current = null; };
    r.onerror = () => { setOn(false); };
    rec.current = r; started.current = Date.now(); setOn(true); r.start();
  };
  const reset = () => { stop(); setSecs(0); };
  return { can, on, secs, start, stop, reset };
}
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
  const [bank, setBank] = useState("service");
  const [company, setCompany] = useState("");
  const [jd, setJd] = useState("");
  const [resume, setResume] = useState("");
  const queue = useRef<BankQ[]>([]);
  const qi = useRef(0);
  const [kind, setKind] = useState<QKind>("behavioural");
  const jdSeen = useMemo(() => readJd(jd), [jd]);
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
    if (round === "company" || round === "jd") {
      if (qi.current === 0) {
        const n = Math.max(1, Number(total) || 5), eff = n === 1 ? 12 : n;
        queue.current = round === "jd" ? buildJdRound(jd, resume, company, eff) : (() => { const all = bankOf(bank).qs; const o: BankQ[] = [...all]; for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o.slice(0, eff); })();
      }
      const pick = queue.current[qi.current % Math.max(1, queue.current.length)];
      qi.current += 1;
      if (!pick) { setErr("No questions could be built. Check what you pasted."); setBusy(false); return; }
      setKind(pick.kind);
      setQ({ id: `${round}-${qi.current}`, book: "", bookTitle: round === "jd" ? "From your resume and job" : `${bankOf(bank).label}${company.trim() ? ` · ${company.trim()}` : ""}`, ch: "", question: round === "company" ? withCompany(pick.q, company) : pick.q });
      setBusy(false); return;
    }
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
      const r = await fetch("/api/interview/ai", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(round === "tech" ? { mode: "mock_score", cardId: q.id, answer } : { mode: "mock_open", track: round === "company" || round === "jd" ? kind : round, text: q.question, answer }) });
      const d = (await r.json()) as Res & { error?: string };
      if (d.error) setErr(d.error); else { setRes(d); setLog((l) => [...l, d.score]); setTimes((x) => [...x, secs]); if (d.missing?.length) setMisses((x) => [...x, { q: q.question, m: d.missing }]); }
    } catch { setErr("Could not reach the server."); } finally { setBusy(false); }
  };
  const lesson = q && docs.find((d) => d.book === q.book && d.kind === "chapter" && (norm(q.ch).includes(norm(d.title).slice(0, 24)) || norm(d.title).includes(norm(q.ch).slice(0, 24))));
  const avg = log.length ? Math.round((log.reduce((a, b) => a + b, 0) / log.length) * 10) / 10 : null;

  const speech = useSpeech((t) => setAnswer((x) => (x.trim() ? `${x.trim()} ${t}` : t)));
  // eslint-disable-next-line react-hooks/exhaustive-deps -- a new question clears the spoken time
  useEffect(() => { speech.reset(); }, [q]);
  const d = delivery(answer);
  const wpm = speech.secs >= 10 && d.words ? Math.round(d.words / (speech.secs / 60)) : null;
  const coverage = res ? (res.good.length + res.missing.length ? Math.round((res.good.length / (res.good.length + res.missing.length)) * 10) : res.score) : 0;
  const timerTone = secs >= 180 ? "text-[var(--iv-critical)]" : secs >= 120 ? "text-[var(--iv-caution)]" : "text-[var(--iv-ink)]";
  const cell = (label: string, value: number, note: string, extra?: string) => (
    <div className="px-5 py-4">
      <p className="ivs-label">{label}</p>
      <p className="mt-1 flex items-baseline gap-1"><span className="iv-num text-[28px] font-semibold leading-none">{value}</span><span className="text-sm text-[var(--iv-ink-3)]">/10</span></p>
      <span className="mt-2 block"><Bar pct={value * 10} label={`${label} ${value} out of 10`} /></span>
      <p className="mt-2 text-sm text-[var(--iv-ink-2)]">{note}</p>
      {extra && <p className="mt-0.5 text-xs text-[var(--iv-ink-3)]">{extra}</p>}
    </div>
  );

  return (
    <div className="grid gap-3 xl:grid-cols-[minmax(0,1fr)_18rem]">
      <div className="min-w-0 space-y-3">
        {report ? (
          <section className="space-y-3" aria-live="polite">
            <div className="ivs-sheet px-5 py-5 sm:px-7">
              <p className="ivs-label">Round report · {ROUND_INFO[round]?.title}</p>
              <p className="mt-1 flex items-baseline gap-2"><span className="iv-num text-[44px] font-semibold leading-none">{avg}</span><span className="text-lg text-[var(--iv-ink-2)]">out of 10 on average</span></p>
              <p className="mt-2 text-[15px] text-[var(--iv-ink-2)]">{log.length} answers · best <span className="iv-num">{Math.max(...log)}</span> · lowest <span className="iv-num">{Math.min(...log)}</span> · {log.filter((x) => x >= 6).length} you would pass</p>
            </div>
            <div className="ivs-sheet">
              <div className="px-5 pb-2 pt-4"><h2 className="ivs-h !text-[17px]">Fix these before the real one</h2></div>
              {misses.length ? <ul>{misses.map((x, i) => <li key={i} className="border-t border-[var(--iv-rule)] px-5 py-3.5"><p className="text-[15px] font-medium">{x.q}</p><ul className="mt-1.5 space-y-1 text-sm text-[var(--iv-ink-2)]">{x.m.map((m, j) => <li key={j} className="flex gap-2"><X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--iv-critical)]" aria-hidden />{m}</li>)}</ul></li>)}</ul>
                : <p className="border-t border-[var(--iv-rule)] px-5 py-4 text-sm text-[var(--iv-ink-2)]">Nothing major was missing. Try a harder round next.</p>}
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => { setReport(false); setTimes([]); setLog([]); setMisses([]); setQ(null); setRes(null); qi.current = 0; }} className="btn-main !h-11">Start another round</button>
              <Link href="/interview/progress" className="pill-soft !h-11">See every mistake</Link>
            </div>
          </section>
        ) : !q ? (
          <>
            <div className="ed">
              <EdHead meta={["Interview Studio · Mock Room", past[0] ? `Last round ${past[0].avg}/10` : "No round yet"]} line1="Say it aloud," line2={<><em>get scored.</em></>} sub="Pick a round and answer as if the panel is listening. Each answer gets a scorecard: content, coverage of the key points, and delivery." />
              <div role="radiogroup" aria-label="Round" className="ed-grid c5">
                {Object.entries(ROUND_INFO).map(([k, r], i) => {
                  const on = round === k;
                  return (
                    <button key={k} type="button" role="radio" aria-checked={on} data-now={on || undefined} onClick={() => { setRound(k); setUsedOpen([]); qi.current = 0; }} className="ed-cell !min-h-[190px]">
                      <small>{String(i + 1).padStart(2, "0")} · {r.mins}</small>
                      <div><div className="mid !text-[clamp(20px,1.7vw,28px)]">{r.title}</div><p>{r.text}</p></div>
                      <span className="tail">{on ? "Selected" : "Choose"}{on ? <Check className="h-4 w-4" aria-hidden /> : <ArrowRight className="h-4 w-4" aria-hidden />}</span>
                    </button>
                  );
                })}
              </div>
              {round === "company" && (
                <section aria-label="Company style" className="ivm-config">
                  <div><p className="ed-mono opacity-60">Kind of employer</p>
                    <div className="ed-chips" role="radiogroup" aria-label="Kind of employer">{BANKS.map((b) => <button key={b.id} type="button" role="radio" aria-checked={bank === b.id} onClick={() => setBank(b.id)} className={`ed-chip ${bank === b.id ? "on" : ""}`}>{b.label}</button>)}</div>
                    <p className="mt-3 text-sm opacity-70">{bankOf(bank).blurb} Typical of {bankOf(bank).examples}. These are the kinds of questions such employers lean on, not leaked questions from any one company.</p></div>
                  <label className="block"><span className="ed-mono opacity-60">Company name (optional)</span><input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="For example: the company you are applying to" className="ivk-box mt-1.5 !py-2.5" /></label>
                </section>
              )}
              {round === "jd" && (
                <section aria-label="Resume and job description" className="ivm-config">
                  <label className="block"><span className="ed-mono opacity-60">1 · Job description</span><textarea rows={7} value={jd} onChange={(e) => setJd(e.target.value)} placeholder="Paste the job description here" className="ivk-box mt-1.5" /></label>
                  <label className="block"><span className="ed-mono opacity-60">2 · Your resume (text)</span><textarea rows={7} value={resume} onChange={(e) => setResume(e.target.value)} placeholder="Paste your resume text. Lines that start with built, developed, designed, led and so on become questions." className="ivk-box mt-1.5" /></label>
                  <label className="block"><span className="ed-mono opacity-60">Company name (optional)</span><input value={company} onChange={(e) => setCompany(e.target.value)} className="ivk-box mt-1.5 !py-2.5" /></label>
                  <div aria-live="polite"><p className="ed-mono opacity-60">Skills found in the job description</p>
                    {jd.trim().length < 30 ? <p className="mt-1.5 text-sm opacity-70">Paste at least a few lines and the skills it names show here.</p> : jdSeen.skills.length === 0 ? <p className="mt-1.5 text-sm opacity-70">No known skills found. The round will use your resume lines and general questions.</p> : <div className="ed-chips">{jdSeen.skills.map((k) => <span key={k.id} className="on">{k.label}</span>)}</div>}
                    <p className="mt-3 text-xs opacity-60">Your text stays in this page. Only the question and your typed answer are sent to be scored.</p></div>
                </section>
              )}
              <div className="ivm-bar">
                <CustomDropdown className="w-52" value={total} onChange={setTotal} options={[{ label: "5 questions", value: "5" }, { label: "10 questions", value: "10" }, { label: "One at a time", value: "1" }]} />
                {round === "tech" && <CustomDropdown className="w-72" value={track} onChange={setTrack} options={[{ label: "Every role", value: "all" }, ...TRACKS.map((t) => ({ label: t.title, value: t.id }))]} />}
                <button type="button" onClick={() => void next()} disabled={busy || (round === "jd" && jd.trim().length < 30)} className="ed-btn green sm:ml-auto">{busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}Start the round<ArrowRight className="h-4 w-4" aria-hidden /></button>
              </div>
              {err && <p className="px-1 py-3 text-sm font-bold text-[var(--iv-critical)]" role="alert">{err}</p>}
            </div>
            <section className="ivs-sheet" aria-label="Your past rounds">
              <div className="px-5 pb-2 pt-4"><h2 className="ivs-h !text-[17px]">Your past rounds</h2></div>
              {past.length === 0 ? <p className="border-t border-[var(--iv-rule)] px-5 py-4 text-sm text-[var(--iv-ink-2)]">No rounds yet. Your first one appears here with its score, so you can see the trend before the real interview.</p> : (
                <table className="w-full text-sm">
                  <thead><tr className="border-t border-[var(--iv-rule)] text-left text-xs text-[var(--iv-ink-3)]"><th className="px-5 py-2 font-medium">When (IST)</th><th className="px-3 py-2 font-medium">Role</th><th className="px-3 py-2 text-right font-medium">Score</th><th className="hidden px-3 py-2 text-right font-medium sm:table-cell">Passed</th><th className="hidden px-5 py-2 text-right font-medium sm:table-cell">Time an answer</th></tr></thead>
                  <tbody>{past.slice(0, 8).map((p, i) => {
                    const prev = past[i + 1], delta = prev ? Math.round((p.avg - prev.avg) * 10) / 10 : null;
                    return (
                      <tr key={p.at} className="border-t border-[var(--iv-rule)]">
                        <td className="px-5 py-2.5 text-[var(--iv-ink-2)]">{dateIst(p.at)}</td>
                        <td className="px-3 py-2.5">{TRACKS.find((t) => t.id === p.track)?.title ?? (p.track === "all" ? "Every role" : p.track)}</td>
                        <td className="iv-num px-3 py-2.5 text-right"><b className="font-semibold">{p.avg}</b>{delta != null && delta !== 0 && <span className={`ml-1.5 text-xs ${delta > 0 ? "text-[var(--iv-ready)]" : "text-[var(--iv-critical)]"}`}>{delta > 0 ? "+" : ""}{delta}</span>}</td>
                        <td className="iv-num hidden px-3 py-2.5 text-right text-[var(--iv-ink-2)] sm:table-cell">{p.pass}/{p.n}</td>
                        <td className="iv-num hidden px-5 py-2.5 text-right text-[var(--iv-ink-2)] sm:table-cell">{p.secs ? clock(p.secs) : "–"}</td>
                      </tr>
                    );
                  })}</tbody>
                </table>
              )}
            </section>
          </>
        ) : (
          <>
            <section className="ivs-sheet" aria-label="The question">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-[var(--iv-rule)] bg-[var(--iv-rail)] px-5 py-2.5 text-sm">
                <span className="font-medium">{ROUND_INFO[round]?.title} round</span>
                <span className="text-[var(--iv-ink-3)]">{goal > 1 ? `Question ${Math.min(log.length + (res ? 0 : 1), goal)} of ${goal}` : "One at a time"}</span>
                {q.bookTitle && round === "tech" && <span className="truncate text-[var(--iv-ink-3)]">{q.bookTitle}</span>}
                <span className={`iv-num ml-auto text-base font-semibold ${thinking ? timerTone : "text-[var(--iv-ink-3)]"}`} aria-label={`Time on this question ${clock(secs)}`}>{clock(secs)}</span>
              </div>
              <h2 className="px-5 py-5 text-[22px] font-semibold leading-snug tracking-[-0.012em] sm:px-7 sm:text-[25px]">{q.question}</h2>
            </section>
            {!res ? (
              <section className="ivs-sheet overflow-hidden focus-within:border-[var(--iv-rule-strong)]">
                <textarea value={answer} onChange={(e) => setAnswer(e.target.value)} rows={8} placeholder={speech.can ? "Type your answer, or press Speak it and say it out loud…" : "Type your answer the way you would say it out loud…"} aria-label="Your answer" className="block w-full resize-y bg-transparent px-5 py-4 text-[15px] leading-relaxed outline-none focus-visible:!outline-none placeholder:text-[var(--iv-ink-3)] sm:px-7" />
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[var(--iv-rule)] bg-[var(--iv-rail)] px-5 py-2.5">
                  <span className="iv-num text-xs text-[var(--iv-ink-3)]" aria-live="polite">{speech.on ? "Listening… speak, then press Stop. " : ""}{d.words} words · {speech.secs ? `${clock(speech.secs)} spoken` : `about ${clock(d.spoken)} spoken`}{d.fillers ? ` · ${d.fillers} filler ${d.fillers === 1 ? "word" : "words"}` : ""}</span>
                  <span className="ml-auto flex flex-wrap gap-2">{speech.can && <button type="button" onClick={() => (speech.on ? speech.stop() : speech.start())} aria-pressed={speech.on} className={`pill-soft !h-10 ${speech.on ? "!border-[var(--iv-critical)] !text-[var(--iv-critical)]" : ""}`}>{speech.on ? <><Square className="h-3.5 w-3.5" aria-hidden />Stop</> : <><Mic className="h-4 w-4" aria-hidden />Speak it</>}</button>}<button type="button" onClick={() => void next()} disabled={busy} className="pill-soft !h-10">Skip</button><button type="button" onClick={() => void score()} disabled={busy || !answer.trim()} className="btn-main !h-10">{busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}Score my answer</button></span>
                </div>
                {err && <p className="border-t border-[var(--iv-rule)] px-5 py-3 text-sm font-medium text-[var(--iv-critical)]">{err}</p>}
              </section>
            ) : (
              <section className="space-y-3" aria-live="polite">
                <div className="ivs-sheet">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 px-5 pb-1 pt-4"><h2 className="ivs-h !text-[17px]">Scorecard</h2><span className="text-[15px] text-[var(--iv-ink-2)]">{res.verdict}</span></div>
                  <div className="grid divide-y divide-[var(--iv-rule)] md:grid-cols-3 md:divide-x md:divide-y-0">
                    {cell("Content", res.score, res.score >= 6 ? "You would pass this one." : "Not enough to pass yet.")}
                    {cell("Coverage", coverage, `${res.good.length} of ${res.good.length + res.missing.length || "the"} key points`)}
                    {cell("Delivery", d.score, d.spoken < 45 ? "Too short. Aim for 60 to 90 seconds." : d.spoken > 120 ? "Long. Cut to the main point." : "Good length.", `${d.words} words, ${speech.secs ? `${clock(speech.secs)} spoken${wpm ? `, ${wpm} words a minute${wpm > 170 ? " (fast)" : wpm < 110 ? " (slow)" : ""}` : ""}` : `about ${clock(d.spoken)} spoken`}, ${d.fillers} filler words`)}
                  </div>
                </div>
                <div className="ivs-sheet grid md:grid-cols-2 md:divide-x md:divide-[var(--iv-rule)]">
                  <div className="px-5 py-4"><p className="text-sm font-semibold">What you got right</p><ul className="mt-2 space-y-1.5 text-sm text-[var(--iv-ink-2)]">{res.good.length ? res.good.map((g, i) => <li key={i} className="flex gap-2"><Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--iv-ready)]" aria-hidden />{g}</li>) : <li>Nothing yet. Read the stronger answer below.</li>}</ul></div>
                  <div className="border-t border-[var(--iv-rule)] px-5 py-4 md:border-t-0"><p className="text-sm font-semibold">What was missing</p><ul className="mt-2 space-y-1.5 text-sm text-[var(--iv-ink-2)]">{res.missing.length ? res.missing.map((g, i) => <li key={i} className="flex gap-2"><X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--iv-critical)]" aria-hidden />{g}</li>) : <li>Nothing. Well answered.</li>}</ul></div>
                </div>
                <div className="ivs-sheet px-5 py-4 sm:px-7"><p className="text-sm font-semibold">A stronger answer</p><div className="mt-2 text-[15px]"><IvMarkdown body={res.better} /></div></div>
                <div className="flex flex-wrap gap-2">
                  {sessionDone ? <button type="button" onClick={finishSession} className="btn-main !h-11">See the round report<ArrowRight className="h-4 w-4" aria-hidden /></button> : <button type="button" onClick={() => void next()} className="btn-main !h-11">{goal > 1 ? `Question ${log.length + 1} of ${goal}` : "Next question"}<ArrowRight className="h-4 w-4" aria-hidden /></button>}
                  <button type="button" onClick={() => { setRes(null); setAnswer(""); }} className="pill-soft !h-11"><RotateCcw className="h-4 w-4" aria-hidden />Try again</button>
                  {lesson && <Link href={`/interview/read?doc=${encodeURIComponent(lesson.id)}`} className="pill-soft !h-11">Read the lesson</Link>}
                  <button type="button" onClick={() => { setQ(null); setRes(null); qi.current = 0; setLog([]); setMisses([]); setTimes([]); }} className="pill-soft !h-11">Change round</button>
                </div>
              </section>
            )}
          </>
        )}
      </div>
      <aside className="ivs-sheet h-fit xl:sticky xl:top-[var(--sticky-top,0px)]" aria-label="This round">
        <div className="px-5 pb-3 pt-4">
          <p className="ivs-label">This round</p>
          <p className="mt-1 flex items-baseline gap-1.5"><span className="iv-num text-[32px] font-semibold leading-none">{avg ?? "–"}</span><span className="text-sm text-[var(--iv-ink-3)]">average</span></p>
          <p className="mt-1 text-sm text-[var(--iv-ink-2)]">{log.length} answered{goal > 1 ? ` of ${goal}` : ""}{times.length ? ` · ${clock(Math.round(times.reduce((a, c) => a + c, 0) / times.length))} an answer` : ""}</p>
        </div>
        {log.length > 0 && <ol className="flex flex-wrap gap-1.5 border-t border-[var(--iv-rule)] px-5 py-3" aria-label="Scores so far">{log.map((sc, i) => <li key={i} className="ivs-stamp !h-8 !min-w-8" style={sc >= 6 ? { borderColor: "var(--iv-ready)", color: "var(--iv-ready)" } : { borderColor: "var(--iv-critical)", color: "var(--iv-critical)" }} aria-label={`Answer ${i + 1}: ${sc} out of 10`}>{sc}</li>)}</ol>}
        <p className="border-t border-[var(--iv-rule)] px-5 py-3 text-xs text-[var(--iv-ink-3)]">The timer turns amber at 2 minutes and red at 3. Real panels move on around then.</p>
        <div className="border-t border-[var(--iv-rule)] px-5 py-3"><Link href="/interview/tutor?mode=chat" className="text-sm font-medium underline underline-offset-4">Ask the tutor instead</Link></div>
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
        : <section className="ivs-sheet h-[calc(100vh-260px)] min-h-[420px] p-4"><IvTutorPanel seed={seed} className="h-full" /></section>}
    </div>
  );
}
export default function TutorPage() { return <Suspense fallback={null}><Tutor /></Suspense>; }
