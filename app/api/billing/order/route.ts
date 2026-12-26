import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit, getClientKey } from "@/lib/security/rate-limiter";
import { isCrossOriginRequest } from "@/lib/security/origin-check";
import { getVerifiedClaims } from "@/lib/supabase/server";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import { BILLING_MODE, planById } from "@/lib/billing/plans";
import { getEntitlement, isDisposableEmail, plusUpgradeCredit, customerPhone } from "@/lib/billing/server";
import { activeProvider } from "@/lib/billing/providers";
import { getUserBranch } from "@/lib/server/branch";
import { evaluateCoupon } from "@/lib/billing/coupons";
import { branchByCode } from "@/lib/branches";
import { BUNDLES } from "@/lib/study/packs";
import { ownedPacks, studyValidUntil } from "@/lib/study/server";
import { isSwitchedOff } from "@/lib/server/switches";

export const runtime = "nodejs";

const schema = z.object({
  planId: z.string().regex(/^(plus|pro)_(monthly|yearly|season_\d{4})$/),
  acceptedTerms: z.literal(true), // no-refund acknowledgement (7B)
  turnstileToken: z.string().max(4096).optional(),
  // Multi-branch (design §9.2): the user typed their paper code to confirm the subscription is
  // locked to their branch. Checked against the ACCOUNT's branch on the server.
  branchConfirm: z.string().trim().toUpperCase().max(4),
  coupon: z.string().trim().max(32).optional(),
  // Doc 13 moment 1: optional "Add Core CS" study bundle on the same order (unticked by default; priced on the server).
  addStudy: z.boolean().optional(),
});

/**
 * 7B: creates a Razorpay order for a signed-in member. Only when billing is in test/live
 * mode, the plan has a price, and Razorpay keys are set. The amount always comes from the
 * server-side plan config — never from the client. 7C abuse checks: origin, IP and account
 * velocity limits, disposable-email block, Turnstile (required in live mode).
 */
