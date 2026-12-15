"use client";

/**
 * Settings for the AI desk (15 Dec 2026): a small square modal that opens on the spot, so the desk never needs a trip to the profile page.
 * Theme, motion, reminders and the Look; everything saves on this device the moment it is chosen.
 */
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Settings2, X } from "lucide-react";
import { useTheme } from "next-themes";
import { switchTheme } from "@/lib/theme/switch-theme";
import { usePreferencesStore, type MotionPref } from "@/store/use-preferences-store";
import { effectiveLookId, useLookStore } from "@/store/use-look-store";
import { lookById } from "@/lib/looks/looks";

function Seg<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: { id: T; label: string }[]; onChange: (v: T) => void }) {
  return (
    <div className="border-b border-[var(--border)] py-4">
      <p className="font-mono text-[10.5px] font-bold uppercase tracking-[.14em] text-[var(--text-secondary)]">{label}</p>
      <div role="radiogroup" aria-label={label} className="mt-2 inline-flex border border-[var(--text-primary)]">
        {options.map((o) => (
          <button key={o.id} type="button" role="radio" aria-checked={value === o.id} onClick={() => onChange(o.id)}
            className={`h-9 px-4 text-[12px] font-extrabold uppercase tracking-[.08em] transition-colors ${value === o.id ? "bg-[var(--text-primary)] text-[var(--surface)]" : "text-[var(--text-primary)] sq-hover"}`}>{o.label}</button>
        ))}
      </div>
    </div>
  );
}

export function AiSettingsButton() {
  const [open, setOpen] = useState(false);
  const [host, setHost] = useState(false);
  const { theme, resolvedTheme, setTheme } = useTheme();
  const motionPref = usePreferencesStore((s) => s.motion);
  const setMotion = usePreferencesStore((s) => s.setMotion);
  const reminders = usePreferencesStore((s) => s.reminders);
  const setReminders = usePreferencesStore((s) => s.setReminders);
  const lookState = useLookStore();
  const look = lookById(effectiveLookId(lookState));
  const btn = useRef<HTMLButtonElement>(null);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- the document exists only after mount
  useEffect(() => setHost(true), []);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);
  const cur = (theme === "system" ? "system" : resolvedTheme === "dark" ? "dark" : "light") as "light" | "dark" | "system";
  const pickTheme = (t: "light" | "dark" | "system") => {
    if (t === "system") { setTheme("system"); return; }
    const r = btn.current?.getBoundingClientRect();
    switchTheme(t, setTheme, r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : undefined);
  };
  return (
    <>
      <button ref={btn} type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-expanded={open} className="bare-back" aria-label="Settings">
        <Settings2 className="h-4 w-4" aria-hidden /><span className="hidden sm:inline">Settings</span>
      </button>
      {host && createPortal(
        <AnimatePresence>
          {open && (
            <motion.div className="fixed inset-0 z-[450] grid place-items-center bg-[rgba(8,17,13,.5)] p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
              <motion.div role="dialog" aria-modal="true" aria-label="AI desk settings" onClick={(e) => e.stopPropagation()}
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
                className="w-full max-w-md border border-[var(--text-primary)] bg-[var(--surface)] p-6 shadow-[8px_8px_0_var(--text-primary)]">
                <div className="flex items-start justify-between gap-4 border-b border-[var(--text-primary)] pb-4">
                  <div>
                    <p className="font-mono text-[10.5px] font-bold uppercase tracking-[.14em] text-[var(--text-secondary)]">AI desk</p>
                    <h2 className="mt-1 text-3xl font-black leading-none tracking-[-0.03em] text-[var(--text-primary)]">Settings</h2>
                  </div>
                  <button type="button" onClick={() => setOpen(false)} aria-label="Close settings" className="grid h-9 w-9 place-items-center border border-[var(--text-primary)] sq-hover"><X className="h-4 w-4" /></button>
                </div>
                <Seg label="Theme" value={cur} onChange={pickTheme} options={[{ id: "light", label: "Light" }, { id: "dark", label: "Dark" }, { id: "system", label: "Device" }]} />
                <Seg<MotionPref> label="Motion" value={motionPref} onChange={setMotion} options={[{ id: "system", label: "Device" }, { id: "reduce", label: "Calm" }, { id: "full", label: "Full" }]} />
                <Seg label="Study reminders" value={reminders ? "on" : "off"} onChange={(v) => setReminders(v === "on")} options={[{ id: "on", label: "On" }, { id: "off", label: "Off" }]} />
                <div className="flex items-center justify-between gap-3 py-4">
                  <p className="text-sm text-[var(--text-secondary)]">Look: <b className="text-[var(--text-primary)]">{look.name}</b></p>
                  <Link href="/profile#design" onClick={() => setOpen(false)} className="text-sm font-bold text-[var(--text-primary)] underline underline-offset-4">All settings</Link>
                </div>
                <p className="border-t border-[var(--border)] pt-3 text-xs text-[var(--text-muted)]">Saved on this device as you choose.</p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>, document.body)}
    </>
  );
}
