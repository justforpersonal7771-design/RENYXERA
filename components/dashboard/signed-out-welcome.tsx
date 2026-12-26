"use client";

import Link from "next/link";
import { ArrowRight, BarChart3, CloudUpload, RefreshCw } from "lucide-react";
import { useAuthStore } from "@/store/use-auth-store";
import { useAuthModalStore } from "@/store/use-auth-modal-store";
import { BANK_SUMMARY } from "@/lib/branches";
import { PromoVideo } from "@/components/marketing/promo-video";
import { MentorGlyph } from "@/components/brand/mentor-logo";

const TOTAL_QUESTIONS = Object.values(BANK_SUMMARY).reduce((n, b) => n + (b?.questions ?? 0), 0);
const PAPERS = Object.keys(BANK_SUMMARY).length;

const PERKS = [
  { icon: BarChart3, title: "See your weak topics", body: "Every attempt feeds analytics by subject and topic." },
  { icon: RefreshCw, title: "Mistakes become revision", body: "Wrong answers come back at the right time, automatically." },
  { icon: MentorGlyph, title: "AI Mentor on every question", body: "Step-by-step explanations tied to your own mistakes." },
  { icon: CloudUpload, title: "Pick up on any device", body: "Your progress follows you from laptop to phone." },
];

/** Shown above the dashboard to visitors who haven't signed in — the value of an account, not a pitch to skip it. */
export function SignedOutWelcome() {
  const user = useAuthStore((s) => s.user);
  const loading = useAuthStore((s) => s.loading);
  const openAuth = useAuthModalStore((s) => s.open);
  if (loading || user) return null;
  return (
    <>
    <section aria-label="Welcome" className="card-pastel relative overflow-hidden p-5 sm:p-8" data-tint="lilac">
      <p className="text-xs font-black tracking-normal text-[#0f6b4a] dark:text-[#4af5bf]">
        {TOTAL_QUESTIONS.toLocaleString("en-IN")} official GATE questions · {PAPERS} papers · 2017–2026
      </p>
      <h2 className="mt-2 text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[var(--text-primary)]">
        Practise like the real exam. Let your account remember everything.
      </h2>
      <p className="mt-3 text-sm sm:text-lg text-[var(--text-secondary)] leading-relaxed">
        Sign in once and your branch, targets, mistakes and scores stay with you. So every session starts exactly where the last one ended.
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => openAuth("signup")}
          className="inline-flex h-11 items-center gap-2 rounded-xl grad-brand px-5 text-sm font-bold text-white shadow-md transition hover:-translate-y-px cursor-pointer">
          Sign in and start <ArrowRight className="h-4 w-4" />
        </button>
        <Link href="/setup" className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#0f6b4a]/40 bg-[var(--surface)] px-5 text-sm font-bold text-[#0f6b4a] dark:text-[#4af5bf] transition hover:-translate-y-px">Try a quick sample test</Link>
        <Link href="/pyq" className="text-sm font-bold text-[#0f6b4a] dark:text-[#4af5bf] hover:underline">Browse the official papers →</Link>
      </div>
      <PromoVideo className="mt-6 max-w-3xl" />
      <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {PERKS.map((p) => (
          <li key={p.title} className="card-inset p-3.5">
            <p.icon className="h-4 w-4 text-[#0f6b4a]" aria-hidden />
            <p className="mt-2 text-sm font-bold text-[var(--text-primary)]">{p.title}</p>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)] leading-relaxed">{p.body}</p>
          </li>
        ))}
      </ul>
    </section>
    </>
  );
}
