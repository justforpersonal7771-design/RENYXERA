import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { audit, notFound, requireStaff, requireWrite } from "@/lib/server/admin";
import { alertOwners } from "@/lib/server/admin-learners";
import { couponSchema, createCoupon } from "@/lib/server/admin-money";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import { can } from "@/lib/admin/roles";
import { checkCoupon } from "@/lib/admin/ops";
import { activeProvider } from "@/lib/billing/providers";
import { planLabel, reconcileOrder } from "@/lib/billing/receipts";
import { istDateStr } from "@/lib/time/ist";

export const runtime = "nodejs";
const bad = (error: string, status = 400) => NextResponse.json({ error }, { status });

/** Orders (newest 300), paid plans ending in 30 days and coupons with their paid uses. No emails: names open in Learners. */
export async function GET() {
  const me = await requireStaff("money.view");
  if (!me) return notFound();
  const db = createServiceRoleClient();
  const now = Date.now();
  const running = new Date(now).toISOString();
  const [orders, ending, coupons, uses, givenPlans, givenStudy] = await Promise.all([
    db.from("billing_orders").select("id, user_id, plan_id, amount_paise, discount_paise, coupon_code, status, mode, created_at, paid_at, razorpay_order_id, razorpay_payment_id").order("created_at", { ascending: false }).limit(300),
    db.from("entitlements").select("user_id, plan, valid_until, source").neq("plan", "free").gt("valid_until", new Date(now).toISOString()).lte("valid_until", new Date(now + 30 * 86400_000).toISOString()).order("valid_until"),
    db.from("coupons").select("*").order("created_at", { ascending: false }),
    db.from("coupon_redemptions").select("code, razorpay_order_id"),
    db.from("entitlements").select("user_id, plan, valid_until").eq("source", "admin").neq("plan", "free").gt("valid_until", running).order("valid_until").limit(200),
    db.from("study_access").select("user_id, pack_id, valid_until").is("order_id", null).gt("valid_until", running).limit(1000),
  ]);
  if (orders.error) return bad("Could not load the orders.", 500);
  const ids = [...new Set([...(orders.data ?? []), ...(ending.data ?? []), ...(givenPlans.data ?? []), ...(givenStudy.data ?? [])].map((o) => o.user_id))] as string[];
  const packs = new Map<string, number>();
  for (const s of givenStudy.data ?? []) packs.set(s.user_id, (packs.get(s.user_id) ?? 0) + 1);
  const { data: profiles } = ids.length ? await db.from("profiles").select("id, username, display_name").in("id", ids) : { data: [] };
  const name = (id: string) => { const p = profiles?.find((x) => x.id === id); return p?.display_name || (p?.username ? `@${p.username}` : "No name yet"); };
  const usedOrders = (uses.data ?? []).map((u) => u.razorpay_order_id as string);
  const { data: paidUses } = usedOrders.length ? await db.from("billing_orders").select("razorpay_order_id").in("razorpay_order_id", usedOrders).eq("status", "paid") : { data: [] };
  const paid = new Set((paidUses ?? []).map((p) => p.razorpay_order_id as string));
  return NextResponse.json({
    orders: (orders.data ?? []).map((o) => ({ id: o.id, userId: o.user_id, who: name(o.user_id), plan: planLabel(o.plan_id), paise: o.amount_paise, offPaise: o.discount_paise ?? 0, coupon: o.coupon_code, status: o.status, mode: o.mode, at: o.created_at, paidAt: o.paid_at, order: o.razorpay_order_id, payment: o.razorpay_payment_id })),
    ending: (ending.data ?? []).map((e) => ({ userId: e.user_id, who: name(e.user_id), plan: e.plan, until: e.valid_until, source: e.source })),
    coupons: coupons.error ? null : (coupons.data ?? []).map((c) => ({
      code: c.code, percentOff: c.percent_off, amountOffPaise: c.amount_off_paise, maxUses: c.max_uses, expiresAt: c.expires_at, active: c.active, note: c.note,
      paidUses: (uses.data ?? []).filter((u) => u.code === c.code && paid.has(u.razorpay_order_id)).length,
    })),
    given: [
      ...(givenPlans.data ?? []).map((g) => ({ userId: g.user_id, who: name(g.user_id), what: g.plan as string, until: g.valid_until as string | null, packs: 0 })),
      ...[...packs].map(([userId, n]) => ({ userId, who: name(userId), what: "study", until: null, packs: n })),
    ],
    paymentsReady: !!activeProvider(),
  }, { headers: { "Cache-Control": "private, no-store" } });
}

const body = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("check"), order: z.string().min(3).max(80) }),
  z.object({ kind: z.literal("coupon.create"), reason: z.string().trim().min(5).max(300), coupon: couponSchema }),
  z.object({ kind: z.literal("coupon.active"), reason: z.string().trim().min(5).max(300), code: z.string().max(32), active: z.boolean() }),
]);

export async function POST(req: NextRequest) {
  const input = body.safeParse(await req.json().catch(() => null));
  const kind = input.success ? input.data.kind : "check";
  const g = await requireWrite(req, kind === "check" ? "money.check" : kind === "coupon.create" ? "coupons.create" : "coupons.manage");
  if ("res" in g) return g.res;
  if (!input.success) return bad("Check the fields. A reason needs 5 letters or more.");
  const a = input.data;
  const db = createServiceRoleClient();

  if (a.kind === "check") {
    const provider = activeProvider();
    if (!provider) return bad("Payments are not set up on this server.", 503);
    const { data: order } = await db.from("billing_orders").select("user_id, status").eq("razorpay_order_id", a.order).maybeSingle();
    if (!order) return bad("No such order.", 404);
    if (order.status === "paid") return NextResponse.json({ ok: true, result: "paid" });
    await audit(g.staff, "money.check", order.user_id, { order: a.order }, "Checked with the payment company");
    const result = await reconcileOrder(db, provider, a.order);
    return result === "error" ? bad("The payment company did not answer. Try again.", 502) : NextResponse.json({ ok: true, result });
  }

  if (a.kind === "coupon.active") {
    await audit(g.staff, "money.coupon.active", null, { code: a.code, on: a.active }, a.reason);
    const { data, error } = await db.from("coupons").update({ active: a.active }).eq("code", a.code).select("code");
    return error || !data?.length ? bad("Could not save the change.", 500) : NextResponse.json({ ok: true });
  }

  const why = checkCoupon(a.coupon, istDateStr());
  if (why) return bad(why);
  const { data: had } = await db.from("coupons").select("code").eq("code", a.coupon.code).maybeSingle();
  if (had) return bad("That code already exists.", 409);
  const detail = { code: a.coupon.code, off: a.coupon.percentOff !== null ? `${a.coupon.percentOff}%` : `₹${a.coupon.amountOffPaise! / 100}` };
  if (!can(g.staff.role, "coupons.manage")) {
    const { error } = await db.from("admin_approvals").insert({ requested_by: g.staff.id, action: "money.coupon", payload: { target: a.coupon.code, input: a.coupon, before: null }, reason: a.reason });
    if (error) return bad("Could not send the request.", 500);
    await audit(g.staff, "approval.request", null, { action: "money.coupon", ...detail }, a.reason);
    await alertOwners(db);
    return NextResponse.json({ ok: true, requested: true });
  }
  await audit(g.staff, "money.coupon", null, detail, a.reason);
  return (await createCoupon(db, a.coupon)) ? NextResponse.json({ ok: true }) : bad("Could not save the coupon.", 500);
}
