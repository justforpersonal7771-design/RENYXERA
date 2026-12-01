import type { Block } from "@/lib/study/schema";

/**
 * Helper for the Theory of Computation "real GATE questions, worked" examples. The title carries the year, shift and the question number
 * as printed in the bank id (for example "2025 (forenoon), Q50"), which is exactly what scripts/audit-pyq-coverage.ts looks for.
 */
export type PqStep = [say: string, result?: string];

export function pq(year: number, shift: "FN" | "AN", q: number, headline: string, given: string, find: string, steps: PqStep[], answer: string, check?: string): Block {
  return {
    type: "example", id: "pq-" + year + shift.toLowerCase() + q, level: "gate",
    title: "GATE CS " + year + " (" + (shift === "FN" ? "forenoon" : "afternoon") + "), Q" + q + " · " + headline,
    given, find, steps: steps.map(([say, result]) => (result ? { say, result } : { say })), answer, ...(check ? { check } : {}),
  };
}

export type PqMap = Record<string, Block[]>;
