import { NextRequest, NextResponse } from "next/server";
import { interviewAccess } from "@/lib/server/interview";
import { createServiceRoleClient } from "@/lib/supabase/service-role";

export const runtime = "nodejs";
const NO = { "Cache-Control": "private, no-store" };

/** The signed-in candidate's kit (introduction, STAR stories, ticked questions and checklist). 503 until migration 0074 is applied: the page then keeps to this device. */
export async function GET() {
  const { ok, userId } = await interviewAccess();
  if (!ok || !userId) return new NextResponse(null, { status: 404 });
  const { data, error } = await createServiceRoleClient().from("interview_kit").select("data").eq("user_id", userId).maybeSingle();
  if (error) return NextResponse.json({ error: "not ready" }, { status: 503, headers: NO });
  return NextResponse.json({ data: data?.data ?? null }, { headers: NO });
}

export async function POST(req: NextRequest) {
  const { ok, userId } = await interviewAccess();
  if (!ok || !userId) return new NextResponse(null, { status: 404 });
  const b = (await req.json().catch(() => null)) as { data?: unknown } | null;
  if (!b || typeof b.data !== "object" || b.data === null) return NextResponse.json({ error: "Bad request" }, { status: 400 });
  if (JSON.stringify(b.data).length > 60000) return NextResponse.json({ error: "Too large" }, { status: 413 });
  const { error } = await createServiceRoleClient().from("interview_kit").upsert({ user_id: userId, data: b.data, updated_at: new Date().toISOString() });
  return error ? NextResponse.json({ error: "not ready" }, { status: 503, headers: NO }) : NextResponse.json({ ok: true }, { headers: NO });
}
