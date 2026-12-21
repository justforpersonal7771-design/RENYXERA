"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";

/** Top of the sign-in sheet: back to the site, and a two-way switch between signing in and creating an account. */
export function AuthTabs() {
  const p = usePathname() ?? "";
  const signup = p.startsWith("/signup");
  const reset = p.startsWith("/reset-password");
  return (
    <div className="mb-10 flex items-center justify-between gap-4">
      <Link href="/" className="inline-flex items-center gap-1.5 whitespace-nowrap font-mono text-[10.5px] font-extrabold uppercase tracking-[.14em] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"><ArrowLeft className="h-3.5 w-3.5" aria-hidden /><span className="max-[420px]:sr-only">Back to site</span></Link>
      {!reset && (
        <div role="tablist" aria-label="Sign in or create an account" className="relative grid grid-cols-2 border-2 border-[var(--text-primary)] bg-[var(--surface)] dark:border-[#4af5bf]">
          {[{ href: "/login", label: "Sign in", on: !signup }, { href: "/signup", label: "Create account", on: signup }].map((t) => (
            <Link key={t.href} href={t.href} role="tab" aria-selected={t.on} className="relative whitespace-nowrap px-3.5 py-2 text-center font-mono text-[10.5px] font-extrabold uppercase tracking-[.08em]">
              {t.on && <motion.span layoutId="auth-tab" className="absolute inset-0 bg-[#0f6b4a]" transition={{ type: "spring", stiffness: 520, damping: 38 }} />}
              <span className={`relative ${t.on ? "text-white" : "text-[var(--text-primary)]"}`}>{t.label}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
