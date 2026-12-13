import "server-only";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import { BILLING_MODE, normTier, type Tier } from "@/lib/billing/plans";

export type Entitlement = { tier: Tier; plan: Tier; pro: boolean; paid: boolean; validUntil: string | null };

/**
 * Server-side entitlement check (7A) — the source of truth for every gated action. Never
 * trust a client flag. Fails closed to "free" (a DB hiccup never grants a paid tier).
 */
let queueReady = true; // flips to false if migration 0065 has not been run, so the check is not repeated on every request

export async function getEntitlement(userId: string | null, afterQueue = false): Promise<Entitlement> {
  const free: Entitlement = { tier: "free", plan: "free", pro: false, paid: false, validUntil: null };
  if (!userId) return free;
  try {
    const db = createServiceRoleClient();
    // "*" so this keeps working before and after migration 0026 adds branch_code.
    const { data } = await db.from("entitlements").select("*").eq("user_id", userId).maybeSingle();
    const validUntil = data?.valid_until ?? null;
    let active = !!validUntil && Date.parse(validUntil) > Date.now();
    // Multi-branch: Plus/Pro applies only while it belongs to the account's current branch.
    if (active && data?.branch_code) {
      const { data: prof } = await db.from("profiles").select("target_branch").eq("id", userId).maybeSingle();
      if (prof?.target_branch && prof.target_branch !== data.branch_code) active = false;
    }
    const stored = normTier(data?.plan);
    const tier: Tier = active && (stored === "pro" || stored === "plus") ? stored : "free";
    // Referral days that waited behind a Pro plan start as soon as nothing is running (supabase 0065, apply_queued_plan_days).
    if (tier === "free" && queueReady && !afterQueue) {
      const { data: started, error } = await db.rpc("apply_queued_plan_days", { p_user: userId });
      if (error) { if (/apply_queued_plan_days|does not exist|PGRST202/i.test(`${error.code} ${error.message}`)) queueReady = false; }
      else if (typeof started === "number" && started > 0) return getEntitlement(userId, true);
    }
    return { tier, plan: tier, pro: tier === "pro", paid: tier !== "free", validUntil: tier === "free" ? null : validUntil };
  } catch {
    return free;
  }
}

/** Razorpay credentials for the current mode, or null when checkout isn't configured. */
export function razorpayKeys() {
  const id = process.env.RAZORPAY_KEY_ID, secret = process.env.RAZORPAY_KEY_SECRET;
  if (!id || !secret) return null;
  // A live site must never run on a test key (and a test site never on a live one).
  if (BILLING_MODE === "live" && !id.startsWith("rzp_live_")) return null;
  if (BILLING_MODE === "test" && !id.startsWith("rzp_test_")) return null;
  return { id, secret };
}

// Disposable / throwaway email domains commonly used for card-testing and trial abuse (7C).
const DISPOSABLE = new Set(["mailinator.com", "10minutemail.com", "guerrillamail.com", "tempmail.com", "temp-mail.org", "yopmail.com", "trashmail.com", "sharklasers.com", "getnada.com", "dispostable.com", "maildrop.cc", "throwawaymail.com", "fakeinbox.com", "mintemail.com", "mohmal.com", "emailondeck.com"]);
export const isDisposableEmail = (email: string | null | undefined) => !!email && DISPOSABLE.has(email.split("@")[1]?.toLowerCase() ?? "");

/** Cloudflare Turnstile server-side verification (7C, checkout). */
export async function verifyTurnstile(token: string | undefined, ip: string | null) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return process.env.NEXT_PUBLIC_BILLING_MODE !== "live"; // required only for live payments
  if (!token) return false;
  try {
    const body = new URLSearchParams({ secret, response: token, ...(ip ? { remoteip: ip } : {}) });
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body, signal: AbortSignal.timeout(10_000) });
    const j = (await r.json()) as { success?: boolean };
    return !!j.success;
  } catch { return false; }
}

/**
 * 7A prorated upgrade: the paise credit for the unused part of the account's current Plus
 * plan, from its most recent PAID Plus order (admin/referral grants carry no credit). The
 * credit never exceeds what was paid, and the new Pro order is charged `price − credit`
 * (at least ₹1). Zero for anyone not on an active paid Plus plan.
 */
export async function plusUpgradeCredit(userId: string): Promise<number> {
  const ent = await getEntitlement(userId);
  if (ent.tier !== "plus" || !ent.validUntil) return 0;
  const { data } = await createServiceRoleClient().from("billing_orders")
    .select("amount_paise, period_days, paid_at").eq("user_id", userId).eq("status", "paid").like("plan_id", "plus%")
    .order("paid_at", { ascending: false }).limit(1).maybeSingle();
  if (!data?.paid_at) return 0;
  const msLeft = Date.parse(ent.validUntil) - Date.now();
  if (msLeft <= 0) return 0;
  const daysLeft = Math.min(data.period_days, Math.floor(msLeft / 86400_000));
  return Math.max(0, Math.floor((data.amount_paise * daysLeft) / data.period_days));
}

/** The account's own mobile number for the payment provider (Cashfree requires one), as 10 digits, or null when the profile has none.
 *  Never invent a number: a real checkout shows and stores whatever is sent here. */
export async function customerPhone(userId: string): Promise<string | null> {
  try {
    const { createServiceRoleClient } = await import("@/lib/supabase/service-role");
    const { data } = await createServiceRoleClient().from("profiles").select("phone").eq("id", userId).maybeSingle();
    const m = /^\+91([6-9][0-9]{9})$/.exec(String(data?.phone ?? "")); return m ? m[1] : null;
  } catch { return null; }
}
