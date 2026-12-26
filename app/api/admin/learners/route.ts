import { NextRequest, NextResponse } from "next/server";
import { notFound, requireStaff } from "@/lib/server/admin";
import { allUsers } from "@/lib/server/admin-learners";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import { can } from "@/lib/admin/roles";

export const runtime = "nodejs";
type P = { id: string; username: string | null; display_name: string | null; target_branch: string; created_at: string };

/** Search by username, name or email; with no words, the newest accounts. Viewers search and see usernames only. */
export async function GET(req: NextRequest) {
  const me = await requireStaff("learners.view");
  if (!me) return notFound();
  const full = can(me.role, "learners.email");
  const named = me.role !== "viewer";
  const q = (req.nextUrl.searchParams.get("q") ?? "").replace(/[^\p{L}\p{N}_.@+\- ]/gu, "").trim().slice(0, 80);
  const db = createServiceRoleClient();
  const COLS = "id, username, display_name, target_branch, created_at";
  const users = full ? await allUsers(db) : [];
  let query = db.from("profiles").select(COLS).order("created_at", { ascending: false }).limit(30);
  if (q) {
    const byEmail = full ? users.filter((u) => u.email?.toLowerCase().includes(q.toLowerCase())).slice(0, 30).map((u) => u.id) : [];
    const like = `"%${q}%"`;
    query = query.or([`username.ilike.${like}`, ...(named ? [`display_name.ilike.${like}`] : []), ...(byEmail.length ? [`id.in.(${byEmail.join(",")})`] : [])].join(","));
  }
  const { data, error } = await query;
  if (error) return NextResponse.json({ error: "Could not search." }, { status: 500 });
  const rows = data as P[];
  const { data: ents } = rows.length ? await db.from("entitlements").select("user_id, plan, valid_until").in("user_id", rows.map((r) => r.id)) : { data: [] };
  const learners = rows.map((r) => {
    const e = ents?.find((x) => x.user_id === r.id);
    return {
      id: r.id, username: r.username, name: named ? r.display_name : null,
      email: full ? users.find((u) => u.id === r.id)?.email ?? null : null,
      paper: r.target_branch, joined: r.created_at,
      plan: e?.valid_until && Date.parse(e.valid_until) > Date.now() ? (e.plan as string) : "free",
    };
  });
  return NextResponse.json({ learners }, { headers: { "Cache-Control": "private, no-store" } });
}
