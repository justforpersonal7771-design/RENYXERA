import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { audit, notFound, requireStaff, requireWrite } from "@/lib/server/admin";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import { ROLE_IDS, assignableRoles, canManage, canSeeEmail, isRole, type Role } from "@/lib/admin/roles";

export const runtime = "nodejs";

type Row = { user_id: string; role: string; created_at: string };
const reason = z.string().trim().min(5).max(300);
const role = z.enum(ROLE_IDS as [Role, ...Role[]]);
const bad = (error: string, status = 400) => NextResponse.json({ error }, { status });

/** Accounts that can be given a role, for the picker: match on name, username or email. Staff are left out. */
async function candidates(db: ReturnType<typeof createServiceRoleClient>, find: string) {
  const users: { id: string; email?: string }[] = [];
  for (let page = 1; page <= 25; page++) {
    const { data, error } = await db.auth.admin.listUsers({ page, perPage: 200 });
    if (error) return bad("Could not look up accounts.", 500);
    users.push(...data.users);
    if (data.users.length < 200) break;
  }
  const [{ data: profiles }, { data: staff }] = await Promise.all([
    db.from("profiles").select("id, username, display_name").order("created_at", { ascending: false }).limit(1000),
    db.from("admin_users").select("user_id"),
  ]);
  const byId = new Map((profiles ?? []).map((p) => [p.id as string, p]));
  const taken = new Set((staff ?? []).map((s) => s.user_id as string));
  const q = find.trim().toLowerCase().slice(0, 100);
  const people = users
    .filter((u) => !taken.has(u.id))
    .map((u) => ({ id: u.id, email: u.email ?? null, name: (byId.get(u.id)?.display_name as string | null) ?? null, username: (byId.get(u.id)?.username as string | null) ?? null }))
    .filter((p) => !q || [p.name, p.username, p.email].some((v) => v?.toLowerCase().includes(q)))
    .sort((a, b) => (a.name ?? a.username ?? a.email ?? "").localeCompare(b.name ?? b.username ?? b.email ?? ""));
  return NextResponse.json({ people: people.slice(0, 20), more: Math.max(0, people.length - 20) }, { headers: { "Cache-Control": "private, no-store" } });
}

/** The staff list. Emails only for people below your own level (section 4 of the plan). With ?find=, accounts to add. */
export async function GET(req: NextRequest) {
  const find = req.nextUrl.searchParams.get("find");
  // Only those who can add people may search accounts (Owner and Admin, who may see learner emails).
  if (find !== null) return (await requireStaff("staff.manage")) ? candidates(createServiceRoleClient(), find) : notFound();
  const me = await requireStaff("staff.view");
  if (!me) return notFound();
  const db = createServiceRoleClient();
  const { data, error } = await db.from("admin_users").select(me.legacy ? "user_id, created_at" : "user_id, role, created_at").order("created_at");
  if (error) return bad("Could not load the staff list.", 500);
  const rows = data as unknown as Row[];
  const { data: profiles } = await db.from("profiles").select("id, username, display_name").in("id", rows.map((r) => r.user_id));
  // The last time someone confirmed each person is still needed (quarterly access review).
  const { data: reviews } = me.legacy ? { data: [] } : await db.from("admin_audit_log").select("target, at").eq("action", "staff.review").order("at", { ascending: false }).limit(200);
  const staff = await Promise.all(rows.map(async (r) => {
    const rl: Role = isRole(r.role) ? r.role : "owner";
    const target = { id: r.user_id, role: rl };
    const user = (await db.auth.admin.getUserById(r.user_id)).data.user;
    const p = profiles?.find((x) => x.id === r.user_id);
    return {
      id: r.user_id, role: rl, name: p?.display_name || p?.username || "No name yet", username: p?.username ?? null,
      email: canSeeEmail(me, target) ? user?.email ?? null : null,
      lastSignIn: user?.last_sign_in_at ?? null, addedAt: r.created_at,
      reviewedAt: (reviews?.find((x) => x.target === r.user_id)?.at as string | undefined) ?? null,
      editable: !me.legacy && canManage(me, target),
    };
  }));
  return NextResponse.json({ staff }, { headers: { "Cache-Control": "private, no-store" } });
}

