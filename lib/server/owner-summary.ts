import "server-only";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import { send } from "@/lib/telegram/bot";

type Db = ReturnType<typeof createServiceRoleClient>;

/** The day so far, to every Owner with Telegram linked, at most once a day. Never breaks the message job. */
export async function ownerSummary(db: Db, date: string, out: object) {
  try {
    const { data: owners } = await db.from("admin_users").select("user_id").eq("role", "owner");
    const { data: chats } = await db.from("telegram_accounts").select("chat_id").in("user_id", (owners ?? []).map((o) => o.user_id)).eq("blocked", false);
    if (!chats?.length) return;
    if ((await db.from("telegram_sent").insert({ key: `owner-summary:${date}` })).error) return; // already sent
    const from = `${date}T00:00:00+05:30`;
    const head = { count: "exact" as const, head: true };
    const [signups, orders, reports, approvals, engagement] = await Promise.all([
      db.from("profiles").select("id", head).gte("created_at", from),
      db.from("billing_orders").select("amount_paise").eq("status", "paid").eq("mode", "live").gte("paid_at", from),
      db.from("question_reports").select("id", head).eq("status", "open"),
      db.from("admin_approvals").select("id", head).eq("status", "pending").gt("expires_at", new Date().toISOString()),
      db.rpc("admin_engagement", { p_days: 1 }),
    ]);
    const paise = (orders.data ?? []).reduce((s, o) => s + o.amount_paise, 0);
    const active = (engagement.data as { dau?: number } | null)?.dau;
    const text = [
      `📊 <b>RENYXERA today, ${date}</b>`,
      `New accounts: ${signups.count ?? "?"}`,
      `Active learners: ${active ?? "?"}`,
      `Paid orders: ${orders.data?.length ?? "?"} (₹${(paise / 100).toLocaleString("en-IN")})`,
      `Open reports: ${reports.count ?? "?"}`,
      `Approvals waiting: ${approvals.count ?? "?"}`,
    ].join("\n");
    await Promise.all(chats.map((c) => send(Number(c.chat_id), text)));
    Object.assign(out, { ownerSummary: chats.length });
  } catch { /* tomorrow's run tries again */ }
}
