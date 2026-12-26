import "server-only";
import { NextRequest, NextResponse, after } from "next/server";
import { createServiceRoleClient } from "@/lib/supabase/service-role";

export type JobId = "billing-reconcile" | "telegram-dispatch" | "ai-pregen";

/** Records the last run of a background job for the Operations screen. A refused call (wrong secret) is not a run. */
export function logged(job: JobId, handler: (req: NextRequest) => Promise<NextResponse>) {
  return async (req: NextRequest) => {
    const started = Date.now();
    const source = req.headers.get("x-job-source") === "console" ? "console" : "schedule";
    let res: NextResponse;
    try { res = await handler(req); }
    catch (err) { after(() => save(job, false, Date.now() - started, "crashed", source)); throw err; }
    if (res.status !== 403) {
      const note = (await res.clone().text().catch(() => "")).slice(0, 300);
      after(() => save(job, res.status < 400, Date.now() - started, note, source));
    }
    return res;
  };
}

async function save(job: JobId, ok: boolean, ms: number, note: string, source: string) {
  try {
    const at = new Date().toISOString();
    await createServiceRoleClient().from("job_state").upsert({ job, last_at: at, ok, ms, note, source, ...(ok ? { last_ok_at: at } : {}) });
  } catch { /* table arrives with migration 0079 */ }
}
