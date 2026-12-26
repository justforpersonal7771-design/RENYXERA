import { NextResponse } from "next/server";
import { getStaff, notFound } from "@/lib/server/admin";
import { assignableRoles, permissionsOf } from "@/lib/admin/roles";

export const runtime = "nodejs";

/** Who am I in the admin console? A plain 404 for everyone who is not staff. */
export async function GET() {
  const { staff } = await getStaff();
  if (!staff) return notFound();
  return NextResponse.json(
    { id: staff.id, role: staff.role, legacy: staff.legacy, aal2: staff.aal2, permissions: permissionsOf(staff.role), assignable: assignableRoles(staff.role) },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
