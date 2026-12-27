/**
 * Step 6 (5A): the public question bank carries no answers. Answer keys are unlocked
 * from /api/answers — for a whole test when it's submitted, or per question when a
 * practice screen checks an answer — and then:
 *   1. merged into the in-memory questions (option.is_correct / nat_answer_range), so
 *      every existing screen and engine keeps working unchanged, and
 *   2. cached in IndexedDB, so history, analytics and review keep working offline.
 *
 * Nothing here throws: on failure (offline, rate-limited) callers get `false` and show a
 * "connect to see answers" state instead of a blank or wrong screen.
 */
import { create } from "zustand";
import { IDBManager } from "./storage/idb-manager";

export interface AnswerKey {
  /** Correct option ids (MCQ/MSQ). */
  c: string[];
  /** Accepted NAT ranges, [[min, max], ...]. */
  n: [number, number][] | null;
}

const IDB_KEY = "answer_keys_v1";
const SEEN_KEY = "answer_keys_checked_at";
const CHECK_EVERY = 6 * 60 * 60_000;
const CHUNK = 100;

const keys = new Map<string, AnswerKey>();
/** Ids the server doesn't know (e.g. AI-generated questions) — never re-requested. */
const unknown = new Set<string>();
let hydrated: Promise<void> | null = null;

/** Bumped whenever new answers are applied, so memoised screens recompute. */
export const useAnswerKeysVersion = create<{ version: number }>(() => ({ version: 0 }));
const bump = () => useAnswerKeysVersion.setState((s) => ({ version: s.version + 1 }));

type MutableQuestion = {
  question_id: string;
  question_type: string;
  options?: { option_id: string; is_correct?: boolean }[];
  nat_answer_range?: { min: number; max: number; ranges?: { min: number; max: number }[] };
};

let lookup: ((id: string) => MutableQuestion | undefined) | null = null;

/** Called by the repository once questions are indexed. */
export function attachRepository(get: (id: string) => MutableQuestion | undefined) {
  lookup = get;
  for (const id of keys.keys()) applyOne(id);
}

function applyOne(id: string) {
  const q = lookup?.(id);
  const k = keys.get(id);
  if (!q || !k) return;
  if (q.question_type === "NAT") {
    if (k.n?.length) {
      const ranges = k.n.map(([min, max]) => ({ min, max }));
      q.nat_answer_range = { min: ranges[0].min, max: ranges[0].max, ranges };
    }
  } else {
    for (const o of q.options ?? []) o.is_correct = k.c.includes(o.option_id);
  }
}

async function persist() {
  const obj: Record<string, AnswerKey> = {};
  keys.forEach((v, k) => (obj[k] = v));
  await IDBManager.setMetadata(IDB_KEY, JSON.stringify(obj));
}

/** Loads cached keys from IndexedDB (once per app load / account namespace). */
export function hydrateAnswerKeys(force = false): Promise<void> {
  if (hydrated && !force) return hydrated;
  hydrated = (async () => {
    try {
      const rec = await IDBManager.getMetadata(IDB_KEY);
      if (rec && typeof rec.value === "string") {
        const obj = JSON.parse(rec.value) as Record<string, AnswerKey>;
        for (const [id, k] of Object.entries(obj)) {
          if (k && Array.isArray(k.c)) keys.set(id, k);
        }
        for (const id of keys.keys()) applyOne(id);
        bump();
      }
    } catch {
      // Corrupt cache: ignore — answers are simply re-fetched when needed.
    }
  })();
  void hydrated.then(refreshCorrected);
  return hydrated;
}

/** A key we hold may have been corrected since it was fetched. Asks which ones, at most every 6 hours, and fetches those again. */
async function refreshCorrected() {
  if (!keys.size) return;
  try {
    const since = (await IDBManager.getMetadata(SEEN_KEY))?.value;
    if (typeof since === "string" && Date.now() - Date.parse(since) < CHECK_EVERY) return;
    const res = await fetch(`/api/answers/changes${typeof since === "string" ? `?since=${encodeURIComponent(since)}` : ""}`);
    if (!res.ok) return;
    const { ids, at } = (await res.json()) as { ids: string[]; at: string };
    const stale = ids.filter((id) => keys.has(id));
    stale.forEach((id) => keys.delete(id));
    // Remember the check only once the new keys are in; otherwise try again next time.
    if (!stale.length || (await ensureAnswers(stale))) await IDBManager.setMetadata(SEEN_KEY, at);
  } catch {
    // Offline: the old keys stay until the next check.
  }
}

/** True when the question's answer is known locally (or it needs no server key). */
export function hasAnswer(id: string, q?: MutableQuestion): boolean {
  if (keys.has(id) || unknown.has(id)) return true;
  const question = q ?? lookup?.(id);
  // AI-generated / dynamic questions carry their own answers.
  if (question && !/^GATE_/.test(question.question_id)) return true;
  return false;
}

