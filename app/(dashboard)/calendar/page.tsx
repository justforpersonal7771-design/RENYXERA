"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo } from "react";
import { EdHead } from "@/components/ui/editorial";
import { PlanManager, TelegramStatusChip } from "@/components/planner/plan-manager";
import { PlanInsights } from "@/components/planner/plan-insights";
import { useCalendarStore } from "@/store/use-calendar-store";
import { useDaysToGate } from "@/lib/goals/use-days-to-gate";
import { useTargetYear } from "@/store/use-auth-store";
import { toLocalDateStr } from "@/lib/utils";

const StudyPlanner = dynamic(() => import("@/components/dashboard/study-planner").then(m => m.StudyPlanner), {
  ssr: false,
  loading: () => <div className="skeleton-shimmer h-[700px]" />
});

/** One number, big, with a small label under it (Swiss poster style). */
function Fig({ n, label, hint }: { n: string | number; label: string; hint?: string }) {
  return (
    <div className="border-l-2 border-[var(--rx-ink)] pl-2.5 sm:pl-4">
      <p className="font-num text-[clamp(30px,4vw,48px)] font-black leading-none tracking-tight text-[var(--rx-ink)]">{n}</p>
      <p className="mt-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[.08em] sm:tracking-[.14em] text-[var(--text-secondary)]">{label}</p>
      {hint ? <p className="mt-0.5 hidden text-xs sm:block text-[var(--text-muted)]">{hint}</p> : null}
    </div>
  );
}

/**
 * Planner. Order of the page, top to bottom: a headline with three numbers (days to your paper, today's blocks, this week), the calendar with its
 * day list, then "Your plans" (the automatic plans and day changes). The calendar comes first because it is what people open this screen for.
 */
export default function CalendarPage() {
  const { events, loadEvents } = useCalendarStore();
  const days = useDaysToGate();
  const year = useTargetYear();
  useEffect(() => { void loadEvents(); }, [loadEvents]);

  const { todayTotal, todayDone, weekLeft } = useMemo(() => {
    const t = toLocalDateStr();
    const end = new Date(t + "T00:00:00"); end.setDate(end.getDate() + 7);
    const e7 = toLocalDateStr(end);
    const today = events.filter((e) => e.date === t);
    return { todayTotal: today.length, todayDone: today.filter((e) => e.completed).length, weekLeft: events.filter((e) => e.date >= t && e.date < e7 && !e.completed).length };
  }, [events]);

  return (
    <div className="w-full space-y-8 pb-8">
      <EdHead compact meta={["Planner", `GATE ${year}`]} line1="Plan the day." line2={<><em>Then keep it.</em></>} />

      <div className="grid grid-cols-3 gap-x-3 gap-y-4 sm:grid-cols-4 sm:gap-x-6 sm:gap-y-5 sm:items-end">
        <Fig n={days ?? "–"} label="Days to your paper" hint={year === 2027 ? "IIT Madras schedule, tentative" : "Your branch's paper day"} />
        <Fig n={todayTotal === 0 ? "0" : `${todayDone}/${todayTotal}`} label="Blocks today" hint={todayTotal === 0 ? "Nothing planned yet" : todayDone === todayTotal ? "All done" : "Done so far"} />
        <Fig n={weekLeft} label="Left this week" hint="Next 7 days" />
        <div className="col-span-3 sm:col-span-1 sm:justify-self-end"><TelegramStatusChip /></div>
      </div>

      <StudyPlanner />

      <section aria-labelledby="plans-h" className="space-y-4">
        <div className="flex items-baseline justify-between gap-3 border-t-2 border-[var(--rx-ink)] pt-3">
          <h2 id="plans-h" className="text-[11px] font-bold uppercase tracking-[.16em] text-[var(--rx-ink)]">Your plans</h2>
          <span className="text-xs text-[var(--text-muted)]">Automatic plans, changed days</span>
        </div>
        <PlanManager />
        <PlanInsights />
      </section>
    </div>
  );
}
