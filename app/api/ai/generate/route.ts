import { NextRequest, NextResponse, after } from "next/server";
import { getGoogleGenAIClient, GEMINI_MODEL, AI_ROUTE } from "@/lib/ai/gemini";
import { sharedCacheKey } from "@/lib/ai/shared-cache";
import { generateJson } from "@/lib/ai/llm";
import { PromptBuilder } from "@/lib/ai/ai-prompts";
import { looksLikeInjection } from "@/lib/ai/guard";
import { aiRequestSchema, type AIGenerateRequest } from "@/lib/security/ai-request-schema";
import { checkRateLimit, getClientKey } from "@/lib/security/rate-limiter";
import { isCrossOriginRequest } from "@/lib/security/origin-check";
import { getVerifiedClaims } from "@/lib/supabase/server";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import { getEntitlement } from "@/lib/billing/server";
import { AI_DAILY, FREE_AI_DAILY, PRO_AI_DAILY, PLUS_PRACTICE_SETS_DAILY, FREE_PRACTICE_SETS_TASTER } from "@/lib/billing/plans";
import { isSwitchedOff } from "@/lib/server/switches";

export const runtime = "nodejs";

// Hard ceiling on the raw request body, checked before JSON.parse even runs. Per-field
// caps in ai-request-schema.ts bound individual fields, but a caller can still pad an
// array field up to its length cap with maximally-sized entries — this is the blunt
// backstop against the resulting worst-case payload (and against a body that's just
// garbage padding with no valid shape at all, which zod would reject anyway but only
// after we've paid to parse it). Sized to comfortably fit a long AI Mentor chat session
// (up to 60 history turns, each carrying a serialized prior explanation) plus the
// learner-context object, while still ruling out pathological payloads.
const MAX_BODY_BYTES = 220_000;

// Free-tier AI requests per user per day (IST). Configurable without a code change.
// Free accounts have NO daily allowance (owner decision 30 Sep 2026): a one-time teaser of
// 5 requests (ensure_welcome_ai) plus whatever they earn (sponsor breaks, referrals).
const AI_DAILY_LIMIT = FREE_AI_DAILY;
// Pro accounts (7A, server-side entitlement) get a larger daily allowance.
/** Tokens taken from a recharge pack for one request once the daily allowance is gone (a typical short question, docs/roadmap/R27 section 3). */
const PACK_REQUEST_TOKENS = 1500;
const PRO_DAILY_LIMIT = Math.max(AI_DAILY_LIMIT, Number(process.env.PRO_AI_DAILY_LIMIT) || PRO_AI_DAILY);

async function sha256(input: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
}

// This is the only route in the app that costs money per call, so it gets its own
// tighter window rather than reusing the dataset/image-manifest limits. A real session
// generates at most a handful of AI calls per question interacted with; this comfortably
// covers that plus retries while still blocking a scripted loop. getClientKey() falls
// back to IP, which is a known weak key (CGNAT collapses many real users together, and a
// determined caller can rotate it) — real per-account limiting needs auth and is tracked
// as Module 4G Phase 2 in the master plan; this is the ₹0, no-dependency floor for today.
const RATE_LIMIT = { limit: 15, windowMs: 60_000 };

// Bail out of a hung Gemini call rather than tying up the function (and the caller's
// retry budget) indefinitely.
const GEMINI_TIMEOUT_MS = 30_000;
/** Writing a whole question or a full explanation takes longer than a short chat answer. */
const SLOW_TIMEOUT_MS = 55_000;
const SLOW_TYPES = new Set(["PRACTICE", "EXPLAIN", "REVISION"]);

/** One timing row per request for the admin's AI view (migration 0077): no prompt, no answer, no user. Sent after the reply. */
function logAi(type: string, tier: string | null, status: "ok" | "cached" | "error" | "timeout" | "quota", startedAt: number) {
  const ms = Date.now() - startedAt;
  after(async () => {
    // Without the table or the service key this does nothing; the reply has already gone.
    try { await createServiceRoleClient().from("ai_request_log").insert({ type, tier, status, ms }); } catch {}
  });
}

