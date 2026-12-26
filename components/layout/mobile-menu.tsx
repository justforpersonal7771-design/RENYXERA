"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { openLeaderboard } from "@/components/layout/leaderboard-panel";
import { CalendarDays, ListTodo, ShieldCheck, Target, Trophy, Wrench, X, type LucideIcon } from "lucide-react";
import { useStaffRole } from "@/components/admin/use-staff";
import { SocialDot } from "@/components/friends/social-dot";
import { TOOLS_HOME } from "@/lib/seo/tools";
import { MentorGlyph } from "@/components/brand/mentor-logo";

export type MenuTile = { label: string; hint: string; tint: string; href: string; icon: LucideIcon; active: boolean; wide?: boolean };

/**
 * Full-screen phone menu (13 Dec 2026). Opens from the dock's "More" button (the navbar no longer has a second Workspace button).
 * Switching it on or off sweeps three flat colour layers (light green, dark green, then the page surface) up the screen one after another, the same three
 * colours as the logo; the content then rises in. Two sections: Workspace (AI chat, planner, to-do, focus target, tools) and More from RENYXERA (the pages
 * that are not in the dock). Planner, to-do and focus target open their normal panels through the `renyxera:ws` event handled by the top bar.
 */
const EASE = [0.65, 0, 0.35, 1] as const;
const LAYERS = ["#4af5bf", "#067f58", "var(--background)"];

export function MobileMenu({ open, onClose, rest }: { open: boolean; onClose: () => void; rest: MenuTile[] }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const staff = useStaffRole();
  if (!mounted) return null;
  const ws = (what: string) => () => { onClose(); window.setTimeout(() => window.dispatchEvent(new CustomEvent("renyxera:ws", { detail: what })), 380); };
  const wsTiles = [
    { k: "chat", label: "AI Mentor chat", hint: "Ask about any question or topic", icon: MentorGlyph, tint: "peri", href: "/ai-mentor/chat?new=1&from=bar" },
    { k: "planner", label: "Study planner", hint: "Today's blocks and your calendar", icon: CalendarDays, tint: "sky", onClick: ws("planner") },
    { k: "todo", label: "To-do list", hint: "Quick tasks beside your plan", icon: ListTodo, tint: "butter", onClick: ws("todo") },
    { k: "focus", label: "Focus target", hint: "Study only part of the syllabus", icon: Target, tint: "rose", onClick: ws("focus") },
    { k: "board", label: "Leaderboard", hint: "Ranks for mocks and practice", icon: Trophy, tint: "rose", onClick: () => { onClose(); window.setTimeout(openLeaderboard, 380); } },
    { k: "tools", label: "Tools", hint: "Calculators, planners and downloads", icon: Wrench, tint: "butter", href: TOOLS_HOME },
    ...(staff ? [{ k: "admin", label: "Admin", hint: "Numbers, staff and records", icon: ShieldCheck, tint: "mint", href: "/admin" }] : []),
  ];
  let n = 0;
  const tileMotion = () => ({ initial: { opacity: 0, y: 26 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5, ease: [0.23, 1, 0.32, 1] as const, delay: 0.42 + 0.045 * n++ } });
  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="lg:hidden fixed inset-0 z-[80]" role="dialog" aria-label="Menu">
          {LAYERS.map((bg, i) => (
            <motion.div key={i} aria-hidden className="absolute inset-0" style={{ background: bg, zIndex: i + 1 }}
              initial={{ clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }}
              transition={{ duration: 0.5, ease: EASE, delay: i * 0.09 }} />
          ))}
          <motion.div className="absolute inset-0 z-[4] overflow-y-auto overscroll-contain px-4 pb-10 pt-[max(18px,env(safe-area-inset-top))]"
            initial={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.15 } }}>
            <div className="flex items-center justify-between pb-4">
              <motion.p {...tileMotion()} className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[var(--text-muted)]">Menu</motion.p>
              <button type="button" onClick={onClose} aria-label="Close menu" className="grid h-11 w-11 place-items-center border border-[var(--text-primary)] bg-transparent text-[var(--text-primary)]"><X className="h-5 w-5" /></button>
            </div>
            <motion.h2 {...tileMotion()} className="mb-3 font-[var(--font-display)] text-[34px] font-extrabold leading-none tracking-[-0.04em] text-[var(--text-primary)]">Workspace</motion.h2>
            <ul className="grid grid-cols-2 gap-2.5">
              {wsTiles.map((t, i) => {
                const inner = (
                  <>
                    <span className="grid h-10 w-10 shrink-0 place-items-center bg-[var(--surface)] shadow-sm"><t.icon className="h-5 w-5" aria-hidden /></span>
                    <span className="min-w-0"><span className="block text-sm font-extrabold leading-tight text-[var(--text-primary)]">{t.label}</span><span className="mt-0.5 block text-[11px] font-semibold leading-snug text-[var(--text-secondary)]">{t.hint}</span></span>
                  </>
                );
                const cls = "flex h-full w-full flex-col gap-3 border border-[color-mix(in_srgb,currentColor_16%,transparent)] p-3.5 text-left active:scale-[.98] transition-transform";
                const st = { background: `var(--tint-${t.tint})`, color: `var(--tint-${t.tint}-ink)` };
                return (
                  <motion.li key={t.k} {...tileMotion()} className={i === wsTiles.length - 1 && wsTiles.length % 2 === 1 ? "col-span-2" : ""}>
                    {"href" in t && t.href ? <Link href={t.href} onClick={onClose} style={st} className={cls}>{inner}</Link> : <button type="button" onClick={t.onClick} style={st} className={cls}>{inner}</button>}
                  </motion.li>
                );
              })}
            </ul>
            <motion.h2 {...tileMotion()} className="mb-3 mt-8 font-[var(--font-display)] text-[34px] font-extrabold leading-none tracking-[-0.04em] text-[var(--text-primary)]">More</motion.h2>
            <ul className="grid grid-cols-2 gap-2.5">
              {rest.map((r, i) => (
                <motion.li key={r.label} {...tileMotion()} className={r.wide || (i === rest.length - 1 && rest.filter((x) => !x.wide).length % 2 === 1) ? "col-span-2" : ""}>
                  <Link href={r.href} onClick={onClose} aria-current={r.active ? "page" : undefined}
                    style={{ background: `var(--tint-${r.tint})`, color: `var(--tint-${r.tint}-ink)` }}
                    className="relative flex h-full flex-col gap-3 overflow-hidden border border-[color-mix(in_srgb,currentColor_16%,transparent)] p-3.5 active:scale-[.98] transition-transform">
                    <span className="relative grid h-10 w-10 shrink-0 place-items-center bg-[var(--surface)] shadow-sm">
                      <r.icon className="h-5 w-5" aria-hidden />
                      {r.href === "/citadel-clash" ? <SocialDot className="absolute -right-1.5 -top-1.5" /> : null}
                    </span>
                    <span className="min-w-0"><span className="block text-sm font-extrabold leading-tight text-[var(--text-primary)]">{r.label}</span><span className="mt-0.5 block text-[11px] font-semibold leading-snug text-[var(--text-secondary)]">{r.hint}</span></span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
