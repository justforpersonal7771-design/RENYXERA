"use client";

import { Globe2 } from "lucide-react";
import { foreignBranch } from "@/lib/branch/other-branch";
import { getCurrentBranch } from "@/lib/branch/current";

/**
 * "ECE paper": marks a question that was asked in another branch's paper (shared aptitude and maths). Shown only when the question is NOT
 * from the account's own branch: a Computer Science account sees it on ECE, EE, DA, ME and CE questions, an ECE account sees it on CS ones.
 */
export function PaperChip({ q, className = "" }: { q: { question_id?: string; origin_branch?: string; asked_in?: string[] }; className?: string }) {
  const b = foreignBranch(q, getCurrentBranch());
  if (!b) return null;
  return (
    <span
      title={`Asked in the GATE ${b.paper} paper (${b.name}). The topic is one you also study, so it is offered here.`}
      className={`inline-flex shrink-0 items-center gap-1 rounded-md border border-amber-500/40 bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-extrabold tracking-wide text-amber-800 dark:text-amber-300 ${className}`}
    >
      <Globe2 className="h-3 w-3" aria-hidden /> {b.code} paper
    </span>
  );
}
