"use client";

import { BUNDLES, packTotal } from "@/lib/study/packs";
import { PromoVideo } from "@/components/marketing/promo-video";
import { useEffect, useRef, useState } from "react";
import { PriceRoll } from "@/components/ui/price-roll";
import { createPortal } from "react-dom";
import { branchByCode } from "@/lib/branches";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Check, Crown, Loader2, Leaf as Sparkles, X } from "lucide-react";
import { PinnedPlans } from "@/components/billing/pinned-plans";
import { PlansCompare } from "@/components/billing/plans-compare";
import { startPurchaseTour } from "@/components/billing/post-purchase-tour";
import { MentorRecharges } from "@/components/billing/mentor-recharges";
import { StudyStrip } from "@/components/study/study-strip";
import { BILLING_MODE, FREE_FOREVER, PLANS, TIER_FEATURES, TIER_RANK, comparePrice, formatPrice, planById, seasonPlan, seasonYears, upcomingSeasonYear, type PlanId } from "@/lib/billing/plans";
import { CustomDropdown } from "@/components/ui/custom-dropdown";
import { useEntitlements, waitForTier } from "@/lib/billing/use-entitlements";
import { useAuthStore } from "@/store/use-auth-store";
import { useToastStore } from "@/store/use-toast-store";
import { ReferralCard } from "@/components/profile/referral-card";
import { SponsorBreakCard } from "@/components/profile/sponsor-break-card";
import { ProCrown } from "@/components/brand/pro-crown";
import { serverNow } from "@/lib/time/server-time";

import { openCheckout } from "@/lib/billing/checkout-client";

const LOOK = {
  plus: { ring: "plan-card plan-silver", kicker: "plan-kicker", btn: "plan-cta plan-silver", metal: "silver" as const, label: "Silver" },
  pro: { ring: "plan-card plan-gold", kicker: "plan-kicker", btn: "plan-cta plan-gold", metal: "gold" as const, label: "Gold" },
};

/**
 * 7A/7B: plans page — Free · Plus (silver) · Pro (gold). In "interest" mode (default) the
 * buttons record interest only; no money moves. In test/live mode they open Razorpay
 * checkout, and the tier is granted only by the verified webhook, never by this page.
 */
/** Feeds the pointer position to the soft spotlight on a plan card (mouse only; see .spot-layer in globals.css). */
function spot(e: React.PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
}

/** A feature list that shows the best few first and opens the rest on request, so the buy button stays near. */
function FeatureList({ items, limit, className = "" }: { items: { key: string; node: React.ReactNode }[]; limit: number; className?: string }) {
  const [all, setAll] = useState(false);
  const shown = all ? items : items.slice(0, limit);
  const extra = items.length - limit;
  return (
    <div className={className}>
      <ul className="rx-list space-y-2.5">{shown.map((it) => <li key={it.key} className="flex items-start gap-2 text-sm">{it.node}</li>)}</ul>
      {extra > 0 && (
        <button type="button" onClick={() => setAll((v) => !v)} aria-expanded={all} className="rx-more mt-3 inline-flex cursor-pointer items-center gap-1.5">
          {all ? "Show fewer" : `View all ${items.length} features`}<span aria-hidden className={`inline-block transition-transform ${all ? "rotate-180" : ""}`}>▾</span>
        </button>
      )}
    </div>
  );
}

