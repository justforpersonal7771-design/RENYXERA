"use client";

/**
 * Today (redesign v4). One screen answering "what do I do next?": date and countdown, the one next step on a black card,
 * readiness against the goal, four numbers, today's plan, and what needs attention. Every figure is the student's own; nothing is invented.
 * The next step is chosen from real state: a paused test, a brand-new account, mistakes waiting, the weakest topic, else a practice session.
 */
import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import { ArrowRight, CalendarClock, Check, Flame } from "lucide-react";
import { istHour, istDateStr } from "@/lib/time/ist";
import { useTargetYear } from "@/store/use-auth-store";
import { useDaysToGate } from "@/lib/goals/use-days-to-gate";
import { useRevisionDue, useDeskLoad } from "@/lib/desk/revision";
import { readinessOf } from "@/components/dashboard/dashboard-hero";
import type { TopicAnalytics } from "@/types/analytics.types";

const noop = () => () => {};
const pct = (c: number, a: number) => (a > 0 ? Math.round((c / a) * 100) : 0);
const dateLabel = () => new Date().toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", weekday: "long", day: "numeric", month: "long" });

type Props = {
  solved: number; accuracy: number; streak: number; studyMs: number; pendingMistakes: number; weakest: TopicAnalytics | null;
  hasActiveSession: boolean; onResume: () => void; loading: boolean; last7: number[];
  /** Any submitted test at all. "0 solved" alone can mean the answers are not unlocked yet, not that this is a new student. */
  hasHistory: boolean;
  /** Answered questions whose answers have not reached this device: the figures leave them out. */
  locked: number;
};

