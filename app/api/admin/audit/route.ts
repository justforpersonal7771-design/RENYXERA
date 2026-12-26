import { NextResponse } from "next/server";
import { getStaff, notFound } from "@/lib/server/admin";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import { can } from "@/lib/admin/roles";

export const runtime = "nodejs";

/** The last 200 entries: everything for Owner and Admin, your own for other staff. */
export async function GET() {
  const { staff } = await getStaff();
  if (!staff || !can(staff.role, "audit.view_own")) return notFound();
  if (staff.legacy) return NextResponse.json({ entries: [] });
  const db = createServiceRoleClient();
  let q = db.from("admin_audit_log").select("id, at, actor, actor_role, action, target, detail, reason").order("at", { ascending: false }).limit(200);
  if (!can(staff.role, "audit.view")) q = q.eq("actor", staff.id);
  const { data, error } = await q;
  if (error) return NextResponse.json({ error: "Could not load the log." }, { status: 500 });
  const ids = [...new Set(data.flatMap((e) => [e.actor, e.target]).filter(Boolean))] as string[];
  const { data: profiles } = ids.length ? await db.from("profiles").select("id, username, display_name").in("id", ids) : { data: [] };
  const name = (id: string | null) => { const p = profiles?.find((x) => x.id === id); return id ? p?.display_name || p?.username || "Unknown" : null; };
  return NextResponse.json({ entries: data.map((e) => ({ ...e, actor: name(e.actor), target: name(e.target) })) }, { headers: { "Cache-Control": "private, no-store" } });
}
