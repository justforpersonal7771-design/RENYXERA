import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { audit, notFound, requireStaff, requireWrite } from "@/lib/server/admin";
import { applyKey, keyDetail, keySchema, loadQuestion } from "@/lib/server/admin-content";
import { alertOwners } from "@/lib/server/admin-learners";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import { can, canDecide } from "@/lib/admin/roles";
import { checkKey, keyText } from "@/lib/admin/content";

export const runtime = "nodejs";
const bad = (error: string, status = 400) => NextResponse.json({ error }, { status });
const PRIVATE = { headers: { "Cache-Control": "private, no-store" } };
const ID = /^[A-Za-z0-9_]{3,80}$/;

/** `?id=` one question with its key; `?q=` search by id or topic; `?forge=retired|draft` lists Forge questions in that state. */
export async function GET(req: NextRequest) {
  if (!(await requireStaff("content.view"))) return notFound();
  const db = createServiceRoleClient();
  const p = req.nextUrl.searchParams;
  const id = p.get("id");
  if (id) {
    const question = ID.test(id) ? await loadQuestion(db, id) : null;
    return question ? NextResponse.json({ question }, PRIVATE) : bad("No question with that id.", 404);
  }
  const state = p.get("forge");
  if (state === "draft" || state === "retired") {
    const { data, error } = await db.from("forge_items").select("id, subject, topic").eq("status", state).order("id").limit(100);
    if (error) return bad("Could not load the list.", 500);
    return NextResponse.json({ results: data }, PRIVATE);
  }
  // Only letters, digits, spaces and underscores reach the filter, so a search cannot change it.
  const q = (p.get("q") ?? "").replace(/[^A-Za-z0-9_ ]/g, "").trim().slice(0, 60);
  if (q.length < 3) return NextResponse.json({ results: [] }, PRIVATE);
  const like = `%${q.replace(/_/g, "\\_")}%`;
  const [pyq, forge] = await Promise.all([
    db.from("questions").select("id, subject, topic").or(`id.ilike.${like},topic.ilike.${like}`).order("id").limit(25),
    db.from("forge_items").select("id, subject, topic").or(`id.ilike.${like},topic.ilike.${like}`).order("id").limit(25),
  ]);
  if (pyq.error || forge.error) return bad("Search did not work.", 500);
  return NextResponse.json({ results: [...pyq.data, ...forge.data] }, PRIVATE);
}

const body = z.discriminatedUnion("op", [
  z.object({ op: z.literal("key"), id: z.string().regex(ID), key: keySchema, reason: z.string().trim().min(5).max(300), confirm: z.string().optional() }),
  z.object({ op: z.literal("status"), id: z.string().regex(ID), status: z.enum(["approved", "retired"]), reason: z.string().trim().min(5).max(300) }),
]);

export async function POST(req: NextRequest) {
  const parsed = body.safeParse(await req.json().catch(() => null));
  const g = await requireWrite(req, parsed.success && parsed.data.op === "status" ? "content.publish" : "content.key");
  if ("res" in g) return g.res;
  if (!parsed.success) return bad("Check the fields. A reason needs at least 5 characters.");
  const me = g.staff;
  const a = parsed.data;
  const db = createServiceRoleClient();
  const q = await loadQuestion(db, a.id);
  if (!q) return bad("No question with that id.", 404);

  if (a.op === "status") {
    if (q.bank !== "forge") return bad("Only Forge questions can be retired.");
    if (q.status === a.status) return bad("It is already like that.", 409);
    await audit(me, "question.status", null, { question: q.id, from: q.status, to: a.status }, a.reason);
    const res = await db.from("forge_items").update({ status: a.status, updated_at: new Date().toISOString() }).eq("id", q.id).select("id");
    return res.data?.length ? NextResponse.json({ ok: true }) : bad("Could not save the change.", 500);
  }

  const checked = checkKey(q.type, q.options.map((o) => o.id), a.key);
  if ("error" in checked) return bad(checked.error);
  if (keyText(checked.key) === keyText(q.key)) return bad("That is already the key.", 409);
  if (me.role === "owner" && a.confirm !== "KEY") return bad("Type KEY to confirm.");

  if (!canDecide(me.role, "content.key")) {
    const open = await db.from("admin_approvals").select("id").eq("status", "pending").eq("action", "content.key").eq("payload->>target", q.id).gt("expires_at", new Date().toISOString());
    if (open.data?.length) return bad("A change to this key is already waiting.", 409);
    const { error } = await db.from("admin_approvals").insert({ requested_by: me.id, action: "content.key", reason: a.reason, payload: { target: q.id, input: checked.key, before: q.key } });
    if (error) return bad("Could not send the request.", 500);
    await audit(me, "approval.request", null, { action: "content.key", ...keyDetail(q, checked.key) }, a.reason);
    await alertOwners(db);
    return NextResponse.json({ ok: true, requested: true });
  }

  if (!can(me.role, "content.key")) return notFound();
  await audit(me, "question.key", null, keyDetail(q, checked.key), a.reason);
  return (await applyKey(db, q, checked.key)) ? NextResponse.json({ ok: true }) : bad("Could not save the change.", 500);
}
