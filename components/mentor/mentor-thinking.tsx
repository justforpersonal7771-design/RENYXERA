"use client";

import { useEffect, useState } from "react";
import { MentorLogo } from "@/components/brand/mentor-logo";

/**
 * The Mentor's "working on it" state (15 Dec 2026, after research: 2026 assistants show a live reasoning trace, a step that changes in place and a running
 * time, not a spinner or grey placeholder bars). Here: the Mentor mark turns (the only place it turns), the stage name slides up as it changes,
 * a mono clock counts the seconds, four flat segments fill as the stages pass, and the lines below are swept by a light instead of pulsing.
 * Shared by the Mentor chat and the Tutor. Static under reduced motion.
 */
const STAGES = ["Reading your question", "Working it out", "Checking the steps", "Writing the answer"];
export function MentorThinking({ label = "The Mentor is thinking", lines = true }: { label?: string; lines?: boolean }) {
  const [sec, setSec] = useState(0);
  useEffect(() => { const t = setInterval(() => setSec((s) => s + 1), 1000); return () => clearInterval(t); }, []);
  const stage = Math.min(STAGES.length - 1, Math.floor(sec / 3));
  const clock = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
  return (
    <div className="mt-think flex items-start gap-3" role="status" aria-live="polite" aria-label={label}>
      <MentorLogo className="mt-0.5 h-12" mode="think" />
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-3 font-mono text-[10.5px] font-bold uppercase tracking-[.14em] text-[var(--text-secondary)]">
          <span>Mentor · thinking</span><span className="font-num tabular-nums">{clock}</span>
        </div>
        <p className="mt-1 h-6 overflow-hidden text-[15px] font-extrabold leading-6 text-[var(--text-primary)]"><span key={stage} className="mt-think-word block">{STAGES[stage]}…</span></p>
        <div className="mt-2 grid grid-cols-4 gap-1" aria-hidden>
          {STAGES.map((s, i) => <i key={s} className={`mt-seg ${i < stage ? "is-done" : i === stage ? "is-now" : ""}`} />)}
        </div>
        {lines && (
          <div className="mt-3 space-y-2" aria-hidden>
            {[92, 78, 55].map((w, i) => <span key={w} className="mt-line block h-2" style={{ width: `${w}%`, animationDelay: `${i * 180}ms` }} />)}
          </div>
        )}
      </div>
    </div>
  );
}
