import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { audit, notFound, requireStaff, requireWrite } from "@/lib/server/admin";
import { actionSchema, alertOwners, bannedUntil, detailOf, PERMISSION, perform, refuse, snapshot, usedToday } from "@/lib/server/admin-learners";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import { can } from "@/lib/admin/roles";
import { needsApproval } from "@/lib/admin/learners";

export const runtime = "nodejs";
type Ctx = { params: Promise<{ id: string }> };
const bad = (error: string, status = 400) => NextResponse.json({ error }, { status });
const noNotesTable = (code?: string) => code === "42P01" || code === "PGRST205";

export async function GET(_req: NextRequest, { params }: Ctx) {
  const me = await requireStaff("learners.view");
  const { id } = await params;
  if (!me || !z.string().uuid().safeParse(id).success) return notFound();
  const db = createServiceRoleClient();
  const full = can(me.role, "learners.email");
  const money = can(me.role, "learners.plan");
  const notable = can(me.role, "learners.note");
  const [{ data: auth }, { data: p }, { data: ent }, { data: credits }, { data: tests, count }, { data: staffRow }] = await Promise.all([
    db.auth.admin.getUserById(id),
    db.from("profiles").select("*").eq("id", id).maybeSingle(),
    db.from("entitlements").select("plan, valid_until, branch_code, source").eq("user_id", id).maybeSingle(),
    db.from("ai_bonus_credits").select("remaining").eq("user_id", id).gt("expires_at", new Date().toISOString()),
    db.from("exam_attempts").select("id, server_started_at, status, server_score, server_max, mode", { count: "exact" }).eq("user_id", id).order("server_started_at", { ascending: false }).limit(5),
    db.from("admin_users").select("user_id").eq("user_id", id).maybeSingle(),
  ]);
  if (!auth.user || !p) return notFound();
  const orders = money ? (await db.from("billing_orders").select("id, plan_id, amount_paise, status, mode, created_at").eq("user_id", id).order("created_at", { ascending: false }).limit(10)).data ?? [] : null;
  const study = money ? ((await db.from("study_access").select("pack_id, valid_until, order_id").eq("user_id", id).gt("valid_until", new Date().toISOString()).order("pack_id")).data ?? []).map((r) => ({ pack: r.pack_id as string, until: r.valid_until as string, bought: r.order_id !== null })) : null;
  let notes: { id: number; at: string; author: string; body: string }[] | null = null;
  let notesReady = true;
  if (notable) {
    const res = await db.from("admin_notes").select("id, created_at, author, body").eq("learner", id).order("created_at", { ascending: false }).limit(50);
    if (res.error) notesReady = !noNotesTable(res.error.code);
    const authors = res.data?.length ? (await db.from("profiles").select("id, username, display_name").in("id", res.data.map((n) => n.author))).data ?? [] : [];
    notes = (res.data ?? []).map((n) => { const a = authors.find((x) => x.id === n.author); return { id: n.id, at: n.created_at, author: a?.display_name || a?.username || "Staff", body: n.body }; });
  }
  return NextResponse.json({
    id, username: p.username, name: me.role === "viewer" ? null : p.display_name, email: full ? auth.user.email ?? null : null,
    paper: p.target_branch, year: p.target_year ?? null, status: p.aspirant_status ?? null, setUp: !!p.onboarded_at,
    joined: p.created_at, lastSignIn: auth.user.last_sign_in_at ?? null, banned: bannedUntil(auth.user), isStaff: !!staffRow,
    plan: ent ? { plan: ent.plan, validUntil: ent.valid_until, branch: ent.branch_code, source: ent.source } : null,
    credits: (credits ?? []).reduce((n, c) => n + c.remaining, 0),
    tests: { total: count ?? 0, recent: tests ?? [] },
    orders, study, notes, notesReady,
  }, { headers: { "Cache-Control": "private, no-store" } });
}

const note = z.object({ kind: z.literal("note"), body: z.string().trim().min(3).max(2000) });

/** A support note, or an action on the account. An Admin's critical actions become a request for the Owner. */
export async function POST(req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  const raw = await req.json().catch(() => null);
  const asNote = note.safeParse(raw);
  const parsed = actionSchema.safeParse(raw);
  if (!asNote.success && !parsed.success) {
    // Still answer strangers with a 404 rather than a hint about the fields.
    return (await requireStaff("learners.view")) ? bad("Check the fields. A reason needs 5 letters or more.") : notFound();
  }
  const g = await requireWrite(req, asNote.success ? "learners.note" : PERMISSION[parsed.data!.kind]);
  if ("res" in g) return g.res;
  if (!z.string().uuid().safeParse(id).success) return notFound();
  const db = createServiceRoleClient();

  if (asNote.success) {
    const { error } = await db.from("admin_notes").insert({ learner: id, author: g.staff.id, body: asNote.data.body });
    if (error) return noNotesTable(error.code) ? bad("Run the database change 0076_admin_learners.sql first.", 409) : bad("Could not save the note.", 500);
    await audit(g.staff, "learner.note", id, {}, "");
    return NextResponse.json({ ok: true });
  }

  const a = parsed.data!;
  const s = await snapshot(db, id, a.kind);
  if (!s) return bad("That account does not exist.", 404);
  if (a.kind === "ban" && a.on && (await db.from("admin_users").select("user_id").eq("user_id", id).maybeSingle()).data) return bad("Remove them from staff first.", 409);
  const why = refuse(a, s);
  if (why) return bad(why, 409);

  const waits = needsApproval(g.staff.role, a.kind, a.kind === "credits" || a.kind === "branch" ? await usedToday(db, g.staff.id) : 0);
  if (waits) {
    const action = `learner.${a.kind}`;
    const { data: same } = await db.from("admin_approvals").select("id").eq("status", "pending").eq("action", action).eq("payload->>target", id).gt("expires_at", new Date().toISOString()).limit(1);
    if (same?.length) return bad("A request for this is already waiting.", 409);
    await audit(g.staff, "approval.request", id, { action, ...detailOf(a) }, a.reason);
    const { error } = await db.from("admin_approvals").insert({ requested_by: g.staff.id, action, reason: a.reason, payload: { target: id, input: a, before: s.state } });
    if (error) return bad("Could not send the request.", 500);
    await alertOwners(db);
    return NextResponse.json({ ok: true, requested: true });
  }

  // The Owner has nobody above, so a plan or a ban is typed out as well.
  if ((a.kind === "plan" || a.kind === "study" || a.kind === "ban") && a.confirm !== a.kind.toUpperCase()) return bad(`Type ${a.kind.toUpperCase()} to confirm.`);
  await audit(g.staff, `learner.${a.kind}`, id, detailOf(a), a.reason);
  return (await perform(db, id, a, s)) ? NextResponse.json({ ok: true }) : bad(a.kind === "study" ? "Could not save it. Run 0079_admin_operations.sql if you have not." : "Could not save the change.", 500);
}
