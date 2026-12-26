import "server-only";
import { z } from "zod";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import { CREDIT_DAILY_CAP, CREDIT_DAYS, MAX_CREDITS, MAX_DAYS, planAfter, type PlanRow } from "@/lib/admin/learners";
import { BRANCHES } from "@/lib/branches";
import { PACKS } from "@/lib/study/packs";
import { studyValidUntil } from "@/lib/study/server";
import { istDateStr } from "@/lib/time/ist";
import { send, botConfigured } from "@/lib/telegram/bot";
import type { Permission } from "@/lib/admin/roles";

type Db = ReturnType<typeof createServiceRoleClient>;

const reason = z.string().trim().min(5).max(300);
const liveCodes = BRANCHES.filter((b) => b.live).map((b) => b.code) as [string, ...string[]];

export const actionSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("plan"), reason, confirm: z.string().optional(), change: z.discriminatedUnion("op", [
    z.object({ op: z.literal("grant"), tier: z.enum(["plus", "pro"]), days: z.number().int().min(1).max(MAX_DAYS) }),
    z.object({ op: z.literal("revoke") }),
  ]) }),
  z.object({ kind: z.literal("study"), reason, confirm: z.string().optional(), change: z.object({
    op: z.enum(["grant", "revoke"]),
    packs: z.array(z.enum(PACKS.map((p) => p.id) as [string, ...string[]])).min(1).max(PACKS.length),
    days: z.number().int().min(1).max(MAX_DAYS).nullable().default(null), // null: to the end of their GATE season
  }) }),
  z.object({ kind: z.literal("ban"), reason, confirm: z.string().optional(), on: z.boolean() }),
  z.object({ kind: z.literal("credits"), reason, amount: z.number().int().min(1).max(MAX_CREDITS) }),
  z.object({ kind: z.literal("branch"), reason, to: z.enum(liveCodes) }),
]);
export type Action = z.infer<typeof actionSchema>;

export const PERMISSION: Record<Action["kind"], Permission> = { plan: "learners.plan", study: "learners.plan", ban: "learners.ban", credits: "learners.credits", branch: "learners.credits" };

export const bannedUntil = (u: unknown) => { const at = (u as { banned_until?: string } | null)?.banned_until; return !!at && Date.parse(at) > Date.now(); };

/** What the action would change, as it is now. Kept with a request and compared again at approval. */
export async function snapshot(db: Db, id: string, kind: Action["kind"]) {
  const [{ data: user }, { data: profile }, { data: ent }] = await Promise.all([
    db.auth.admin.getUserById(id),
    db.from("profiles").select("target_branch").eq("id", id).maybeSingle(),
    db.from("entitlements").select("plan, valid_until, branch_code").eq("user_id", id).maybeSingle(),
  ]);
  if (!user.user || !profile) return null;
  // Study packs running now, so a request can be checked against them again at approval.
  const { data: owned } = kind === "study" ? await db.from("study_access").select("pack_id, valid_until").eq("user_id", id).gt("valid_until", new Date().toISOString()).order("pack_id") : { data: null };
  const study = (owned ?? []) as { pack_id: string; valid_until: string }[];
  const row: PlanRow | null = ent ? { plan: ent.plan, validUntil: ent.valid_until, branch: ent.branch_code } : null;
  const state: Record<string, unknown> = kind === "plan" ? { row, paper: profile.target_branch } : kind === "ban" ? { banned: bannedUntil(user.user) } : kind === "branch" ? { paper: profile.target_branch } : kind === "study" ? { study } : {};
  return { row, paper: profile.target_branch as string, banned: bannedUntil(user.user), study, state };
}
type Snapshot = NonNullable<Awaited<ReturnType<typeof snapshot>>>;

/** Why the action makes no sense right now, or null. */
export function refuse(a: Action, s: Snapshot): string | null {
  if (a.kind === "plan") { const next = planAfter(s.row, a.change, s.paper, Date.now()); return "error" in next ? next.error : null; }
  if (a.kind === "study") return a.change.op === "revoke" && !a.change.packs.some((p) => s.study.some((x) => x.pack_id === p)) ? "They do not have any of those packs." : null;
  if (a.kind === "ban") return a.on === s.banned ? (a.on ? "Already blocked." : "Not blocked.") : null;
  if (a.kind === "branch") return a.to === s.paper ? "Already on that paper." : null;
  return null;
}