function extractErrorMessage(err: any): string {
  let message = err?.message || "Failed to contact Gemini API";
  try {
    if (typeof message === "string" && message.trim().startsWith("{")) {
      const parsed = JSON.parse(message);
      if (parsed?.error?.message) message = parsed.error.message;
    }
  } catch {
    // message wasn't JSON, keep as-is
  }
  return message;
}

/** Builds {systemInstruction, prompt} server-side from the fixed PromptBuilder template
 *  named by `type` — this is the piece that actually closes the hole: the client no
 *  longer sends instruction text, only the `type` key and structured data. */
function buildPrompt(req: AIGenerateRequest): { systemInstruction: string; prompt: string } {
  switch (req.type) {
    case "EXPLAIN":
      return PromptBuilder.buildExplainPrompt(
        req.params.context as any,
        req.params.mode,
        req.params.personality
      );
    case "HINT":
      return PromptBuilder.buildHintPrompt(req.params.context as any);
    case "SHORTCUT":
      return PromptBuilder.buildShortcutPrompt(req.params.context as any);
    case "PRACTICE":
      return PromptBuilder.buildPracticePrompt(
        req.params.context as any,
        req.params.topic,
        req.params.subject,
        req.params.count,
        req.params.samples as any,
        req.params.currentQuestion as any,
        req.params.focus
      );
    case "REVISION":
      return PromptBuilder.buildRevisionPrompt(req.params.context as any, req.params.subject);
    case "MENTOR_CHAT":
      return PromptBuilder.buildMentorPrompt(req.params);
    case "FOLLOWUP":
      return PromptBuilder.buildFollowUpPrompt(
        req.params.context as any,
        req.params.history,
        req.params.nextMessage
      );
  }
}

/**
 * Step 6: the browser's copy of a question may not carry its answer (the public bank has
 * none), so explanations would be built blind. Fill the key in from Postgres for any
 * official question in the request. Fails open — the prompt is simply built without it.
 */
/**
 * AI cost cut 2 (docs/engineering/AI_USAGE_STRATEGY.md §3.1/§3.3): hints, shortcuts and standard
 * explanations of an official PYQ depend on the question, not on the student. For those,
 * drop the learner's personal context so every student sends the IDENTICAL prompt — the
 * response cache then answers everyone after the first request for free (cache hits don't
 * touch the daily allowance). An explanation of the student's own answer stays personal.
 */
const NEUTRAL_STATS = { masteryScore: 0, readinessScore: 0, confidenceScore: 0, studyMomentum: 0, consistencyScore: 0, weakestSubject: "", strongestSubject: "", mostImprovingTopic: "", mostDecliningTopic: "" };
function shareAcrossStudents(req: AIGenerateRequest): boolean {
  const params = req.params as Record<string, any>;
  const ctx = params?.context;
  const q = ctx?.currentQuestion;
  if (!q || typeof q.question_id !== "string" || !/^GATE_/.test(q.question_id)) return false;
  const shareable = req.type === "HINT" || req.type === "SHORTCUT" || (req.type === "EXPLAIN" && !ctx.currentResponse);
  if (!shareable) return false;
  params.context = { currentQuestion: q, studentStats: NEUTRAL_STATS, weakTopics: [], strongTopics: [], recentMistakes: [], bookmarks: [], activePlannerTasks: [], recentSessions: [], revisionQueue: [] };
  return true;
}

