import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { audit, notFound, requireStaff, requireWrite } from "@/lib/server/admin";
import { alertOwners } from "@/lib/server/admin-learners";
import { setSwitch } from "@/lib/server/admin-money";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import { can } from "@/lib/admin/roles";
import { SWITCHES, SWITCH_KEYS, switchNeedsApproval, type SwitchKey } from "@/lib/admin/ops";
import type { JobId } from "@/lib/server/jobs";
import { POST as reconcile } from "@/app/api/billing/reconcile/route";
import { POST as dispatch } from "@/app/api/telegram/dispatch/route";
import { POST as pregen } from "@/app/api/ai/pregen/route";

export const runtime = "nodejs";
export const maxDuration = 60;
const bad = (error: string, status = 400) => NextResponse.json({ error }, { status });

const JOBS: Record<JobId, { name: string; every: string; run: (req: NextRequest) => Promise<NextResponse>; body: unknown }> = {
  "billing-reconcile": { name: "Payment check", every: "Every hour", run: reconcile, body: {} },
  "telegram-dispatch": { name: "Telegram messages", every: "Every minute", run: dispatch, body: {} },
  "ai-pregen": { name: "AI answers ahead of time", every: "Every 30 minutes", run: pregen, body: { batch: 2 } },
};

export async function GET() {
  const me = await requireStaff("ops.view");
  if (!me) return notFound();
  const db = createServiceRoleClient();
  await db.from("app_errors").delete().lt("at", new Date(Date.now() - 30 * 86400_000).toISOString());
  const [switches, jobs, health, errors] = await Promise.all([
    db.from("app_switches").select("key, off, note, updated_at"),
    db.from("job_state").select("*"),
    db.rpc("admin_health"),
    db.from("app_errors").select("id, at, page, message").order("at", { ascending: false }).limit(50),
  ]);
  if (switches.error?.code === "42P01" || switches.error?.code === "PGRST205") return NextResponse.json({ error: "Run the database change 0079_admin_operations.sql first.", need: "migration" }, { status: 409 });
  if (switches.error) return bad("Could not load.", 500);
  return NextResponse.json({
    switches: SWITCH_KEYS.map((key) => { const row = switches.data.find((s) => s.key === key); return { key, off: !!row?.off, note: row?.note ?? null, at: row?.updated_at ?? null }; }),
    jobs: (Object.keys(JOBS) as JobId[]).map((id) => ({ id, name: JOBS[id].name, every: JOBS[id].every, last: jobs.data?.find((j) => j.job === id) ?? null })),
    health: health.error ? null : health.data,
    errors: errors.data ?? [],
    canRun: !!process.env.PREGEN_SECRET,
    build: process.env.NEXT_PUBLIC_BUILD_ID ?? null,
  }, { headers: { "Cache-Control": "private, no-store" } });
}

const body = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("run"), job: z.enum(["billing-reconcile", "telegram-dispatch", "ai-pregen"]) }),
  z.object({ kind: z.literal("switch"), key: z.enum(SWITCH_KEYS as [SwitchKey, ...SwitchKey[]]), off: z.boolean(), reason: z.string().trim().min(5).max(300) }),
]);

export async function POST(req: NextRequest) {
  const input = body.safeParse(await req.json().catch(() => null));
  const g = await requireWrite(req, input.success && input.data.kind === "run" ? "ops.jobs" : "ops.switch");
  if ("res" in g) return g.res;
  if (!input.success) return bad("Give a reason (5 letters or more).");
  const a = input.data;
  const db = createServiceRoleClient();

  if (a.kind === "run") {
    const secret = process.env.PREGEN_SECRET;
    if (!secret) return bad("The job secret is not set on this server.", 503);
    const job = JOBS[a.job];
    await audit(g.staff, "ops.run", null, { job: job.name }, "Run now");
    // Called in this process (a Worker cannot fetch its own address), with the same secret the schedule sends.
    const res = await job.run(new NextRequest(new URL(`/api/${a.job.replace("-", "/")}`, req.url), { method: "POST", headers: { "x-pregen-secret": secret, "x-job-source": "console", "content-type": "application/json" }, body: JSON.stringify(job.body) }));
    const out = await res.json().catch(() => ({}));
    return res.ok ? NextResponse.json({ ok: true, result: out }) : bad(out.error || "The job failed.", 502);
  }

  const { data: row, error } = await db.from("app_switches").select("off").eq("key", a.key).maybeSingle();
  if (error) return bad("Run 0079_admin_operations.sql first.", 409);
  if (!!row?.off === a.off) return bad(a.off ? "Already off." : "Already on.", 409);
  const detail = { key: a.key, name: SWITCHES[a.key].label, off: a.off };
  if (!can(g.staff.role, "ops.switch") || switchNeedsApproval(g.staff.role, a.key)) {
    const { error: e } = await db.from("admin_approvals").insert({ requested_by: g.staff.id, action: "ops.switch", payload: { target: a.key, input: { off: a.off }, before: { off: !!row?.off } }, reason: a.reason });
    if (e) return bad("Could not send the request.", 500);
    await audit(g.staff, "approval.request", null, { action: "ops.switch", ...detail }, a.reason);
    await alertOwners(db);
    return NextResponse.json({ ok: true, requested: true });
  }
  await audit(g.staff, "ops.switch", null, detail, a.reason);
  return (await setSwitch(db, a.key, a.off, a.reason, g.staff.id)) ? NextResponse.json({ ok: true }) : bad("Could not save the change.", 500);
}
