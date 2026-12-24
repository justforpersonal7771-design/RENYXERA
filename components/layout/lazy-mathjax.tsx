"use client";

/**
 * App-level MathJax provider that downloads MathJax only when it is likely to be needed.
 *
 * Before (14 Dec 2026) the library's own context started a 224 KB download on every first page load, even on screens with no maths (the Test Centre hub,
 * the planner, the profile), which on a slow phone competed with the page's own scripts. Now the download starts at once on screens that show maths, and on
 * the other screens only after the page has been idle for 8 s (or the moment the learner opens a screen that needs it).
 *
 * It provides the same context value shape as better-react-mathjax's MathJaxContext, so every <MathJax> component and page-level MathJaxContext
 * (which reuse an outer context) keep working unchanged.
 */
import { useEffect, useMemo, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { MathJaxBaseContext } from "better-react-mathjax";
import { MATHJAX_CONFIG } from "@/lib/mathjax-config";

const SRC = "https://cdn.jsdelivr.net/npm/mathjax@4.1.0/tex-mml-chtml.js";
/** Screens with no formulas: the download waits for idle time here. */
/** Public pages with no formulas at all (by first path segment). */
const NO_MATHS_PREFIX = new Set(["about", "terms", "privacy", "refund", "refunds", "contact", "compare", "gate-updates", "gate-2027-changes", "syllabus", "gate-cs-syllabus", "tools"]);
const NO_MATHS = new Set(["/", "/test-centre", "/test-centre/history", "/mocks", "/calendar", "/profile", "/plans", "/analytics", "/analytics/coach", "/leaderboard"]);

let begin: (() => void) | null = null;
let started = false;
const promise: Promise<any> =
  typeof window === "undefined"
    ? new Promise(() => {})
    : new Promise((resolve, reject) => {
        begin = () => {
          if (started) return;
          started = true;
          (window as any).MathJax = MATHJAX_CONFIG;
          const s = document.createElement("script");
          s.src = SRC;
          s.async = false;
          s.addEventListener("load", () => resolve((window as any).MathJax));
          s.addEventListener("error", (e) => reject(e));
          document.head.appendChild(s);
        };
      });
promise.catch(() => { /* offline or blocked: formulas stay as plain text */ });

export function LazyMathJax({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/";
  const value = useMemo(() => ({ version: 4 as const, promise, renderMode: "post" as const, hideUntilTypeset: undefined }), []);
  useEffect(() => {
    const clean = pathname.replace(/\/$/, "") || "/";
    if (!NO_MATHS.has(clean) && !NO_MATHS_PREFIX.has(clean.split("/")[1] ?? "")) { begin?.(); return; }
    const ric = (window as any).requestIdleCallback as undefined | ((cb: () => void, o?: { timeout: number }) => number);
    const t = window.setTimeout(() => { if (ric) ric(() => begin?.(), { timeout: 4000 }); else begin?.(); }, 8000);
    return () => window.clearTimeout(t);
  }, [pathname]);
  return <MathJaxBaseContext.Provider value={value as any}>{children}</MathJaxBaseContext.Provider>;
}
