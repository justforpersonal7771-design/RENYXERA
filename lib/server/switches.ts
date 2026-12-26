import "server-only";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import type { SwitchKey } from "@/lib/admin/ops";

let cache: { at: number; off: Set<string> } | null = null;

/**
 * Is this feature switched off in the admin console? Read at most once every 30 seconds per server instance.
 * Fails open: if the table is missing (before migration 0079) or the database does not answer, the feature stays on.
 */
export async function isSwitchedOff(key: SwitchKey): Promise<boolean> {
  if (!cache || Date.now() - cache.at > 30_000) {
    try {
      const { data, error } = await createServiceRoleClient().from("app_switches").select("key").eq("off", true);
      cache = { at: Date.now(), off: new Set(error ? [] : (data ?? []).map((r) => r.key as string)) };
    } catch { cache = { at: Date.now(), off: new Set() }; }
  }
  return cache.off.has(key);
}

export const forgetSwitches = () => { cache = null; };
