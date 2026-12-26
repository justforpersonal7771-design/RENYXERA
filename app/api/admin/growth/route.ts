import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { audit, notFound, requireStaff, requireWrite } from "@/lib/server/admin";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import { BRANCHES } from "@/lib/branches";
import calendar from "@/content/calendar.json";

export const runtime = "nodejs";
const bad = (error: string, status = 400) => NextResponse.json({ error }, { status });
const missing = (code?: string) => code === "42P01" || code === "PGRST205";

/** Announcements, saved campaign links, the social calendar (as of the last deploy) and referral counts. */
export async function GET() {
  const me = await requireStaff("growth.view");
  if (!me) return notFound();
  const db = createServiceRoleClient();
  const since = new Date(Date.now() - 30 * 86400_000).toISOString();
  const [ann, camp, funnel, refs, refs30] = await Promise.all([
    db.from("announcements").select("*").order("created_at", { ascending: false }).limit(30),
    db.from("campaigns").select("id, name, source, medium, campaign, created_at").order("created_at", { ascending: false }).limit(100),
    db.rpc("funnel_by_source", { p_days: 30 }),
    db.from("referrals").select("referred_id", { count: "exact", head: true }),
    db.from("referrals").select("referred_id", { count: "exact", head: true }).gte("created_at", since),
  ]);
  if (missing(ann.error?.code)) return NextResponse.json({ error: "Run the database change 0079_admin_operations.sql first.", need: "migration" }, { status: 409 });
  if (ann.error) return bad("Could not load.", 500);
  return NextResponse.json({
    announcements: ann.data, campaigns: camp.data ?? [], funnel: funnel.data ?? [],
    social: (calendar as { id: string; date: string; time: string; title: string; status: string; channels?: string[]; error?: string }[])
      .map((p) => ({ id: p.id, date: p.date, time: p.time, title: p.title, status: p.status, channels: p.channels ?? [], error: p.error ?? null }))
      .sort((a, b) => `${b.date}T${b.time}`.localeCompare(`${a.date}T${a.time}`)),
    referrals: { total: refs.error ? null : refs.count, last30: refs30.error ? null : refs30.count },
    papers: BRANCHES.filter((b) => b.live).map((b) => ({ code: b.code, paper: b.paper })),
  }, { headers: { "Cache-Control": "private, no-store" } });
}

/** A path inside the app. "//host" and "/\\host" would leave it, so they are refused. */
const IN_APP = /^\/(?![\/\\])[^\s]*$/;
const slug = z.string().trim().toLowerCase().regex(/^[a-z0-9_-]{1,40}$/);
const body = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("announce.save"), body: z.string().trim().min(3).max(200), link: z.string().trim().max(200).regex(IN_APP).nullable(), paper: z.string().max(4).nullable(), audience: z.enum(["free", "paid"]).nullable(), days: z.number().int().min(1).max(60) }),
  z.object({ kind: z.literal("announce.status"), id: z.number().int().positive(), status: z.enum(["live", "off"]) }),
  z.object({ kind: z.literal("campaign.save"), name: z.string().trim().min(3).max(80), source: slug, medium: z.union([slug, z.literal("")]), campaign: slug }),
  z.object({ kind: z.literal("campaign.delete"), id: z.number().int().positive() }),
]);

export async function POST(req: NextRequest) {
  const input = body.safeParse(await req.json().catch(() => null));
  const kind = input.success ? input.data.kind : "announce.save";
  const g = await requireWrite(req, kind === "announce.status" ? "announce.publish" : kind.startsWith("campaign") ? "campaigns.edit" : "announce.draft");
  if ("res" in g) return g.res;
  if (!input.success) return bad("Check the fields. A link starts with / and a tag uses letters, numbers, - or _.");
  const a = input.data;
  const db = createServiceRoleClient();
  const done = (error: { code?: string } | null, said = "Could not save the change.") => (error ? bad(missing(error.code) ? "Run 0079_admin_operations.sql first." : said, 500) : NextResponse.json({ ok: true }));

  if (a.kind === "announce.save") {
    await audit(g.staff, "announce.save", null, { text: a.body }, "Wrote an announcement");
    const { error } = await db.from("announcements").insert({ body: a.body, link: a.link, paper: a.paper, audience: a.audience, ends_at: new Date(Date.now() + a.days * 86400_000).toISOString(), created_by: g.staff.id });
    return done(error);
  }
  if (a.kind === "announce.status") {
    const { data: row } = await db.from("announcements").select("body").eq("id", a.id).maybeSingle();
    if (!row) return bad("No such announcement.", 404);
    await audit(g.staff, "announce.status", null, { text: row.body, to: a.status }, a.status === "live" ? "Published" : "Taken down");
    const { error } = await db.from("announcements").update({ status: a.status, published_by: g.staff.id }).eq("id", a.id);
    return done(error);
  }
  if (a.kind === "campaign.save") {
    const { error } = await db.from("campaigns").insert({ name: a.name, source: a.source, medium: a.medium, campaign: a.campaign, created_by: g.staff.id });
    return done(error, "That link is already saved.");
  }
  const { error } = await db.from("campaigns").delete().eq("id", a.id);
  return done(error);
}
