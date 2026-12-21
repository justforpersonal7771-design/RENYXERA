"use client";

import { BrandMark } from "@/components/brand/wordmark";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { motion } from "motion/react";
import { useAuthModalStore } from "@/store/use-auth-modal-store";
import { usePathname, useRouter } from "next/navigation";
import { LoginForm } from "@/components/auth/login-form";
import { SignupForm } from "@/components/auth/signup-form";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

/**
 * Mounted once in client-layout.tsx (dashboard shell only — the standalone /login and
 * /signup routes under (auth) render LoginForm/SignupForm directly, without this
 * wrapper, since they need to work as real pages for deep links, password-reset
 * redirects, and the OAuth callback flow). This is the everyday entry point: clicking
 * "Sign In" in the topbar opens this instead of navigating away from whatever the user
 * was doing.
 */
export function AuthModal() {
  const { isOpen, mode, redirectTo, close, setMode } = useAuthModalStore();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  // Signing in is a full-screen page, not a popup: every "Sign in" and "Create account" button lands on /login or /signup and comes back to where it was pressed.
  const router = useRouter();
  const here = usePathname() ?? "/";
  useEffect(() => {
    if (!isOpen) return;
    const back = redirectTo && redirectTo !== "/" ? redirectTo : here;
    const to = mode === "signup" ? "/signup" : mode === "forgot" ? "/reset-password" : "/login";
    close();
    router.push(back && back !== "/" && !/^\/(login|signup|reset-password)/.test(back) ? `${to}?redirect=${encodeURIComponent(back)}` : to);
  }, [isOpen, mode, redirectTo, here, close, router]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, close]);

  if (true) return null;
  // eslint-disable-next-line no-unreachable -- the popup below is kept for reference; sign-in now lives on its own pages
  if (!isOpen || !mounted) return null;

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#0e1a14]/70"
      onClick={close}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 380, damping: 30 }}
        className="relative w-full max-w-md overflow-hidden border-2 border-[var(--text-primary)] bg-[var(--surface)] p-7 shadow-[8px_8px_0_var(--text-primary)] sm:p-9"
      >
        {/* Brand ribbon accent + soft color glows behind the glass */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-[#0f6b4a]" />

        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute top-4 right-4 z-10 p-1.5 border border-[var(--text-primary)] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="relative z-10">
          <BrandMark className="mb-4 h-10 w-10" />

          {mode === "login" && (
            <LoginForm
              redirectTo={redirectTo}
              onSuccess={close}
              onSwitchToSignup={() => setMode("signup")}
              onSwitchToForgot={() => setMode("forgot")}
              onDismiss={close}
            />
          )}
          {mode === "signup" && (
            <SignupForm onSwitchToLogin={() => setMode("login")} onDismiss={close} />
          )}
          {mode === "forgot" && (
            <ForgotPasswordForm onSwitchToLogin={() => setMode("login")} />
          )}
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}
