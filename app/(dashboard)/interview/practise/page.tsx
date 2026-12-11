"use client";

/**
 * Drill: short, sharp practice. One row per kind of drill with what it trains, how long a sitting takes and what is waiting
 * for you (due cards). Everything you get wrong goes to Review.
 */
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Code2, Database, Layers, Mic } from "lucide-react";

const SR_KEY = "renyxera_interview_sr";
const dueNow = () => { try { const sr = JSON.parse(localStorage.getItem(SR_KEY) ?? "{}") as Record<string, { due: number }>; const now = Date.now(); return Object.values(sr).filter((x) => x.due <= now).length; } catch { return 0; } };

export default function DrillPage() {
  const [due, setDue] = useState(0);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- reads the due-card count from this device after mount
  useEffect(() => { setDue(dueNow()); }, []);
  const rows = [
    { href: "/interview-cards", icon: Layers, title: "Flashcards", text: "Terms, interview questions and self-checks, shown again just before you would forget them.", time: "5 to 10 min", status: due ? `${due} due now` : "Nothing due", hot: due > 0 },
    { href: "/interview/lab", icon: Code2, title: "Code lab", text: "Write and run C#, C++, Python, JavaScript and TypeScript. Load the books' labs and check your output.", time: "10 to 20 min", status: "Open", hot: false },
    { href: "/interview/sql", icon: Database, title: "SQL", text: "Ten checked exercises on joins, NULLs, grouping, window functions and CTEs, with the SQL Server way shown.", time: "15 min", status: "10 exercises", hot: false },
    { href: "/interview/tutor?mode=mock", icon: Mic, title: "Say it out loud", text: "One question in the Mock Room: answer as you would to a panel and get a scorecard.", time: "3 min", status: "Mock Room", hot: false },
  ];
  return (
    <div className="space-y-3">
      <section className="ivs-sheet px-5 py-5 sm:px-7">
        <h1 className="text-[26px] font-semibold leading-tight tracking-[-0.018em]">Drill</h1>
        <p className="mt-1 max-w-3xl text-[15px] text-[var(--iv-ink-2)]">Short sittings that make answers automatic. Anything you get wrong is saved to Review, weakest first.</p>
        {due > 0 && <Link href="/interview-cards" className="btn-main mt-4 !h-11">Clear {due} due flashcards<ArrowRight className="h-4 w-4" aria-hidden /></Link>}
      </section>
      <section className="ivs-sheet" aria-label="Drills">
        <div className="hidden grid-cols-[2.5rem_minmax(0,1fr)_7rem_8rem_1rem] gap-x-4 px-5 py-2 text-xs font-medium text-[var(--iv-ink-3)] sm:grid"><span /><span>Drill</span><span>A sitting</span><span>Waiting</span><span /></div>
        <ul>{rows.map((r) => (
          <li key={r.href} className="border-t border-[var(--iv-rule)] first:border-t-0 sm:first:border-t">
            <Link href={r.href} className="ivs-row grid grid-cols-[2.5rem_minmax(0,1fr)_1rem] items-center gap-x-4 gap-y-1 px-5 py-4 sm:grid-cols-[2.5rem_minmax(0,1fr)_7rem_8rem_1rem]">
              <span className="grid h-10 w-10 place-items-center rounded-[10px] bg-[var(--iv-well)]"><r.icon className="h-[18px] w-[18px]" aria-hidden /></span>
              <span className="min-w-0"><span className="block text-[15px] font-semibold">{r.title}</span><span className="block text-sm text-[var(--iv-ink-2)]">{r.text}</span><span className="mt-1 block text-xs text-[var(--iv-ink-3)] sm:hidden">{r.time} · {r.status}</span></span>
              <span className="iv-num hidden text-[13px] text-[var(--iv-ink-2)] sm:block">{r.time}</span>
              <span className={`hidden text-[13px] sm:block ${r.hot ? "font-semibold text-[var(--iv-caution)]" : "text-[var(--iv-ink-2)]"}`}>{r.status}</span>
              <ArrowRight className="h-4 w-4 text-[var(--iv-ink-3)]" aria-hidden />
            </Link>
          </li>
        ))}</ul>
      </section>
    </div>
  );
}
