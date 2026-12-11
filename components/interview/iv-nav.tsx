"use client";

import "./studio.css";
import Link from "next/link";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { BookOpenText, ChartNoAxesColumn, Dumbbell, House, Mic, Moon, NotebookPen, type LucideIcon } from "lucide-react";
import { useIvDate, ivDateLabel } from "@/lib/interview/date";

const plexSans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-plex-sans", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex-mono", display: "swap" });

/**
 * Interview Studio shell: its own world (components/interview/studio.css), not Study's.
 * Seven places named by what you do. Desktop: a quiet rail with the countdown on top; inside a lesson it folds to icons
 * so the reader keeps the width. Phones: a segmented strip. Design notes: docs/design/INTERVIEW-STUDIO-V3.md.
 */
type Place = { id: string; label: string; href: string; icon: LucideIcon; match: (p: string) => boolean };
const PLACES: Place[] = [
  { id: "today", label: "Today", href: "/interview", icon: House, match: (p) => p === "/interview" },
  { id: "library", label: "Library", href: "/interview/read", icon: BookOpenText, match: (p) => p.startsWith("/interview/learn") || p.startsWith("/interview/read") },
  { id: "drill", label: "Drill", href: "/interview/practise", icon: Dumbbell, match: (p) => p.startsWith("/interview/practise") || p.startsWith("/interview-cards") || p.startsWith("/interview/lab") || p.startsWith("/interview/sql") },
  { id: "mock", label: "Mock Room", href: "/interview/tutor?mode=mock", icon: Mic, match: (p) => p.startsWith("/interview/tutor") },
  { id: "stories", label: "Stories", href: "/interview/kit", icon: NotebookPen, match: (p) => p.startsWith("/interview/kit") },
  { id: "review", label: "Review", href: "/interview/progress", icon: ChartNoAxesColumn, match: (p) => p.startsWith("/interview/progress") || p.startsWith("/interview/notes") },
  { id: "night", label: "Last night", href: "/interview/last-moments", icon: Moon, match: (p) => p.startsWith("/interview/last-moments") },
];

function Countdown() {
  const { date, days } = useIvDate();
  if (!date || days == null || days < 0) return <Link href="/interview#date" className="block rounded-[10px] border border-dashed border-[var(--iv-rule-strong)] px-3 py-2.5 text-[13px] text-[var(--iv-ink-2)] hover:bg-[var(--iv-well)]">Set your interview date</Link>;
  return (
    <Link href="/interview#date" className="block rounded-[10px] bg-[var(--iv-well)] px-3 py-2.5" aria-label={`${days} days to your interview on ${ivDateLabel(date)}`}>
      <span className="flex items-baseline gap-1.5"><span className="iv-num text-[26px] font-semibold leading-none text-[var(--iv-ink)]">{days}</span><span className="text-[13px] font-medium text-[var(--iv-ink-2)]">{days === 1 ? "day left" : "days left"}</span></span>
      <span className="mt-1 block text-xs text-[var(--iv-ink-3)]">Interview {ivDateLabel(date)}</span>
    </Link>
  );
}

function Shell({ children }: { children: ReactNode }) {
  const path = usePathname() ?? "";
  const q = useSearchParams();
  const reading = path.startsWith("/interview/read") && !!q.get("doc");
  const cur = PLACES.find((r) => r.id !== "today" && r.match(path)) ?? PLACES[0];
  return (
    <div className={`iv-studio ${plexSans.variable} ${plexMono.variable} mb-6 w-full p-2 sm:p-3 lg:grid lg:items-start lg:gap-3 ${reading ? "lg:grid-cols-[3.25rem_minmax(0,1fr)]" : "lg:grid-cols-[13.5rem_minmax(0,1fr)]"}`}>
      <nav aria-label="Interview Studio" style={{ top: "var(--sticky-top, 0px)" }} className="z-30 mb-3 lg:sticky lg:mb-0">
        <ul className="ivs-seg flex w-full overflow-x-auto lg:hidden">
          {PLACES.map((r) => (
            <li key={r.id} className="shrink-0"><Link href={r.href} aria-current={r.id === cur.id ? "page" : undefined} className="flex items-center gap-1.5"><r.icon className="h-4 w-4" aria-hidden />{r.label}</Link></li>
          ))}
        </ul>
        <div className={`hidden lg:flex lg:flex-col ${reading ? "items-center gap-1 py-1" : "gap-3 p-1.5"}`}>
          {!reading && (
            <div className="px-1.5 pt-1.5">
              <p className="text-[15px] font-semibold tracking-[-0.01em] text-[var(--iv-ink)]">Interview Studio</p>
              <p className="text-xs text-[var(--iv-ink-3)]">Prepare, perform, review</p>
            </div>
          )}
          {!reading && <Countdown />}
          <ul className={reading ? "space-y-1" : "space-y-0.5"}>
            {PLACES.map((r) => (
              <li key={r.id}>
                <Link href={r.href} aria-current={r.id === cur.id ? "page" : undefined} aria-label={reading ? r.label : undefined} title={reading ? r.label : undefined} className={`ivs-rail-link ${reading ? "!p-2.5" : ""}`}>
                  <r.icon className="h-[17px] w-[17px] shrink-0" aria-hidden />{!reading && r.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export function IvShell({ children }: { children: ReactNode }) { return <Suspense fallback={<div className="w-full">{children}</div>}><Shell>{children}</Shell></Suspense>; }