/**
 * Makes sure answers for these ids are available. Returns true when every requested
 * answer is now known, false if any couldn't be fetched (offline / error).
 */
/** Why the last answer fetch failed: "limit" (daily cap / rate limit), "branch", "server", or "offline". */
export let lastAnswerError: "limit" | "branch" | "server" | "offline" | null = null;

export async function ensureAnswers(ids: Iterable<string>, opts: { timeoutMs?: number } = {}): Promise<boolean> {
  await hydrateAnswerKeys();
  const missing = [...new Set(ids)].filter((id) => id && !hasAnswer(id));
  if (!missing.length) return true;
  if (typeof navigator !== "undefined" && navigator.onLine === false) { lastAnswerError = "offline"; return false; }

  let ok = true;
  lastAnswerError = null;
  for (let i = 0; i < missing.length; i += CHUNK) {
    const batch = missing.slice(i, i + CHUNK);
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), opts.timeoutMs ?? 12_000);
      const res = await fetch("/api/answers", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ question_ids: batch }),
        signal: ctrl.signal,
      }).finally(() => clearTimeout(timer));
      if (!res.ok) { ok = false; lastAnswerError = res.status === 429 ? "limit" : res.status === 403 ? "branch" : "server"; continue; }
      const data = (await res.json()) as { answers?: Record<string, AnswerKey>; embargoed?: string[] };
      const got = data.answers ?? {};
      // Questions of a running All-India mock: locked until its results time, not "no key".
      const locked = new Set(data.embargoed ?? []);
      if (locked.size) ok = false;
      for (const id of locked) mockLocked.add(id);
      for (const id of batch) {
        const k = got[id];
        if (k && Array.isArray(k.c)) { keys.set(id, k); applyOne(id); }
        else if (!locked.has(id)) unknown.add(id);
      }
    } catch {
      ok = false;
      lastAnswerError = "offline";
    }
  }
  bump();
  void persist();
  return ok;
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

type SubmittableSession = {
  id: string;
  startedAt?: string;
  elapsedSeconds?: number;
  draftConfig?: { config?: { examType?: string; yearShift?: string; mockId?: string; title?: string; battle?: { id: string } } };
  integrity?: { tabBlurs?: number; fullscreenExits?: number; pausedSeconds?: number; disqualifiedReason?: string };
  responses: Record<string, { questionId: string; status: string; selectedOptions?: string[]; natValue?: string; timeSpentSeconds?: number }>;
};

/**
 * Sends a submitted test to the server grader, which scores it, stores it for signed-in
 * users, and returns this test's answer keys (merged + cached here). Returns null when
 * grading isn't possible right now (offline / error) — the caller still saves the test.
 */
/** Questions whose answers are locked because they're in a running All-India mock. */
export const mockLocked = new Set<string>();

export type GradeResult = { score: number; maxScore: number; stored: boolean; withheld?: boolean; resultsAt?: string };
const inflightGrading = new Map<string, Promise<GradeResult | null>>();

/** One grading request per test at a time — later callers share the in-flight result. */
export function submitForGrading(
  session: SubmittableSession,
  opts: { timeoutMs?: number } = {}
): Promise<GradeResult | null> {
  const running = inflightGrading.get(session.id);
  if (running) return running;
  const p = gradeNow(session, opts).finally(() => inflightGrading.delete(session.id));
  inflightGrading.set(session.id, p);
  return p;
}

