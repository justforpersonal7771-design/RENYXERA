"use client";

import { useEffect } from "react";

const REVEAL_ATTR = "data-scrollbar-reveal";
const HIDE_DELAY_MS = 1200;
/** Every kind of scroll area that wears the app scrollbar (see app/globals.css). */
const SCROLLERS = '.custom-scrollbar, [class*="overflow-y-auto"], [class*="overflow-x-auto"], [class*="overflow-auto"], [class*="overflow-y-scroll"], [class*="overflow-x-scroll"], .iv-md pre, .iv-table, .iv-flow, textarea';

/**
 * Drives the app's hide-until-active scrollbars (app/globals.css) from JS by setting `data-scrollbar-reveal`.
 * The bar shows for the one scroll area in use: the innermost area under a moving pointer, the area being
 * scrolled, or the area holding keyboard focus. It hides a moment after the last of these, and stays while the
 * pointer rests on the bar itself. Mounted once in the root layout.
 */
export function ScrollbarActivity() {
  useEffect(() => {
    const timers = new WeakMap<Element, ReturnType<typeof setTimeout>>();
    /** How close (px) the pointer must be to a scroller's edge to count as resting on its bar. */
    const EDGE = 22;

    const reveal = (target: Element) => {
      target.setAttribute(REVEAL_ATTR, "true");
      const existing = timers.get(target);
      if (existing) clearTimeout(existing);
      timers.set(target, setTimeout(() => { target.removeAttribute(REVEAL_ATTR); timers.delete(target); }, HIDE_DELAY_MS));
    };
    const overflows = (e: Element) => e.scrollHeight > e.clientHeight + 1 || e.scrollWidth > e.clientWidth + 1;
    /** The closest scroll area around `from` that really has something to scroll. */
    const areaOf = (from: Element) => {
      let n: Element | null = from.closest(SCROLLERS);
      while (n && !overflows(n)) n = n.parentElement ? n.parentElement.closest(SCROLLERS) : null;
      return n;
    };
    const onBar = (el: Element, x: number, y: number) => {
      const r = el.getBoundingClientRect();
      return (x >= r.right - EDGE && x <= r.right && y >= r.top && y <= r.bottom) || (y >= r.bottom - EDGE && y <= r.bottom && x >= r.left && x <= r.right);
    };
    const handleScroll = (event: Event) => { if (event.target instanceof Element) reveal(event.target); };
    const handleMouseMove = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const n = areaOf(event.target);
      if (!n) return;
      reveal(n);
      // Resting on the bar: no hide timer until the pointer leaves it.
      if (onBar(n, event.clientX, event.clientY)) { clearTimeout(timers.get(n)); timers.delete(n); }
    };
    const handleFocus = (event: FocusEvent) => {
      if (!(event.target instanceof Element) || !event.target.matches(":focus-visible")) return;
      const n = areaOf(event.target);
      if (n) reveal(n);
    };

    document.addEventListener("scroll", handleScroll, { capture: true, passive: true });
    document.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("focusin", handleFocus);
    return () => {
      document.removeEventListener("scroll", handleScroll, true);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("focusin", handleFocus);
    };
  }, []);

  return null;
}
