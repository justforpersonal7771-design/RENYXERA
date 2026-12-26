import { istDateStr, istTime } from "@/lib/time/ist";

export const day = (at: string | null) => (at ? istDateStr(new Date(at)) : "never");
export const when = (at: string) => `${istDateStr(new Date(at))} ${istTime(new Date(at))} IST`;
export const planName = (p: string) => (p === "plus" || p === "rank" ? "Rank" : p === "pro" || p === "topper" ? "Topper" : "Start");

/** One plain line for an action, used by the inbox and the log. */
export function actionLine(action: string, d: Record<string, unknown>): string {
  if (action === "content.key") return d.to ? `Change the answer key from ${d.from} to ${d.to}` : "answer key change";
  const kind = action.replace("learner.", "");
  if (!Object.keys(d).some((k) => ["op", "on", "amount", "to"].includes(k))) return { plan: "plan change", ban: "sign-in block", credits: "AI credits", branch: "paper move" }[kind] ?? action;
  if (kind === "plan") return d.op === "revoke" ? "Revoke the plan" : `Give ${planName(String(d.tier))} for ${d.days} days`;
  if (kind === "ban") return d.on ? "Block sign-in" : "Unblock sign-in";
  if (kind === "credits") return `Add ${d.amount} AI credits`;
  if (kind === "branch") return `Move to paper ${d.to}`;
  return action;
}
