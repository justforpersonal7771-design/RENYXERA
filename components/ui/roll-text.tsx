import type { CSSProperties } from "react";

/**
 * Slide-up text hover, one letter at a time. The label sits in a one-line window; on hover of the
 * nearest link or button every letter rolls up and an identical letter rolls in from below, each
 * 24ms after the one before it (see app/motion-fx.css). The visible letters are hidden from screen
 * readers and a plain copy is read instead. Use only on short single-line labels.
 */
export function RollText({ children }: { children: string }) {
  const chars = Array.from(children);
  return (
    <span className="roll">
      <span className="sr-only">{children}</span>
      <span className="roll-in" aria-hidden="true">
        {chars.map((ch, i) => (
          <span
            key={i}
            className="c"
            data-c={ch === " " ? "\u00a0" : ch}
            style={{ "--i": i } as CSSProperties}
          >
            {ch === " " ? "\u00a0" : ch}
          </span>
        ))}
      </span>
    </span>
  );
}
