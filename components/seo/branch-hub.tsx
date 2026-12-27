"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { BRANCHES, type BranchCode } from "@/lib/branches";
import { getCurrentBranch } from "@/lib/branch/current";

/**
 * Picker page for any branch-aware resource. Arriving from inside the app (the Tools dock) it opens straight on
 * the learner's own branch; a first-time or search visitor sees the list, with their own paper first.
 */
export function BranchHub({ kicker, title, lead, hrefFor }: { kicker: string; title: string; lead: string; hrefFor: (code: BranchCode) => string }) {
  const router = useRouter();
  const mine = getCurrentBranch();
  useEffect(() => {
    const internal = document.referrer && new URL(document.referrer).origin === window.location.origin;
    if (internal) router.replace(hrefFor(mine));
  }, [mine, router, hrefFor]);

  const live = BRANCHES.filter((b) => b.live).sort((a, b) => (a.code === mine ? -1 : b.code === mine ? 1 : 0));
  return (
    <div className="w-full space-y-6">
      <header className="w-full">
        <p className="text-xs font-black tracking-normal text-[#0f6b4a] dark:text-[#4af5bf]">{kicker}</p>
        <h1 className="mt-1.5 text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">{title}</h1>
        <p className="mt-2 max-w-4xl text-[var(--text-secondary)] leading-relaxed">{lead}</p>
      </header>
      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {live.map((b) => (
          <li key={b.code}>
            <Link href={hrefFor(b.code)} className={`group flex h-full items-center justify-between gap-3 border p-4 transition lg:min-h-[180px] lg:flex-col lg:items-stretch lg:p-6 hover:-translate-y-0.5 ${b.code === mine ? "border-[#0f6b4a]/50 bg-[#0f6b4a]/5" : "border-[var(--border)] bg-[var(--surface)]"}`}>
              <span aria-hidden className="hidden font-display text-6xl font-extrabold leading-none tracking-[-0.04em] text-[var(--text-primary)] lg:block">{b.paper}</span>
              <span className="min-w-0 lg:mt-auto">
                <span className="block text-xs font-black tracking-normal text-[var(--text-muted)]">GATE {b.paper}{b.code === mine ? " · your branch" : ""}</span>
                <span className="block font-extrabold text-[var(--text-primary)]">{b.name}</span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 lg:self-end text-[#0f6b4a] transition-transform group-hover:translate-x-0.5" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
