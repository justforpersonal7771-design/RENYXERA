"use client";

/**
 * Every screen that opens with the big editorial headline (Review, Test Centre, Study, AI desk, Analytics, Planner, Pricing), desktop mouse only:
 * the headline is one "page" and the workspace under it is the next, so one wheel turn moves the headline out (and one turn back up brings it back).
 * Where the screen has a pinned workspace (.rv-stage, the Review screens) the workspace fills the screen. Inside the workspace the wheel scrolls the
 * list under the pointer as usual; only when that list is at its edge does the page move. Phones and touch keep normal scrolling.
 */
import { useEffect } from "react";

export function ReviewSnap() {
  useEffect(() => {
    if (!window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches) return;
    const sc = document.getElementById("app-scroll");
    if (!sc) return;
    let lock = 0;
    const stageTop = () => {
      const base = sc.getBoundingClientRect().top;
      const s = sc.querySelector(".rv-stage");
      if (s) return s.getBoundingClientRect().top - base + sc.scrollTop;
      const h = sc.querySelector(".ed-head");
      if (!h) return 0;
      const r = h.getBoundingClientRect();
      if (r.top - base + sc.scrollTop > 220) return 0; // not a page-opening headline
      return Math.round(r.bottom - base + sc.scrollTop);
    };
    // Can something under the pointer still scroll in this direction?
    const innerCan = (start: EventTarget | null, dir: number) => {
      for (let n = start as HTMLElement | null; n && n !== sc; n = n.parentElement) {
        const cs = getComputedStyle(n);
        if ((cs.overflowY === "auto" || cs.overflowY === "scroll") && n.scrollHeight > n.clientHeight + 1) {
          if (dir > 0 ? n.scrollTop + n.clientHeight < n.scrollHeight - 1 : n.scrollTop > 0) return true;
        }
      }
      return false;
    };
    // Lenis owns the wheel on desktop. A native smooth scroll here left Lenis with a stale target, so the next wheel pulled the page back
    // or stuck it between the headline and the workspace. The snap now goes through the same Lenis instance, and the trackpad's tail is swallowed.
    let lockStart = 0;
    const go = (e: WheelEvent, top: number) => {
      e.preventDefault(); e.stopImmediatePropagation();
      lockStart = performance.now();
      lock = lockStart + 900;
      const l = (window as unknown as { __lenis?: { scrollTo: (t: number, o: object) => void } }).__lenis;
      if (l) l.scrollTo(top, { duration: 0.75, force: true, lock: true });
      else sc.scrollTo({ top, behavior: "smooth" });
    };
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaY) < 1) return;
      const top = stageTop();
      if (top <= 0 || sc.scrollHeight - sc.clientHeight < top - 4) return; // nothing to snap to (the page is shorter than the headline)
      const now = performance.now();
      if (now < lock) {
        // still settling: swallow, and keep swallowing while the same trackpad gesture keeps firing (up to 1.6 s), so its tail can't start a second snap
        e.preventDefault(); e.stopImmediatePropagation();
        if (now - lockStart < 1600) lock = Math.max(lock, now + 140);
        return;
      }
      const dir = e.deltaY > 0 ? 1 : -1;
      const y = sc.scrollTop;
      if (dir > 0 && y < top - 4) go(e, top);
      else if (dir < 0 && y > 2 && y <= top + 4 && !innerCan(e.target, -1)) go(e, 0);
    };
    sc.addEventListener("wheel", onWheel, { passive: false, capture: true });
    return () => sc.removeEventListener("wheel", onWheel, { capture: true });
  }, []);
  return null;
}
