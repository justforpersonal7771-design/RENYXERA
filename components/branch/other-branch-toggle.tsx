"use client";

import { useMemo } from "react";
import { Globe2 } from "lucide-react";
import { QuestionRepository } from "@/lib/repository/question-repository";
import { BRANCHES } from "@/lib/branches";
import { useDataStore } from "@/store/use-data-store";
import { useOtherBranchStore } from "@/store/use-other-branch-store";

/**
 * Switch: "Include questions from other branches' papers". It sits in every screen that lists or builds from questions, and changes the
 * one setting the whole app reads. Hidden when there is nothing to include.
 */
export function OtherBranchToggle({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  const include = useOtherBranchStore((s) => s.include);
  const set = useOtherBranchStore((s) => s.set);
  const ready = useDataStore((s) => s.isInitialized);
  const sum = useMemo(() => (ready ? QuestionRepository.getOtherBranchSummary() : { total: 0, byBranch: {} as Record<string, number> }), [ready]);
  if (!sum.total) return null;
  const detail = Object.entries(sum.byBranch).sort((a, b) => b[1] - a[1]).map(([c, n]) => `${BRANCHES.find((b) => b.code === c)?.code ?? c} ${n}`).join(" · ");
  return (
    <label className={`inline-flex cursor-pointer items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] px-3 py-2 text-sm ${className}`} title={`Familiar maths and aptitude questions asked in other branches' papers: ${detail}`}>
      <Globe2 className="h-4 w-4 shrink-0 text-amber-700 dark:text-amber-300" aria-hidden />
      <span className="min-w-0">
        <span className="block font-bold text-[var(--text-primary)]">Other branches&apos; questions <span className="font-num text-[var(--text-secondary)]">+{sum.total}</span></span>
        {!compact && <span className="block text-xs text-[var(--text-secondary)]">Same topics you study, asked in {detail ? "other papers" : "other papers"}</span>}
      </span>
      <input type="checkbox" role="switch" checked={include} onChange={(e) => set(e.target.checked)} aria-label="Include questions from other branches' papers" className="ml-auto h-5 w-9 shrink-0 cursor-pointer appearance-none rounded-full bg-[var(--border)] transition-colors checked:bg-emerald-600 relative before:absolute before:left-0.5 before:top-0.5 before:h-4 before:w-4 before:rounded-full before:bg-white before:transition-transform checked:before:translate-x-4" />
    </label>
  );
}
