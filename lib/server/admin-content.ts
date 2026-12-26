import "server-only";
import { z } from "zod";
import { keyText, type Key, type QType } from "@/lib/admin/content";
import { sharedCacheKey } from "@/lib/ai/shared-cache";
import { MODES, PERSONALITIES } from "@/lib/security/ai-request-schema";
import type { createServiceRoleClient } from "@/lib/supabase/service-role";

type Db = ReturnType<typeof createServiceRoleClient>;

export type Question = {
  id: string; bank: "pyq" | "forge"; type: QType; branch: string; subject: string; topic: string; marks: number;
  text: string; options: { id: string; text: string }[]; key: Key; solution: unknown; status: "draft" | "approved" | "retired" | null; page: string | null;
};

export const keySchema = z.object({
  options: z.array(z.string().max(4)).max(8).optional(),
  ranges: z.array(z.tuple([z.number(), z.number()])).max(4).optional(),
});

const rangesOf = (row: { nat_ranges: unknown; nat_min: unknown; nat_max: unknown }): [number, number][] =>
  Array.isArray(row.nat_ranges) && row.nat_ranges.length ? (row.nat_ranges as [number, number][])
    : row.nat_min !== null && row.nat_max !== null ? [[Number(row.nat_min), Number(row.nat_max)]] : [];

/** A past-year or Forge question with its key, for staff only. Null when there is no such question. */
export async function loadQuestion(db: Db, id: string): Promise<Question | null> {
  if (/^FORGE_/.test(id)) {
    const { data: q } = await db.from("forge_items").select("*").eq("id", id).maybeSingle();
    const { data: a } = await db.from("forge_answers").select("correct_option_ids, nat_min, nat_max, nat_ranges, solution").eq("item_id", id).maybeSingle();
    if (!q || !a) return null;
    return {
      id, bank: "forge", type: q.question_type, branch: q.branch, subject: q.subject, topic: q.topic, marks: q.marks, text: q.question_text,
      options: ((q.options ?? []) as { option_id: string; text: string }[]).map((o) => ({ id: o.option_id, text: o.text })),
      key: { options: q.question_type === "NAT" ? [] : a.correct_option_ids ?? [], ranges: q.question_type === "NAT" ? rangesOf(a) : [] },
      solution: a.solution, status: q.status, page: null,
    };
  }
  const { data: q } = await db.from("questions").select("*").eq("id", id).maybeSingle();
  if (!q) return null;
  const [{ data: opts }, { data: a }] = await Promise.all([
    db.from("question_options").select("option_id, text").eq("question_id", id).order("option_id"),
    db.from("question_answers").select("correct_option_ids, nat_min, nat_max, nat_ranges, solution_text").eq("question_id", id).maybeSingle(),
  ]);
  if (!a) return null;
  // Public question pages exist for CS; they show the figures.
  const slug = id.startsWith("GATE_CS_") && q.year ? `gate-cs-${[q.year, q.session].filter(Boolean).join("-").toLowerCase()}` : null;
  return {
    id, bank: "pyq", type: q.question_type, branch: q.branch_code, subject: q.subject, topic: q.topic, marks: q.marks, text: q.question_text,
    options: (opts ?? []).map((o) => ({ id: o.option_id, text: o.text })),
    key: { options: q.question_type === "NAT" ? [] : a.correct_option_ids ?? [], ranges: q.question_type === "NAT" ? rangesOf(a) : [] },
    solution: a.solution_text, status: null, page: slug ? `/pyq/${slug}/q${q.question_no}` : null,
  };
}

/** Writes the new key, then drops the AI text written from the old one. */
export async function applyKey(db: Db, q: Question, key: Key): Promise<boolean> {
  const row = {
    correct_option_ids: key.options,
    nat_min: key.ranges[0]?.[0] ?? null,
    nat_max: key.ranges[0]?.[1] ?? null,
    nat_ranges: key.ranges.length ? key.ranges : null,
  };
  const res = q.bank === "forge"
    ? await db.from("forge_answers").update({ ...row, updated_at: new Date().toISOString() }).eq("item_id", q.id).select("item_id")
    : await db.from("question_answers").update(row).eq("question_id", q.id).select("question_id");
  if (res.error || !res.data?.length) return false;
  await clearAiText(db, q.id);
  return true;
}

/** Shared AI answers are cached by question, type, mode and personality, so every combination is removed. */
async function clearAiText(db: Db, id: string) {
  const hashes: string[] = [];
  for (const type of ["HINT", "SHORTCUT", "EXPLAIN", "SOLUTION"])
    for (const mode of [undefined, ...MODES]) for (const who of [undefined, ...PERSONALITIES]) hashes.push(await sharedCacheKey(type, id, mode, who));
  // In a few large batches: a Worker request may only make a limited number of calls.
  for (let i = 0; i < hashes.length; i += 100) await db.from("ai_response_cache").delete().in("prompt_hash", hashes.slice(i, i + 100));
  await db.from("ai_pregen_items").delete().eq("question_id", id);
}

export const keyDetail = (q: Question, key: Key) => ({ question: q.id, from: keyText(q.key), to: keyText(key) });
