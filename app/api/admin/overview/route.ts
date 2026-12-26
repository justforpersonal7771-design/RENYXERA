import { NextRequest, NextResponse } from "next/server";
import { getStaff, notFound } from "@/lib/server/admin";
import { can } from "@/lib/admin/roles";
import { createServiceRoleClient } from "@/lib/supabase/service-role";

export const runtime = "nodejs";

/** Admin Overview + Funnel data. 404 for everyone who is not an admin, so the route does not advertise itself. */
export async function GET(req: NextRequest) {
  const { staff } = await getStaff();
  if (!staff || !(can(staff.role, "insights.view") || can(staff.role, "funnel.view"))) return notFound();
  // Money and account numbers only for those who may see them; the funnel is wider.
  const full = can(staff.role, "insights.view");
  const days = Math.min(365, Math.max(1, Number(req.nextUrl.searchParams.get("days") ?? 30) || 30));
  const db = createServiceRoleClient();
  const [overview, funnel] = await Promise.all([full ? db.rpc("admin_overview", { p_days: days }) : Promise.resolve({ data: null, error: null }), db.rpc("funnel_by_source", { p_days: days })]);
  return NextResponse.json({ days, overview: overview.data ?? null, funnel: funnel.data ?? [], errors: [overview.error?.message, funnel.error?.message].filter(Boolean) }, { headers: { "Cache-Control": "private, no-store" } });
}
