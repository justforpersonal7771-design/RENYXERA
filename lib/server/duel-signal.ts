import "server-only";
import { getSupabasePublicEnv } from "@/lib/supabase/env";

export type Signal = { topic: string; event: string; payload?: Record<string, unknown> };

/**
 * Instant nudge to the other player over Supabase Realtime broadcast (no table, free tier). A signal is never trusted:
 * the receiver reads the real state from the API, so a lost or forged message cannot change a score or a start time.
 * Failing is fine, the screens also poll.
 */
export async function signal(messages: Signal[]): Promise<void> {
  if (!messages.length) return;
  try {
    const { url, publishableKey } = getSupabasePublicEnv();
    await fetch(`${url}/realtime/v1/api/broadcast`, {
      method: "POST",
      headers: { "content-type": "application/json", apikey: publishableKey },
      body: JSON.stringify({ messages: messages.map((m) => ({ topic: m.topic, event: m.event, payload: m.payload ?? {} })) }),
      signal: AbortSignal.timeout(1500),
    });
  } catch { /* the pollers catch up */ }
}
