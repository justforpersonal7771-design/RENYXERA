import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit, getClientKey } from "@/lib/security/rate-limiter";
import { isCrossOriginRequest } from "@/lib/security/origin-check";
import { createServiceRoleClient } from "@/lib/supabase/service-role";

export const runtime = "nodejs";

const schema = z.object({ page: z.string().regex(/^\/[^?#\s]{0,119}$/), message: z.string().trim().min(1).max(500) });

/** A page showed its error screen. Kept 30 days: the path (no query) and the message with addresses and long ids removed. No account. */
export async function POST(req: NextRequest) {
  const done = new NextResponse(null, { status: 204 });
  if (isCrossOriginRequest(req)) return done;
  if (/^(localhost|127\.0\.0\.1|\[::1\])(:|$)/.test(req.headers.get("host") ?? "")) return done;
  if (!checkRateLimit(`client-error:${getClientKey(req)}`, { limit: 5, windowMs: 10 * 60_000 }).allowed) return done;
  let parsed;
  try { parsed = schema.safeParse(JSON.parse(await req.text())); } catch { return done; }
  if (!parsed.success) return done;
  const message = parsed.data.message.replace(/\S+@\S+/g, "[email]").replace(/[A-Za-z0-9_-]{24,}/g, "[id]").slice(0, 200);
  try { await createServiceRoleClient().from("app_errors").insert({ page: parsed.data.page, message }); } catch { /* table arrives with 0079 */ }
  return done;
}
