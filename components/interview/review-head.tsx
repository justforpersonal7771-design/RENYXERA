"use client";

/** Header shared by the two Review views: the fix list (/interview/progress) and the notebook (/interview/notes). */
import Link from "next/link";
import type { ReactNode } from "react";

export function ReviewHead({ on, summary, mistakes, notes, tools }: { on: "fix" | "notes"; summary: ReactNode; mistakes?: number; notes?: number; tools?: ReactNode }) {
  return (
    <section className="ivs-sheet overflow-hidden" aria-label="Review">
      <div className="px-5 pb-4 pt-5 sm:px-7">
        <h1 className="text-[26px] font-semibold leading-tight tracking-[-0.018em]">Review</h1>
        <p className="mt-1 max-w-3xl text-[15px] text-[var(--iv-ink-2)]">{summary}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2 border-t border-[var(--iv-rule)] bg-[var(--iv-rail)] px-4 py-2.5 sm:px-6">
        <nav className="ivs-seg inline-flex" aria-label="Review views">
          <Link href="/interview/progress" aria-current={on === "fix" ? "page" : undefined}>Fix list{mistakes != null ? <span className="iv-num ml-1.5 text-[var(--iv-ink-3)]">{mistakes}</span> : null}</Link>
          <Link href="/interview/notes" aria-current={on === "notes" ? "page" : undefined}>Notebook{notes != null ? <span className="iv-num ml-1.5 text-[var(--iv-ink-3)]">{notes}</span> : null}</Link>
        </nav>
        {tools && <div className="ml-auto flex flex-wrap items-center gap-2">{tools}</div>}
      </div>
    </section>
  );
}
