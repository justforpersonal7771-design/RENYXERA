"use client";

/**
 * Review screens (Mistakes, Bookmarks, Notes, Revision), desktop mouse only: the big headline is one "page" and the workspace under it is the next,
 * so one wheel turn moves the headline out and pins the workspace to the screen (and one turn back up brings it back). Inside the workspace the
 * wheel scrolls the list under the pointer as usual; only when that list is at its edge does the page move. Phones and touch keep normal scrolling.
 */
import { useEffect } from "react";

export function ReviewSnap() {
  useEffect(() => {
    if (!window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches) return;
    const sc = document.getElementById("app-scroll");
    if (!sc) return;
    let lock = 0;
    const stageTop = () => {
      const s = sc.querySelector(".rv-stage");
      return s ? s.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop : 0;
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
    const go = (e: WheelEvent, top: number) => {
      e.preventDefault(); e.stopImmediatePropagation();
      lock = performance.now() + 750;
      sc.scrollTo({ top, behavior: "smooth" });
    };
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaY) < 4) return;
      const top = stageTop();
      if (top <= 0) return;
      if (performance.now() < lock) { e.preventDefault(); e.stopImmediatePropagation(); return; } // swallow the trackpad's tail while it settles
      const dir = e.deltaY > 0 ? 1 : -1;
      const y = sc.scrollTop;
      if (dir > 0 && y < top - 4) go(e, top);
      else if (dir < 0 && y > 0 && y <= top + 4 && !innerCan(e.target, -1)) go(e, 0);
    };
    sc.addEventListener("wheel", onWheel, { passive: false, capture: true });
    return () => sc.removeEventListener("wheel", onWheel, { capture: true });
  }, []);
  return null;
}
