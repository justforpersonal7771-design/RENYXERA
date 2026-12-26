import "server-only";
import { z } from "zod";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import type { CouponInput, SwitchKey } from "@/lib/admin/ops";
import { forgetSwitches } from "@/lib/server/switches";

type Db = ReturnType<typeof createServiceRoleClient>;

export const couponSchema = z.object({
  code: z.string().trim().toUpperCase().max(32),
  percentOff: z.number().int().nullable(),
  amountOffPaise: z.number().int().nullable(),
  maxUses: z.number().int().nullable(),
  expiresOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable(),
  note: z.string().trim().max(200),
});

/** Makes the coupon; false if the code is taken or the database refuses. The last day runs to midnight IST. */
export async function createCoupon(db: Db, c: CouponInput): Promise<boolean> {
  const { error } = await db.from("coupons").insert({
    code: c.code, percent_off: c.percentOff, amount_off_paise: c.amountOffPaise, max_uses: c.maxUses,
    expires_at: c.expiresOn ? `${c.expiresOn}T23:59:59+05:30` : null, note: c.note || null,
  });
  return !error;
}

export async function setSwitch(db: Db, key: SwitchKey, off: boolean, note: string, by: string): Promise<boolean> {
  const { error } = await db.from("app_switches").upsert({ key, off, note: note || null, updated_at: new Date().toISOString(), updated_by: by });
  forgetSwitches();
  return !error;
}
