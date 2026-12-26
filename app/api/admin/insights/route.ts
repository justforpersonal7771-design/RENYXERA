import { NextRequest, NextResponse } from "next/server";
import { getStaff, notFound } from "@/lib/server/admin";
import { can } from "@/lib/admin/roles";
import { createServiceRoleClient } from "@/lib/supabase/service-role";

export const runtime = "nodejs";

const VIEWS = ["engagement", "retention", "learning", "revenue", "ai"] as const;

/** One insights view (migration 0077), computed live. Editors and checkers see learning numbers only. 404 for everyone else. */
export async function GET(req: NextRequest) {
  const view = VIEWS.find((v) => v === req.nextUrl.searchParams.get("view"));
  const { staff } = await getStaff();
  if (!view || !staff || !(can(staff.role, "insights.view") || (view === "learning" && can(staff.role, "content.view")))) return notFound();
  const days = Math.min(365, Math.max(1, Math.floor(Number(req.nextUrl.searchParams.get("days") ?? 30)) || 30));
  const { data, error } = await createServiceRoleClient().rpc(`admin_${view}`, view === "retention" ? {} : { p_days: days });
  if (error) {
    const missing = error.code === "PGRST202" || error.code === "42883";
    return NextResponse.json({ error: missing ? "Run the database change 0077_admin_insights.sql first." : "Could not load the numbers.", need: missing ? "migration" : undefined }, { status: missing ? 409 : 500 });
  }
  return NextResponse.json({ days, data }, { headers: { "Cache-Control": "private, no-store" } });
}
