"use client";

import { useState } from "react";
import { BrandMark } from "@/components/brand/wordmark";

/**
 * First-load splash, once per browser tab (redesigned 13 Dec 2026).
 *
 * Deliberately has no state and no effects: it is part of the server-rendered HTML and its whole sequence is CSS (.intro-splash in globals.css):
 * the R assembles from its two leaves, RENYXERA rises letter by letter through a mask, a green line fills, then the screen wipes upward to reveal the page.
 * It is the first thing painted and only ever leaves once (no page, splash, page flicker).
 *
 * html[data-intro-seen] (set before paint by the head script in app/layout.tsx when the tab has already seen it) hides it entirely. It is also set here when
 * the exit ends, so remounting this layout later in the same tab (for example coming back from /login) does not replay it.
 */
const NAME = "RENYXERA".split("");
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
      <span className="intro-ring" />
      <span className="intro-ring b" />
      <div className="intro-mark relative"><BrandMark className="h-full w-full" /></div>
      <div className="intro-name relative" aria-hidden>
        {NAME.map((c, i) => <span key={i} className="ch" style={{ ["--i" as string]: i }}><span className={i >= 5 ? "acc" : undefined}>{c}</span></span>)}
      </div>
      <p className="intro-tag relative">Study like the exam is already won</p>
      <div className="intro-bar relative" />
    </div>
  );
}
