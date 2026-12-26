"use client";

/**
 * Test Centre hub. Top: today's mission (with your four numbers inside it) beside the upcoming mock and the next scheduled mocks.
 * Below: the doors, with Build a test as the one big tile on the left and the others on the right. Sources (GATE PYQs, Forge,
 * Spark, Blend) are chosen inside Build a test, so they are not repeated here.
 */
import Link from "next/link";
import { useEffect, useState } from "react";
import { CountUp } from "@/components/ui/count-up";
import { EdHead, EdEyebrow } from "@/components/ui/editorial";
import { useStudyStore } from "@/store/use-study-store";
import { IDBManager } from "@/lib/repository/storage/idb-manager";
import { KIND_LABEL, summarizeSession, type Attempt } from "@/features/test-centre/model";
import { TEST_CENTRE } from "@/lib/test-centre/brand";
import dynamic from "next/dynamic";

// Below the fold: loaded after the first paint, so the doors and today's mission appear first.
const StudyLoopCard = dynamic(() => import("@/components/study/study-loop").then((m) => m.StudyLoopCard), { ssr: false, loading: () => <div className="min-h-[220px]" aria-hidden /> });
const PlanUpsellCard = dynamic(() => import("@/components/ui/premium-card").then((m) => m.PlanUpsellCard), { ssr: false, loading: () => <div className="min-h-[220px]" aria-hidden /> });
const StudyBuyCard = dynamic(() => import("@/components/ui/premium-card").then((m) => m.StudyBuyCard), { ssr: false, loading: () => <div className="min-h-[220px]" aria-hidden /> });
import { useAnalyticsStore } from "@/store/use-analytics-store";
import { Loading } from "@/components/ui/states";

export default function TestCentrePage() {
  const { mistakes, loadStudyData } = useStudyStore();
  const { dashboardMetrics, loadAnalytics } = useAnalyticsStore();
  // The analytics pass reads every attempt and writes a daily snapshot, and only feeds the card below the fold: run it when the browser is idle.
  useEffect(() => {
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    if (w.requestIdleCallback) { const id = w.requestIdleCallback(() => { void loadAnalytics(); }, { timeout: 2500 }); return () => w.cancelIdleCallback?.(id); }
    const t = setTimeout(() => { void loadAnalytics(); }, 600); return () => clearTimeout(t);
  }, [loadAnalytics]);
  const [attempts, setAttempts] = useState<Attempt[] | null>(null);
  const [nowMs, setNowMs] = useState(0);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- the clock is read once after mount, never during render
  useEffect(() => setNowMs(Date.now()), []);
  useEffect(() => { void loadStudyData(); }, [loadStudyData]);
  useEffect(() => {
    let alive = true;
    void IDBManager.getAllExamSessions().then((r) => { if (alive) setAttempts(r.map((x) => summarizeSession(x.sessionData as never)).filter((a) => a.submitted).sort((a, b) => b.startedAt.localeCompare(a.startedAt))); });
    return () => { alive = false; };
  }, []);

  const open = mistakes.filter((m) => !m.mastered).length;
  const taken = attempts?.length ?? 0;
  const last = attempts?.[0];
  const lastPct = last && last.marks != null && last.maxMarks ? Math.round((last.marks / last.maxMarks) * 100) : null;

  // The mission: three steps in order. The first one not done is highlighted; the first is "revise" when mistakes are waiting.
  const steps = [
    { n: 1, label: open ? `Revise ${Math.min(open, 10)} mistakes` : "Revise (nothing waiting)", href: "/revision", done: open === 0 },
    { n: 2, label: "Take a timed test", href: "/test-centre/build", done: taken > 0 && !!last && nowMs - Date.parse(last.startedAt) < 86400000 },
    { n: 3, label: "Check your results", href: "/test-centre/history", done: false },
  ];
  const current = steps.findIndex((s) => !s.done);
  const stats: { v: number | null; suffix?: string; l: string; t: string }[] = [
    { v: open, l: "mistakes waiting", t: "rose" }, { v: taken, l: "tests taken", t: "peri" },
    { v: lastPct, suffix: "%", l: "last test score", t: "butter" }, { v: attempts ? attempts.filter((a) => a.kind === "mock").length : 0, l: "mocks taken", t: "sky" },
  ];

  const when = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "2-digit", month: "short", timeZone: "Asia/Kolkata" }).toUpperCase();
  const go = steps[Math.max(current, 0)];
  const doors = [
    { n: "01", h: "Build a test", p: "Pick the source, the type and the scope. Any topic, any length, timed like the real exam.", href: "/test-centre/build", t: "Build" },
    { n: "02", h: "Mocks", p: "Full-length papers in the real exam hall, on the real clock.", href: "/test-centre/mocks", t: "Open" },
  ];
  return (
    <div className="ed">
      <EdHead meta={[TEST_CENTRE, "Build a test · sit a mock · see your results"]} line1="Sit the paper." line2={<>Know <em>where you stand.</em></>} />
      <section className="ed-hub" aria-label="Today's mission">
        <div className="ed-dark">
          <span className="lbl">Today&apos;s mission</span>
          <h2>{current === 0 && open ? `Clear ${Math.min(open, 10)} mistakes first` : current === 1 ? "Now take a timed test" : "See how you did"}</h2>
          <ol className="ed-steps" aria-label="Mission steps">
            {steps.map((st, i) => (
              <li key={st.n}><Link href={st.href} aria-current={i === current ? "step" : undefined}>{st.done ? "✓" : st.n} {st.label}</Link></li>
            ))}
          </ol>
          <div className="ed-counts" aria-label="Your numbers">
            {stats.map((x) => (<div key={x.l}><b>{x.v == null ? "-" : <><CountUp value={x.v} />{x.suffix}</>}</b><small>{x.l}</small></div>))}
          </div>
          <Link href={go.href} className="ed-btn"><span>Start step {go.n}</span><span aria-hidden>→</span></Link>
        </div>
        <div className="ed-side" style={{ gridTemplateRows: "1fr 1fr" }}>
          {doors.map((d) => (
            <Link key={d.n} href={d.href} className="ed-cell" data-cur><small>{d.n}</small><div><div className="mid">{d.h}</div><p>{d.p}</p></div><span className="tail">{d.t} →</span></Link>
          ))}
        </div>
      </section>

      {/* Your record on the left, where you stopped studying on the right */}
      <div className="grid gap-x-6 gap-y-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className="min-w-0">
        <EdEyebrow a="(01) Recent attempts" b={<Link href="/test-centre/history">See all →</Link>} />
        <div className="ed-pad">
          {attempts == null ? <Loading label="Loading your attempts" rows={3} /> : attempts.length === 0 ? <p className="ed-sub">No attempts yet. Build your first test to see it here.</p> : (
            <table className="ed-table"><tbody>
              {attempts.slice(0, 6).map((at) => (
                <tr key={at.id}><td><Link href="/test-centre/history">{KIND_LABEL[at.kind]} · {at.answered}/{at.total} answered</Link></td><td>{when(at.startedAt)}</td><td>{at.marks != null && at.maxMarks ? `${at.marks} / ${at.maxMarks}` : "-"}</td></tr>
              ))}
            </tbody></table>
          )}
        </div>
        </div>
        <div className="order-first min-w-0 lg:order-none lg:pt-4"><StudyLoopCard tight subjects={dashboardMetrics?.subjectPerformance ?? []} /></div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <PlanUpsellCard className="min-w-0 !flex-col !items-stretch !justify-between" /><StudyBuyCard className="min-w-0 !flex-col !items-stretch !justify-between" />
      </div>
    </div>
  );
}
