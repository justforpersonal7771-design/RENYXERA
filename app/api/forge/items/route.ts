import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/security/rate-limiter";
import { isCrossOriginRequest } from "@/lib/security/origin-check";
import { getVerifiedClaims } from "@/lib/supabase/server";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import { getEntitlement } from "@/lib/billing/server";
import { FORGE } from "@/lib/billing/plans";
import { getUserBranch } from "@/lib/server/branch";
import { teaserIds } from "@/lib/server/forge-keys";

export const runtime = "nodejs";

/**
 * Forge questions (R11-A3). Public half only — answers stay in forge_answers and unlock after
 * submit like PYQ keys. Plus and Pro only (Free: 403 reason "plan"; Free gets Forge Mocks).
 *   GET /api/forge/items?set=daily        today's Daily Forge for the account's branch
 *   GET /api/forge/items?set=practice&topic=…  released practice items (Pro: also the archive)
 */
export async function GET(req: NextRequest) {
  if (isCrossOriginRequest(req)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const claims = await getVerifiedClaims().catch(() => null);
  const userId = typeof claims?.sub === "string" ? claims.sub : null;
  if (!userId) return NextResponse.json({ error: "Sign in to use Forge.", reason: "auth" }, { status: 401 });
  if (!checkRateLimit(`forge:${userId}`, { limit: 30, windowMs: 60_000 }).allowed) return NextResponse.json({ error: "Too many requests." }, { status: 429 });

  const ent = await getEntitlement(userId);
  const rules = FORGE[ent.tier];
  const db = createServiceRoleClient();
  const branch = await getUserBranch(db, userId);

  // A lesson's Forge practice: the released items tied to one chapter (study_book + study_chapter, migration 0069).
  if (req.nextUrl.searchParams.get("set") === "chapter") {
    const book = req.nextUrl.searchParams.get("book") ?? "";
    const chapter = req.nextUrl.searchParams.get("chapter") ?? "";
    if (!/^[a-z0-9-]{1,32}$/.test(book) || !/^[a-z0-9-]{1,32}$/.test(chapter)) return NextResponse.json({ error: "Bad chapter." }, { status: 400 });
    let cq = db.from("forge_items")
      .select("id, subject, topic, kind, difficulty, question_type, marks, question_text, options, images, release_at")
      .eq("branch", branch).eq("status", "approved").eq("mock_only", false).eq("study_book", book).eq("study_chapter", chapter)
      .lte("release_at", new Date().toISOString());
    if (!rules.hardX) cq = cq.neq("difficulty", "X");
    const plusWindow = rules.questions && !rules.archive;
    // Plus: the last 7 days of released items, or the 10 newest when fewer than 10 are that recent (owner rule, 2 Dec 2026). Pro: the whole archive.
    const { data: rows, error: cerr } = await (plusWindow ? cq.order("release_at", { ascending: false }).limit(60) : cq.order("difficulty").order("id").limit(60));
    if (cerr) return NextResponse.json({ items: [], locked: 0, tier: ent.tier }, { headers: { "Cache-Control": "private, no-store" } });
    let all = rows ?? [];
    if (plusWindow) {
      const cut = Date.now() - 7 * 86_400_000;
      const recent = all.filter((r: { release_at: string }) => new Date(r.release_at).getTime() >= cut);
      all = recent.length >= 10 ? recent : all.slice(0, 10);
    }
    if (rules.questions) return NextResponse.json({ items: all, locked: 0, tier: ent.tier }, { headers: { "Cache-Control": "private, no-store" } });
    // Free: only the taster questions in full; the rest are counted, never sent.
    const taster = new Set(await teaserIds(db, branch, rules.teaser));
    const open = all.filter((r: { id: string }) => taster.has(r.id));
    return NextResponse.json({ items: open, locked: all.length - open.length, tier: ent.tier }, { headers: { "Cache-Control": "private, no-store" } });
  }
  if (!rules.questions) {
    // Free is not blocked: the 10 taster questions in full, plus the other released questions as locked cards (no text, no options).
    const ids = await teaserIds(db, branch, rules.teaser);
    const [{ data: items }, { data: locked }] = await Promise.all([
      ids.length ? db.from("forge_items").select("id, branch, subject, topic, kind, difficulty, question_type, marks, question_text, options, images, release_at").in("id", ids) : Promise.resolve({ data: [] }),
      db.from("forge_items").select("id, subject, topic, kind, difficulty, question_type, marks")
        .eq("branch", branch).eq("status", "approved").eq("mock_only", false).neq("difficulty", "X").lte("release_at", new Date().toISOString())
        .not("id", "in", `(${ids.join(",") || "none"})`).order("release_at", { ascending: false }).limit(9),
    ]);
    return NextResponse.json({ items: items ?? [], locked: locked ?? [], tier: ent.tier, set: "teaser" }, { headers: { "Cache-Control": "private, no-store" } });
  }
  const set = req.nextUrl.searchParams.get("set") === "practice" ? "practice" : "daily";
  const topic = req.nextUrl.searchParams.get("topic");

  let q = db.from("forge_items")
    .select("id, branch, subject, topic, kind, difficulty, question_type, marks, question_text, options, images, release_at")
    .eq("branch", branch).eq("status", "approved").eq("mock_only", false).lte("release_at", new Date().toISOString());
  if (!rules.hardX) q = q.neq("difficulty", "X");
  if (set === "daily") {
    const istMidnight = new Date(Math.floor((Date.now() + 5.5 * 3600_000) / 86_400_000) * 86_400_000 - 5.5 * 3600_000).toISOString();
    q = q.gte("release_at", istMidnight).order("id").limit(rules.dailyLimit ?? 10);
  } else {
    if (topic) q = q.eq("topic", topic);
    if (!rules.archive) {
      // Plus: the last 7 days of released items only (archive is Pro).
      q = q.gte("release_at", new Date(Date.now() - 7 * 86_400_000).toISOString());
    }
    q = q.order("release_at", { ascending: false }).limit(Math.min(Math.max(Number(req.nextUrl.searchParams.get("limit")) || 60, 1), 400));
  }
  const { data, error } = await q;
  if (error) return NextResponse.json({ error: "Forge is not available yet." }, { status: 503 });
  return NextResponse.json({ items: data ?? [], tier: ent.tier, set }, { headers: { "Cache-Control": "private, no-store" } });
}