async function attachServerAnswers(req: AIGenerateRequest) {
  const params = req.params as Record<string, any>;
  const targets = [params?.context?.currentQuestion, params?.currentQuestion].filter(
    (q) => q && typeof q.question_id === "string" && /^GATE_/.test(q.question_id)
  );
  if (!targets.length) return;
  try {
    const { data } = await createServiceRoleClient()
      .from("question_answers")
      .select("question_id, correct_option_ids, nat_min, nat_max, nat_ranges")
      .in("question_id", [...new Set(targets.map((q) => q.question_id))]);
    const byId = new Map((data ?? []).map((k) => [k.question_id, k]));
    for (const q of targets) {
      const k = byId.get(q.question_id);
      if (!k) continue;
      if (Array.isArray(q.options)) {
        q.options = q.options.map((o: any) => ({ ...o, is_correct: (k.correct_option_ids ?? []).includes(o?.option_id) }));
      }
      const ranges: [number, number][] = Array.isArray(k.nat_ranges) && k.nat_ranges.length
        ? k.nat_ranges : k.nat_min !== null && k.nat_max !== null ? [[Number(k.nat_min), Number(k.nat_max)]] : [];
      if (ranges.length) {
        q.nat_answer_range = { min: ranges[0][0], max: ranges[0][1], ranges: ranges.map(([min, max]) => ({ min, max })) };
      }
    }
  } catch (err) {
    console.warn("attachServerAnswers failed; prompt built without the key", err);
  }
}

/**
 * Server-only Gemini proxy. The API key never leaves this route handler. Clients
 * (AIClient) send {type, params} — a server-owned template name plus structured data —
 * and get back {text}. See lib/security/ai-request-schema.ts for the full contract and
 * why it replaced the old {systemInstruction, prompt} shape.
 */
