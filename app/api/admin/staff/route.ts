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

/** The staff list. Emails only for people below your own level (section 4 of the plan). */
export async function GET() {
  const me = await requireStaff("staff.view");
  if (!me) return notFound();
  const db = createServiceRoleClient();
  const { data, error } = await db.from("admin_users").select(me.legacy ? "user_id, created_at" : "user_id, role, created_at").order("created_at");
  if (error) return bad("Could not load the staff list.", 500);
  const rows = data as unknown as Row[];
  const { data: profiles } = await db.from("profiles").select("id, username, display_name").in("id", rows.map((r) => r.user_id));
  const staff = await Promise.all(rows.map(async (r) => {
    const rl: Role = isRole(r.role) ? r.role : "owner";
    const target = { id: r.user_id, role: rl };
    const user = (await db.auth.admin.getUserById(r.user_id)).data.user;
    const p = profiles?.find((x) => x.id === r.user_id);
    return {
      id: r.user_id, role: rl, name: p?.display_name || p?.username || "No name yet", username: p?.username ?? null,
      email: canSeeEmail(me, target) ? user?.email ?? null : null,
      lastSignIn: user?.last_sign_in_at ?? null, addedAt: r.created_at,
      editable: !me.legacy && canManage(me, target),
    };
  }));
  return NextResponse.json({ staff }, { headers: { "Cache-Control": "private, no-store" } });
}

/** Add a person who already has an account. */
export async function POST(req: NextRequest) {
  const g = await requireWrite(req, "staff.manage");
  if ("res" in g) return g.res;
  const body = z.object({ email: z.string().trim().toLowerCase().email().max(200), role, reason }).safeParse(await req.json().catch(() => null));
  if (!body.success) return bad("Give an email, a role and a reason (5 letters or more).");
  if (!assignableRoles(g.staff.role).includes(body.data.role)) return bad("You cannot give that role.", 403);
  const db = createServiceRoleClient();
  let id: string | null = null;
  for (let page = 1; page <= 25 && !id; page++) {
    const { data, error } = await db.auth.admin.listUsers({ page, perPage: 200 });
    if (error) return bad("Could not look up accounts.", 500);
    id = data.users.find((u) => u.email?.toLowerCase() === body.data.email)?.id ?? null;
    if (data.users.length < 200) break;
  }
  if (!id) return bad("No account uses that email. Ask them to sign up first.", 404);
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

export const PATCH = (req: NextRequest) => change(req, false);
export const DELETE = (req: NextRequest) => change(req, true);
