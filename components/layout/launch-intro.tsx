"use client";

import { useState } from "react";
import { BrandPlate } from "@/components/brand/wordmark";

/**
 * First-load splash, once per browser tab (redesigned 13 Dec 2026).
 *
 * Deliberately has no state and no effects: it is part of the server-rendered HTML and its whole sequence is CSS (.intro-splash in globals.css):
 * the logo appears alone, the plate opens and the letters roll up (the reel), two flat colour bands erase the name, then the screen wipes upward to reveal the page (about 5.3s).
 * It is the first thing painted and only ever leaves once (no page, splash, page flicker).
 *
 * html[data-intro-seen] (set before paint by the head script in app/layout.tsx when the tab has already seen it) hides it entirely. It is also set here when
 * the exit ends, so remounting this layout later in the same tab (for example coming back from /login) does not replay it.
 */
export function LaunchIntro() {
  const [gone, setGone] = useState(false);
  // Once the exit has played the splash is removed from the page (its letters are not real content and must not be found by text search or screen readers).
  if (gone) return null;
  return (
    <div
      aria-hidden="true"
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget) { document.documentElement.setAttribute("data-intro-seen", ""); setGone(true); }
      }}
      className="intro-splash fixed inset-0 z-[100] flex flex-col items-center justify-center gap-7"
    >
      <BrandPlate size="xl" closing />
      <p className="intro-tag relative">Study like the exam is already won</p>
    </div>
  );
}
