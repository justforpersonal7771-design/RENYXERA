// The Worker's entry point: the built app (OpenNext) answers web requests, and this file adds the scheduled jobs.
// They ran on GitHub Actions until 2 Jan 2027; a private repository has too few free minutes for that.
//
// One Cloudflare cron trigger (wrangler.jsonc) fires every 5 minutes and this picks what is due (times are UTC).
// Each job is an ordinary request to the app's own endpoint, so the heavy work runs like any other request and
// the scheduled handler itself stays tiny. The last run of each job shows on the admin Operations screen.
import handler from "./.open-next/worker.js";

const SITE = "https://gate.renyxera.workers.dev";

async function call(env, path, body) {
  const res = await env.WORKER_SELF_REFERENCE.fetch(`${SITE}${path}`, {
    method: "POST",
    headers: { "x-pregen-secret": env.PREGEN_SECRET, "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`${path} answered ${res.status}: ${text.slice(0, 200)}`);
  return text;
}

// Telegram messages that are due. Supabase pg_cron is the main schedule (every minute); this is the backup.
const telegram = (env) => call(env, "/api/telegram/dispatch", {});
// Orders started but not confirmed are checked with the payment provider.
const payments = (env) => call(env, "/api/billing/reconcile", {});
// AI answers prepared ahead of time: up to three batches, stopping as soon as the job says it is no longer running.
async function pregen(env) {
  for (let i = 0; i < 3; i++) {
    if (!(await call(env, "/api/ai/pregen", { batch: 6 })).includes('"state":"running"')) break;
  }
}

export function dueAt(time) {
  const minute = new Date(time).getUTCMinutes();
  const due = [telegram];
  if (minute % 30 === 0) due.push(pregen);
  if (minute === 15) due.push(payments);
  return due;
}

const worker = {
  fetch: handler.fetch,
  async scheduled(event, env) {
    if (!env.PREGEN_SECRET) return console.warn("PREGEN_SECRET is not set: scheduled jobs skipped");
    const results = await Promise.allSettled(dueAt(event.scheduledTime).map((job) => job(env)));
    const failed = results.filter((r) => r.status === "rejected").map((r) => String(r.reason?.message ?? r.reason));
    if (failed.length) throw new Error(failed.join(" | ")); // marks the run as failed in Cloudflare
  },
};

export default worker;
