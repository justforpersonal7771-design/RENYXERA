"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";

/**
 * App-wide modern tooltips. Any element with a `title` (or `data-tip`) gets a styled,
 * animated tooltip instead of the browser's plain grey box: on first hover the title is
 * moved to data-tip (so the native one never shows) and rendered here — above the
 * element, or below when there's no room, clamped to the screen. Mounted once.
 */
type Tip = { text: string; x: number; y: number; below: boolean; key: number };

export function TooltipLayer() {
  const [tip, setTip] = useState<Tip | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const current = useRef<Element | null>(null);
  const seq = useRef(0);
  const box = useRef<HTMLDivElement>(null);
  // Measured placement: the box is clamped on screen by its REAL width, and the arrow
  // points at the hovered element's centre even when the box had to shift.
  const [place, setPlace] = useState<{ key: number; left: number; arrow: number } | null>(null);
  useLayoutEffect(() => {
    if (!tip || !box.current) return;
    const w = box.current.offsetWidth;
    const left = Math.min(Math.max(tip.x - w / 2, 8), window.innerWidth - w - 8);
    const arrow = Math.min(Math.max(tip.x - left, 12), w - 12);
    setPlace({ key: tip.key, left, arrow });
  }, [tip]);

  useEffect(() => {
    const clear = () => {
      if (timer.current) clearTimeout(timer.current);
      timer.current = null;
      current.current = null;
      setTip(null);
    };

    const onOver = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const el = (e.target as Element | null)?.closest?.("[title],[data-tip]");
      if (!el || el === current.current) return;
      // SVG <title> children and elements inside iframes keep native behaviour.
      if (el instanceof SVGElement && el.tagName.toLowerCase() === "title") return;
      const native = el.getAttribute("title");
      if (native !== null) {
        if (native.trim()) el.setAttribute("data-tip", native);
        el.removeAttribute("title");
        if (!el.getAttribute("aria-label") && native.trim() && !(el.textContent || "").trim()) el.setAttribute("aria-label", native);
      }
      const text = el.getAttribute("data-tip");
      if (!text) return;
      current.current = el;
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => {
        if (current.current !== el || !el.isConnected) return;
        const r = el.getBoundingClientRect();
        const below = r.top < 56;
        setTip({ text, x: r.left + r.width / 2, y: below ? r.bottom + 8 : r.top - 8, below, key: ++seq.current });
      }, 320);
    };

    const onOut = (e: PointerEvent) => {
      const to = e.relatedTarget as Node | null;
      if (current.current && to && current.current.contains(to)) return;
      clear();
    };

    document.addEventListener("pointerover", onOver, true);
    document.addEventListener("pointerout", onOut, true);
    document.addEventListener("pointerdown", clear, true);
    document.addEventListener("scroll", clear, true);
    window.addEventListener("blur", clear);
    return () => {
      document.removeEventListener("pointerover", onOver, true);
      document.removeEventListener("pointerout", onOut, true);
      document.removeEventListener("pointerdown", clear, true);
      document.removeEventListener("scroll", clear, true);
      window.removeEventListener("blur", clear);
    };
  }, []);

  if (typeof document === "undefined") return null;
  const maxW = 280;
  const ready = !!tip && place?.key === tip.key;

  return createPortal(
    <AnimatePresence>
      {tip && (
        <motion.div
          key={tip.key}
          role="tooltip"
          initial={{ opacity: 0, clipPath: tip.below ? "inset(0 0 100% 0)" : "inset(100% 0 0 0)" }}
          animate={{ opacity: 1, clipPath: "inset(0 0 0 0)" }}
          exit={{ opacity: 0, transition: { duration: 0.08 } }}
          transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
          ref={box}
          style={{ position: "fixed", left: ready ? place!.left : tip.x, top: tip.y, maxWidth: maxW, translateY: tip.below ? "0%" : "-100%", visibility: ready ? "visible" : "hidden" }}
          className="pointer-events-none z-[500] w-max rounded-none px-3 py-1.5 text-[11px] font-bold leading-snug tooltip-ink"
        >
          <span key={tip.key} className="relative tip-text">{tip.text}</span>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
