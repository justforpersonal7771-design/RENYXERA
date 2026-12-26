"use client";

import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { Flag, Loader2, X } from "lucide-react";
import { useToastStore } from "@/store/use-toast-store";
import { useAuthStore } from "@/store/use-auth-store";
import { TurnstileWidget, type TurnstileHandle } from "@/components/auth/turnstile-widget";

const STUDY_REASONS = [
  ["wrong_answer", "Something is wrong or misleading"],
  ["solution", "A step, formula or answer is wrong"],
  ["figure", "A figure, table or lab is broken"],
  ["typo", "Typo or formatting problem"],
  ["other", "Something else"],
] as const;
const REASONS = [
  ["wrong_answer", "Answer key looks wrong"],
  ["solution", "Solution is unclear or wrong"],
  ["figure", "Figure or table is broken"],
  ["typo", "Typo or formatting problem"],
  ["other", "Something else"],
] as const;

/**
 * 6D: "Report an issue" on any question. Opens a small dialog; the report goes to
 * /api/report (guests and members).
 */
export function ReportIssueButton({ questionId, source = "app", compact = false, study }: { questionId: string; source?: "app" | "public" | "review"; compact?: boolean; /** Study content instead of a question: wording changes and the topic name is sent along so we can find the place. */ study?: { context: string } }) {
  const [open, setOpen] = useState(false);
  const mounted = typeof document !== "undefined"; // the dialog is portalled; it renders nothing while closed, so server and client markup agree
  const [reason, setReason] = useState<(typeof REASONS)[number][0]>("wrong_answer");
  const [details, setDetails] = useState("");
  const [busy, setBusy] = useState(false);
  const [doneFor, setDoneFor] = useState<string | null>(null); // question id already reported (derived, so it resets on its own when the question changes)
  const done = doneFor === questionId;
  const reasons = study ? STUDY_REASONS : REASONS;
  const what = study ? "this topic" : "this question";
  const signedIn = !!useAuthStore((s) => s.user);
  const [captcha, setCaptcha] = useState<string | null>(null);
  const turnstileRef = useRef<TurnstileHandle>(null);

  const submit = async () => {
    if (!signedIn && !captcha) { useToastStore.getState().show("Please wait for the quick security check to finish, then send again.", "info"); return; }
    setBusy(true);
    try {
      const res = await fetch("/api/report", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ questionId, reason, details: ((study ? `[${study.context}] ` : "") + details.trim()).trim().slice(0, 1000) || undefined, source, captcha: signedIn ? undefined : captcha }) });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(j.error || "Couldn't send that right now.");
      setDoneFor(questionId); setOpen(false); setDetails("");
      useToastStore.getState().show("Thanks, we'll take a look.", "success");
    } catch (e) {
      useToastStore.getState().show((e as Error).message, "error");
    } finally { setBusy(false); turnstileRef.current?.reset(); }
  };

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} title={`Report an issue with ${what}`} aria-label={`Report an issue with ${what}`}
        className={`act-btn ${compact ? "" : study ? "act-btn--label" : "act-btn--label"}`}>
        <Flag className={`h-4 w-4 ${done ? "fill-rose-500 text-rose-500" : ""}`} aria-hidden />{!compact && (done ? "Reported" : study ? "Report a mistake" : "Report an issue")}
      </button>
      {mounted && createPortal(
        <AnimatePresence>
          {open && (
            <motion.div className="fixed inset-0 z-[80] grid place-items-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <button aria-label="Close" className="absolute inset-0 bg-black/45 backdrop-blur-sm" onClick={() => setOpen(false)} />
              <motion.div role="dialog" aria-modal="true" aria-label="Report an issue" className="relative w-full max-w-md rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 popover-surface"
                initial={{ scale: 0.95, y: 10 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 10 }} transition={{ type: "spring", stiffness: 420, damping: 30 }}>
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-extrabold text-[var(--text-primary)] flex items-center gap-2"><Flag className="w-4 h-4 text-rose-500" /> {study ? "Report a mistake" : "Report an issue"}</h2>
                  <button type="button" onClick={() => setOpen(false)} className="p-1.5 rounded-lg hover:bg-[var(--surface-secondary)] cursor-pointer" aria-label="Close"><X className="w-4 h-4" /></button>
                </div>
                <p className="mt-1 text-xs text-[var(--text-muted)]">Tell us what is wrong and we will look into it.</p>
                <fieldset className="mt-4 space-y-1.5">
                  <legend className="sr-only">What&apos;s wrong?</legend>
                  {reasons.map(([v, l]) => (
                    <label key={v} className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 text-sm cursor-pointer ${reason === v ? "border-[#0f6b4a]/50 bg-[#0f6b4a]/10 text-[var(--text-primary)]" : "border-[var(--border)] text-[var(--text-secondary)]"}`}>
                      <input type="radio" name={`reason-${questionId}`} value={v} checked={reason === v} onChange={() => setReason(v)} className="accent-[#0f6b4a]" />{l}
                    </label>
                  ))}
                </fieldset>
                <textarea value={details} onChange={(e) => setDetails(e.target.value.slice(0, 1000))} rows={3} placeholder={study ? "Which line or step, and what should it say? (optional)" : "Anything that helps us fix it (optional)"} aria-label="Anything that helps us fix it (optional)"
                  className="mt-3 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] p-3 text-sm text-[var(--text-primary)] outline-none focus:border-[#0f6b4a]/60" />
                {!signedIn && <div className="mt-3"><TurnstileWidget ref={turnstileRef} onToken={setCaptcha} /></div>}
                <div className="mt-4 flex justify-end gap-2">
                  <button type="button" onClick={() => setOpen(false)} className="h-10 px-4 rounded-xl text-sm font-semibold text-[var(--text-secondary)] hover:bg-[var(--surface-secondary)] cursor-pointer">Cancel</button>
                  <button type="button" onClick={submit} disabled={busy} className="h-10 px-4 rounded-xl bg-gradient-to-r from-[#0f6b4a] to-[#067f58] text-white text-sm font-bold shadow-md disabled:opacity-60 inline-flex items-center gap-2 cursor-pointer">
                    {busy && <Loader2 className="w-4 h-4 animate-spin" />} Send report
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>, document.body)}
    </>
  );
}
