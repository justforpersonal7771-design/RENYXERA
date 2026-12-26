import { NextResponse } from "next/server";
import { getVerifiedClaims } from "@/lib/supabase/server";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import { getEntitlement } from "@/lib/billing/server";
import { getUserBranch } from "@/lib/server/branch";

export const runtime = "nodejs";

/** The one announcement this visitor should see now, or none. Never fails the page. */
export async function GET() {
  const none = NextResponse.json({ announcement: null }, { headers: { "Cache-Control": "private, max-age=60" } });
  try {
    const db = createServiceRoleClient();
    const { data } = await db.from("announcements").select("id, body, link, paper, audience").eq("status", "live").gt("ends_at", new Date().toISOString()).order("created_at", { ascending: false }).limit(10);
    if (!data?.length) return none;
    let userId: string | null = null, branch: string | null = null, paid = false;
    if (data.some((a) => a.paper || a.audience)) {
      const claims = await getVerifiedClaims().catch(() => null);
      userId = typeof claims?.sub === "string" ? claims.sub : null;
      if (userId) { branch = await getUserBranch(db, userId); paid = (await getEntitlement(userId)).paid; }
    }
    const hit = data.find((a) => (!a.paper || a.paper === branch) && (!a.audience || (a.audience === "paid" ? paid : !paid)));
    return hit ? NextResponse.json({ announcement: { id: hit.id, body: hit.body, link: hit.link } }, { headers: { "Cache-Control": "private, max-age=60" } }) : none;
  } catch { return none; }
}
