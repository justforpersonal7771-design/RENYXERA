/**
 * Forge questions as test questions. A Forge item (public half only, no key) is turned into the same renderable shape as a PYQ, so a
 * Blend test can show it; its key is read from the server when the test is graded (/api/exam/grade handles FORGE_ ids).
 * Forge questions are registered by id only: they never enter the PYQ pools, the browser or the analytics lists.
 */
import { normalizeQuestion } from "@/lib/repository/transformers/question-normalizer";
import type { Question, RenderableQuestion } from "@/types/question.types";

export type ForgeApiItem = {
  id: string; subject: string; topic: string; difficulty: "E" | "M" | "H" | "X";
  question_type: "MCQ" | "MSQ" | "NAT"; marks: number; question_text: string;
  options?: { option_id: string; text: string }[];
};

const DIFFICULTY = { E: "Easy", M: "Medium", H: "Hard", X: "Hard" } as const;

export function forgeToRenderable(it: ForgeApiItem): RenderableQuestion {
  const raw = {
    question_no: 0, question_id: it.id, question_type: it.question_type, marks: it.marks,
    section: "CORE CS", subject: it.subject, topic: it.topic, difficulty: DIFFICULTY[it.difficulty] ?? "Medium",
    question_text: it.question_text, has_image: false, images_required: [],
    options: (it.options ?? []).map((o) => ({ option_id: o.option_id, text: o.text, has_image: false })),
  } as unknown as Question;
  const q = normalizeQuestion(raw, { year: "Forge", shift: "" });
  return { ...q, year_shift: "Forge", isForge: true } as RenderableQuestion;
}

let cache: Promise<RenderableQuestion[]> | null = null;

/** Every Forge question this account may use (the API applies plan, branch and release rules). Cached for the page's life. */
export function loadForgeQuestions(): Promise<RenderableQuestion[]> {
  cache ??= fetch("/api/forge/items?set=practice&limit=400", { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((j: { items?: ForgeApiItem[] }) => (j.items ?? []).map(forgeToRenderable))
    .catch(() => { cache = null; return []; });
  return cache;
}
