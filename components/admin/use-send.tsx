"use client";

/** Sends an admin change. If the server asks for a fresh authenticator code, asks for it and sends the same change again. */
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { CodeForm, Panel } from "@/components/admin/ui";

export function useSend(goSecurity: () => void) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState<{ run: () => void; factorId: string } | null>(null);

  const send = async (url: string, body: Record<string, unknown>, done: (out: { requested?: boolean }) => void) => {
    setBusy(true); setError(null);
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).catch(() => null);
    const out = await res?.json().catch(() => ({}));
    setBusy(false);
    if (res?.ok) { setPending(null); done(out ?? {}); return; }
    if (out?.need === "code") {
      const factor = (await createClient().auth.mfa.listFactors()).data?.totp?.[0];
      if (factor) setPending({ factorId: factor.id, run: () => void send(url, body, done) });
      else { setError("Set up your authenticator first, under Security."); goSecurity(); }
      return;
    }
    setError(out?.error || "That did not work.");
  };

  const notice = (
    <>
      {error && <p role="alert" className="text-[13px] font-semibold text-rose-700 dark:text-rose-300">{error}</p>}
      {pending && <Panel title="Confirm it is you"><CodeForm factorId={pending.factorId} onCancel={() => setPending(null)} onDone={() => { const p = pending; setPending(null); p.run(); }} /></Panel>}
    </>
  );
  return { send, busy, notice };
}