export async function POST(req: NextRequest) {
  if (isCrossOriginRequest(req)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  if (BILLING_MODE === "interest") return NextResponse.json({ error: "Payments aren't open yet." }, { status: 409 });
  if (await isSwitchedOff("checkout")) return NextResponse.json({ error: "Payments are paused for a short while. Please try again later." }, { status: 503 });
  const provider = activeProvider();
  if (!provider) return NextResponse.json({ error: "Payments aren't configured yet." }, { status: 503 });
  if (!checkRateLimit(`order:ip:${getClientKey(req)}`, { limit: 5, windowMs: 10 * 60_000 }).allowed) {
    return NextResponse.json({ error: "Too many attempts. Please wait a few minutes." }, { status: 429 });
  }

  const claims = await getVerifiedClaims().catch(() => null);
  const userId = typeof claims?.sub === "string" ? claims.sub : null;
  if (!userId) return NextResponse.json({ error: "Sign in to upgrade." }, { status: 401 });
  if (!checkRateLimit(`order:u:${userId}`, { limit: 5, windowMs: 60 * 60_000 }).allowed) {
    return NextResponse.json({ error: "Too many checkout attempts. Please try again later." }, { status: 429 });
  }
  const email = typeof claims?.email === "string" ? claims.email : null;
  if (isDisposableEmail(email)) return NextResponse.json({ error: "Please use a permanent email address to upgrade." }, { status: 403 });

  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Please accept the terms to continue." }, { status: 400 });
  // No captcha at checkout (15 Oct 2026): it left buyers stuck on "verifying". Sign-in, rate limits, the branch check
  // and Razorpay's own fraud checks protect this route.

  // The subscription is for the account's branch only; the typed paper code is the signal.
  const db = createServiceRoleClient();
  const branch = await getUserBranch(db, userId);
  const paper = branchByCode(branch)?.paper ?? branch;
  if (parsed.data.branchConfirm !== paper) {
    return NextResponse.json({ error: `Type ${paper} to confirm this subscription is for GATE ${paper}.` }, { status: 400 });
  }

  // Season passes are priced from the server clock at this moment; the client never supplies a price.
  const plan = planById(parsed.data.planId, Date.now());
  if (!plan || plan.pricePaise == null) return NextResponse.json({ error: "This plan isn't on sale yet." }, { status: 409 });
  // Pro members can't buy Plus (it would do nothing); Plus → Pro is prorated.
  const current = await getEntitlement(userId);
  if (current.tier === "pro" && plan.tier === "plus") return NextResponse.json({ error: "You're already on Topper." }, { status: 409 });
  const credit = current.tier === "plus" && plan.tier === "pro" ? await plusUpgradeCredit(userId) : 0;
  let amount = Math.max(100, plan.pricePaise - credit);
  // A coupon is checked again here, on the server, with the same rules as the "Apply" box.
  let couponUsed: { code: string; discountPaise: number } | null = null;
  if (parsed.data.coupon) {
    const cr = await evaluateCoupon(db, userId, parsed.data.coupon, plan.id, amount);
    if (!cr.ok) return NextResponse.json({ error: cr.reason }, { status: 400 });
    couponUsed = { code: cr.code, discountPaise: cr.discountPaise };
    amount = Math.max(100, amount - cr.discountPaise);
  }

  // Study add-on: the Core CS bundle price, added after any plan coupon (one discount per order applies to the plan).
  let study: { packs: string[]; validUntil: string; amount: number } | null = null;
  if (parsed.data.addStudy) {
    const complete = BUNDLES.find((b) => b.id === "core")!;
    const owned = await ownedPacks(db, userId);
    if (complete.packs.every((id) => owned.includes(id))) return NextResponse.json({ error: "You already have every Core CS pack." }, { status: 409 });
    study = { packs: complete.packs, validUntil: await studyValidUntil(db, userId), amount: complete.pricePaise };
    amount += study.amount;
  }

  const made = await provider.createOrder({ amountPaise: amount, receipt: `u_${userId.slice(0, 8)}_${Date.now()}`, notes: { user_id: userId, plan_id: plan.id, branch }, customer: { id: userId, email, phone: await customerPhone(userId) }, returnUrl: `${(process.env.NEXT_PUBLIC_SITE_URL || req.nextUrl.origin)}/pro?paid=1` });
  if ("error" in made) return NextResponse.json({ error: made.error }, { status: 502 });
  const order = { id: made.orderId, amount, currency: "INR" };

  // Immutable record of the branch-lock confirmation, then the order carrying its branch.
  const enc = new TextEncoder();
  const hash = async (s: string | null) => s ? Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(s)))).slice(0, 12).map((x) => x.toString(16).padStart(2, "0")).join("") : null;
  const { data: lock, error: lockErr } = await db.from("branch_lock_confirmations").insert({
    user_id: userId, branch_code: branch, plan_id: plan.id, typed_code: parsed.data.branchConfirm,
    ip_hash: await hash(req.headers.get("cf-connecting-ip")), ua_hash: await hash(req.headers.get("user-agent")),
  }).select("id").single();
  if (lockErr) {
    console.error("branch lock confirmation failed", lockErr);
    return NextResponse.json({ error: "Couldn't start checkout. Please try again.", code: `lock:${lockErr.code ?? ""}:${(lockErr.message ?? "").slice(0, 120)}` }, { status: 503 });
  }
  const { error } = await db.from("billing_orders").insert({
    user_id: userId, plan_id: plan.id, amount_paise: amount, upgrade_credit_paise: credit, period_days: plan.periodDays,
    razorpay_order_id: order.id, mode: BILLING_MODE, branch_code: branch, lock_confirmation_id: lock.id,
    ...(couponUsed ? { coupon_code: couponUsed.code, discount_paise: couponUsed.discountPaise } : {}),
    ...(study ? { study_packs: study.packs, study_valid_until: study.validUntil } : {}),
  });
  if (error) {
    console.error("billing_orders insert failed", error);
    return NextResponse.json({ error: "Couldn't start checkout. Please try again.", code: `order:${error.code ?? ""}:${(error.message ?? "").slice(0, 120)}` }, { status: 503 });
  }
  if (couponUsed) await db.from("coupon_redemptions").insert({ code: couponUsed.code, user_id: userId, razorpay_order_id: order.id });
  return NextResponse.json({ orderId: order.id, amount: order.amount, currency: order.currency, keyId: made.checkout.kind === "razorpay" ? made.checkout.keyId : null, checkout: made.checkout, planName: study ? `${plan.name} + Core CS study` : plan.name, email });
}
