"use client";

import { useEffect, useRef } from "react";

/**
 * The app cursor (fine pointers only, never in an exam). One dot that follows the pointer and picks its colour from
 * the surface under it, so it is always visible: black on light and green surfaces, green on black surfaces.
 * Over anything marked [data-cur] it grows into an OPEN disc (inverted colours of the dot).
 */
function rgb(c: string): [number, number, number, number] | null {
  const m = c.match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
  return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1];
}

export function toneAt(el: Element | null): "light" | "green" | "dark" {
  let n: Element | null = el;
  while (n) {
    const v = rgb(getComputedStyle(n).backgroundColor);
    if (v && v[3] > 0.5) {
      const [r, g, b] = v;
      const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
      if (g > r + 25 && g > b + 8 && lum < 0.75) return "green";
      return lum < 0.32 ? "dark" : "light";
    }
    n = n.parentElement;
  }
  return "light";
}

export function AppCursor() {
  const dot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const d = dot.current;
    if (!d) return;
    const root = document.documentElement;
    root.classList.add("app-cur-on");
    let raf = 0, x = 0, y = 0, last: Element | null = null;
    const paint = () => {
      raf = 0;
      d.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      const el = document.elementFromPoint(x, y);
      if (el === last) return;
      last = el;
      d.dataset.tone = toneAt(el);
      d.classList.toggle("big", !!el?.closest("[data-cur]"));
    };
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      d.classList.add("vis");
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const gone = () => d.classList.remove("vis");
    // while a drag is captured (the app scrollbar) or the pointer is over a native bar, keep following or hide: never freeze at the grab point
    const out = (e: MouseEvent) => { if (!e.relatedTarget) gone(); };
    window.addEventListener("pointermove", move, { passive: true, capture: true });
    window.addEventListener("mouseout", out);
    document.addEventListener("pointerleave", gone);
    return () => {
      root.classList.remove("app-cur-on");
      window.removeEventListener("pointermove", move, true);
      window.removeEventListener("mouseout", out);
      document.removeEventListener("pointerleave", gone);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <div ref={dot} className="app-cur" data-tone="light" aria-hidden><span>OPEN</span></div>;
}
