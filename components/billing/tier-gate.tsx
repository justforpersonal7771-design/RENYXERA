"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { Lock } from "lucide-react";
import { useEntitlements } from "@/lib/billing/use-entitlements";
import { PLANS, TIER_RANK, formatPrice } from "@/lib/billing/plans";
import { ProCrown } from "@/components/brand/pro-crown";
import { openUpgrade } from "@/store/use-upgrade-modal-store";

/**
 * Premium section lock (7A). Same idea as GuestLock (Module 4D): the section is rendered
 * blurred-but-present so a Free student sees what they're missing, with a specific unlock
 * card in the tier's metal — silver for Plus, gold for Pro — pointing to the Plans page.
 *
 * Presentation only: these sections are computed on the student's own device from their
 * own data, so nothing sensitive is exposed; server-side perks (AI allowance, premium
 * avatars) are enforced on the server.
 */
export function TierGate({ tier, feature, perk, children, className = "" }: { tier: "plus" | "pro"; feature: string; perk: string; children: ReactNode; className?: string }) {
  const ent = useEntitlements();
  if (ent.loading || TIER_RANK[ent.tier] >= TIER_RANK[tier]) return <div className={className}>{children}</div>;
  const gold = tier === "pro";
  const monthly = PLANS.find((p) => p.tier === tier && p.id.endsWith("monthly"));
  const price = monthly?.pricePaise != null ? formatPrice(monthly.pricePaise) : null;
  return (
    <div className="relative overflow-hidden rounded-none max-h-[420px]">
      {/* Show only a short preview of what is locked, not the whole section (it can be several screens long). */}
      <div aria-hidden="true" inert className={`max-h-[420px] overflow-hidden [mask-image:linear-gradient(to_bottom,#000_55%,transparent)] select-none pointer-events-none blur-[6px] opacity-45 saturate-50 ${className}`}>{children}</div>
      <div className={`absolute inset-0 flex items-start justify-center p-4 pt-8 bg-gradient-to-b from-transparent ${gold ? "via-amber-50/30 to-amber-100/50 dark:via-amber-950/20 dark:to-amber-950/40" : "via-slate-50/30 to-slate-200/50 dark:via-slate-900/20 dark:to-slate-900/40"}`}>
        <div className={`plan-card sticky top-4 w-full max-w-sm rounded-none border-2 border-[var(--text-primary)] shadow-[4px_4px_0_var(--text-primary)] p-5 text-center ${gold ? "plan-gold" : "plan-silver"}`}>
          <div className="mx-auto mb-2 flex items-center justify-center"><ProCrown metal={gold ? "gold" : "silver"} className="is-inline" /></div>
          <p className="plan-kicker text-xs font-black tracking-normal">{gold ? "Topper · Gold" : "Rank · Silver"}</p>
          <h3 className="mt-1 text-base font-extrabold text-[var(--text-primary)] inline-flex items-center gap-1.5"><Lock className="w-4 h-4" /> {feature}</h3>
          <p className="mt-1 text-xs text-[var(--text-secondary)] leading-relaxed">{perk}</p>
          <button type="button" onClick={() => openUpgrade(`${feature} is a ${gold ? "Topper" : "Rank"} feature`)} className={`mt-4 inline-flex h-10 items-center justify-center gap-1.5 rounded-none px-5 font-mono text-[12px] uppercase tracking-[0.1em] font-extrabold ${gold ? "plan-cta plan-gold" : "plan-cta plan-silver"}`}>
            Unlock with {gold ? "Topper" : "Rank"}{price ? ` — ${price}/month` : ""}
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Whole-screen lock for paid-only screens (7A). Stays a hard lock by owner decision (29 Oct): analytics is a view, not a feature to try. A Free account sees NO real metric: the
 * page is not rendered at all behind the card (just a decorative skeleton), and the card
 * compares Plus and Pro. Plus/Pro accounts see the screen normally.
 */
export function PaidScreen({ feature, perk, children }: { feature: string; perk: string; children: ReactNode }) {
  const ent = useEntitlements();
  if (ent.loading) return <div data-fill-height="always" className="w-full h-full grid place-items-center"><div className="w-6 h-6 rounded-full border-2 border-[var(--border)] border-t-violet-500 animate-spin" /></div>;
  if (ent.paid) return <>{children}</>;
  const plus = PLANS.find((p) => p.id === "plus_monthly"), pro = PLANS.find((p) => p.id === "pro_monthly");
  return (
    <div data-fill-height="always" className="relative w-full h-full overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl rounded-none border-2 border-[var(--text-primary)] bg-[var(--surface)] shadow-[6px_6px_0_var(--text-primary)] p-6 sm:p-8 text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-none border-2 border-[var(--text-primary)] font-mono uppercase tracking-[0.1em] text-[var(--text-primary)] text-[11px] font-extrabold"><Lock className="w-3.5 h-3.5" /> Members only</span>
          <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">{feature} is part of Rank &amp; Topper</h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">{perk}</p>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
            {[{ t: "plus" as const, plan: plus, lines: ["Mastery, trends & subject explorer", "Smart insights & daily adaptive path", "75 AI requests a day"] },
              { t: "pro" as const, plan: pro, lines: ["Everything in Rank", "Mock analytics, topic ladders, difficulty", "150 AI requests a day · offline downloads"] }].map(({ t, plan, lines }) => (
              <div key={t} className={`plan-card rounded-none border-2 border-[var(--text-primary)] p-4 ${t === "pro" ? "plan-gold" : "plan-silver"}`}>
                <div className="flex items-center justify-between">
                  <p className="plan-kicker text-xs font-black tracking-normal">{t === "pro" ? "Topper · Gold" : "Rank · Silver"}</p>
                  <ProCrown metal={t === "pro" ? "gold" : "silver"} className="is-inline !w-8 !h-6" />
                </div>
                <p className="plan-price mt-1 text-xl font-extrabold">{plan?.pricePaise != null ? `${formatPrice(plan.pricePaise)}/month` : "Coming soon"}</p>
                <ul className="mt-2 space-y-1 text-xs text-[var(--text-secondary)]">{lines.map((l) => <li key={l}>• {l}</li>)}</ul>
              </div>
            ))}
          </div>
          <button type="button" onClick={() => openUpgrade("Choose your plan")} className="cursor-pointer mt-6 inline-flex h-11 items-center justify-center rounded-none border-2 border-[var(--text-primary)] bg-[#0f6b4a] px-6 font-mono text-[12px] uppercase tracking-[0.1em] text-white font-extrabold shadow-[3px_3px_0_var(--text-primary)]">See plans</button>
        </div>
      </div>
    </div>
  );
}
