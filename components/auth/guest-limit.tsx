"use client";

/**
 * A visitor who is not signed in gets 30 minutes of the app (owner, 26 Dec 2026), then has to sign up or sign in to go on.
 * Only time with the tab on screen counts, kept on this device. Legal and auth pages are outside this layout; a test that
 * is running is never cut off (the lock waits until it is over). This is a nudge, not security: clearing site data resets it.
 */
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuthStore } from "@/store/use-auth-store";
import { useToastStore } from "@/store/use-toast-store";

export const GUEST_SECONDS = 30 * 60;
const KEY = "renyxera_guest_secs";
const STEP = 5;
const read = () => { try { return Number(localStorage.getItem(KEY)) || 0; } catch { return 0; } };

export function GuestLimit() {
  const user = useAuthStore((s) => s.user);
  const loading = useAuthStore((s) => s.loading);
  const path = usePathname() ?? "/";
  const [used, setUsed] = useState(0);
  const guest = !loading && !user;

  useEffect(() => {
    if (!guest) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads the saved time once the visitor is known to be a guest
    setUsed(read());
    const t = setInterval(() => {
      if (document.visibilityState !== "visible") return;
      const before = read();
      const next = Math.min(GUEST_SECONDS, before + STEP);
      try { localStorage.setItem(KEY, String(next)); } catch { return; }
      setUsed(next);
      for (const min of [10, 2]) {
        const at = GUEST_SECONDS - min * 60;
        if (before < at && next >= at) useToastStore.getState().show(`${min} minutes left as a guest. Sign up free to keep going.`, "info");
      }
    }, STEP * 1000);
    return () => clearInterval(t);
  }, [guest]);

  const inTest = path.startsWith("/exam/session") || path.startsWith("/revision/session");
  if (!guest || used < GUEST_SECONDS || inTest) return null;

  const next = encodeURIComponent(path);
  return (
    <div role="dialog" aria-modal="true" aria-labelledby="guest-limit-title" className="fixed inset-0 z-[260] grid place-items-center overflow-y-auto bg-[var(--background)] p-5">
      <div className="w-full max-w-lg border-2 border-[var(--text-primary)] bg-[var(--surface)] p-6 shadow-[6px_6px_0_var(--text-primary)] sm:p-8">
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--text-secondary)]">Your 30 free minutes are over</p>
        <h2 id="guest-limit-title" className="mt-3 font-display text-4xl font-extrabold leading-[1.04] tracking-tight text-[var(--text-primary)]">Create your free account to go on.</h2>
        <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">It takes a minute. You pick your GATE paper, and what you have done on this device stays with you.</p>
        <Link href={`/signup?redirect=${next}`} data-no-wipe className="mt-6 flex h-12 w-full items-center justify-center border-2 border-[var(--text-primary)] bg-[var(--text-primary)] font-mono text-[12px] font-extrabold uppercase tracking-[0.12em] text-[var(--background)]">Sign up free</Link>
        <Link href={`/login?redirect=${next}`} className="mt-3 flex h-12 w-full items-center justify-center border-2 border-[var(--text-primary)] font-mono text-[12px] font-extrabold uppercase tracking-[0.12em] text-[var(--text-primary)]">I have an account</Link>
        <p className="mt-4 text-center text-xs text-[var(--text-muted)]"><Link href="/privacy" className="underline">Privacy</Link> · <Link href="/terms" className="underline">Terms</Link></p>
      </div>
    </div>
  );
}