export function PlansContent({ onDone, inModal = false }: { onDone?: () => void; inModal?: boolean }) {
  const ent = useEntitlements();
  const signedIn = useAuthStore((s) => !!s.user);
  useEffect(() => { void import("@/lib/growth/track").then((m) => m.track("upgrade_viewed")); }, []);
  const [period, setPeriod] = useState<"monthly" | "yearly" | "season">("yearly");
  // GATE season pass: the exam year defaults to the account's target year, and can be any of the next five.
  const targetYear = useAuthStore((s) => s.profile?.target_year ?? null);
  const years = seasonYears(serverNow());
  const [pickedYear, setPickedYear] = useState<number | null>(null);
  const seasonYear = pickedYear ?? (targetYear && years.includes(targetYear) ? targetYear : upcomingSeasonYear(serverNow()));
  const pickPlan = (tier: "plus" | "pro") => (period === "season" ? seasonPlan(tier, seasonYear, serverNow()) : PLANS.find((p) => p.tier === tier && p.id.endsWith(period)))!;
  const [busy, setBusy] = useState<PlanId | null>(null);
  const [agreed, setAgreed] = useState(false);
  // Doc 13 moment 1: optional Core CS study bundle on the same order, never pre-ticked.
  const [addStudy, setAddStudy] = useState(false);
  // Multi-branch §9.2: the plan is locked to the account's branch; typing the paper code is the signal.
  const branchPaper = useAuthStore((s) => branchByCode(s.profile?.target_branch ?? "CSE")?.paper ?? "CS");
  const [typedPaper, setTypedPaper] = useState("");
  const paperOk = typedPaper.trim().toUpperCase() === branchPaper;
  const [interested, setInterested] = useState<PlanId[]>([]);
  const [confirm, setConfirm] = useState<PlanId | null>(null);
  // Coupon box in the confirm window: the server decides what the code is worth; the order checks it again.
  const [couponText, setCouponText] = useState("");
  const [coupon, setCoupon] = useState<{ code: string; label: string; discountPaise: number } | null>(null);
  const [couponMsg, setCouponMsg] = useState<string | null>(null);
  const [couponBusy, setCouponBusy] = useState(false);
  const applyCoupon = async (planId: string) => {
    if (couponText.trim().length < 3) return;
    setCouponBusy(true); setCouponMsg(null);
    try {
      const r = await fetch("/api/billing/coupon", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ planId, code: couponText }) });
      const j = await r.json();
      if (j.valid) { setCoupon({ code: j.code, label: j.label, discountPaise: j.discountPaise }); setCouponMsg(null); } else { setCoupon(null); setCouponMsg(j.reason || j.error || "That code isn't valid."); }
    } catch { setCouponMsg("Couldn't check the code. Try again."); } finally { setCouponBusy(false); }
  };
  const payments = BILLING_MODE !== "interest";

  const upgrade = async (planId: PlanId) => {
    setBusy(planId);
    try {
      const plan = planById(planId, serverNow())!;
      if (!payments || plan.pricePaise == null) {
        const r = await fetch("/api/billing/interest", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ planId, source: "plans_page" }) });
        if (!r.ok) throw new Error("Couldn't save that right now.");
        setInterested((x) => [...x, planId]);
        useToastStore.getState().show(`Thanks! ${plan.tier === "pro" ? "Topper" : "Rank"} isn't open yet — we'll let you know the day it launches.`, "success");
        return;
      }
      if (!signedIn) { useToastStore.getState().show("Sign in first to upgrade.", "info"); return; }
      // First click opens the confirm window; its Pay button calls this again.
      if (confirm !== planId) { setAddStudy(false); setAgreed(false); setTypedPaper(""); setCoupon(null); setCouponText(""); setCouponMsg(null); setConfirm(planId); return; }
      if (!agreed || !paperOk) return;
      void import("@/lib/growth/track").then((m) => m.track("checkout_started", null, planId));
      const r = await fetch("/api/billing/order", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ planId, coupon: coupon?.code, addStudy, acceptedTerms: true, branchConfirm: typedPaper.trim().toUpperCase() }) });
      
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Couldn't start checkout.");
      setConfirm(null);
      await openCheckout(j, {
        color: plan.tier === "pro" ? "#d97706" : "#64748b",
        onDismiss: () => useToastStore.getState().show("Checkout closed. If you already paid, your plan appears within a minute.", "info"),
        onFail: (m) => useToastStore.getState().show(m, "error"),
        onPaid: async () => {
          const toast = useToastStore.getState();
          toast.show("Payment received — activating your plan…", "success");
          const ok = await waitForTier(ent.accountKey, plan.tier);
          toast.show(ok ? `You're on ${plan.tier === "pro" ? "Topper" : "Rank"} — enjoy!` : "Payment received. Your plan will appear within a minute — no need to pay again.", ok ? "success" : "info");
          if (ok) { startPurchaseTour(plan.tier); onDone?.(); }
        },
      });
    } catch (e) {
      useToastStore.getState().show((e as Error).message, "error");
    } finally { setBusy(null); }
  };

  return (
    <div className={inModal ? "space-y-6 pb-2" : "space-y-8 pb-10"}>
      <header className="text-center max-w-3xl mx-auto">
        <span className={`hidden items-center gap-1.5 px-3 py-1 rounded-none bg-amber-500/10 text-amber-700 dark:text-amber-300 text-xs font-bold tracking-normal`}><Crown className="w-3.5 h-3.5" /> Plans</span>
        <h1 className={`mt-1 text-2xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]${inModal ? "" : " sr-only"}`}>Prepare smarter with <span>Rank</span> <span className="text-[var(--text-primary)]">&amp;</span> <span>Topper</span></h1>
        <p className="mx-auto mt-3 hidden max-w-2xl text-balance sm:block text-[var(--text-secondary)]">More AI help every day, deeper analytics, offline papers and a premium look. Pick a plan and get more out of every study hour.</p>
        <PromoVideo className="mx-auto mt-6 max-w-2xl" />
        {ent.paid && <p className="mx-auto mt-4 flex w-fit items-center gap-2 rounded-none bg-emerald-500/10 px-4 py-2 text-sm font-bold text-emerald-700 dark:text-emerald-300"><Check className="w-4 h-4" /> You&apos;re on {ent.tier === "pro" ? "Topper" : "Rank"}{ent.validUntil ? ` until ${new Date(ent.validUntil).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}` : ""}</p>}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <div className="rx-seg" role="radiogroup" aria-label="Billing period">
          {(["monthly", "yearly", "season"] as const).map((p) => (
            <button key={p} type="button" role="radio" aria-checked={period === p} onClick={() => setPeriod(p)}
              >
              <span className="relative">{p === "monthly" ? "Monthly" : p === "yearly" ? "Yearly" : <><span className="sm:hidden">Season pass</span><span className="hidden sm:inline">GATE season pass</span></>}</span>
            </button>
          ))}
        </div>
          {period === "season" && (
            <div className="flex items-center gap-2">
              <label className="text-xs font-bold text-[var(--text-secondary)]">Preparing for</label>
              <CustomDropdown value={String(seasonYear)} onChange={(v) => setPickedYear(Number(v))} options={years.map((y) => ({ label: `GATE ${y}${y === upcomingSeasonYear(serverNow()) ? " (next exam)" : ""}`, value: String(y) }))} className="w-52 text-sm font-semibold" />
            </div>
          )}
        </div>
      </header>

      <PinnedPlans enabled={false} className="grid grid-cols-1 items-stretch gap-4 pt-4 lg:grid-cols-2">
        {(["plus", "pro"] as const).map((tier, i) => {
          const plan = pickPlan(tier);
          const look = LOOK[tier];
          const have = TIER_RANK[ent.tier] >= TIER_RANK[tier];
          const current = ent.tier === tier;
          const done = interested.includes(plan.id);
          const cmp = comparePrice(plan);
          const upgrading = tier === "pro" && ent.tier === "plus" && plan.pricePaise != null;
          const credit = upgrading ? Math.min(ent.upgradeCreditPaise, plan.pricePaise! - 100) : 0;
          const daysLeft = upgrading && ent.validUntil ? Math.max(0, Math.floor((Date.parse(ent.validUntil) - serverNow()) / 86400_000)) : 0;
          return (
            <motion.section key={tier} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 * (i + 1) }} className={`relative flex flex-col rx-plan ${tier === "pro" ? "is-top" : ""}`}>
              {tier === "pro" && <span className="rx-plan-badge">Most loved</span>}
              <div className="flex items-center justify-between">
                <p className="rx-plan-tag">{tier === "pro" ? "Topper" : "Rank"}</p>
              </div>
              <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                {cmp && <span className="text-lg font-bold text-[var(--text-muted)] line-through decoration-2 decoration-rose-500/70">{formatPrice(cmp.wasPaise)}</span>}
                <span className="rx-price"><PriceRoll value={formatPrice(plan.pricePaise)} /></span>
                {plan.pricePaise != null && <span className="text-sm font-semibold text-[var(--text-muted)]">{plan.periodLabel}</span>}
                {cmp && <span className="px-2 py-0.5 bg-[#4af5bf] text-[#0e1a14] text-xs font-black tracking-normal">Save {cmp.savePct}%</span>}
              </div>
              {upgrading && (
                <div className="mt-2 rounded-none border border-amber-400/50 bg-amber-500/10 px-3 py-2 text-xs text-[var(--text-primary)]">
                  <p className="font-extrabold">Upgrade from Rank: {credit > 0 ? <><span className="line-through text-[var(--text-muted)] mr-1">{formatPrice(plan.pricePaise)}</span>{formatPrice(plan.pricePaise! - credit)}</> : formatPrice(plan.pricePaise)}</p>
                  <p className="text-[var(--text-secondary)]">{credit > 0 ? `Includes ${formatPrice(credit)} credit for the ${daysLeft} unused days of your Rank plan. Topper starts today for the full ${plan.periodLabel.replace("per ", "")}.` : "Topper starts today for the full period."}</p>
                </div>
              )}
              {cmp?.perMonthPaise && <p className="text-xs font-semibold text-[var(--text-secondary)]">Just ≈ {formatPrice(Math.round(cmp.perMonthPaise / 100) * 100)}/month, billed yearly · {cmp.reason}</p>}
              <p className="text-xs text-[var(--text-muted)]">{tier === "pro" ? "Everything in Rank, and:" : "Everything in Start, and:"}</p>
              <FeatureList limit={inModal ? 4 : 5} className="mt-5 mb-5 flex-1" items={TIER_FEATURES[tier].map((f) => ({ key: f.title, node: <><Check className="w-4 h-4 mt-0.5 shrink-0 text-[#0f6b4a] dark:text-[#4af5bf]" /><span><b className="text-[var(--text-primary)]">{f.title}</b><span className="block text-[var(--text-secondary)] text-xs">{f.body}</span></span></> }))} />
              <button type="button" onClick={() => upgrade(plan.id)} disabled={!!busy || done || have}
                className={`rx-cta ${tier === "pro" ? "rx-cta-top" : ""} mt-auto w-full font-bold disabled:opacity-60 inline-flex items-center justify-center gap-2`}>
                {busy === plan.id && <Loader2 className="w-4 h-4 animate-spin" />}
                {current ? "Your plan" : have ? "Included in Topper" : done ? "We'll notify you" : upgrading && payments ? `Upgrade to Topper · ${formatPrice(plan.pricePaise! - credit)}` : payments && plan.pricePaise != null ? `Get ${tier === "pro" ? "Topper" : "Rank"}` : `Notify me when ${tier === "pro" ? "Topper" : "Rank"} opens`}
              </button>
            </motion.section>
          );
        })}
        <section className="rx-plan rx-plan-free lg:col-span-2 max-lg:order-last">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <p className="rx-plan-tag text-[var(--text-muted)]">Start · free forever · ₹0</p>
            <p className="text-xs text-[var(--text-muted)]">{ent.tier === "free" ? "Your current plan" : "Always free"}</p>
          </div>
          <FeatureList limit={0} className="mt-3" items={FREE_FOREVER.map((f) => ({ key: f, node: <><Check className="w-4 h-4 mt-0.5 text-emerald-500 shrink-0" /><span className="text-[var(--text-secondary)]">{f}</span></> }))} />
        </section>
      </PinnedPlans>

      {period === "season" && <p className="text-center text-xs text-[var(--text-muted)]">Covers you until 31 March {seasonYear}, after results. The longer the runway, the lower the monthly cost.</p>}

      <StudyStrip />
      <MentorRecharges compact={inModal} />

      {!inModal && <PlansCompare />}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <SponsorBreakCard />
        <ReferralCard />
      </div>

      {/* Confirm step: plan, price, the three terms that matter, agreement + security check, Pay. */}
      {typeof document !== "undefined" && createPortal(
      <AnimatePresence>
        {confirm && (() => {
          const cp = planById(confirm, serverNow())!;
          const up = cp.tier === "pro" && ent.tier === "plus";
          const credit = up ? Math.min(ent.upgradeCreditPaise, (cp.pricePaise ?? 0) - 100) : 0;
          const complete = BUNDLES.find((b) => b.id === "core")!;
          const total = Math.max(100, (cp.pricePaise ?? 0) - credit - (coupon?.discountPaise ?? 0)) + (addStudy ? complete.pricePaise : 0);
          const gold = cp.tier === "pro";
          return (
            <motion.div className="fixed inset-0 z-[300] grid place-items-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <button type="button" aria-label="Close" className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setConfirm(null)} />
              <motion.div role="dialog" aria-modal="true" aria-label={`Confirm ${cp.name}`} initial={{ scale: 0.95, y: 10 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 10 }}
                className="rx-plan relative w-full max-w-md max-h-[92dvh] overflow-y-auto !p-0">
                <div className="flex items-center justify-between gap-3 px-6 pt-6">
                  <span className="plan-badge plan-kicker inline-flex items-center gap-1.5 rounded-none px-3 py-1 text-xs font-black tracking-normal"><Crown className="h-3.5 w-3.5" aria-hidden /> {gold ? "Topper · Gold" : "Rank · Silver"}</span>
                  <button type="button" onClick={() => setConfirm(null)} aria-label="Close" className="group grid h-9 w-9 cursor-pointer place-items-center rounded-none border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"><X className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90" /></button>
                </div>
                <div className="px-6 pt-4">
                  <h2 className="text-sm font-bold text-[var(--text-secondary)]">Confirm {cp.name}</h2>
                  <p className="mt-1 flex items-baseline gap-2"><span className={`font-num text-5xl font-black tracking-tight text-[var(--text-primary)]`}>{formatPrice(total)}</span><span className="text-sm font-semibold text-[var(--text-secondary)]">today</span></p>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">{cp.periodDays} days of {gold ? "Topper" : "Rank"} from today · taxes included</p>
                  {(coupon || addStudy || credit > 0) && (
                    <dl className="mt-3 space-y-1.5 border-t border-[var(--border)] pt-3 text-sm">
                      <div className="flex justify-between"><dt className="text-[var(--text-secondary)]">{cp.name}</dt><dd className="font-num font-semibold text-[var(--text-primary)]">{formatPrice(cp.pricePaise)}</dd></div>
                      {coupon && <div className="flex justify-between"><dt className="text-[var(--text-secondary)]">Coupon {coupon.code} ({coupon.label})</dt><dd className="font-num font-semibold text-emerald-600 dark:text-emerald-400">− {formatPrice(coupon.discountPaise)}</dd></div>}
                      {addStudy && <div className="flex justify-between"><dt className="text-[var(--text-secondary)]">Core CS study bundle</dt><dd className="font-num font-semibold text-[var(--text-primary)]">{formatPrice(complete.pricePaise)}</dd></div>}
                      {credit > 0 && <div className="flex justify-between"><dt className="text-[var(--text-secondary)]">Credit for unused Rank days</dt><dd className="font-num font-semibold text-emerald-600 dark:text-emerald-400">−{formatPrice(credit)}</dd></div>}
                    </dl>
                  )}
                </div>
                <ul className="mx-6 mt-4 grid gap-2 rounded-none border border-[var(--border)] bg-[var(--surface-secondary)]/50 p-3.5 text-xs text-[var(--text-secondary)]">
                  <li className="flex gap-2"><Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden /><span>Starts instantly once the payment is confirmed.</span></li>
                  <li className="flex gap-2"><Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden /><span>Does <b className="text-[var(--text-primary)]">not</b> renew automatically, so no surprise charges.</span></li>
                  <li className="flex gap-2"><Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden /><span>Purchases are final: <b className="text-[var(--text-primary)]">refunds only for our errors</b> (double charge, payment that did not activate, a fault we cannot fix), by email with a genuine reason.</span></li>
                </ul>
                <label className="mx-6 mt-3 flex cursor-pointer items-start gap-3 rounded-none p-3.5 text-xs text-[var(--text-secondary)]" style={{ border: "2px solid var(--text-primary)" }}>
                  <input type="checkbox" checked={addStudy} onChange={(e) => setAddStudy(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[#0f6b4a]" />
                  <span><b className="text-[var(--text-primary)]">Add Core CS study for {formatPrice(complete.pricePaise)}</b> <span className="study-chip ml-1 rounded-none px-2 py-0.5 text-[10px] font-bold">Save {formatPrice(Math.max(0, packTotal(complete.packs) - complete.pricePaise))}</span><span className="mt-1 block">All nine core subject books until the end of your GATE season. Study is separate from {gold ? "Topper" : "Rank"}; the plan does not include it.</span></span>
                </label>
                <div className="mx-6 mt-3">
                  <div className="flex gap-2">
                    <input value={couponText} onChange={(e) => { setCouponText(e.target.value.toUpperCase()); setCoupon(null); setCouponMsg(null); }} placeholder="Coupon code (optional)" maxLength={32} autoComplete="off" spellCheck={false} aria-label="Coupon code"
                      className="h-11 min-w-0 flex-1 rounded-none border border-[var(--border)] bg-[var(--surface)] px-3 text-sm font-semibold tracking-normal placeholder:font-normal placeholder:normal-case placeholder:tracking-normal" />
                    <button type="button" onClick={() => applyCoupon(cp.id)} disabled={couponBusy || couponText.trim().length < 3} className="h-11 shrink-0 cursor-pointer rounded-none border border-[var(--border)] bg-[var(--surface)] px-4 text-sm font-bold text-[var(--text-primary)] hover:bg-[var(--surface-secondary)] disabled:opacity-50">{couponBusy ? "Checking…" : "Apply"}</button>
                  </div>
                  {coupon && <p className="mt-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">Code applied: {coupon.label}.</p>}
                  {couponMsg && <p className="mt-1.5 text-xs font-semibold text-rose-500">{couponMsg}</p>}
                </div>
                <div className="mx-6 mt-3 rounded-none border border-amber-500/40 bg-amber-500/10 p-3.5">
                  <p className="text-xs text-[var(--text-secondary)]">This plan is for <b className="text-[var(--text-primary)]">GATE {branchPaper}</b> only and stays locked to your account&apos;s branch. If you use your one branch change later, the plan moves with it.</p>
                  <label className="mt-2 block text-[11px] text-[var(--text-secondary)]">Type <b>{branchPaper}</b> to confirm
                    <input value={typedPaper} onChange={(e) => setTypedPaper(e.target.value)} maxLength={4} autoComplete="off" spellCheck={false} aria-label={`Type ${branchPaper} to confirm`}
                      className="mt-1 h-10 w-full rounded-none border border-[var(--border)] bg-[var(--surface)] px-3 text-sm font-semibold tracking-normal" />
                  </label>
                </div>
                <label className="mx-6 mt-4 flex cursor-pointer items-start gap-2 text-xs text-[var(--text-secondary)]">
                  <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[#0f6b4a]" />
                  <span>I agree to the <Link href="/terms" target="_blank" className="font-semibold text-[var(--text-primary)] underline">Terms</Link> and the <Link href="/refunds" target="_blank" className="font-semibold text-[var(--text-primary)] underline">Refund &amp; Cancellation Policy</Link>.</span>
                </label>
                <div className="mt-4 px-6 pb-6">
                  <button type="button" onClick={() => upgrade(cp.id)} disabled={!agreed || !paperOk || !!busy}
                    className="btn-main w-full h-14 rounded-none text-base font-extrabold disabled:opacity-50 inline-flex items-center justify-center gap-2">
                    {busy === cp.id && <Loader2 className="w-4 h-4 animate-spin" />} Pay {formatPrice(total)} securely
                  </button>
                  <p className="mt-2 text-center text-[11px] text-[var(--text-muted)]">{!paperOk ? `Type ${branchPaper} above to confirm your branch.` : !agreed ? "Tick the box to continue." : "You'll finish on the secure payment page: UPI, cards or net banking."}</p>
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>,
        document.body)}
      <p className="text-center text-[11px] text-[var(--text-muted)]">{payments ? "Payments are processed securely by our payment partner (UPI, cards, net banking). Your plan unlocks once the payment is confirmed." : "Plans aren't on sale yet. Tapping a button only tells us you're interested — no payment is taken."}</p>
    </div>
  );
}
