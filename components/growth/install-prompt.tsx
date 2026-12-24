"use client";

import { useEffect, useState } from "react";
import { Download, Share, SquarePlus, X } from "lucide-react";
import { useAuthStore } from "@/store/use-auth-store";

type InstallEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };
const DISMISS = "renyxera.install-dismissed";
const VISITS = "renyxera.visits";

/**
 * Install card, shown from the second visit on (never on a first screen), only when the app can be installed:
 * Android and desktop Chrome or Edge get an Install button; iPhone and iPad Safari have no install event, so they get the
 * Share, then Add to Home Screen steps. Hidden once installed or dismissed.
 */
export function InstallPrompt() {
  const user = useAuthStore((s) => s.user);
  const [ev, setEv] = useState<InstallEvent | null>(null);
  const [hidden, setHidden] = useState(true);
  const [ios, setIos] = useState(false);
  const [seasoned, setSeasoned] = useState(false);

  /* eslint-disable react-hooks/set-state-in-effect -- device facts (visits, platform, install event) exist only in the browser */
  useEffect(() => {
    try { setHidden(localStorage.getItem(DISMISS) === "1"); } catch { setHidden(false); }
    try {
      // one count per browser session, so reloads do not make a first-time visitor look like a returning one
      if (!sessionStorage.getItem(VISITS)) { sessionStorage.setItem(VISITS, "1"); localStorage.setItem(VISITS, String(Number(localStorage.getItem(VISITS) ?? "0") + 1)); }
      setSeasoned(Number(localStorage.getItem(VISITS) ?? "0") >= 2);
    } catch { setSeasoned(true); }
    const ua = navigator.userAgent;
    const standalone = window.matchMedia?.("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
    const isIos = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
    const safari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);
    setIos(isIos && safari && !standalone);
    const onPrompt = (e: Event) => { e.preventDefault(); setEv(e as InstallEvent); };
    const onInstalled = () => setEv(null);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => { window.removeEventListener("beforeinstallprompt", onPrompt); window.removeEventListener("appinstalled", onInstalled); };
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  if (!user || hidden || !seasoned || (!ev && !ios)) return null;
  const dismiss = () => { setHidden(true); try { localStorage.setItem(DISMISS, "1"); } catch { /* ignore */ } };
  return (
    <div className="flex items-start gap-3 border-2 border-[var(--text-primary)] bg-[var(--surface)] px-4 py-3 shadow-[3px_3px_0_#0f6b4a] dark:shadow-[3px_3px_0_#4af5bf]" role="region" aria-label="Install app">
      <Download className="mt-0.5 h-5 w-5 shrink-0 text-[#0f6b4a] dark:text-[#4af5bf]" aria-hidden />
      <div className="min-w-0 flex-1 text-sm text-[var(--text-secondary)]">
        <p><span className="font-extrabold text-[var(--text-primary)]">Install RENYXERA</span> on your home screen for one-tap practice.</p>
        {ev ? null : (
          <p className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs">
            Tap <Share className="inline h-4 w-4 text-[var(--text-primary)]" aria-label="Share" /> then <SquarePlus className="inline h-4 w-4 text-[var(--text-primary)]" aria-hidden /> <b className="text-[var(--text-primary)]">Add to Home Screen</b>.
          </p>
        )}
      </div>
      {ev && (
        <button type="button" onClick={async () => { await ev.prompt(); const r = await ev.userChoice; if (r.outcome === "accepted") setEv(null); else dismiss(); }}
          className="h-10 shrink-0 cursor-pointer border-2 border-[var(--text-primary)] bg-[var(--text-primary)] px-4 font-mono text-xs font-bold uppercase tracking-widest text-[var(--surface)]">Install</button>
      )}
      <button type="button" onClick={dismiss} aria-label="Dismiss" className="-m-1.5 shrink-0 cursor-pointer p-2.5 text-[var(--text-muted)] hover:text-[var(--text-primary)]"><X className="h-4 w-4" /></button>
    </div>
  );
}
