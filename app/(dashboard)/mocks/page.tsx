"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { plainTitle } from "@/lib/text/plain-title";
import { getCurrentBranch } from "@/lib/branch/current";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { Trophy, Clock, CalendarDays, Play, Loader2, ShieldCheck, CheckCircle2, BarChart3, Radio, Lock, DoorOpen, DoorClosed, Send, Medal, Target, TrendingUp, Timer, Zap } from "lucide-react";
import { openLeaderboard } from "@/components/layout/leaderboard-panel";
import { challengeQuestionIds, challengeTitle } from "@/lib/exam/weekly-challenge";
import { useAuthStore } from "@/store/use-auth-store";
import { useAuthModalStore } from "@/store/use-auth-modal-store";
import { useDataStore } from "@/store/use-data-store";
import { useToastStore } from "@/store/use-toast-store";
import { useExamRuntimeStore } from "@/store/use-exam-runtime-store";
import { QuestionRepository } from "@/lib/repository/question-repository";
import { mockOrder } from "@/lib/exam/mock-order";
import { serverNow } from "@/lib/time/server-time";
import { IST } from "@/lib/time/ist";
import { TimeSplitTips } from "@/components/exam/time-split-tips";

interface Mock { id: string; title: string; starts_at: string; ends_at: string; results_at: string; question_count: number; duration_seconds: number; start_grace_minutes?: number }

const entryCloses = (m: Mock) => Date.parse(m.starts_at) + (m.start_grace_minutes ?? 30) * 60_000;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
interface MyAttempt { id: string; mock_id: string; status: string; server_score: number | null; server_max: number | null; integrity_flags: unknown[] }

function useNow(ms = 1000) {
  // 0 until mounted, so the server render and the first client render are identical (no hydration mismatch).
  const [now, setNow] = useState(0);
  useEffect(() => { setNow(serverNow()); const t = setInterval(() => setNow(serverNow()), ms); return () => clearInterval(t); }, [ms]);
  return now;
}
const fmtCountdown = (ms: number) => {
  if (ms <= 0) return "now";
  const s = Math.floor(ms / 1000), d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  return d > 0 ? `${d}d ${h}h ${m}m` : h > 0 ? `${h}h ${m}m ${sec}s` : `${m}m ${sec}s`;
};
const fmtWhen = (iso: string) => new Date(iso).toLocaleString("en-IN", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", hour12: false, timeZone: IST });
const fmtClock = (t: number) => new Date(t).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: IST });

