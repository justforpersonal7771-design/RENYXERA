"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/**
 * The app cursor (fine pointers only, never in an exam). One dot that follows the pointer and picks its colour from
 * the surface under it, so it is always visible: black on light and green surfaces, green on black surfaces.
 * Over anything marked [data-cur], and over any large link to another screen (internal link, at least 140 x 64 px), it grows into an OPEN disc (inverted colours of the dot).
 * Put data-cur="off" on a large link that should keep the small dot.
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

function wantsOpen(el: Element | null): boolean {
  const mark = el?.closest("[data-cur]");
  if (mark) return mark.getAttribute("data-cur") !== "off";
  const a = el?.closest("a[href]") as HTMLAnchorElement | null;
  if (!a || a.target === "_blank") return false;
  const href = a.getAttribute("href") ?? "";
  if (!href.startsWith("/") || href.startsWith("//")) return false;
  const r = a.getBoundingClientRect();
  return r.width >= 140 && r.height >= 64;
}

export function AppCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const tail = useRef<HTMLCanvasElement>(null);
  const [host, setHost] = useState(false);
  useEffect(() => setHost(true), []);
  useEffect(() => {
    if (!host) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const d = dot.current;
    const cv = tail.current;
    if (!d || !cv) return;
    const cx = cv.getContext("2d");
    const root = document.documentElement;
    root.classList.add("app-cur-on");
    // Top layer: dialogs, popovers and full-screen readers draw above any z-index, so the cursor lives in the top layer too and is re-promoted whenever
    // something new opens (re-showing a popover puts it on top of the others).
    const promote = () => { try { cv.hidePopover?.(); cv.showPopover?.(); d.hidePopover?.(); d.showPopover?.(); } catch { /* not supported: the z-index still applies */ } };
    d.setAttribute("popover", "manual");
    cv.setAttribute("popover", "manual");
    const fit = () => { cv.width = window.innerWidth; cv.height = window.innerHeight; };
    fit();
    window.addEventListener("resize", fit);
    promote();
    let pend = 0;
    const mo = new MutationObserver(() => { if (!pend) pend = window.setTimeout(() => { pend = 0; promote(); }, 120); });
    mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["open"] });
    let lastPromote = 0;
    let raf = 0, rafT = 0, moved = false, x = 0, y = 0, last: Element | null = null;
    // The tail (owner's pick, 13 Dec 2026): a short, smooth three-stripe ribbon (ink, dark green, light green) that trails from the back (bottom right) of the leaf.
    // It is drawn as tapering line segments, so nothing round is left behind. It is hidden while the OPEN tile is showing.
    const rib: Array<[number, number]> = [];
    const tick = () => {
      rafT = 0;
      if (!cx) return;
      const open = d.classList.contains("big");
      if (!open && moved) rib.unshift([x + 15, y + 15]); else if (rib.length) { rib.pop(); rib.pop(); }
      moved = false;
      if (rib.length > 9) rib.length = 9;
      cx.clearRect(0, 0, cv.width, cv.height);
      // The stripes invert with the surface, like the dot: on light surfaces ink, dark green, light green; on dark surfaces (and in dark mode) cream, mid green,
      // light green; on green surfaces ink, cream, light green.
      const tone = d.dataset.tone;
      const onDark = tone === "dark" || (tone !== "green" && document.documentElement.classList.contains("dark"));
      const stripes: Array<[string, number]> = tone === "green"
        ? [["#07120d", 10], ["#f0eee3", 6.5], ["#4af5bf", 3]]
        : onDark
          ? [["#f0eee3", 10], ["#2fb585", 6.5], ["#4af5bf", 3]]
          : [["#04170f", 10], ["#067f58", 6.5], ["#4af5bf", 3]];
      cx.lineCap = "round"; cx.lineJoin = "round";
      for (const [col, w] of stripes) {
        for (let j = 1; j < rib.length; j++) {
          cx.strokeStyle = col; cx.lineWidth = w * (1 - j / rib.length);
          cx.beginPath(); cx.moveTo(rib[j - 1][0], rib[j - 1][1]); cx.lineTo(rib[j][0], rib[j][1]); cx.stroke();
        }
      }
      if (rib.length > 1 || moved) rafT = requestAnimationFrame(tick);
    };
    const paint = () => {
      raf = 0;
      d.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      const el = document.elementFromPoint(x, y);
      if (el === last) return;
      last = el;
      d.dataset.tone = toneAt(el);
      d.classList.toggle("big", wantsOpen(el));
    };
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      const now = e.timeStamp; if (now - lastPromote > 600) { lastPromote = now; promote(); }
      d.classList.add("vis");
      moved = true;
      if (!raf) raf = requestAnimationFrame(paint);
      if (!rafT) rafT = requestAnimationFrame(tick);
    };
    const gone = () => d.classList.remove("vis");
    // while a drag is captured (the app scrollbar) or the pointer is over a native bar, keep following or hide: never freeze at the grab point
    const out = (e: MouseEvent) => { if (!e.relatedTarget) gone(); };
    window.addEventListener("pointermove", move, { passive: true, capture: true });
    window.addEventListener("mouseout", out);
    document.addEventListener("pointerleave", gone);
    return () => {
      mo.disconnect();
      root.classList.remove("app-cur-on");
      window.removeEventListener("pointermove", move, true);
      window.removeEventListener("mouseout", out);
      document.removeEventListener("pointerleave", gone);
      cancelAnimationFrame(raf);
      cancelAnimationFrame(rafT);
      window.removeEventListener("resize", fit);
    };
  }, [host]);
  if (!host) return null;
  return createPortal(<><canvas ref={tail} className="app-cur-tail" aria-hidden /><div ref={dot} className="app-cur" data-tone="light" aria-hidden><span>OPEN</span></div></>, document.body);
}
