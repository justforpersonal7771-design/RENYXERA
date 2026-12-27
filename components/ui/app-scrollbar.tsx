"use client";

import { useEffect, useRef } from "react";
import { toneAt } from "@/components/ui/app-cursor";

/**
 * The app scrollbar (Classic look, desktop): the browser's own bar is hidden, so no strip is reserved beside the page.
 * A slim thumb floats inside the page at the right edge and, like the cursor, picks its colour from the surface under
 * it: black on light and green surfaces, bright green on dark ones. Drag it, or click the track area beside it.
 */
export function AppScrollbar() {
  const thumb = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const t = thumb.current;
    if (!t) return;
    const wide = window.matchMedia("(min-width: 1024px)");
    let sc: HTMLElement | null = null, raf = 0, hideT = 0, drag: { y: number; top: number } | null = null;
    const classic = () => !document.documentElement.hasAttribute("data-look") && wide.matches && !document.documentElement.hasAttribute("data-in-exam");
    const layout = () => {
      raf = 0;
      // phones and other looks never show this bar: leave before anything that makes the browser lay the page out
      if (!classic()) { document.documentElement.classList.remove("app-sb-on"); t.style.display = "none"; return; }
      sc = document.getElementById("app-scroll");
      // the study reader scrolls in its own lesson column while the page itself is fixed: the thumb follows that column then
      const inner = document.querySelector<HTMLElement>("[data-study-scroll]");
      if (sc && inner && sc.scrollHeight - sc.clientHeight < 4 && inner.scrollHeight - inner.clientHeight >= 4) sc = inner;
      const root = document.documentElement;
      if (!sc) { root.classList.remove("app-sb-on"); t.style.display = "none"; return; }
      root.classList.add("app-sb-on");
      const r = sc.getBoundingClientRect();
      const over = sc.scrollHeight - sc.clientHeight;
      if (over < 4) { t.style.display = "none"; return; }
      const h = Math.max(48, (sc.clientHeight / sc.scrollHeight) * r.height);
      const y = r.top + (sc.scrollTop / over) * (r.height - h);
      t.style.display = "block";
      t.style.height = `${h}px`;
      t.style.transform = `translate3d(0, ${y}px, 0)`;
      const x = r.right - 6, my = y + h / 2;
      const hit = document.elementsFromPoint(x - 8, my).find((e) => e !== t);
      t.dataset.tone = toneAt(hit ?? null);
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(layout); };
    const poke = () => { ask(); t.classList.add("live"); window.clearTimeout(hideT); hideT = window.setTimeout(() => t.classList.remove("live"), 1100); };
    const onScroll = (e: Event) => { if (((e.target as HTMLElement | null)?.id === "app-scroll" || (e.target as HTMLElement | null)?.hasAttribute?.("data-study-scroll"))) poke(); };
    // A moving pointer or keyboard focus inside the page shows the bar too, unless an inner area with its own scroll is in use.
    const inPage = (from: EventTarget | null) => {
      let n = from instanceof Element ? from : null;
      while (n && n !== sc) {
        if (n.scrollHeight > n.clientHeight + 1 && /(auto|scroll)/.test(getComputedStyle(n).overflowY)) return false;
        n = n.parentElement;
      }
      return !!n;
    };
    let last = 0;
    const move = (e: Event) => { const now = performance.now(); if (now - last < 120) return; last = now; if (inPage(e.target)) poke(); };
    const down = (e: PointerEvent) => { if (!sc) return; t.setPointerCapture(e.pointerId); drag = { y: e.clientY, top: sc.scrollTop }; t.classList.add("drag"); e.preventDefault(); };
    const mv = (e: PointerEvent) => { if (!drag || !sc) return; const r = sc.getBoundingClientRect(); const h = t.offsetHeight; sc.scrollTop = drag.top + ((e.clientY - drag.y) / Math.max(1, r.height - h)) * (sc.scrollHeight - sc.clientHeight); };
    const up = () => { drag = null; t.classList.remove("drag"); };
    document.addEventListener("scroll", onScroll, true);
    document.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("focusin", move);
    window.addEventListener("resize", ask);
    t.addEventListener("pointerdown", down); t.addEventListener("pointermove", mv); t.addEventListener("pointerup", up); t.addEventListener("pointercancel", up);
    const iv = window.setInterval(ask, 500); // content height changes as pages load; a light poll keeps the thumb honest
    ask();
    return () => {
      document.documentElement.classList.remove("app-sb-on");
      document.removeEventListener("scroll", onScroll, true);
      document.removeEventListener("mousemove", move);
      document.removeEventListener("focusin", move);
      window.removeEventListener("resize", ask);
      window.clearInterval(iv); window.clearTimeout(hideT); cancelAnimationFrame(raf);
    };
  }, []);
  return <div ref={thumb} className="app-sb" data-tone="light" aria-hidden />;
}
