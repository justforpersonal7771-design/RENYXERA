"use client";

/**
 * Focus target button in the top bar. A leaf-cornered tile (square top-left, like the cursor and the logo leaf) with a target icon:
 * resting = outlined, a target is set = mint fill with the syllabus percentage, panel open = solid ink.
 * Hover turns the rings; press shrinks it (global button rule).
 */
import { Target } from "lucide-react";

export function FocusNavButton({ active, open, percent, onOpen, onWarm }: { active: boolean; open: boolean; percent: number; onOpen: () => void; onWarm: () => void }) {
  const label = active ? `Focus target active, ${percent}% of the syllabus` : "Focus target";
  return (
    <button type="button" onClick={onOpen} onPointerEnter={onWarm} onFocus={onWarm} aria-label={label} title={label}
      data-state={open ? "open" : active ? "set" : "idle"} className="focus-nav nav-act z-10 shrink-0 self-center">
      <Target className="focus-nav-icon h-[18px] w-[18px]" aria-hidden />
      {active && <span className="focus-nav-pct font-num" aria-hidden>{percent}%</span>}
    </button>
  );
}
