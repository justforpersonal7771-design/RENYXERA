import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { audit, notFound, requireStaff, requireWrite } from "@/lib/server/admin";
import { actionSchema, detailOf, PERMISSION, perform, refuse, snapshot } from "@/lib/server/admin-learners";
import { applyKey, keyDetail, keySchema, loadQuestion } from "@/lib/server/admin-content";
import { couponSchema, createCoupon, setSwitch } from "@/lib/server/admin-money";
import { SWITCHES, SWITCH_KEYS, checkCoupon, type SwitchKey } from "@/lib/admin/ops";
import { istDateStr } from "@/lib/time/ist";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import { can, canDecide, isRole } from "@/lib/admin/roles";
import { checkKey, keyText, type Key } from "@/lib/admin/content";

export const runtime = "nodejs";
const bad = (error: string, status = 400) => NextResponse.json({ error }, { status });
type Payload = { target: string; input: unknown; before: unknown };
type Row = { id: number; created_at: string; expires_at: string; requested_by: string; action: string; payload: Payload; reason: string; status: string; decided_by: string | null; decided_at: string | null; note: string | null };

/** The inbox. The Owner sees every request; an Admin sees their own and content requests; others see their own. */
export async function GET() {
  const me = await requireStaff("approvals.view");
  if (!me) return notFound();
  const db = createServiceRoleClient();
  await db.from("admin_approvals").update({ status: "expired" }).eq("status", "pending").lte("expires_at", new Date().toISOString());
  let q = db.from("admin_approvals").select("*").order("created_at", { ascending: false }).limit(100);
  if (me.role === "admin") q = q.or(`requested_by.eq.${me.id},action.like.content.%`);
  else if (me.role !== "owner") q = q.eq("requested_by", me.id);
  const { data, error } = await q;
  if (error) return bad("Could not load the requests.", 500);
  const rows = data as Row[];
  const ids = [...new Set(rows.flatMap((r) => [r.requested_by, r.decided_by, r.action.startsWith("learner.") ? r.payload.target : null]).filter(Boolean))] as string[];
  const { data: profiles } = ids.length ? await db.from("profiles").select("id, username, display_name").in("id", ids) : { data: [] };
  const name = (id: string | null) => { const p = profiles?.find((x) => x.id === id); return id ? p?.display_name || p?.username || "No name yet" : null; };
  return NextResponse.json({
    requests: rows.map((r) => ({
      id: r.id, at: r.created_at, expiresAt: r.expires_at, action: r.action, reason: r.reason, status: r.status, note: r.note, decidedAt: r.decided_at,
      by: name(r.requested_by), decidedBy: name(r.decided_by), subject: r.action === "content.key" ? r.payload.target : r.action === "money.coupon" ? r.payload.target : r.action === "ops.switch" ? SWITCHES[r.payload.target as SwitchKey]?.label ?? r.payload.target : name(r.payload.target), target: r.payload.target,
      canDecide: canDecide(me.role, r.action) && r.requested_by !== me.id,
      detail: (() => {
        if (r.action === "money.coupon") { const c = couponSchema.safeParse(r.payload.input); return c.success ? { off: c.data.percentOff !== null ? `${c.data.percentOff}%` : `₹${c.data.amountOffPaise! / 100}` } : {}; }
        if (r.action === "ops.switch") return { off: (r.payload.input as { off?: boolean }).off };
        if (r.action === "content.key") return { from: keyText(r.payload.before as Key), to: keyText(r.payload.input as Key) };
        const a = actionSchema.safeParse(r.payload.input); return a.success ? detailOf(a.data) : {};
      })(),
    })),
  }, { headers: { "Cache-Control": "private, no-store" } });
}