export function TodayView({ solved, accuracy, streak, studyMs, pendingMistakes, weakest, hasActiveSession, onResume, loading, last7, hasHistory, locked }: Props) {
  const unknown = locked > 0 && solved === 0; // nothing can be counted yet, so show a dash rather than a zero
  const year = useTargetYear();
  const days = useDaysToGate();
  const date = useSyncExternalStore(noop, dateLabel, () => "");
  useDeskLoad();
  const rev = useRevisionDue();
  const readiness = readinessOf(solved, accuracy);
  const gap = Math.max(0, 70 - readiness);
  const fresh = !loading && !hasHistory && solved === 0 && !hasActiveSession;
  const hours = Math.round((studyMs / 3_600_000) * 10) / 10;

  const next = useMemo(() => {
    if (hasActiveSession) return { why: "A paused test", title: "Pick your test up where you stopped.", meta: "Your answers and the clock are saved.", label: "Resume the test", onClick: onResume, href: "" };
    if (fresh) return { why: "Start here", title: `Your GATE ${year} starts with one test.`, meta: "20 questions, about 30 minutes. It shows where you stand and builds your plan.", label: "Set your goal and start", href: "#diagnostic", onClick: undefined };
    if (pendingMistakes >= 10) return { why: "Fastest marks", title: `Turn ${pendingMistakes} mistakes into marks.`, meta: "Questions you got wrong are waiting. Fixing them adds marks quickest.", label: `Revise ${Math.min(pendingMistakes, 15)} mistakes`, href: "/revision", onClick: undefined };
    if (weakest) return { why: "Your weakest topic", title: weakest.topic, meta: `${pct(weakest.correct, weakest.attempted)}% right over ${weakest.attempted} answers. A short drill moves this number fastest.`, label: "Practise this topic", href: `/setup?subject=${encodeURIComponent(weakest.subject)}&topic=${encodeURIComponent(weakest.topic)}`, onClick: undefined };
    return { why: "Keep going", title: "Pick a paper, a subject or a topic.", meta: "Short, regular practice beats long, rare sessions.", label: "Start a practice session", href: "/setup", onClick: undefined };
  }, [hasActiveSession, fresh, year, pendingMistakes, weakest, onResume]);

  const steps = [
    { done: false, label: next.title.length > 50 ? next.label : next.title, sub: next.why, href: next.href || "/exam/session", onClick: next.onClick },
    { done: rev.loaded && rev.due === 0, label: rev.due ? `Clear ${rev.due} due ${rev.due === 1 ? "review" : "reviews"}` : "No reviews due", sub: "Spaced revision", href: "/revision" },
    { done: false, label: "Take a timed set", sub: "Test Centre", href: "/test-centre/build" },
  ];
  const metrics = [
    { l: "Due reviews", v: rev.loaded ? String(rev.due) : "–", hot: rev.due > 0 },
    { l: "Solved", v: unknown ? "–" : String(solved) },
    { l: "Study hours", v: String(hours) },
    { l: "Accuracy", v: unknown ? "–" : `${Math.round(accuracy)}%` },
  ];
  const max = Math.max(1, ...last7);

  return (
    <div className="today-root space-y-3">
      <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div>
          <h2 className="font-display text-2xl font-extrabold tracking-[-0.03em] text-[var(--text-primary)]">Today</h2>
          <p className="mt-0.5 text-sm text-[var(--text-muted)]">{date} · IST</p>
        </div>
        {/* Own row on phones, at the chips' full height: the streak arrives late and must not push the screen down when it does. */}
        <div className="flex min-h-12 w-full flex-wrap gap-2 sm:w-auto">
          {days !== null && <span className="today-chip today-count"><CalendarClock className="h-3.5 w-3.5" aria-hidden /><span className="font-num today-count__n">{days}</span> days to GATE {year}</span>}
          {streak > 0 && <span className="today-chip"><Flame className="h-3.5 w-3.5" aria-hidden /><span><span className="font-num">{streak}</span>-day streak</span></span>}
        </div>
      </header>

      <div className="today-top grid grid-cols-[minmax(0,1fr)] gap-3 xl:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <section aria-label="Your next step" className="today-hall">
          {days !== null && <span className="font-num absolute right-6 top-5 text-xs tracking-wide opacity-60">{days} DAYS TO GO</span>}
          <p className="text-sm font-semibold opacity-70">{next.why}</p>
          <h2 className="mt-2 max-w-3xl font-display text-[30px] font-medium leading-[1.1] tracking-[-0.035em] sm:text-[38px]">{next.title}</h2>
          <p className="mt-2 max-w-2xl text-[15px] opacity-70">{next.meta}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {next.onClick ? <button type="button" onClick={next.onClick} className="today-hall__main">{next.label}<ArrowRight className="h-4 w-4" aria-hidden /></button>
              : <Link href={next.href} className="today-hall__main">{next.label}<ArrowRight className="h-4 w-4" aria-hidden /></Link>}
            <Link href="/revision" className="today-hall__ghost">5-minute review</Link>
          </div>
        </section>

        <section aria-label="Readiness" className="today-sheet flex flex-col justify-between p-5 sm:p-6">
          <div>
            <p className="text-sm font-semibold text-[var(--text-muted)]">Readiness, out of 100</p>
            <p className="mt-1 flex items-baseline gap-2"><span className="font-num text-[56px] font-medium leading-none">{loading || unknown ? "–" : readiness}</span>{!loading && <span className="text-sm font-semibold text-[var(--text-secondary)]">{locked > 0 ? `${locked} answers still to load` : gap > 0 ? `${gap} to the goal of 70` : "above the goal of 70"}</span>}</p>
          </div>
          <div className="mt-6">
            <div className="flex gap-[3px]" role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={readiness} aria-label={`Readiness ${readiness} out of 100, goal 70`}>
              {Array.from({ length: 20 }, (_, i) => <i key={i} className={`h-[22px] flex-1 rounded-[3px] ${i < Math.round(readiness / 5) ? "bg-[var(--rx-blue)]" : "bg-[var(--surface-secondary)]"} ${i === 13 ? "outline outline-2 -outline-offset-2 outline-[var(--rx-blue-ink)]" : ""}`} />)}
            </div>
            <p className="mt-2 flex justify-between text-xs text-[var(--text-muted)]"><span>0</span><span>Goal 70</span><span>100</span></p>
          </div>
        </section>
      </div>

      <section aria-label="Your numbers" className="today-sheet grid grid-cols-2 sm:grid-cols-4">
        {metrics.map((m, i) => (
          <div key={m.l} className={`px-5 py-4 ${i ? "sm:border-l border-[var(--border)]" : ""} ${i >= 2 ? "border-t border-[var(--border)] sm:border-t-0" : ""} ${i === 1 || i === 3 ? "border-l border-[var(--border)] sm:border-l" : ""}`}>
            <p className="text-sm font-semibold text-[var(--text-muted)]">{m.l}</p>
            <p className={`font-num mt-1 text-[26px] font-medium leading-none ${m.hot ? "text-[var(--rx-blue-ink)]" : ""}`}>{loading ? "–" : m.v}</p>
          </div>
        ))}
      </section>

      <div className="today-bottom grid grid-cols-[minmax(0,1fr)] gap-3 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <section aria-label="Today's plan" className="today-sheet">
          <div className="flex items-baseline justify-between px-5 pb-2 pt-4"><h2 className="font-display text-[17px] font-medium tracking-[-0.02em]">Today in three steps</h2><span className="text-sm text-[var(--text-muted)]">{steps.filter((s) => s.done).length} of 3 done</span></div>
          <ol>
            {steps.map((s, i) => {
              const inner = (<>
                <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-md border-[1.5px] ${s.done ? "border-[var(--success)] bg-[var(--success)] text-white" : "border-[var(--border-strong)] text-[var(--text-muted)]"}`}>{s.done ? <Check className="h-3.5 w-3.5" aria-label="Done" /> : <span className="font-num text-xs">{i + 1}</span>}</span>
                <span className="min-w-0 flex-1"><span className={`block truncate text-[15px] font-semibold ${s.done ? "text-[var(--text-muted)] line-through" : ""}`}>{s.label}</span><span className="block text-sm text-[var(--text-muted)]">{s.sub}</span></span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden />
              </>);
              return <li key={i} className="border-t border-[var(--border)]">{s.onClick ? <button type="button" onClick={s.onClick} className="today-row w-full text-left">{inner}</button> : <Link href={s.href} className="today-row">{inner}</Link>}</li>;
            })}
          </ol>
        </section>

        <section aria-label="This week" className="today-sheet p-5">
          <div className="flex items-baseline justify-between"><h2 className="font-display text-[17px] font-medium tracking-[-0.02em]">This week</h2><span className="text-sm text-[var(--text-muted)]">questions a day</span></div>
          <div className="mt-4 flex h-24 items-end gap-2" role="img" aria-label={`Questions solved in the last seven days: ${last7.join(", ")}`}>
            {last7.map((n, i) => <div key={i} className="flex flex-1 flex-col items-center gap-1"><div className="w-full rounded-[4px] bg-[var(--rx-blue)]" style={{ height: `${n ? Math.max(6, (n / max) * 100) : 3}%`, opacity: n ? 1 : 0.15 }} /></div>)}
          </div>
          <div className="mt-1.5 flex gap-2 text-xs text-[var(--text-muted)]">{last7.map((_, i) => <span key={i} className="flex-1 text-center">{["M", "T", "W", "T", "F", "S", "S"][(new Date(Date.now() - (6 - i) * 86_400_000).getDay() + 6) % 7]}</span>)}</div>
          <p className="font-num mt-3 text-sm text-[var(--text-secondary)]">{last7.reduce((a, b) => a + b, 0)} solved in 7 days · {istDateStr()}</p>
        </section>
      </div>
    </div>
  );
}
