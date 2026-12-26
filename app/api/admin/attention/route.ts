import { NextResponse } from "next/server";
import { getStaff, notFound } from "@/lib/server/admin";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import { can } from "@/lib/admin/roles";

export const runtime = "nodejs";

export type Need = { id: string; section: string; count: number; line: string };

/** "Needs you" on the admin Home: only what this role can act on, and only what is not zero. */
export async function GET() {
  const { staff } = await getStaff();
  if (!staff || !can(staff.role, "insights.view")) return notFound();
  const db = createServiceRoleClient();
  const head = { count: "exact" as const, head: true };
  const now = Date.now();
  const n = async (q: PromiseLike<{ count: number | null; error: unknown }>) => { const r = await q; return r.error ? 0 : r.count ?? 0; };
  const [approvals, reports, unfinished, ending, errors, drafts, jobs] = await Promise.all([
    n(db.from("admin_approvals").select("id", head).eq("status", "pending").gt("expires_at", new Date(now).toISOString()).neq("requested_by", staff.id)),
    n(db.from("question_reports").select("id", head).eq("status", "open")),
    n(db.from("billing_orders").select("id", head).eq("mode", "live").eq("status", "created").gt("created_at", new Date(now - 7 * 86400_000).toISOString())),
    n(db.from("entitlements").select("user_id", head).neq("plan", "free").gt("valid_until", new Date(now).toISOString()).lte("valid_until", new Date(now + 7 * 86400_000).toISOString())),
    n(db.from("app_errors").select("id", head).gt("at", new Date(now - 86400_000).toISOString())),
    n(db.from("announcements").select("id", head).eq("status", "draft")),
    db.from("job_state").select("job, ok").eq("ok", false),
  ]);
  const all: (Need & { show: boolean })[] = [
    { id: "approvals", section: "approvals", count: approvals, line: "requests waiting for a decision", show: can(staff.role, "approvals.decide") },
    { id: "reports", section: "reports", count: reports, line: "open reports from learners", show: can(staff.role, "reports.view") },
    { id: "jobs", section: "ops", count: jobs.data?.length ?? 0, line: "background jobs failed last time", show: can(staff.role, "ops.view") },
    { id: "errors", section: "ops", count: errors, line: "app errors in the last 24 hours", show: can(staff.role, "ops.view") },
    { id: "unfinished", section: "money", count: unfinished, line: "unfinished live orders this week", show: can(staff.role, "money.view") },
    { id: "ending", section: "money", count: ending, line: "paid plans ending within 7 days", show: can(staff.role, "money.view") },
    { id: "drafts", section: "growth", count: drafts, line: "announcements waiting to be published", show: can(staff.role, "announce.publish") },
  ];
  return NextResponse.json({ needs: all.filter((x) => x.show && x.count > 0).map(({ show: _show, ...x }) => x) }, { headers: { "Cache-Control": "private, no-store" } });
}