/** Approve or reject. Approval checks again that nothing changed, then runs the action exactly once. */
export async function POST(req: NextRequest) {
  const g = await requireWrite(req, "approvals.decide");
  if ("res" in g) return g.res;
  const body = z.object({ id: z.number().int().positive(), approve: z.boolean(), note: z.string().trim().max(300).default("") }).safeParse(await req.json().catch(() => null));
  if (!body.success) return bad("Check the fields.");
  const db = createServiceRoleClient();
  const { data } = await db.from("admin_approvals").select("*").eq("id", body.data.id).maybeSingle();
  const row = data as Row | null;
  if (!row) return bad("No such request.", 404);
  if (row.requested_by === g.staff.id) return bad("You cannot decide your own request.", 403);
  if (!canDecide(g.staff.role, row.action)) return bad("Only the Owner can decide this one.", 403);

  /** Claims the request: only one decision can ever move it out of "pending". */
  const decide = async (status: "approved" | "rejected" | "failed", note: string) => {
    const res = await db.from("admin_approvals").update({ status, note: note || null, decided_by: g.staff.id, decided_at: new Date().toISOString() })
      .eq("id", row.id).eq("status", "pending").gt("expires_at", new Date().toISOString()).select("id");
    return !!res.data?.length;
  };
  const gone = () => bad("That request is already decided or has expired.", 409);
  const fail = async (why: string) => ((await decide("failed", why)) ? bad(why, 409) : gone());
  if (row.status !== "pending" || Date.parse(row.expires_at) <= Date.now()) return gone();

  if (!body.data.approve) {
    if (!(await decide("rejected", body.data.note))) return gone();
    const content = row.action.startsWith("content."), person = row.action.startsWith("learner.");
    await audit(g.staff, "approval.reject", person ? row.payload.target : null, { action: row.action, request: row.id, ...(content ? { question: row.payload.target } : person ? {} : { code: row.payload.target }) }, body.data.note || row.reason);
    return NextResponse.json({ ok: true });
  }

  if (row.action === "content.key") {
    const { data: by } = await db.from("admin_users").select("role").eq("user_id", row.requested_by).maybeSingle();
    if (!by || !isRole(by.role) || !can(by.role, "content.key")) return fail("The person who asked no longer has that right.");
    const q = await loadQuestion(db, row.payload.target);
    if (!q) return fail("That question no longer exists.");
    if (keyText(q.key) !== keyText(row.payload.before as Key)) return fail("The key changed since this was asked. Ask again.");
    const parsed = keySchema.safeParse(row.payload.input);
    const checked = parsed.success ? checkKey(q.type, q.options.map((o) => o.id), parsed.data) : null;
    if (!checked || "error" in checked) return fail("This request can no longer be read.");
    if (!(await decide("approved", body.data.note))) return gone();
    await audit(g.staff, "question.key", null, { ...keyDetail(q, checked.key), request: row.id, requestedBy: row.requested_by }, row.reason);
    if (await applyKey(db, q, checked.key)) return NextResponse.json({ ok: true });
    await db.from("admin_approvals").update({ status: "failed", note: "The change could not be saved." }).eq("id", row.id);
    return bad("Could not save the change.", 500);
  }

  if (row.action === "money.coupon" || row.action === "ops.switch") {
    const { data: by } = await db.from("admin_users").select("role").eq("user_id", row.requested_by).maybeSingle();
    if (!by || !isRole(by.role) || !can(by.role, row.action === "money.coupon" ? "coupons.create" : "ops.switch")) return fail("The person who asked no longer has that right.");
    let run: () => Promise<boolean>, detail: Record<string, unknown>;
    if (row.action === "money.coupon") {
      const c = couponSchema.safeParse(row.payload.input);
      if (!c.success) return fail("This request can no longer be read.");
      const why = checkCoupon(c.data, istDateStr());
      if (why) return fail(why);
      run = () => createCoupon(db, c.data);
      detail = { code: c.data.code };
    } else {
      const key = row.payload.target as SwitchKey, off = (row.payload.input as { off?: unknown }).off;
      if (!SWITCH_KEYS.includes(key) || typeof off !== "boolean") return fail("This request can no longer be read.");
      run = () => setSwitch(db, key, off, row.reason, g.staff.id);
      detail = { key, name: SWITCHES[key].label, off };
    }
    if (!(await decide("approved", body.data.note))) return gone();
    await audit(g.staff, row.action, null, { ...detail, request: row.id, requestedBy: row.requested_by }, row.reason);
    if (await run()) return NextResponse.json({ ok: true });
    await db.from("admin_approvals").update({ status: "failed", note: "The change could not be saved." }).eq("id", row.id);
    return bad("Could not save the change.", 500);
  }

  const input = actionSchema.safeParse(row.payload.input);
  if (!input.success || `learner.${input.data.kind}` !== row.action) return fail("This request can no longer be read.");
  const a = input.data;
  const { data: asker } = await db.from("admin_users").select("role").eq("user_id", row.requested_by).maybeSingle();
  if (!asker || !isRole(asker.role) || !can(asker.role, PERMISSION[a.kind])) return fail("The person who asked no longer has that right.");
  const s = await snapshot(db, row.payload.target, a.kind);
  if (!s) return fail("That account no longer exists.");
  if (JSON.stringify(sorted(s.state)) !== JSON.stringify(sorted(row.payload.before))) return fail("The account changed since this was asked. Ask again.");
  const why = refuse(a, s);
  if (why) return fail(why);
  if (!(await decide("approved", body.data.note))) return gone();
  await audit(g.staff, row.action, row.payload.target, { ...detailOf(a), request: row.id, requestedBy: row.requested_by }, row.reason);
  if (await perform(db, row.payload.target, a, s)) return NextResponse.json({ ok: true });
  await db.from("admin_approvals").update({ status: "failed", note: "The change could not be saved." }).eq("id", row.id);
  return bad("Could not save the change.", 500);
}

/** jsonb does not keep key order, so compare with the keys sorted. */
function sorted(v: unknown): unknown {
  if (!v || typeof v !== "object") return v;
  return Object.fromEntries(Object.keys(v as object).sort().map((k) => [k, sorted((v as Record<string, unknown>)[k])]));
}
