import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { audit, notFound, requireStaff, requireWrite } from "@/lib/server/admin";
import { createServiceRoleClient } from "@/lib/supabase/service-role";

export const runtime = "nodejs";
const bad = (error: string, status = 400) => NextResponse.json({ error }, { status });
type Row = { id: number; question_id: string; reason: string; details: string | null; user_id: string | null; status: string; created_at: string; resolved_at: string | null };
const OPEN = ["open", "accepted"];

/** The queue, one entry per reported question or topic. `?show=closed` lists finished ones. Reporters stay anonymous. */
export async function GET(req: NextRequest) {
  if (!(await requireStaff("reports.view"))) return notFound();
  const closed = req.nextUrl.searchParams.get("show") === "closed";
  const { data, error } = await createServiceRoleClient().from("question_reports").select("id, question_id, reason, details, user_id, status, created_at, resolved_at")
    .in("status", closed ? ["fixed", "rejected"] : OPEN).order("created_at", { ascending: closed ? false : true }).limit(500);
  if (error) return bad("Could not load the reports.", 500);
  const groups = new Map<string, { id: string; status: string; since: string; notes: { at: string; reason: string; details: string | null; member: boolean }[] }>();
  for (const r of data as Row[]) {
    const g = groups.get(r.question_id) ?? { id: r.question_id, status: r.status, since: r.created_at, notes: [] };
    if (r.status === "open") g.status = "open"; // a new report reopens an accepted one
    g.notes.push({ at: r.created_at, reason: r.reason, details: r.details, member: !!r.user_id });
    groups.set(r.question_id, g);
  }
  return NextResponse.json({ items: [...groups.values()], total: data.length }, { headers: { "Cache-Control": "private, no-store" } });
}

/** Moves every report on one question together: accepted (real, to be fixed), fixed, rejected, or open again. */
export async function POST(req: NextRequest) {
  const g = await requireWrite(req, "reports.triage");
  if ("res" in g) return g.res;
  const body = z.object({ questionId: z.string().min(3).max(80), status: z.enum(["accepted", "fixed", "rejected", "open"]), note: z.string().trim().max(300).default("") }).safeParse(await req.json().catch(() => null));
  if (!body.success) return bad("Check the fields.");
  const { questionId, status, note } = body.data;
  const done = status === "fixed" || status === "rejected";
  const { data, error } = await createServiceRoleClient().from("question_reports")
    .update({ status, resolved_at: done ? new Date().toISOString() : null })
    .eq("question_id", questionId).in("status", status === "open" ? ["accepted", "fixed", "rejected"] : OPEN).select("id");
  if (error) return bad("Could not save the change.", 500);
  if (!data.length) return bad("Nothing to change. Someone may have closed it already.", 409);
  await audit(g.staff, `report.${status}`, null, { question: questionId, reports: data.length }, note);
  return NextResponse.json({ ok: true });
}
