"use client";

import { useRef, useState } from "react";
import { emailProblem, passwordProblem, friendlyAuthError } from "@/lib/auth-messages";
import { FieldError } from "@/components/auth/field-error";
import { TurnstileWidget, type TurnstileHandle } from "@/components/auth/turnstile-widget";
import Link from "next/link";
import { Loader2, CheckCircle2, ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface ForgotPasswordFormProps {
  onSwitchToLogin?: () => void;
}

export function ForgotPasswordForm({ onSwitchToLogin }: ForgotPasswordFormProps) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{ email?: string | null; password?: string | null }>({});
  const turnstileRef = useRef<TurnstileHandle>(null);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const fe = { email: emailProblem(email) };
    setFieldErrors(fe);
    if (fe.email) return;
    setError(null);
    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/callback?next=/reset-password/confirm`,
        captchaToken: captchaToken ?? undefined,
      });
      if (error) {
        turnstileRef.current?.reset();
        setError(friendlyAuthError(error.message));
        setLoading(false);
        return;
      }
      setSubmitted(true);
    } catch (err: any) {
      setError(err?.message || "Could not reach the sign-in service. Check your connection and try again.");
      setLoading(false);
    }
  }

  const BackLink = ({ children }: { children: React.ReactNode }) =>
    onSwitchToLogin ? (
      <button type="button" onClick={onSwitchToLogin} className="font-semibold text-[#0f6b4a] dark:text-[#4af5bf] hover:underline">
        {children}
      </button>
    ) : (
      <Link href="/login" className="font-semibold text-[#0f6b4a] dark:text-[#4af5bf] hover:underline">
        {children}
      </Link>
    );

  if (submitted) {
    return (
      <div className="text-center">
        <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-3" />
        <h1 className="text-lg font-display font-bold text-[var(--text-primary)] mb-1.5">Check your inbox</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          If an account exists for <span className="font-semibold text-[var(--text-primary)]">{email}</span>, a reset link is on its way.
        </p>
        <div className="inline-block mt-5 text-sm">
          <BackLink>Back to sign in</BackLink>
        </div>
      </div>
    );
  }

  return (
    <div>
      {onSwitchToLogin && (
        <button
          type="button"
          onClick={onSwitchToLogin}
          aria-label="Back to sign in"
          className="mb-3 -ml-1.5 flex items-center gap-1 text-xs font-bold text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back
        </button>
      )}
      <h1 className="text-xl font-display font-bold text-[var(--text-primary)] mb-1">Reset your password</h1>
      <p className="text-sm text-[var(--text-secondary)] mb-6">We&apos;ll email you a link to set a new one.</p>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3.5">
        <div>
          <label htmlFor="forgot-email" className="block text-xs font-bold text-[var(--text-secondary)] mb-1.5">
            Email
          </label>
          <input
            id="forgot-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setFieldErrors((f) => ({ ...f, email: null })); }}
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0f6b4a]"
            placeholder="you@example.com"
          />
          <FieldError message={fieldErrors.email} />
        </div>

        <TurnstileWidget ref={turnstileRef} onToken={setCaptchaToken} />

        {error && (
          <p role="alert" className="text-xs font-semibold text-rose-500 bg-rose-500/10 border border-rose-500/20 rounded-lg px-3 py-2">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading || !captchaToken}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0f6b4a] hover:bg-[#0f6b4a] active:bg-[#0f6b4a] text-white font-bold text-sm px-4 py-2.5 transition-colors disabled:opacity-50 disabled:pointer-events-none mt-1"
        >
          {loading && <Loader2 className="w-4 h-4 animate-spin" />}
          Send reset link
        </button>
      </form>

      {!onSwitchToLogin && (
        <p className="text-center text-sm text-[var(--text-secondary)] mt-6">
          <BackLink>Back to sign in</BackLink>
        </p>
      )}
    </div>
  );
}
