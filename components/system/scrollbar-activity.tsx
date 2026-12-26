"use client";

import { useEffect } from "react";

const REVEAL_ATTR = "data-scrollbar-reveal";
const HIDE_DELAY_MS = 900;
/** Every kind of scroll area that wears the app scrollbar (see app/globals.css). */
const SCROLLERS = '.custom-scrollbar, [class*="overflow-y-auto"], [class*="overflow-x-auto"], [class*="overflow-auto"], [class*="overflow-y-scroll"], [class*="overflow-x-scroll"], .iv-md pre, .iv-table, .iv-flow, textarea';

/**
 * Drives the app's hide-until-active scrollbars (app/globals.css) entirely from JS,
 * setting a single `data-scrollbar-reveal` attribute rather than relying on CSS
 * `:hover` on the WebKit scrollbar pseudo-elements. That combination proved unreliable
 * in the field (confirmed live: scrollbars kept showing fully visible at rest despite
 * `opacity: 0` + `:hover` rules that passed automated headless-browser testing) — moving
 * the whole show/hide decision into one JS listener, checked directly against real
 * pointer/scroll activity, removes that ambiguity rather than debugging it further.
 *
 * Reveals only while the pointer is on the scroller's own bar edge (see below).
 *  - an actual scroll gesture (wheel, trackpad, thumb drag)
 *  - the pointer moving over the scrollable area (not just sitting still over it)
 * and hides again ~900ms after the last of either. A single pair of document-level,
 * capture-phase listeners covers every `.custom-scrollbar` usage in the app (`scroll`
 * doesn't bubble, so capture is required to catch it on the actual scrolling element;
 * `mousemove` is delegated the same way for one shared implementation) — nothing to
 * wire up per component. Mounted once in the root layout.
 */
export function ScrollbarActivity() {
  useEffect(() => {
    const timers = new WeakMap<Element, ReturnType<typeof setTimeout>>();
    const pt = { x: -1, y: -1 };
    /** How close (px) the pointer must be to a scroller's own edge for its bar to show. */
    const EDGE = 22;

    const reveal = (target: Element) => {
      target.setAttribute(REVEAL_ATTR, "true");
      const existing = timers.get(target);
      if (existing) clearTimeout(existing);
      timers.set(target, setTimeout(() => { target.removeAttribute(REVEAL_ATTR); timers.delete(target); }, HIDE_DELAY_MS));
    };
    const hide = (target: Element) => {
      const t = timers.get(target);
      if (t) { clearTimeout(t); timers.delete(target); }
      target.removeAttribute(REVEAL_ATTR);
    };
    /** The pointer is on the bar's own edge of this scroller (right edge for vertical, bottom for horizontal). */
    const atEdge = (el: Element) => {
      const r = el.getBoundingClientRect();
      const e = el as HTMLElement;
      const v = e.scrollHeight > e.clientHeight + 1 && pt.x >= r.right - EDGE && pt.x <= r.right && pt.y >= r.top && pt.y <= r.bottom;
      const h = e.scrollWidth > e.clientWidth + 1 && pt.y >= r.bottom - EDGE && pt.y <= r.bottom && pt.x >= r.left && pt.x <= r.right;
      return v || h;
    };

    // Wheel or key scrolling alone no longer shows the bar. It shows only while the pointer sits on the edge where the bar lives, for the one scroller
    // that edge belongs to (never a parent or a sibling), and for a moment after a thumb drag.
    const handleScroll = (event: Event) => {
      if (event.target instanceof Element && atEdge(event.target)) reveal(event.target);
    };
    const handleMouseMove = (event: MouseEvent) => {
      pt.x = event.clientX; pt.y = event.clientY;
      const t = event.target;
      if (!(t instanceof Element)) return;
      let n: Element | null = t.closest(SCROLLERS);
      while (n) {
        if (atEdge(n)) reveal(n); else if (n.hasAttribute(REVEAL_ATTR)) hide(n);
        n = n.parentElement ? n.parentElement.closest(SCROLLERS) : null;
      }
    };

    document.addEventListener("scroll", handleScroll, { capture: true, passive: true });
    document.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      document.removeEventListener("scroll", handleScroll, true);
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return null;
}
