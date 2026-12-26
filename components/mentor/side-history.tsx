"use client";

/** Shared by the Mentor chat and the Tutor: the history panel's open state, its logo button, and the slot in the slim top bar. */
import { useCallback, useEffect, useLayoutEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { MentorLogo } from "@/components/brand/mentor-logo";

const KEY = "mentor_side";
const read = () => { try { return localStorage.getItem(KEY) !== "0"; } catch { return true; } };
let hydrated = false; // after the first paint, a new screen can start from the saved choice straight away

/** `animate` stays false until the saved choice is on screen, so switching Mentor/Tutor never plays a collapse. */
export function useSideOpen() {
  const [open, setOpen] = useState(() => (hydrated ? read() : true));
  const [animate, setAnimate] = useState(false);
  useLayoutEffect(() => { setOpen(read()); }, []);
  useEffect(() => { const t = requestAnimationFrame(() => { hydrated = true; setAnimate(true); }); return () => cancelAnimationFrame(t); }, []);
  const toggle = useCallback(() => setOpen((v) => { try { localStorage.setItem(KEY, v ? "0" : "1"); } catch { /* private mode */ } return !v; }), []);
  return { open, toggle, animate };
}

/** The logo doubles as the history toggle: on hover or focus it turns into the collapse (or expand) icon. */
export function LogoToggle({ open, onClick, label }: { open: boolean; onClick: () => void; label: string }) {
  const Icon = open ? PanelLeftClose : PanelLeftOpen;
  return (
    <button type="button" onClick={onClick} aria-label={label} title={label} className="group/logo relative grid h-9 w-9 shrink-0 cursor-pointer place-items-center">
      <MentorLogo className="h-8 transition duration-200 group-hover/logo:scale-75 group-hover/logo:opacity-0 group-focus-visible/logo:scale-75 group-focus-visible/logo:opacity-0" mode="blink" />
      <Icon className="absolute h-5 w-5 scale-75 text-[var(--text-primary)] opacity-0 transition duration-200 group-hover/logo:scale-100 group-hover/logo:opacity-100 group-focus-visible/logo:scale-100 group-focus-visible/logo:opacity-100" />
    </button>
  );
}

/** Puts its children into the slim top bar of the full-screen AI screens. */
export function BarSlot({ children }: { children: ReactNode }) {
  const [el, setEl] = useState<HTMLElement | null>(null);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- the bar is outside this tree and exists only after mount
  useEffect(() => { setEl(document.getElementById("bare-slot")); }, []);
  return el ? createPortal(children, el) : null;
}
