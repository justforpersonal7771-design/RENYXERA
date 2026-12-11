"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { BookOpenText, ChartNoAxesColumn, ClipboardCheck, Dumbbell, House, Mic, Moon, NotebookPen, type LucideIcon } from "lucide-react";

/**
 * Interview Studio shell. Its own world, not Study's: a left sidebar of seven places named by what you do
 * (Today, Library, Drill, Mock Room, Stories, Review, Last night). Inside a lesson the sidebar folds to an icon rail
 * so the reader keeps the width. On phones it becomes a scroll strip. Design notes: docs/design/INTERVIEW-STUDIO-V3.md.
 */
type Place = { id: string; label: string; hint: string; href: string; icon: LucideIcon; match: (p: string) => boolean };
const PLACES: Place[] = [
  { id: "today", label: "Today", hint: "Your plan and next step", href: "/interview", icon: House, match: (p) => p === "/interview" },
  { id: "library", label: "Library", hint: "Lessons by role", href: "/interview/learn", icon: BookOpenText, match: (p) => p.startsWith("/interview/learn") || p.startsWith("/interview/read") },
  { id: "drill", label: "Drill", hint: "Cards, code, SQL", href: "/interview/practise", icon: Dumbbell, match: (p) => p.startsWith("/interview/practise") || p.startsWith("/interview-cards") || p.startsWith("/interview/lab") || p.startsWith("/interview/sql") },
  { id: "mock", label: "Mock Room", hint: "Rounds with a scorecard", href: "/interview/tutor?mode=mock", icon: Mic, match: (p) => p.startsWith("/interview/tutor") },
  { id: "stories", label: "Stories", hint: "STAR, intro, questions to ask", href: "/interview/kit", icon: NotebookPen, match: (p) => p.startsWith("/interview/kit") },
  { id: "review", label: "Review", hint: "Mistakes and notebook", href: "/interview/progress", icon: ChartNoAxesColumn, match: (p) => p.startsWith("/interview/progress") || p.startsWith("/interview/notes") },
  { id: "night", label: "Last night", hint: "The revision pack", href: "/interview/last-moments", icon: Moon, match: (p) => p.startsWith("/interview/last-moments") },
];

function Shell({ children }: { children: ReactNode }) {
  const path = usePathname() ?? "";
  const q = useSearchParams();
  const reading = path.startsWith("/interview/read") && !!q.get("doc");
  const cur = PLACES.find((r) => r.id !== "today" && r.match(path)) ?? PLACES[0];
  return (
    <div className={`w-full pb-8 lg:grid lg:items-start lg:gap-5 ${reading ? "lg:grid-cols-[3.5rem_minmax(0,1fr)]" : "lg:grid-cols-[14.5rem_minmax(0,1fr)]"}`}>
      <nav aria-label="Interview Studio" style={{ top: "var(--sticky-top, 0px)" }} className="iv-sticky z-30 mb-3 lg:sticky lg:mb-0">
        {/* phones and tablets: a scroll strip */}
        <ul className="-mx-1 flex gap-1 overflow-x-auto rounded-2xl bg-[var(--surface)] p-1 lg:hidden">
          {PLACES.map((r) => { const on = r.id === cur.id; return (
            <li key={r.id} className="shrink-0"><Link href={r.href} aria-current={on ? "page" : undefined} className={`flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-sm font-bold ${on ? "bg-[var(--ink)] text-[var(--background)]" : "text-[var(--text-secondary)]"}`}><r.icon className="h-4 w-4" aria-hidden />{r.label}</Link></li>); })}
        </ul>
        {/* desktop: the studio sidebar, or an icon rail while reading */}
        <div className="hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-2 lg:block">
          {!reading && <p className="px-3 pb-2 pt-3 font-display text-lg font-extrabold leading-tight text-[var(--text-primary)]">Interview Studio<span className="block text-xs font-semibold text-[var(--text-secondary)]">Prepare, perform, review</span></p>}
          <ul className="space-y-0.5">
            {PLACES.map((r) => { const on = r.id === cur.id; return (
              <li key={r.id}>
                <Link href={r.href} title={reading ? r.label : undefined} aria-label={r.label} aria-current={on ? "page" : undefined} className={`flex items-center gap-3 rounded-2xl ${reading ? "justify-center p-2.5" : "px-3 py-2.5"} ${on ? "bg-[var(--ink)] text-[var(--background)]" : "text-[var(--text-primary)] hover:bg-[var(--surface-secondary)]"}`}>
                  <r.icon className="h-[18px] w-[18px] shrink-0" aria-hidden />
                  {!reading && <span className="min-w-0"><span className="block text-sm font-extrabold leading-tight">{r.label}</span><span className={`block truncate text-[11px] ${on ? "opacity-75" : "text-[var(--text-secondary)]"}`}>{r.hint}</span></span>}
                </Link>
              </li>); })}
          </ul>
          {!reading && <Link href="/interview/tutor?mode=mock" className="btn-main mt-2 w-full justify-center !h-10 text-sm"><ClipboardCheck className="h-4 w-4" aria-hidden />Start a mock</Link>}
        </div>
      </nav>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export function IvShell({ children }: { children: ReactNode }) { return <Suspense fallback={<div className="w-full">{children}</div>}><Shell>{children}</Shell></Suspense>; }
