import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit, getClientKey } from "@/lib/security/rate-limiter";
import { createServiceRoleClient } from "@/lib/supabase/service-role";

export const runtime = "nodejs";

/**
 * Ids whose answer key was corrected since `?since=`. Devices keep the keys they have fetched, so they ask this to
 * know which ones to fetch again. Ids only: no keys, no reasons, nothing about who changed them.
 */
export async function GET(req: NextRequest) {
  if (!checkRateLimit(`key-changes:${getClientKey(req)}`, { limit: 10, windowMs: 60_000 }).allowed) return NextResponse.json({ error: "Too many requests." }, { status: 429 });
  const since = Date.parse(req.nextUrl.searchParams.get("since") ?? "");
  const at = new Date().toISOString();
  try {
    let q = createServiceRoleClient().from("admin_audit_log").select("detail").eq("action", "question.key").order("at", { ascending: false }).limit(200);
    if (Number.isFinite(since)) q = q.gt("at", new Date(since).toISOString());
    const { data, error } = await q;
    if (error) throw error;
    const ids = [...new Set((data ?? []).map((r) => (r.detail as { question?: string }).question).filter(Boolean))];
    return NextResponse.json({ ids, at }, { headers: { "Cache-Control": "private, no-store" } });
  } catch {
    return NextResponse.json({ error: "Not available." }, { status: 503 });
  }
}
