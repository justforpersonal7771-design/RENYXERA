import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getEntitlement } from "@/lib/billing/server";
import { battleCtx, isCtx, FREE_ACTIVE_BATTLES, gradedAttempt, nameOf } from "@/lib/server/battles";
import { isSwitchedOff } from "@/lib/server/switches";
import { signal } from "@/lib/server/duel-signal";

export const runtime = "nodejs";

/**
 * Battles (R19). The score is copied from the server-graded attempt, never from the request.
 *   POST { attempt_id }   make (or reuse) the battle for a finished, stored test of this account
 *   GET                   my battles (owned and joined) with their entries
 */
const createSchema = z.union([
  z.object({ attempt_id: z.string().uuid() }),
  // Challenge first: the questions of a test the owner is about to take (any topic, subject or paper from the builder).
  // `live` + `invite` make the duel table and send the challenge in one request, so the friend sees it sooner.
  z.object({ question_ids: z.array(z.string().min(3).max(60)).min(3).max(200), title: z.string().max(80).optional(), live: z.boolean().optional(), invite: z.string().uuid().optional() }),
]);

export async function POST(req: NextRequest) {
  const c = await battleCtx(req, { bucket: "create", limit: 10, needUser: true });
  if (!isCtx(c)) return c;
  if (await isSwitchedOff("battles")) return NextResponse.json({ error: "New challenges are paused for a short while." }, { status: 503 });
  const { db, userId } = c;
  const body = createSchema.safeParse(await req.json().catch(() => null));
  if (!body.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  const data0 = body.data;
  if ("question_ids" in data0) {
    const ent0 = await getEntitlement(userId);
    if (ent0.tier === "free") {
      const { count } = await db.from("battles").select("id", { count: "exact", head: true }).eq("owner_id", userId!).gt("expires_at", new Date().toISOString());
      if ((count ?? 0) >= FREE_ACTIVE_BATTLES) return NextResponse.json({ error: `Free accounts can have ${FREE_ACTIVE_BATTLES} active challenges at a time. They expire after 7 days. Rank and Topper have no limit.`, reason: "limit" }, { status: 403 });
    }
    const title0 = String(data0.title ?? "New challenge").replace(/[^\p{L}\p{N} .,'&-]/gu, "").trim().slice(0, 80) || "New challenge";
    const me = userId!;
    const friendId = data0.invite && data0.invite !== me ? data0.invite : null;
    const [ownerName, friendship] = await Promise.all([
      nameOf(db, me),
      friendId ? db.from("friendships").select("status").match(me < friendId ? { user_a: me, user_b: friendId } : { user_a: friendId, user_b: me }).maybeSingle() : null,
    ]);
    if (friendId && friendship?.data?.status !== "accepted") return NextResponse.json({ error: "You can only challenge your friends." }, { status: 403 });
    const ids = [...new Set(data0.question_ids)].slice(0, 200);
    // For a live duel the host is at the table from the start, so a quick Accept cannot arrive before them.
    const row = { owner_id: me, owner_name: ownerName, title: title0, question_ids: ids, ...(data0.live ? { mode: "live", owner_ready_at: new Date().toISOString() } : {}) };
    const { data: made, error: e0 } = await db.from("battles").insert(row).select("id").single();
    if (e0 || !made) return NextResponse.json({ error: "Couldn't create the challenge right now." }, { status: 503 });
    let sent = false;
    if (friendId) {
      const invite = { battle_id: made.id, user_id: friendId, invited_by: me };
      let { error } = await db.from("battle_invites").insert({ ...invite, play_now: true });
      if (error) ({ error } = await db.from("battle_invites").insert(invite));
      sent = !error;
      if (sent) await signal([{ topic: `duel-user:${friendId}`, event: "challenge", payload: { id: made.id, from: ownerName, title: title0, questions: ids.length, live: !!data0.live } }]);
    }
    return NextResponse.json({ id: made.id, path: `/challenge/${made.id}`, sent });
  }
  const attempt = await gradedAttempt(db, userId!, data0.attempt_id);
  if (!attempt || attempt.question_ids.length < 3) return NextResponse.json({ error: "Finish and save a test first, then challenge a friend.", reason: "attempt" }, { status: 409 });

  const { data: existing } = await db.from("battles").select("id").eq("owner_attempt_id", attempt.id).maybeSingle();
  if (existing) return NextResponse.json({ id: existing.id, path: `/challenge/${existing.id}`, reused: true });

  const ent = await getEntitlement(userId);
  if (ent.tier === "free") {
    const { count } = await db.from("battles").select("id", { count: "exact", head: true }).eq("owner_id", userId!).gt("expires_at", new Date().toISOString());
    if ((count ?? 0) >= FREE_ACTIVE_BATTLES) {
      return NextResponse.json({ error: `Free accounts can have ${FREE_ACTIVE_BATTLES} active battles at a time. They expire after 7 days. Rank and Topper have no limit.`, reason: "limit", upgrade: true }, { status: 403 });
    }
  }

  const title = String(attempt.config?.title ?? "Practice set").replace(/[^\p{L}\p{N} .,'&-]/gu, "").trim().slice(0, 80) || "Practice set";
  const { data, error } = await db.from("battles").insert({
    owner_id: userId, owner_name: await nameOf(db, userId!), title, question_ids: attempt.question_ids.slice(0, 200),
    owner_attempt_id: attempt.id, owner_score: attempt.server_score, max_score: attempt.server_max,
  }).select("id").single();
  if (error || !data) return NextResponse.json({ error: "Couldn't create the battle right now." }, { status: 503 });
  return NextResponse.json({ id: data.id, path: `/challenge/${data.id}` });
}

export async function GET(req: NextRequest) {
  const c = await battleCtx(req, { bucket: "list", limit: 30, needUser: true });
  if (!isCtx(c)) return c;
  const { db, userId } = c;
  const nowIso = new Date().toISOString();
  const [{ data: owned }, { data: joined }, { data: invitedRows }] = await Promise.all([
    db.from("battles").select("id, title, owner_name, owner_score, max_score, question_ids, created_at, expires_at").eq("owner_id", userId!).order("created_at", { ascending: false }).limit(30),
    db.from("battle_entries").select("battle_id").eq("user_id", userId!).order("last_seen_at", { ascending: false }).limit(30),
    db.from("battle_invites").select("battle_id, created_at, play_now, scheduled_at").eq("user_id", userId!).order("created_at", { ascending: false }).limit(30),
  ]);
  // Before migration 0058 the timing columns do not exist: fall back to the plain list.
  let inviteRows = (invitedRows ?? []) as { battle_id: string; created_at?: string; play_now?: boolean; scheduled_at?: string | null }[];
  if (!invitedRows) {
    const { data: plain } = await db.from("battle_invites").select("battle_id, created_at").eq("user_id", userId!).order("created_at", { ascending: false }).limit(30);
    inviteRows = (plain ?? []) as typeof inviteRows;
  }
  const invitedIds = new Set(inviteRows.map((j) => j.battle_id));
  const inviteOf = new Map(inviteRows.map((j) => [j.battle_id, j]));
  const joinedIds = [...new Set([...(joined ?? []).map((j) => j.battle_id as string), ...invitedIds])].filter((id) => !(owned ?? []).some((o) => o.id === id));
  const { data: others } = joinedIds.length
    ? await db.from("battles").select("id, title, owner_name, owner_score, max_score, question_ids, created_at, expires_at").in("id", joinedIds)
    : { data: [] as NonNullable<typeof owned> };
  const all = [...(owned ?? []).map((b) => ({ ...b, mine: true })), ...(others ?? []).map((b) => ({ ...b, mine: false }))];
  const ids = all.map((b) => b.id);
  const { data: entries } = ids.length
    ? await db.from("battle_entries").select("battle_id, user_id, display_name, status, answered, total, score, max_score, attempt_id, started_at, submitted_at, last_seen_at").in("battle_id", ids)
    : { data: [] };
  return NextResponse.json({
    now: nowIso,
    battles: all.map((b) => ({
      id: b.id, title: b.title, ownerName: b.owner_name, ownerScore: b.owner_score, maxScore: b.max_score, questions: b.question_ids.length,
      createdAt: b.created_at, expiresAt: b.expires_at, expired: b.expires_at <= nowIso, mine: b.mine,
      invited: !b.mine && invitedIds.has(b.id),
      invite: !b.mine && invitedIds.has(b.id) ? { at: inviteOf.get(b.id)?.created_at ?? null, playNow: !!inviteOf.get(b.id)?.play_now, scheduledAt: inviteOf.get(b.id)?.scheduled_at ?? null } : null,
      // Everyone in a battle sees the entries of the owner's battles; a joiner sees only their own row.
      entries: (entries ?? []).filter((e) => e.battle_id === b.id && (b.mine || e.user_id === userId)).map((e) => ({
        userId: e.user_id, name: e.display_name, status: e.status, answered: e.answered, total: e.total, score: e.score, maxScore: e.max_score,
        submittedAt: e.submitted_at, lastSeenAt: e.last_seen_at, you: e.user_id === userId, attemptId: e.user_id === userId ? e.attempt_id : null,
      })),
    })),
  }, { headers: { "Cache-Control": "private, no-store" } });
}
