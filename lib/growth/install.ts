"use client";

import { useSyncExternalStore } from "react";

/** The browser's install event is fired once, early; this keeps it so the card and the account menu can both use it. */
export type InstallEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };
let ev: InstallEvent | null = null;
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());
if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); ev = e as InstallEvent; emit(); });
  window.addEventListener("appinstalled", () => { ev = null; emit(); });
}
const subscribe = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };

export const useInstallEvent = () => useSyncExternalStore(subscribe, () => ev, () => null);
export async function runInstall(e: InstallEvent): Promise<boolean> { await e.prompt(); const r = await e.userChoice; if (r.outcome === "accepted") { ev = null; emit(); } return r.outcome === "accepted"; }

/** iPhone or iPad Safari that is not yet installed: no install event exists, so the person adds it by hand. */
export function isIosSafariBrowser(): boolean {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent;
  const standalone = window.matchMedia?.("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
  const isIos = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  return isIos && /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua) && !standalone;
}
