"use client";

/** The few shared pieces of the admin screens: dense, square, ink rules, mono labels (the app's look, tighter). */
import { useState, type ReactNode } from "react";
import { createClient } from "@/lib/supabase/client";

export type Me = { id: string; role: string; legacy: boolean; aal2: boolean; permissions: string[]; assignable: string[] };

export const LABEL = "font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-[var(--text-secondary)]";
export const FIELD = "h-10 w-full rounded-none border-2 border-[var(--text-primary)] bg-[var(--surface)] px-3 text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0f6b4a]";
export const BTN = "inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-none border-2 border-[var(--text-primary)] px-4 font-mono text-[11px] font-extrabold uppercase tracking-[0.1em] disabled:cursor-default disabled:opacity-40";
export const BTN_MAIN = `${BTN} bg-[var(--text-primary)] text-[var(--background)]`;
export const BTN_SOFT = `${BTN} bg-[var(--surface)] text-[var(--text-primary)]`;

export function Panel({ title, aside, children }: { title: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <section className="border-2 border-[var(--text-primary)] bg-[var(--surface)]">
      <header className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--text-primary)] px-3 py-2">
        <h2 className="font-mono text-[11px] font-extrabold uppercase tracking-[0.14em] text-[var(--text-primary)]">{title}</h2>
        {aside}
      </header>
      <div className="p-3 sm:p-4">{children}</div>
    </section>
  );
}

export const Note = ({ children }: { children: ReactNode }) => <p className="border-2 border-[var(--text-primary)] border-l-[8px] bg-[var(--surface)] px-3 py-2 text-[13px] text-[var(--text-primary)]">{children}</p>;

/** Six digits from the authenticator app. Success upgrades this session, so the change that asked for it can run. */
export function CodeForm({ factorId, onDone, onCancel }: { factorId: string; onDone: () => void; onCancel?: () => void }) {
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  return (
    <form className="flex flex-wrap items-end gap-2" onSubmit={async (e) => {
      e.preventDefault(); if (code.length !== 6) return;
      setBusy(true); setError(null);
      const { error: err } = await createClient().auth.mfa.challengeAndVerify({ factorId, code });
      setBusy(false);
      if (err) { setError("That code did not work. Use the newest one."); return; }
      onDone();
    }}>
      <label className="block">
        <span className={LABEL}>Authenticator code</span>
        <input autoFocus inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} className={`${FIELD} mt-1 !w-36 font-mono !text-lg tracking-[0.3em]`} />
      </label>
      <button type="submit" data-no-wipe disabled={busy || code.length !== 6} className={BTN_MAIN}>{busy ? "Checking" : "Confirm"}</button>
      {onCancel && <button type="button" onClick={onCancel} className={BTN_SOFT}>Cancel</button>}
      {error && <p role="alert" className="w-full text-[13px] font-semibold text-rose-700 dark:text-rose-300">{error}</p>}
    </form>
  );
}
