"use client";

import { useEffect, type RefObject } from "react";
import { PaperChip } from "@/components/branch/paper-chip";
import { foreignBranch } from "@/lib/branch/other-branch";
import { getCurrentBranch } from "@/lib/branch/current";

interface Meta {
  question_id?: string;
  question_type: string;
  marks: number;
  difficulty?: string | number;
  section?: string;
  subject?: string;
  topic?: string;
  year?: string;
  year_shift?: string;
  /** Paper code (CS, EC…) when the question comes from another branch's paper (shared aptitude and maths). */
  origin_branch?: string;
  asked_in?: string[];
}

/** "GATE 2024 · FN" for the branch's own papers, "GATE 2024 · EC" for a shared question from another paper. */
function pyqTag(q: Meta): string | null {
  // A question from another branch's paper gets the "ECE paper" chip instead of a year tag; the account's own papers keep "GATE 2024 · FN".
  if (foreignBranch(q, getCurrentBranch())) return null;
  return q.year_shift && /^\d{4}/.test(q.year_shift) ? `GATE ${q.year_shift.replace("-", " · ")}` : null;
}

/** Type · marks · difficulty, then section › subject › topic — one line, truncating. */
export function QuestionMetaChips({ q, compact = false, showSection = true, showTaxonomy = true, showYear = true }: { q: Meta; compact?: boolean; showSection?: boolean; showTaxonomy?: boolean; showYear?: boolean }) {
  const chip = "bg-[var(--surface-secondary)] text-[var(--text-secondary)] border border-[var(--border)] px-2 py-1 rounded-md truncate";
  return (
    <div className={`flex items-center gap-1.5 min-w-0 text-xs font-bold tracking-normal ${compact ? "" : "flex-wrap"}`}>
      <div className="flex items-center rounded-md border border-[var(--border)] overflow-hidden shrink-0 divide-x divide-[var(--border)]">
        <span className="bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 px-2 py-1">{q.question_type}</span>
        <span className="bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 px-2 py-1 font-num normal-case">
          +{q.marks}/{q.question_type === "MCQ" ? `-${(q.marks / 3).toFixed(2)}` : "0"}
        </span>
        {q.difficulty !== undefined && q.difficulty !== "" && (
          <span className="bg-amber-500/10 text-amber-700 dark:text-amber-300 px-2 py-1">{q.difficulty}</span>
        )}
      </div>
      {showYear && <PaperChip q={q} />}
      {showYear && pyqTag(q) && <span className={`${chip} shrink-0 text-violet-700 dark:text-violet-300`} title={q.asked_in && q.asked_in.length > 1 ? `Asked in GATE ${q.asked_in.join(", ")}` : "Official GATE past-year question"}>{pyqTag(q)}</span>}
      {showSection && q.section && <span className={`${chip} shrink-0 max-w-[140px] hidden 2xl:inline-block`} title={q.section}>{q.section}</span>}
      {showTaxonomy && q.subject && <span className={`${chip} shrink-0 max-w-[160px]`} title={q.subject}>{q.subject}</span>}
      {showTaxonomy && q.topic && <span className={`${chip} min-w-0 max-w-[260px]`} title={q.topic}>{q.topic}</span>}
    </div>
  );
}

/**
 * Keeps the current question's cell in view inside a scrolling question grid: whenever
 * `index` changes (Next/Previous/jump), the grid scrolls — smoothly, by the minimum
 * amount — so the highlighted cell is visible, instead of staying below the fold.
 */
export function useKeepCurrentCellVisible(containerRef: RefObject<HTMLElement | null>, index: number) {
  useEffect(() => {
    const box = containerRef.current;
    if (!box) return;
    const id = requestAnimationFrame(() => {
      const cell = box.querySelector<HTMLElement>('[aria-current="step"]');
      if (!cell) return;
      const b = box.getBoundingClientRect();
      const c = cell.getBoundingClientRect();
      const pad = 8;
      if (c.top < b.top + pad) box.scrollBy({ top: c.top - b.top - pad, behavior: "smooth" });
      else if (c.bottom > b.bottom - pad) box.scrollBy({ top: c.bottom - b.bottom + pad, behavior: "smooth" });
    });
    return () => cancelAnimationFrame(id);
  }, [containerRef, index]);
}
