"use client";

/**
 * Drill: short, sharp practice. One row per kind of drill with what it trains, how long a sitting takes and what is waiting
 * for you (due cards). Everything you get wrong goes to Review.
 */
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Code2, Database, Layers, Mic } from "lucide-react";
import { EdHead } from "@/components/ui/editorial";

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
    <div className="ed pb-10">
      <EdHead meta={["Interview Studio · Drill", due ? `${due} flashcards due` : "Nothing due right now"]} line1="Say it again," line2={<><em>until it is automatic.</em></>} sub="Short sittings that make answers automatic. Anything you get wrong is saved to Review, weakest first." />
      {due > 0 && <div className="flex flex-wrap items-center gap-4 border-b-2 border-[var(--e-ink)] px-1 py-4"><span className="ed-mono">Start here</span><Link href="/interview-cards" className="ed-btn green">Clear {due} due flashcards<ArrowRight className="h-4 w-4" aria-hidden /></Link></div>}
      <section aria-label="Drills" className="ed-grid c4">
        {rows.map((r, i) => (
          <Link key={r.href} href={r.href} className="ed-cell">
            <div className="flex items-start justify-between gap-2"><small>{String(i + 1).padStart(2, "0")} · {r.time}</small><r.icon className="h-5 w-5 opacity-70" aria-hidden /></div>
            <div><div className="mid">{r.title}</div><p>{r.text}</p></div>
            <span className="tail">{r.status}<ArrowRight className="h-4 w-4" aria-hidden /></span>
          </Link>
        ))}
      </section>
    </div>
  );
}