export default function MocksPage() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const openAuth = useAuthModalStore((s) => s.open);
  const repoReady = useDataStore((s) => s.isInitialized);
  const startSession = useExamRuntimeStore((s) => s.startSession);
  const toast = useToastStore((s) => s.show);
  const now = useNow();

  const [mocks, setMocks] = useState<Mock[] | null>(null);
  const [mine, setMine] = useState<MyAttempt[]>([]);
  const [unavailable, setUnavailable] = useState(false);
  const [starting, setStarting] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
    const { createClient } = await import("@/lib/supabase/client");
    const sb = createClient();
    const { data, error } = await sb.from("mock_events").select("id,title,starts_at,ends_at,results_at,question_count,duration_seconds,start_grace_minutes").eq("branch_code", getCurrentBranch()).order("starts_at", { ascending: false }).limit(24);
    if (error) { setUnavailable(true); setMocks([]); return; }
    setMocks(data as Mock[]);
    if (user) {
      const { data: a } = await sb.from("exam_attempts").select("id,mock_id,status,server_score,server_max,integrity_flags").not("mock_id", "is", null);
      setMine((a as MyAttempt[]) ?? []);
    }
    } catch { setUnavailable(true); setMocks([]); } // no network or no Supabase settings: show the unavailable state instead of an uncaught error
  }, [user]);
  useEffect(() => { void load(); }, [load]);
  // Refresh the moment the next results are released (leaderboard + scores update live).
  useEffect(() => {
    const next = (mocks ?? []).map((m) => Date.parse(m.results_at)).filter((t) => t > serverNow()).sort((a, b) => a - b)[0];
    if (!next || next - serverNow() > 24 * 3600_000) return;
    const t = setTimeout(() => void load(), next - serverNow() + 1500);
    return () => clearTimeout(t);
  }, [mocks, load]);

  const { live, upcoming, past } = useMemo(() => {
    const list = mocks ?? [];
    return {
      live: list.find((m) => Date.parse(m.starts_at) <= now && now < Date.parse(m.ends_at)) ?? null, // entry window or papers still running
      upcoming: list.filter((m) => Date.parse(m.starts_at) > now).sort((a, b) => Date.parse(a.starts_at) - Date.parse(b.starts_at)),
      past: list.filter((m) => Date.parse(m.ends_at) <= now),
    };
  }, [mocks, now]);
  const attemptFor = (id: string) => mine.find((a) => a.mock_id === id);

  const start = async (m: Mock) => {
    if (!user) return openAuth("login", "/mocks");
    if (!repoReady) return toast("Questions are still loading. Try again in a moment.", "info");
    setStarting(m.id);
    try {
      // The same attempt id is reused on every retry, so a retry after a lost response is
      // safe (the server treats it as a resume). Backoff with jitter spreads the 10:00 rush.
      // The paper's question ids are secret until the start (server-enforced).
      const { createClient } = await import("@/lib/supabase/client");
      const { data: paper } = await createClient().rpc("mock_paper", { p_mock: m.id });
      const questionIds = (paper as string[] | null) ?? [];
      if (!questionIds.length) { toast("Couldn't load the paper. Try again in a moment.", "error"); return; }
      const attemptId = crypto.randomUUID();
      let res: Response | null = null;
      let j: { error?: string; duration_seconds?: number; started_at?: string } = {};
      for (let attempt = 0; attempt < 5; attempt++) {
        try {
          res = await fetch("/api/exam/start", {
            method: "POST", headers: { "content-type": "application/json" },
            body: JSON.stringify({ attempt_id: attemptId, question_ids: questionIds, mode: "graded", title: m.title, mock_id: m.id }),
          });
          j = await res.json().catch(() => ({}));
          if (res.ok || (res.status < 500 && res.status !== 429)) break;
        } catch { res = null; }
        await sleep(Math.min(8000, 800 * 2 ** attempt) + Math.random() * 1200);
      }
      if (!res) { toast("You seem to be offline. Mocks need a connection to start.", "error"); return; }
      if (!res.ok) { toast(j.error || "The server is busy. Please try again in a moment.", "error"); return; }
      const limit = j.duration_seconds ?? m.duration_seconds;
      const deadlineAt = new Date(Date.parse(j.started_at ?? new Date().toISOString()) + limit * 1000).toISOString();
      await startSession({
        id: attemptId,
        config: { examType: "GRAND_MOCK", mockId: m.id, timeLimitSeconds: limit, deadlineAt, title: m.title },
        questions: mockOrder(questionIds, user.id, m.id, (id) => /APTITUDE/i.test(QuestionRepository.getQuestionById(id)?.section ?? ""))
          .map((questionId, i) => ({ questionId, sequence: i + 1 })),
        createdAt: new Date().toISOString(),
      });
      router.push("/exam/session");
    } catch {
      toast("You seem to be offline. Mocks need a connection to start.", "error");
    } finally {
      setStarting(null);
    }
  };

  const startChallenge = async () => {
    if (!repoReady) return toast("Questions are still loading. Try again in a moment.", "info");
    setStarting("challenge");
    try {
      const ids = challengeQuestionIds(QuestionRepository.getAllQuestions().filter((q) => !q.origin_branch).map((q) => q.question_id));
      await startSession({
        id: crypto.randomUUID(),
        config: { examType: "CUSTOM_TEST", title: challengeTitle() },
        questions: ids.map((questionId, i) => ({ questionId, sequence: i + 1 })),
        createdAt: new Date().toISOString(),
      } as Parameters<typeof startSession>[0]);
      router.push("/exam/session");
    } finally {
      setStarting(null);
    }
  };

  if (mocks === null) return <div className="flex items-center justify-center py-24"><Loader2 className="w-6 h-6 animate-spin text-[#0f6b4a]" /></div>;

  const next = upcoming[0] ?? null;
  const submitted = mine.filter((a) => a.status === "submitted");
  const releasedScores = submitted.filter((a) => { const m = (mocks ?? []).find((x) => x.id === a.mock_id); return m && now >= Date.parse(m.results_at) && a.server_score !== null; }).map((a) => Number(a.server_score));
  const best = releasedScores.length ? Math.max(...releasedScores) : null;
  const avg = releasedScores.length ? Math.round((releasedScores.reduce((x, y) => x + y, 0) / releasedScores.length) * 10) / 10 : null;
  const pendingResults = (mocks ?? []).filter((m) => now < Date.parse(m.results_at) && Date.parse(m.starts_at) <= now).sort((a, b) => Date.parse(a.results_at) - Date.parse(b.results_at))[0];
  const dayRef = live ?? next;

  const CHIPS = ["65 questions", "100 marks", "180 minutes, no pause", "One attempt"];
  const stat = (k: string, v: string, Icon: typeof Target) => (
    <div key={k} className="bg-[var(--surface)] p-4">
      <Icon className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden />
      <p className="mt-2 text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">{k}</p>
      <p className="font-num text-xl font-extrabold text-[var(--text-primary)] sm:text-2xl">{v}</p>
    </div>
  );
  const openBtn = "inline-flex h-12 items-center justify-center gap-2 px-6 font-extrabold";

  return (
    <div className="w-full space-y-5 pb-10">
      <header className="flex flex-wrap items-end justify-between gap-3 border-b border-[var(--border)] pb-4 max-lg:pt-3">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">(02) All-India Mock</p>
          <h1 className="font-display text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl">Mocks</h1>
          <p className="mt-1 text-[var(--text-secondary)]">Every Sunday · GATE CS pattern · ranked nationally</p>
        </div>
        <button type="button" onClick={() => openLeaderboard()} className="inline-flex h-10 items-center gap-2 border border-[var(--text-primary)] px-4 text-sm font-bold text-[var(--text-primary)]"><Medal className="h-4 w-4" aria-hidden /> Leaderboard</button>
      </header>

      {unavailable && (
        <div className="border border-amber-600/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-900 dark:text-amber-200">All-India Mocks are being set up. Check back soon.</div>
      )}

      <div className="grid gap-4 lg:grid-cols-[1.7fr_1fr]">
        {/* The paper: live now, or the next one with a countdown */}
        <section aria-label={live ? "Live mock" : "Next mock"} className="border-2 border-[var(--text-primary)] bg-[var(--surface)] p-5 sm:p-6">
          <ul className="flex flex-wrap gap-2 text-[11px] font-bold">
            {CHIPS.map((c) => <li key={c} className="border border-[var(--border-strong)] px-2.5 py-1 text-[var(--text-primary)]">{c}</li>)}
          </ul>
          {live ? (() => {
            const a = attemptFor(live.id);
            return (
              <div className="mt-5 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1.5 bg-[#4af5bf] px-2.5 py-1 text-xs font-black uppercase tracking-wider text-[#04170f]">
                    <motion.span animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.4, repeat: Infinity }}><Radio className="h-3.5 w-3.5" aria-hidden /></motion.span> Live now
                  </span>
                  <h2 className="mt-3 text-2xl font-extrabold leading-tight text-[var(--text-primary)] sm:text-3xl">{plainTitle(live.title)}</h2>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">{now < entryCloses(live) ? <>Entry closes in <span className="font-num font-bold text-[var(--text-primary)]">{fmtCountdown(entryCloses(live) - now)}</span></> : <>Entry closed · results {fmtWhen(live.results_at)}</>}</p>
                </div>
                {a ? (a.status === "submitted" ? (
                  <span className="inline-flex items-center gap-2 border border-[var(--text-primary)] px-4 py-3 text-sm font-semibold text-[var(--text-primary)]"><CheckCircle2 className="h-4 w-4" aria-hidden /> Submitted · results {fmtWhen(live.results_at)}</span>
                ) : (
                  <Link href="/exam/session" className={`btn-main ${openBtn}`}><Play className="h-5 w-5 fill-current" aria-hidden /> Continue your attempt</Link>
                )) : now > entryCloses(live) ? (
                  <span className="inline-flex items-center gap-2 border border-[var(--border-strong)] px-4 py-3 text-sm font-semibold text-[var(--text-secondary)]"><Lock className="h-4 w-4" aria-hidden /> Entry closed</span>
                ) : (
                  <button type="button" onClick={() => start(live)} disabled={!!starting} className={`btn-main ${openBtn} disabled:opacity-70`}>
                    {starting === live.id ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : user ? <Play className="h-5 w-5 fill-current" aria-hidden /> : <Lock className="h-5 w-5" aria-hidden />}{user ? "Start the paper" : "Sign in to start"}
                  </button>
                )}
              </div>
            );
          })() : next ? (
            <div className="mt-5 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div className="min-w-0">
                <span className="inline-block border border-[var(--text-primary)] px-2.5 py-1 text-xs font-black uppercase tracking-wider text-[var(--text-primary)]">Next mock</span>
                <h2 className="mt-3 text-2xl font-extrabold leading-tight text-[var(--text-primary)] sm:text-3xl">{plainTitle(next.title)}</h2>
                <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)]"><CalendarDays className="h-4 w-4" aria-hidden /> {fmtWhen(next.starts_at)} IST</p>
              </div>
              <CountdownTiles ms={Date.parse(next.starts_at) - now} />
            </div>
          ) : (
            <div className="mt-5">
              <span className="inline-block border border-[var(--text-primary)] px-2.5 py-1 text-xs font-black uppercase tracking-wider text-[var(--text-primary)]">Next mock</span>
              <h2 className="mt-3 text-2xl font-extrabold text-[var(--text-primary)]">To be announced</h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">The next All-India Mock will show up here as soon as it is scheduled. Meanwhile, take the weekly challenge below.</p>
            </div>
          )}
        </section>

        {/* Your record */}
        {user ? (
          <section aria-label="Your mock record" className="grid grid-cols-2 gap-px self-stretch border border-[var(--border)] bg-[var(--border)]">
            {stat("Mocks taken", String(submitted.length), Target)}
            {stat("Best score", best !== null ? `${best}` : "-", Trophy)}
            {stat("Average", avg !== null ? `${avg}` : "-", TrendingUp)}
            {stat("Next results", pendingResults ? fmtWhen(pendingResults.results_at) : "-", Timer)}
          </section>
        ) : (
          <section aria-label="Your mock record" className="flex flex-col justify-center gap-3 border border-dashed border-[var(--border-strong)] p-5">
            <p className="font-bold text-[var(--text-primary)]">Your rank, scores and review live here.</p>
            <p className="text-sm text-[var(--text-secondary)]">Sign in to sit a ranked mock and see how you compare nationally.</p>
            <button type="button" onClick={() => openAuth("login", "/test-centre/mocks")} className="btn-main self-start">Sign in</button>
          </section>
        )}
      </div>

      {/* Weekly Challenge: same 10 questions for everyone this week, own leaderboard */}
      <section id="challenge" className="flex flex-col gap-4 border border-[var(--border)] bg-[var(--surface)] p-5 sm:flex-row sm:items-center">
        <div className="min-w-0 flex-1">
          <span className="inline-flex items-center gap-1.5 border border-amber-600/50 bg-amber-500/15 px-2.5 py-1 text-xs font-black uppercase tracking-wider text-amber-900 dark:text-amber-200"><Zap className="h-3.5 w-3.5" aria-hidden /> Weekly Challenge</span>
          <h2 className="mt-2 text-lg font-extrabold text-[var(--text-primary)]">{challengeTitle()}</h2>
          <p className="text-sm text-[var(--text-secondary)]">10 past-GATE questions, the same for everyone this week (Mon to Sun). Your best score counts{user ? "" : ". Sign in to be ranked"}.</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button type="button" onClick={startChallenge} disabled={!!starting} className="btn-main disabled:opacity-60">
            {starting === "challenge" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Play className="h-4 w-4 fill-current" aria-hidden />} Take the challenge
          </button>
          <button type="button" onClick={() => openLeaderboard()} className="inline-flex h-11 items-center justify-center gap-1.5 border border-[var(--text-primary)] px-4 text-sm font-bold text-[var(--text-primary)]"><Medal className="h-4 w-4" aria-hidden /> Ranks</button>
        </div>
      </section>

      {/* Exam day, like the real GATE */}
      <section className="border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
        <h2 className="mb-4 text-xs font-black uppercase tracking-widest text-[var(--text-secondary)]">Exam day (IST)</h2>
        <DayTimeline mock={dayRef} now={now} />
        <div className="mt-5"><TimeSplitTips /></div>
        <p className="mt-4 flex items-start gap-1.5 text-xs text-[var(--text-secondary)]"><ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden /> Start any time in the first 30 minutes and still get the full 180 minutes. The paper is the same for everyone and cannot be paused.</p>
      </section>

      {/* Upcoming */}
      {upcoming.length > (live ? 0 : 1) && (
        <section aria-label="Coming up">
          <h2 className="mb-2 text-xs font-black uppercase tracking-widest text-[var(--text-secondary)]">Coming up</h2>
          <ul className="grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-3">
            {upcoming.slice(live ? 0 : 1, (live ? 0 : 1) + 3).map((m) => {
              const d = new Date(m.starts_at);
              return (
                <li key={m.id} className="flex items-center gap-4 bg-[var(--surface)] p-4">
                  <div className="flex h-16 w-14 shrink-0 flex-col items-center justify-center bg-[var(--text-primary)] text-[var(--background)]">
                    <span className="text-[10px] font-bold uppercase">{d.toLocaleDateString("en-IN", { month: "short", timeZone: IST })}</span>
                    <span className="font-num text-2xl font-extrabold leading-none">{d.toLocaleDateString("en-IN", { day: "numeric", timeZone: IST })}</span>
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[var(--text-primary)]">{m.title.replace(/ — .*/, "")}</p>
                    <p className="text-xs text-[var(--text-secondary)]">{fmtWhen(m.starts_at)}</p>
                    <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-[var(--text-primary)]"><Clock className="h-3 w-3" aria-hidden /> in {fmtCountdown(Date.parse(m.starts_at) - now)}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {/* Past */}
      {past.length > 0 && (
        <section aria-label="Past mocks">
          <h2 className="mb-2 text-xs font-black uppercase tracking-widest text-[var(--text-secondary)]">Past mocks</h2>
          <ul className="divide-y divide-[var(--border)] border border-[var(--border)]">
            {past.map((m) => {
              const a = attemptFor(m.id);
              const released = now >= Date.parse(m.results_at);
              const pct = a?.server_score != null && released ? Math.max(0, Math.min(100, (Number(a.server_score) / Number(a.server_max ?? 100)) * 100)) : 0;
              return (
                <li key={m.id} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 bg-[var(--surface)] px-4 py-3 sm:grid-cols-[1fr_180px_auto]">
                  <div className="min-w-0">
                    <p className="font-semibold text-[var(--text-primary)] sm:truncate">{plainTitle(m.title)}</p>
                    <p className="truncate text-xs text-[var(--text-secondary)]">{a?.status === "submitted" ? (released ? `You scored ${a.server_score ?? "-"} / ${a.server_max ?? 100}` : "Submitted. Your score is released with the results") : "You did not attempt this one"}</p>
                  </div>
                  <span className="hidden h-2 bg-[var(--border)] sm:block" aria-hidden>{released && a?.status === "submitted" ? <span className="block h-full bg-[var(--text-primary)]" style={{ width: `${pct}%` }} /> : null}</span>
                  {released ? (
                    <Link href={`/test-centre/mocks/results?id=${m.id}`} className="inline-flex h-9 shrink-0 items-center gap-1.5 border border-[var(--text-primary)] px-3.5 text-sm font-semibold text-[var(--text-primary)]"><BarChart3 className="h-4 w-4" aria-hidden /> Results</Link>
                  ) : (
                    <span className="shrink-0 text-xs font-semibold text-[var(--text-secondary)]">Results {fmtWhen(m.results_at)}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}

/** d / h / m / s tiles; each digit rolls as it changes. */
function CountdownTiles({ ms }: { ms: number }) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const parts: [string, number][] = [["days", Math.floor(s / 86400)], ["hrs", Math.floor((s % 86400) / 3600)], ["min", Math.floor((s % 3600) / 60)], ["sec", s % 60]];
  return (
    <div className="flex gap-2" role="timer" aria-label="Time until the mock starts">
      {parts.map(([label, v]) => (
        <div key={label} className="w-14 border border-[var(--text-primary)] px-1 py-2 text-center sm:w-16">
          <div className="relative h-8 overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span key={v} initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -24, opacity: 0 }} transition={{ duration: 0.3 }}
                className="absolute inset-0 font-num text-2xl font-extrabold text-[var(--text-primary)]">{String(v).padStart(2, "0")}</motion.span>
            </AnimatePresence>
          </div>
          <span className="text-[10px] font-bold uppercase text-[var(--text-secondary)]">{label}</span>
        </div>
      ))}
    </div>
  );
}

/** The mock day in four steps; on the day, the line fills as time passes. Times are IST. */
function DayTimeline({ mock, now }: { mock: Mock | null; now: number }) {
  const start = mock ? Date.parse(mock.starts_at) : null;
  const steps = [
    { icon: DoorOpen, label: "Paper opens", at: start },
    { icon: DoorClosed, label: "Entry closes", at: mock ? entryCloses(mock) : null },
    { icon: Send, label: "Last submissions", at: mock ? Date.parse(mock.ends_at) : null },
    { icon: Trophy, label: "Results & ranks", at: mock ? Date.parse(mock.results_at) : null },
  ];
  const fallback = ["10:00", "10:30", "13:30", "13:45"];
  const onDay = !!start && now >= start - 12 * 3600_000;
  const done = onDay ? steps.filter((st) => st.at !== null && now >= st.at).length : 0;
  const fill = done > 1 ? ((done - 1) / (steps.length - 1)) * 75 : 0;
  return (
    <div className="relative">
      <div className="absolute left-[12.5%] right-[12.5%] top-5 h-0.5 bg-[var(--border)]" />
      <motion.div className="absolute left-[12.5%] top-5 h-0.5 bg-[var(--text-primary)]" initial={{ width: 0 }} animate={{ width: `${fill}%` }} transition={{ duration: 1 }} />
      <ol className="relative grid grid-cols-4 gap-2">
        {steps.map((st) => {
          const reached = onDay && st.at !== null && now >= st.at;
          const Icon = st.icon;
          const i = steps.indexOf(st);
          return (
            <li key={st.label} className="flex flex-col items-center gap-1.5 text-center">
              <span className={`flex h-10 w-10 items-center justify-center border-2 ${reached ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--background)]" : "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-secondary)]"}`}>
                <Icon className="h-4 w-4" aria-hidden />
              </span>
              <span className="font-num text-xs font-extrabold text-[var(--text-primary)] sm:text-sm">{st.at !== null ? fmtClock(st.at) : fallback[i]}</span>
              <span className="text-[10px] leading-tight text-[var(--text-secondary)] sm:text-xs">{st.label}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
