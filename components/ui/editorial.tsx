import type { ReactNode } from "react";

/** Screen header from the mockups: a mono meta row, a giant two-line title (second line may hold an <em>), optional sub line. */
export function EdHead({ meta, line1, line2, sub, children, compact }: { compact?: boolean; meta: [string, string]; line1: string; line2?: ReactNode; sub?: string; children?: ReactNode }) {
  return (
    <div className="ed"><header className={`ed-head${compact ? " compact" : ""}`}>
      <div className="ed-meta"><span>{meta[0]}</span><span>{meta[1]}</span></div>
      <h1 className="ed-title"><span className="ln"><span>{line1}</span></span>{line2 ? <span className="ln"><span>{line2}</span></span> : null}</h1>
      {sub ? <p className="ed-sub">{sub}</p> : null}
      {children}
    </header></div>
  );
}

export function EdEyebrow({ a, b }: { a: ReactNode; b?: ReactNode }) {
  return <div className="ed-eyebrow"><span>{a}</span>{b ? <span>{b}</span> : null}</div>;
}