/** Makes the change. The caller has already checked the right, written the audit entry and called refuse(). */
export async function perform(db: Db, id: string, a: Action, s: Snapshot): Promise<boolean> {
  if (a.kind === "plan") {
    const next = planAfter(s.row, a.change, s.paper, Date.now());
    if ("error" in next) return false;
    const { error } = await db.from("entitlements").upsert({ user_id: id, plan: next.plan, valid_until: next.validUntil, branch_code: next.branch, source: "admin", updated_at: new Date().toISOString() });
    return !error;
  }
  if (a.kind === "study") {
    const { op, packs, days } = a.change;
    const now = new Date().toISOString();
    if (op === "revoke") return !(await db.from("study_access").update({ valid_until: now, updated_at: now }).eq("user_id", id).in("pack_id", packs).gt("valid_until", now)).error;
    const until = days ? new Date(Date.now() + days * 86400_000).toISOString() : await studyValidUntil(db, id);
    // A pack already running keeps whichever end is later, and keeps the order that paid for it.
    const rows = packs.map((pack_id) => {
      const had = s.study.find((x) => x.pack_id === pack_id)?.valid_until;
      return { user_id: id, pack_id, valid_until: had && Date.parse(had) > Date.parse(until) ? had : until, updated_at: now };
    });
    return !(await db.from("study_access").upsert(rows, { onConflict: "user_id,pack_id" })).error;
  }
  if (a.kind === "ban") return !(await db.auth.admin.updateUserById(id, { ban_duration: a.on ? "876000h" : "none" })).error;
  if (a.kind === "credits") return !(await db.rpc("grant_ai_credits", { p_user: id, p_credits: a.amount, p_reason: "admin", p_expires: new Date(Date.now() + CREDIT_DAYS * 86400_000).toISOString() })).error;
  return !(await db.rpc("admin_set_branch", { p_user: id, p_to: a.to, p_note: a.reason })).error;
}

/** What goes in the audit entry and the request: the numbers, not the person. */
export const detailOf = (a: Action): Record<string, unknown> =>
  a.kind === "plan" || a.kind === "study" ? { ...a.change } : a.kind === "ban" ? { on: a.on } : a.kind === "credits" ? { amount: a.amount } : { to: a.to };

/** Credit top-ups and paper moves this staff member made since midnight IST. */
export async function usedToday(db: Db, actor: string): Promise<number> {
  const { count, error } = await db.from("admin_audit_log").select("id", { count: "exact", head: true })
    .eq("actor", actor).in("action", ["learner.credits", "learner.branch"]).gte("at", `${istDateStr()}T00:00:00+05:30`);
  return error ? CREDIT_DAILY_CAP : count ?? 0; // cannot count: ask the Owner
}

/** A nudge to every Owner who has Telegram linked. Carries no learner details, and never blocks the request. */
export async function alertOwners(db: Db) {
  if (!botConfigured()) return;
  try {
    const { data: owners } = await db.from("admin_users").select("user_id").eq("role", "owner");
    const { data: chats } = await db.from("telegram_accounts").select("chat_id").in("user_id", (owners ?? []).map((o) => o.user_id));
    await Promise.all((chats ?? []).map((c) => send(Number(c.chat_id), "An approval request is waiting in the admin console (Admin, then Approvals). It expires in 48 hours.")));
  } catch { /* the inbox still shows it */ }
}

/** Every account, once. One call per 200 people, so it stays inside the Worker's request limit. */
export async function allUsers(db: Db) {
  const out: { id: string; email?: string; last_sign_in_at?: string }[] = [];
  for (let page = 1; page <= 20; page++) {
    const { data, error } = await db.auth.admin.listUsers({ page, perPage: 200 });
    if (error) break;
    out.push(...data.users);
    if (data.users.length < 200) break;
  }
  return out;
}
