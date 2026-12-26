import { NextRequest, NextResponse } from "next/server";
import { getVerifiedClaims } from "@/lib/supabase/server";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import { can, isRole, needsSecondFactor, type Permission, type Role } from "@/lib/admin/roles";
import { isCrossOriginRequest } from "@/lib/security/origin-check";
import { checkRateLimit } from "@/lib/security/rate-limiter";

export type Staff = {
  id: string;
  role: Role;
  /** True until migration 0075 is run: the old staff list, where everyone is the owner and nothing can be changed. */
  legacy: boolean;
  /** Signed in with an authenticator code in this session. */
  aal2: boolean;
  /** Seconds since that code was last entered. */
  codeAge: number | null;
};

/** The signed-in person as staff, or null. Always decided on the server. */
export async function getStaff(): Promise<{ userId: string | null; staff: Staff | null }> {
  const claims = await getVerifiedClaims().catch(() => null);
  const userId = typeof claims?.sub === "string" ? claims.sub : null;
  if (!userId) return { userId: null, staff: null };
  try {
    const db = createServiceRoleClient();
    let legacy = false;
    let role: unknown = null;
    const res = await db.from("admin_users").select("role").eq("user_id", userId).maybeSingle();
    if (!res.error) role = res.data?.role ?? null;
    else if (res.error.code === "42703" || /column .*role.* does not exist/i.test(res.error.message)) {
      const old = await db.from("admin_users").select("user_id").eq("user_id", userId).maybeSingle();
      if (old.data) { role = "owner"; legacy = true; }
    }
    if (!isRole(role)) return { userId, staff: null };
    const c = claims as { aal?: string; amr?: { method?: string; timestamp?: number }[] };
    const at = (c.amr ?? []).filter((a) => a.method === "totp").reduce((m, a) => Math.max(m, a.timestamp ?? 0), 0);
    return { userId, staff: { id: userId, role, legacy, aal2: c.aal === "aal2", codeAge: at ? Math.max(0, Math.floor(Date.now() / 1000) - at) : null } };
  } catch { return { userId, staff: null }; }
}

/** `ok` means "may read every study chapter". Helpers such as Support and Viewer do not get that. */
export async function isAdminRequest(): Promise<{ ok: boolean; userId: string | null }> {
  const { userId, staff } = await getStaff();
  return { ok: !!staff && can(staff.role, "study.all"), userId };
}

/** Every admin route is a plain 404 to anyone without the right, so the console does not advertise itself. */
export const notFound = () => new NextResponse(null, { status: 404 });

export async function requireStaff(p: Permission): Promise<Staff | null> {
  const { staff } = await getStaff();
  return staff && can(staff.role, p) ? staff : null;
}

const FRESH_CODE_SECONDS = 10 * 60;

/** The gate for every change: same site, the right, a recent authenticator code for Owner and Admin, and not too many at once. */
export async function requireWrite(req: NextRequest, p: Permission): Promise<{ staff: Staff } | { res: NextResponse }> {
  if (isCrossOriginRequest(req)) return { res: notFound() };
  const staff = await requireStaff(p);
  if (!staff) return { res: notFound() };
  const fail = (status: number, error: string, need?: "migration" | "code") => ({ res: NextResponse.json({ error, need }, { status }) });
  if (staff.legacy) return fail(409, "Run the database change 0075_admin_roles.sql first.", "migration");
  if (needsSecondFactor(staff.role) && (!staff.aal2 || staff.codeAge === null || staff.codeAge > FRESH_CODE_SECONDS))
    return fail(403, "Confirm with your authenticator code first.", "code");
  if (!checkRateLimit(`admin-write:${staff.id}`, { limit: 30, windowMs: 60_000 }).allowed) return fail(429, "Too many changes. Wait a minute.");
  return { staff };
}

export async function audit(staff: Staff, action: string, target: string | null, detail: Record<string, unknown>, reason: string) {
  const { error } = await createServiceRoleClient().from("admin_audit_log").insert({ actor: staff.id, actor_role: staff.role, action, target, detail, reason });
  if (error) throw new Error("audit_failed");
}
