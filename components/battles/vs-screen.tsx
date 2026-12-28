"use client";

import { slackey, uncial } from "@/lib/game/display-font";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const initials = (n: string) => n.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase() || "?";
const DISPLAY = uncial.style;
const LABEL_FACE = slackey.style;

/**
 * The versus screen, in the citadel's own wood and brass. With `startAt` (this device's clock) both players count down to the same
 * server moment and it cannot be skipped. Without it, it is a plain 3-2-1 that Esc or a tap skips.
 */
export function VsScreen({ me, opponent, title, startAt, onDone }: { me: string; opponent: string; title: string; startAt?: number; onDone: () => void }) {
  const reduce = useReducedMotion();
  const [end] = useState(() => startAt ?? Date.now() + 3000);
  const [n, setN] = useState(() => Math.max(0, Math.ceil((end - Date.now()) / 1000)));
  const done = useRef(onDone);
  useEffect(() => { done.current = onDone; });
  useEffect(() => {
    const t = setInterval(() => setN(Math.max(0, Math.ceil((end - Date.now()) / 1000))), 100);
    return () => clearInterval(t);
  }, [end]);
  useEffect(() => {
    if (n !== 0) return;
    const t = setTimeout(() => done.current(), 350);
    return () => clearTimeout(t);
  }, [n]);
  useEffect(() => {
    if (startAt) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") done.current(); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [startAt]);

  const side = (name: string, dir: -1 | 1, ring: string) => (
    <motion.div initial={reduce ? false : { x: dir * 160, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className="flex w-32 flex-col items-center gap-3 rounded-2xl border-2 border-[#8c5732] bg-[linear-gradient(180deg,#6b3f22,#3d2313)] px-2 py-4 shadow-[inset_0_1px_0_rgba(255,220,170,.3),0_20px_40px_-20px_#000] sm:w-48 sm:py-6">
      <span className="grid h-16 w-16 place-items-center rounded-full border-4 text-xl text-[#fdf3dc] sm:h-24 sm:w-24 sm:text-3xl" style={{ ...DISPLAY, borderColor: ring, background: "#1d120a" }}>{initials(name)}</span>
      <span className="max-w-full truncate text-base text-[#fdf3dc] sm:text-xl" style={LABEL_FACE}>{name}</span>
    </motion.div>
  );
  return (
    <motion.div role="dialog" aria-modal="true" aria-label="Match found" onClick={startAt ? undefined : onDone} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      className="fixed inset-0 z-[600] grid place-items-center bg-[radial-gradient(ellipse_at_center,#1f5c43_0%,#0b2218_75%)] px-3">
      <div className="text-center">
        <p className="text-lg text-[#f2c14e] sm:text-2xl" style={DISPLAY}>Match found</p>
        <div className="mt-5 flex items-center justify-center gap-2 sm:gap-8">
          {side(me, -1, "#f2c14e")}
          <motion.span initial={reduce ? false : { scale: 2.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.2, type: "spring", stiffness: 300, damping: 18 }}
            className="grid h-14 w-14 shrink-0 place-items-center rounded-full border-4 border-[#8a5a12] bg-[linear-gradient(180deg,#ffd86b,#d99a1e)] text-lg text-[#2a1808] sm:h-20 sm:w-20 sm:text-2xl" style={DISPLAY}>VS</motion.span>
          {side(opponent, 1, "#e0654a")}
        </div>
        <p className="mx-auto mt-6 max-w-sm truncate text-sm text-[#cfe3d6]">{title}</p>
        <motion.p key={n} initial={reduce ? false : { scale: 1.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 340, damping: 22 }} aria-live="assertive"
          className="mt-2 h-24 text-7xl text-[#fdf3dc] [text-shadow:0_6px_0_#3d2313] sm:h-28 sm:text-8xl" style={DISPLAY}>{n === 0 ? "Go!" : n > 3 ? "Get set" : n}</motion.p>
      </div>
    </motion.div>
  );
}