/** Add a person who already has an account. */
export async function POST(req: NextRequest) {
  const g = await requireWrite(req, "staff.manage");
  if ("res" in g) return g.res;
  const body = z.object({ userId: z.string().uuid().optional(), email: z.string().trim().toLowerCase().email().max(200).optional(), role, reason }).safeParse(await req.json().catch(() => null));
  if (!body.success || (!body.data.userId && !body.data.email)) return bad("Choose a person, a role and a reason (5 letters or more).");
  // Typing an address is the Owner's alone; everyone else picks from the list.
  if (body.data.email && g.staff.role !== "owner") return bad("Choose a person from the list.", 403);
  if (!assignableRoles(g.staff.role).includes(body.data.role)) return bad("You cannot give that role.", 403);
  const db = createServiceRoleClient();
  let id: string | null = body.data.userId ? (await db.auth.admin.getUserById(body.data.userId)).data.user?.id ?? null : null;
  for (let page = 1; page <= 25 && !id && body.data.email; page++) {
    const { data, error } = await db.auth.admin.listUsers({ page, perPage: 200 });
    if (error) return bad("Could not look up accounts.", 500);
    id = data.users.find((u) => u.email?.toLowerCase() === body.data.email)?.id ?? null;
    if (data.users.length < 200) break;
  }
  if (!id) return bad("No such account. Ask them to sign up first.", 404);
  const { data: had } = await db.from("admin_users").select("user_id").eq("user_id", id).maybeSingle();
  if (had) return bad("That person is already staff. Change the role in the list instead.", 409);
  // Written to the log first: a change that cannot be logged does not happen.
  await audit(g.staff, "staff.add", id, { role: body.data.role }, body.data.reason);
  const { error } = await db.from("admin_users").insert({ user_id: id, role: body.data.role, added_by: g.staff.id });
  return error ? bad("Could not add them.", 500) : NextResponse.json({ ok: true });
}

async function change(req: NextRequest, remove: boolean) {
  const g = await requireWrite(req, "staff.manage");
  if ("res" in g) return g.res;
  const body = z.object({ id: z.string().uuid(), role: role.optional(), reason }).safeParse(await req.json().catch(() => null));
  if (!body.success || (!remove && !body.data.role)) return bad("Give a reason (5 letters or more).");
  const db = createServiceRoleClient();
  const { data: row } = await db.from("admin_users").select("role").eq("user_id", body.data.id).maybeSingle();
  if (!row || !isRole(row.role)) return bad("That person is not staff.", 404);
  if (!canManage(g.staff, { id: body.data.id, role: row.role })) return bad("You cannot change this person.", 403);
  if (!remove && !assignableRoles(g.staff.role).includes(body.data.role!)) return bad("You cannot give that role.", 403);
  await audit(g.staff, remove ? "staff.remove" : "staff.role", body.data.id, { from: row.role, to: remove ? null : body.data.role }, body.data.reason);
  const q = db.from("admin_users");
  const { error } = remove ? await q.delete().eq("user_id", body.data.id) : await q.update({ role: body.data.role }).eq("user_id", body.data.id);
  if (error) return bad(/last_owner/.test(error.message) ? "The last Owner cannot be removed or demoted." : "Could not save the change.", 409);
  return NextResponse.json({ ok: true });
}

/** "Still needed": written to the log, which is where the last review date comes from. */
export async function PUT(req: NextRequest) {
  const g = await requireWrite(req, "staff.manage");
  if ("res" in g) return g.res;
  const body = z.object({ id: z.string().uuid() }).safeParse(await req.json().catch(() => null));
  if (!body.success) return bad("Check the fields.");
  const { data: row } = await createServiceRoleClient().from("admin_users").select("role").eq("user_id", body.data.id).maybeSingle();
  if (!row || !isRole(row.role)) return bad("That person is not staff.", 404);
  if (!canManage(g.staff, { id: body.data.id, role: row.role })) return bad("You cannot change this person.", 403);
  await audit(g.staff, "staff.review", body.data.id, { role: row.role }, "Still needed");
  return NextResponse.json({ ok: true });
}

export const PATCH = (req: NextRequest) => change(req, false);
export const DELETE = (req: NextRequest) => change(req, true);
