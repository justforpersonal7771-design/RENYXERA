/** Small Studio pieces used on several screens: the chance meter, a progress bar, a track accent, a ledger header. */
import type { CSSProperties, ReactNode } from "react";
import { CHANCE_WORD } from "@/lib/interview/tracks";

export const accent = (tint: string): CSSProperties => ({ ["--track-accent" as string]: `var(--tint-${tint}-ink)` });

export function Chance({ level, short = false }: { level: 0 | 1 | 2 | 3; short?: boolean }) {
  if (!level) return null;
  return (
    <span className="ivs-chance" data-level={level} title={CHANCE_WORD[level]}>
      <span aria-hidden><i /><i /><i /></span>
      <span>{short ? ["", "Sometimes", "Often", "Very often"][level] : CHANCE_WORD[level]}</span>
    </span>
  );
}

export function Bar({ pct, label }: { pct: number; label: string }) {
  return <span className="ivs-bar block" role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label={label}><span style={{ width: `${Math.max(0, Math.min(100, pct))}%` }} /></span>;
}

export function SheetHead({ title, meta, action }: { title: string; meta?: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 px-5 pb-3 pt-4">
      <h2 className="ivs-h !text-[17px]">{title}</h2>
      {meta && <span className="ivs-label">{meta}</span>}
      {action && <span className="ml-auto">{action}</span>}
    </div>
  );
}