export async function POST(req: NextRequest) {
  if (isCrossOriginRequest(req)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const clientKey = getClientKey(req);
  const { allowed } = checkRateLimit(`ai-generate:${clientKey}`, RATE_LIMIT);
  if (!allowed) {
    return NextResponse.json({ error: "Too many requests. Please slow down." }, { status: 429 });
  }

  // Master plan Module 4D: "Guest AI calls: zero... guests must not be a path around
  // per-user AI quotas." The AI Mentor UI already locks itself for guests (GuestLock),
  // but that's cosmetic on its own — this is the actual enforcement, since the UI lock
  // is trivially bypassed by calling this route directly. getVerifiedClaims()
  // re-validates the session's JWT against Supabase rather than trusting a client-
  // supplied user id, and throws if Supabase isn't configured at all — treated the same
  // as "no session" here, matching every other Supabase call site's fallback behavior.
  let claims;
  try {
    claims = await getVerifiedClaims();
  } catch {
    claims = null;
  }
  if (!claims) {
    return NextResponse.json({ error: "Sign in to use AI Mentor." }, { status: 401 });
  }

  const contentLength = req.headers.get("content-length");
  if (contentLength && Number(contentLength) > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Request body too large." }, { status: 413 });
  }

  let rawBody: string;
  try {
    rawBody = await req.text();
  } catch {
    return NextResponse.json({ error: "Failed to read request body." }, { status: 400 });
  }
  if (rawBody.length > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Request body too large." }, { status: 413 });
  }

  let json: unknown;
  try {
    json = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = aiRequestSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid request.", issues: parsed.error.issues.slice(0, 5) },
      { status: 400 }
    );
  }

  if (looksLikeInjection(parsed.data)) {
    return NextResponse.json({ error: "That message tries to change the Mentor's rules, so it was not sent. Ask your study question directly." }, { status: 400 });
  }

  const startedAt = Date.now();
  let remainingQuota: number | null = null;
  let tier: string | null = null;
  const shared = shareAcrossStudents(parsed.data);
  await attachServerAnswers(parsed.data);
  let systemInstruction: string, prompt: string;
  try {
    ({ systemInstruction, prompt } = buildPrompt(parsed.data));
  } catch (err: any) {
    // PromptBuilder throws when required context (e.g. currentQuestion) is missing for a
    // template that needs it — that's a caller error, not a server error.
    return NextResponse.json({ error: err?.message || "Invalid params for request type." }, { status: 400 });
  }

  // ---- Module 4G: server-side cache, then per-user daily quota (both in Postgres) ----
  const userId = String(claims.sub);
  const route = AI_ROUTE[parsed.data.type] ?? { model: GEMINI_MODEL, maxOutputTokens: 3072 };
  // Question-level requests share one cache entry per (type, question, mode, personality) —
  // the same key the background pre-generator (/api/ai/pregen) fills.
  const sp = parsed.data.params as Record<string, any>;
  const promptHash = shared
    ? await sharedCacheKey(parsed.data.type, sp.context.currentQuestion.question_id, sp.mode, sp.personality)
    : await sha256([route.model, systemInstruction, prompt].join("\n"));
  let db: ReturnType<typeof createServiceRoleClient> | null = null;
  try { db = createServiceRoleClient(); } catch { db = null; }

  // GATE-level practice (AI-generated question sets): Plus = limited, Pro = full, Free = none.
  // Checked before the cache so a cached set can't reach a free account.
  if (parsed.data.type === "PRACTICE") {
    const tier = (await getEntitlement(userId)).tier;
    if (tier === "free") {
      // Tease, don't block: a fixed taster of sets for the whole account. Fails closed: without the counter (migration 0042) Free gets none.
      const { data: tq, error: tqErr } = db ? await db.rpc("consume_taster", { p_user: userId, p_feature: "practice_set", p_limit: FREE_PRACTICE_SETS_TASTER }) : { data: null, error: new Error("no db") };
      const trow = Array.isArray(tq) ? tq[0] : tq;
      if (tqErr || !trow?.allowed) {
        return NextResponse.json({ error: tqErr ? "GATE-level practice sets are part of Rank and Topper. See the Plans page." : `You've used your ${FREE_PRACTICE_SETS_TASTER} free GATE-level practice sets. Rank gives ${PLUS_PRACTICE_SETS_DAILY} new sets every day, Topper has no set limit.`, upgrade: true, quotaExceeded: true }, { status: 403 });
      }
    }
    if (tier === "plus" && db) {
      const { data: pq, error: pqErr } = await db.rpc("consume_practice_set", { p_user: userId, p_limit: PLUS_PRACTICE_SETS_DAILY });
      const prow = Array.isArray(pq) ? pq[0] : pq;
      if (!pqErr && prow && !prow.allowed) {
        return NextResponse.json({ error: `You've made today's ${PLUS_PRACTICE_SETS_DAILY} practice sets. They reset at midnight (IST). Topper has no set limit.`, upgrade: true, quotaExceeded: true }, { status: 429 });
      }
      if (pqErr) console.warn(`[ai/generate] practice quota unavailable (${pqErr.code}); allowing`);
    }
  }

  if (db) {
    const { data: cached } = await db.from("ai_response_cache").select("response,hits").eq("prompt_hash", promptHash).maybeSingle();
    if (cached?.response) {
      await db.from("ai_response_cache").update({ hits: (cached.hits ?? 0) + 1 }).eq("prompt_hash", promptHash);
      console.log(`[ai/generate] type=${parsed.data.type} user=${userId} status=200 cache=hit shared=${shared}`);
      logAi(parsed.data.type, tier, "cached", startedAt);
      return NextResponse.json({ text: cached.response, cached: true });
    }

    // Switched off in the admin console: saved answers above still open, new ones wait.
    if (await isSwitchedOff("ai")) return NextResponse.json({ error: "The AI Mentor is paused for a short while. Please try again later." }, { status: 503 });

    // 7D: a paid tier's allowance applies only on one of the account's registered devices.
    let tierHere = (await getEntitlement(userId)).tier;
    if (tierHere !== "free") {
      const sid = typeof claims.session_id === "string" ? claims.session_id : null;
      const { data: dev } = sid ? await db.from("device_sessions").select("id").eq("user_id", userId).eq("session_id", sid).is("revoked_at", null).maybeSingle() : { data: null };
      if (!dev) tierHere = "free";
    }
    tier = tierHere;
    const dailyLimit = tierHere === "pro" ? PRO_DAILY_LIMIT : tierHere === "plus" ? AI_DAILY.plus : AI_DAILY_LIMIT;
    if (tierHere === "free") await db.rpc("ensure_welcome_ai", { p_user: userId });
    const { data: quota, error: quotaErr } = await db.rpc("consume_ai_call", { p_user: userId, p_limit: dailyLimit });
    if (quotaErr) {
      // Migration 0003 not applied yet (or DB hiccup): don't take AI Mentor down — log loudly.
      console.warn(`[ai/generate] quota check unavailable (${quotaErr.code}); allowing request`);
    } else {
      const row = Array.isArray(quota) ? quota[0] : quota;
      // 7E: out of daily requests → spend a bonus credit (referrals / sponsor breaks) if any.
      const bonus = row && !row.allowed ? (await db.rpc("consume_ai_bonus", { p_user: userId })).data === true : false;
      // Then a recharge pack (migration 0055): about 1.5K tokens for a typical request, taken only if the packs hold that much.
      const pack = row && !row.allowed && !bonus ? (((await db.rpc("spend_ai_pack", { p_user: userId, p_tokens: PACK_REQUEST_TOKENS })).data as number | null) ?? -1) >= 0 : false;
      if (row && !row.allowed && !bonus && !pack) {
        logAi(parsed.data.type, tier, "quota", startedAt);
        return NextResponse.json(
          { error: row.day_limit === 0 ? "You've used your free AI tries. Take a short sponsor break on the Plans page for a few more today, invite a friend, or upgrade to Rank (75 a day) or Topper (150 a day)." : `You've used today's ${row.day_limit} AI requests. They reset at midnight (IST).${row.day_limit < PRO_DAILY_LIMIT ? ` Topper gives ${PRO_DAILY_LIMIT} a day. See the Plans page.` : ""} You can also earn a few extra today with a short sponsor break on the Plans page.`, quotaExceeded: true, upgrade: row.day_limit < PRO_DAILY_LIMIT },
          { status: 429, headers: { "X-AI-Quota-Remaining": "0" } }
        );
      }
      if (row) remainingQuota = Math.max(0, row.day_limit - row.used);
    }
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), SLOW_TYPES.has(parsed.data.type) ? SLOW_TIMEOUT_MS : GEMINI_TIMEOUT_MS);

  try {
    const text = await generateJson({ geminiModel: route.model, systemInstruction, prompt, maxOutputTokens: route.maxOutputTokens, signal: controller.signal, quick: !SLOW_TYPES.has(parsed.data.type) });
    if (!text) {
      logAi(parsed.data.type, tier, "error", startedAt);
      return NextResponse.json({ error: "Empty response received from Gemini API" }, { status: 502 });
    }

    console.log(
      `[ai/generate] type=${parsed.data.type} client=${clientKey} status=200 latencyMs=${Date.now() - startedAt}`
    );
    logAi(parsed.data.type, tier, "ok", startedAt);
    // Must be awaited: supabase-js builders are lazy and never send an un-awaited query.
    if (db) await db.from("ai_response_cache").upsert({ prompt_hash: promptHash, response: text }).then(({ error }) => { if (error) console.warn("[ai/generate] cache write failed", error.code); });
    return NextResponse.json(
      { text },
      remainingQuota !== null ? { headers: { "X-AI-Quota-Remaining": String(remainingQuota) } } : undefined
    );
  } catch (err: any) {
    console.error(
      `[ai/generate] type=${parsed.data.type} client=${clientKey} status=error latencyMs=${Date.now() - startedAt}`,
      err
    );
    logAi(parsed.data.type, tier, controller.signal.aborted ? "timeout" : "error", startedAt);
    if (controller.signal.aborted) {
      return NextResponse.json({ error: "AI request timed out." }, { status: 504 });
    }
    return NextResponse.json({ error: extractErrorMessage(err) }, { status: 502 });
  } finally {
    clearTimeout(timeout);
  }
}
