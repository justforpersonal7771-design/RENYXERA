import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { battleCtx, isCtx, nameOf, UUID_RE, type Db } from "@/lib/server/battles";
import { signal } from "@/lib/server/duel-signal";

export const runtime = "nodejs";

/**
 * Live duel table (migration 0050 columns, no new ones). There is no ready button: sending the challenge means the host is ready,
 * and accepting it starts the match.
 *   GET                              state, server clock, players, whether the host is at the table
 *   POST { action: "wait" }          host is at the table (repeated every few seconds as a heartbeat)
 *   POST { action: "leave" }         host got up: the challenge can no longer be accepted
 *   POST { action: "accept" }        friend accepts: the start moment is fixed COUNTDOWN_S ahead for both
 *   POST { action: "decline" }       friend says no
 *   POST { action: "mode", live }    host only, before the start: live duel or "play when you like"
 */
const COUNTDOWN_S = 5;
const HOST_FRESH_MS = 14_000;
const body = z.discriminatedUnion("action", [
  z.object({ action: z.literal("wait") }),
  z.object({ action: z.literal("leave") }),
  z.object({ action: z.literal("accept") }),
  z.object({ action: z.literal("decline") }),
  z.object({ action: z.literal("mode"), live: z.boolean() }),
]);

type B = { id: string; owner_id: string; owner_name: string; title: string; mode: string; live_start_at: string | null; owner_ready_at: string | null; owner_score: number | null; expires_at: string };
const COLS = "id, owner_id, owner_name, title, mode, live_start_at, owner_ready_at, owner_score, expires_at";

async function access(db: Db, id: string, userId: string) {
  if (!UUID_RE.test(id)) return null;
  const { data: b } = await db.from("battles").select(COLS).eq("id", id).maybeSingle();
  if (!b) return null;
  if (b.owner_id === userId) return b as B;
  const [{ data: inv }, { data: ent }] = await Promise.all([
    db.from("battle_invites").select("user_id").eq("battle_id", id).eq("user_id", userId).maybeSingle(),
    db.from("battle_entries").select("user_id").eq("battle_id", id).eq("user_id", userId).maybeSingle(),
  ]);
  return inv || ent ? (b as B) : null;
}

const hostAtTable = (b: B) => !!b.owner_ready_at && Date.now() - Date.parse(b.owner_ready_at) < HOST_FRESH_MS;

async function state(db: Db, b: B, me: string) {
  const [{ data: ents }, { data: invs }] = await Promise.all([
    db.from("battle_entries").select("user_id, display_name").eq("battle_id", b.id),
    db.from("battle_invites").select("user_id").eq("battle_id", b.id),
  ]);
  return {
    mode: b.mode, title: b.title, liveStartAt: b.live_start_at, serverNow: new Date().toISOString(), expired: b.expires_at <= new Date().toISOString(),
    ownerFinished: b.owner_score !== null, hostAtTable: hostAtTable(b),
    invited: b.owner_id === me ? (invs ?? []).map((i) => i.user_id as string) : [],
    players: [
      { id: b.owner_id, name: b.owner_name, owner: true, you: b.owner_id === me },
      ...(ents ?? []).map((e) => ({ id: e.user_id as string, name: e.display_name as string, owner: false, you: e.user_id === me })),
    ],
  };
}

const json = (v: unknown, status = 200) => NextResponse.json(v, { status, headers: { "Cache-Control": "private, no-store" } });

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const c = await battleCtx(req, { bucket: "lobby-read", limit: 120, needUser: true });
  if (!isCtx(c)) return c;
  const { id } = await params;
  const b = await access(c.db, id, c.userId!);
  if (!b) return json({ error: "Not found." }, 404);
  return json(await state(c.db, b, c.userId!));
}

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const c = await battleCtx(req, { bucket: "lobby-write", limit: 40, needUser: true });
  if (!isCtx(c)) return c;
  const { db, userId } = c;
  const me = userId!;
  const { id } = await params;
  const a = body.safeParse(await req.json().catch(() => null));
  if (!a.success) return json({ error: "Invalid request." }, 400);
  const b = await access(db, id, me);
  if (!b) return json({ error: "Not found." }, 404);
  if (b.expires_at <= new Date().toISOString()) return json({ error: "This battle has expired.", reason: "expired" }, 410);
  const isOwner = b.owner_id === me;
  const action = a.data.action;
  const invitees = async () => ((await db.from("battle_invites").select("user_id").eq("battle_id", id)).data ?? []).map((i) => i.user_id as string);

  if (action === "accept") {
    if (isOwner) return json({ error: "This is your own challenge." }, 409);
    if (b.mode !== "live") return json({ error: "This one isn't a live duel.", reason: "async" }, 409);
    if (!b.live_start_at && !hostAtTable(b)) return json({ error: `${b.owner_name} has left the table.`, reason: "gone" }, 409);
    const name = await nameOf(db, me);
    const { data: ex } = await db.from("battle_entries").select("user_id").eq("battle_id", id).eq("user_id", me).maybeSingle();
    if (!ex) await db.from("battle_entries").insert({ battle_id: id, user_id: me, display_name: name, status: "opened", ready_at: new Date().toISOString() });
    else await db.from("battle_entries").update({ ready_at: new Date().toISOString() }).eq("battle_id", id).eq("user_id", me);
    // Set only if nobody else did first, so every player counts down to the same moment.
    if (!b.live_start_at) await db.from("battles").update({ live_start_at: new Date(Date.now() + COUNTDOWN_S * 1000).toISOString() }).eq("id", id).is("live_start_at", null);
    const fresh = (await db.from("battles").select(COLS).eq("id", id).maybeSingle()).data as B;
    await signal([{ topic: `duel:${id}`, event: "start", payload: { by: name } }]);
    return json(await state(db, fresh, me));
  }

  if (action === "decline") {
    if (isOwner) return json({ error: "This is your own challenge." }, 409);
    await db.from("battle_invites").delete().eq("battle_id", id).eq("user_id", me);
    await signal([{ topic: `duel:${id}`, event: "declined", payload: { by: await nameOf(db, me) } }]);
    return json({ ok: true });
  }

  if (!isOwner) return json({ error: "Only the person who made the challenge can do this." }, 403);
  if (action === "wait") {
    if (b.live_start_at) return json(await state(db, b, me));
    const now = new Date().toISOString();
    await db.from("battles").update({ owner_ready_at: now }).eq("id", id);
    if (!hostAtTable(b)) await signal([{ topic: `duel:${id}`, event: "host" }]);
    return json(await state(db, { ...b, owner_ready_at: now }, me));
  }
  if (b.live_start_at || b.owner_score !== null) return json({ error: "This battle has already started." }, 409);
  const live = action === "mode" ? a.data.live : b.mode === "live";
  await db.from("battles").update(action === "mode" ? { mode: live ? "live" : "async", owner_ready_at: null } : { owner_ready_at: null }).eq("id", id);
  if (action === "leave" || !live) {
    await signal([{ topic: `duel:${id}`, event: "host" }, ...(await invitees()).map((u) => ({ topic: `duel-user:${u}`, event: "gone", payload: { id } }))]);
  }
  return json({ ok: true });
}
