"use client";

import { useEffect, useRef, type ReactNode } from "react";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/**
 * Pins the three plan cards in the middle of the screen while the page scrolls, and wipes them in one after another
 * (Start, Rank, Topper) like the pinned story on Home. Only on wide screens, only when the cards fit the screen, and never in the
 * checkout modal or with reduced motion: everywhere else it is just the plain grid.
 */
export function PinnedPlans({ children, className = "", enabled = true }: { children: ReactNode; className?: string; enabled?: boolean }) {
  const stage = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const st = stage.current, gr = grid.current;
    const sc = document.getElementById("app-scroll");
    if (!enabled || !st || !gr || !sc) return;
    const cards = Array.from(gr.children) as HTMLElement[];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let on = false;
    let raf = 0;
    const reset = () => { st.style.height = ""; st.dataset.pinned = "0"; cards.forEach((c) => { c.style.clipPath = ""; c.style.transform = ""; }); };
    const tick = () => {
      raf = 0;
      const H = sc.clientHeight;
      const fits = window.matchMedia("(min-width: 1024px)").matches && !reduce && sc.scrollHeight - H > 2 && gr.offsetHeight <= H - 32;
      if (!fits) { if (on) { reset(); on = false; } return; }
      if (!on) { on = true; st.dataset.pinned = "1"; }
      st.style.height = `${Math.round(H * 1.8)}px`;
      const r = st.getBoundingClientRect();
      const lead = H * 0.6; // start revealing while the stage is still entering, so the cards are never a blank gap under a tall header
      const p = clamp((lead - (r.top - sc.getBoundingClientRect().top)) / (r.height - H + lead));
      cards.forEach((c, i) => {
        const k = clamp(p * 3.2 - i * 0.9, 0, 1);
        c.style.clipPath = k >= 1 ? "" : `inset(-24px -24px ${(1 - k) * 100}% -24px)`;
        c.style.transform = `translateY(${(1 - k) * 24}px)`;
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };
    sc.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    tick();
    return () => { sc.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); reset(); };
  }, [enabled]);

  return (
    <div ref={stage} className="pp-stage">
      <div className="pp-sticky">
        <div ref={grid} className={className}>{children}</div>
      </div>
    </div>
  );
}