async function gradeNow(
  session: SubmittableSession,
  opts: { timeoutMs?: number } = {}
): Promise<GradeResult | null> {
  await hydrateAnswerKeys();
  const { parseNatValue } = await import("@/lib/grading");
  const responses = Object.values(session.responses ?? {})
    .filter((r) => /^(GATE|FORGE)_/.test(r.questionId))
    .map((r) => {
      const answered = r.status === "ANSWERED" || r.status === "MARKED_AND_ANSWERED";
      const nat = answered ? parseNatValue(r.natValue) : null;
      return {
        question_id: r.questionId,
        selected_option_ids: answered && r.selectedOptions?.length ? [...new Set(r.selectedOptions)].slice(0, 10) : undefined,
        nat_value: nat ?? undefined,
        time_spent_seconds: Math.max(0, Math.min(86_400, Math.round(r.timeSpentSeconds ?? 0))),
        marked_for_review: r.status === "MARKED" || r.status === "MARKED_AND_ANSWERED",
      };
    });
  if (!responses.length) return null; // e.g. an all-AI-generated test: answers are local
  if (typeof navigator !== "undefined" && navigator.onLine === false) return null;

  const cfg = session.draftConfig?.config;
  const graded = cfg?.examType === "GRAND_MOCK" || cfg?.examType === "YEAR_PAPER";
  const results: GradeResult = { score: 0, maxScore: 0, stored: false };
  // The server takes up to 200 responses per call; longer custom tests are sent in parts
  // (only the first part carries the attempt, so it is stored once).
  for (let i = 0; i < responses.length; i += 200) {
    const part = responses.slice(i, i + 200);
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), opts.timeoutMs ?? (cfg?.mockId ? 90_000 : 15_000));
    try {
      // Mocks end for many people at once: retry busy/failed submits with backoff + jitter
      // (the grader is idempotent on the attempt id, so a repeat can never double-count).
      const send = () => fetch("/api/exam/grade", {
        method: "POST",
        headers: { "content-type": "application/json" },
        signal: ctrl.signal,
        body: JSON.stringify({
          attempt: i === 0 && UUID_RE.test(session.id)
            ? {
                id: session.id,
                started_at: session.startedAt,
                duration_seconds: Math.max(0, Math.min(86_400, Math.round(session.elapsedSeconds ?? 0))),
                mode: graded ? "graded" : "practice",
                title: (cfg?.title ?? [cfg?.examType, cfg?.yearShift].filter(Boolean).join(" ")).slice(0, 200) || undefined,
                integrity: session.integrity ? {
                  tab_blurs: Math.max(0, Math.round(session.integrity.tabBlurs ?? 0)),
                  fullscreen_exits: Math.max(0, Math.round(session.integrity.fullscreenExits ?? 0)),
                  paused_seconds: Math.max(0, Math.round(session.integrity.pausedSeconds ?? 0)),
                  disqualified_reason: session.integrity.disqualifiedReason?.slice(0, 200),
                } : undefined,
              }
            : undefined,
          responses: part,
        }),
      });
      let res = await send().catch(() => null);
      const tries = cfg?.mockId ? 5 : 1;
      for (let t = 1; t < tries && (!res || res.status >= 500 || res.status === 429); t++) {
        await new Promise((r) => setTimeout(r, Math.min(10_000, 1000 * 2 ** t) + Math.random() * 2000));
        res = await send().catch(() => null);
      }
      if (!res || !res.ok) return null;
      const data = (await res.json()) as { score: number; max_score: number; stored?: boolean; answers?: Record<string, AnswerKey>; withheld?: boolean; results_at?: string };
      if (data.withheld) {
        // All-India mock still running: stored on the server, score + answers after results time.
        if (i === 0) results.stored = !!data.stored;
        results.withheld = true;
        results.resultsAt = data.results_at;
        continue;
      }
      for (const [id, k] of Object.entries(data.answers ?? {})) {
        if (k && Array.isArray(k.c)) { keys.set(id, k); applyOne(id); }
      }
      for (const r of part) if (!keys.has(r.question_id)) unknown.add(r.question_id);
      results.score += data.score;
      results.maxScore += data.max_score;
      if (i === 0) results.stored = !!data.stored;
    } catch {
      return null;
    } finally {
      clearTimeout(timer);
      bump();
      void persist();
    }
  }
  // Server rounds per call; keep two decimals overall.
  results.score = Math.round(results.score * 100) / 100;
  // A battle (R19): tell the server this friend finished. It reads the score from the stored attempt, never from here.
  if (cfg?.battle?.id && results.stored) {
    void fetch(`/api/battles/${cfg.battle.id}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action: "finish", attempt_id: session.id }) }).catch(() => {});
  }
  return results;
}

/**
 * One-time catch-up for history saved before answers were withheld (or submitted
 * offline, or done on another device): unlocks keys for the answered questions of past tests, plus mistakes and bookmarks.
 * Skipped and never-opened questions need no key for any figure, and asking for them used most of the daily limit;
 * review screens fetch their own key when one is opened.
 * Returns true if any new key was applied (callers then refresh analytics).
 */
export async function syncHistoryAnswers(): Promise<boolean> {
  try {
    await hydrateAnswerKeys();
    const ids = new Set<string>();
    for (const rec of await IDBManager.getAllExamSessions()) {
      const s = rec.sessionData as { status?: string; responses?: Record<string, { questionId?: string; status?: string }> } | null;
      if (s?.status !== "SUBMITTED") continue;
      for (const r of Object.values(s.responses ?? {})) if (r?.questionId && (r.status === "ANSWERED" || r.status === "MARKED_AND_ANSWERED")) ids.add(r.questionId);
    }
    for (const m of await IDBManager.getAllMistakes()) ids.add(m.questionId);
    for (const b of await IDBManager.getAllBookmarks()) ids.add(b.questionId);
    const missing = [...ids].filter((id) => !hasAnswer(id));
    if (!missing.length) return false;
    const before = keys.size;
    await ensureAnswers(missing);
    return keys.size > before;
  } catch {
    return false;
  }
}

/** For sign-out / account switch: the next namespace re-hydrates its own cache. */
export function resetAnswerKeysHydration() {
  hydrated = null;
}
