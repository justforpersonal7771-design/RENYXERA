"use client";

import { MathJax } from "better-react-mathjax";

// Only text that actually contains maths waits for MathJax; plain text shows at once (no blank flash while the library loads).
const HAS_TEX = /\\\(|\\\[|\$\$/;

/** Forge question or option text: ``` fences become a code block, everything else is typeset with MathJax when it has maths. */
export function ForgeText({ text, inline = false }: { text: string; inline?: boolean }) {
  return (
    <>
      {text.split(/```\n?/).map((part, i) =>
        i % 2 ? (
          <pre key={i} className="my-3 overflow-x-auto rounded-xl bg-[var(--surface-secondary)] p-3 font-mono text-sm leading-snug text-[var(--text-primary)]">{part.replace(/\n$/, "")}</pre>
        ) : part.trim() ? (
          HAS_TEX.test(part) ? <MathJax key={i} dynamic inline={inline} hideUntilTypeset="every">{part}</MathJax> : <span key={i} className="whitespace-pre-line">{part}</span>
        ) : null,
      )}
    </>
  );
}
