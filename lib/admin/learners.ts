/**
 * Rules for actions on a learner (docs/roadmap/R31-ADMIN-REBUILD-PLAN.md sections 4 and 4.3). Pure, no path imports,
 * so the server, the screen (preview) and scripts/check-admin-roles.ts share them.
 */
export type ActionKind = "plan" | "study" | "ban" | "credits" | "branch";
export const CREDIT_DAILY_CAP = 20;
export const MAX_CREDITS = 100;
export const MAX_DAYS = 730;
export const CREDIT_DAYS = 30;

/** The Owner acts at once. An Admin's plan, study and ban changes always wait; credits and paper moves wait once today's cap is used. */
export const needsApproval = (role: string, kind: ActionKind, usedToday: number) =>
  role !== "owner" && (kind === "plan" || kind === "study" || kind === "ban" || usedToday >= CREDIT_DAILY_CAP);

export type PlanRow = { plan: string; validUntil: string | null; branch: string | null };
export type PlanChange = { op: "grant"; tier: "plus" | "pro"; days: number } | { op: "revoke" };
const RANK: Record<string, number> = { plus: 1, rank: 1, pro: 2, topper: 2 };

/** The entitlement row after a change, or why it must not happen. Never silently throws away running time on a higher plan or another paper. */
export function planAfter(row: PlanRow | null, change: PlanChange, targetBranch: string, nowMs: number): { plan: string; validUntil: string; branch: string } | { error: string } {
  const running = !!row?.validUntil && Date.parse(row.validUntil) > nowMs && (RANK[row.plan] ?? 0) > 0;
  if (change.op === "revoke") {
    if (!row || !running) return { error: "No plan is running." };
    return { plan: row.plan, validUntil: new Date(nowMs).toISOString(), branch: row.branch ?? targetBranch };
  }
  if (running && row!.branch && row!.branch !== targetBranch) return { error: `A plan is running for ${row!.branch}. Revoke it first.` };
  if (running && RANK[row!.plan] > RANK[change.tier]) return { error: "A higher plan is running. Revoke it first." };
  const from = running && RANK[row!.plan] === RANK[change.tier] ? Date.parse(row!.validUntil!) : nowMs;
  return { plan: change.tier, validUntil: new Date(from + change.days * 86400_000).toISOString(), branch: targetBranch };
}
