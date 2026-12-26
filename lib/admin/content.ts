/** Pure rules for answer keys and reports (admin phase 3). No imports, so the server, the screen and the test share them. */
export type Key = { options: string[]; ranges: [number, number][] };
export type QType = "MCQ" | "MSQ" | "NAT";

/** Checks a proposed key against the question it is for, and tidies it. */
export function checkKey(type: QType, optionIds: string[], input: { options?: string[]; ranges?: [number, number][] }): { key: Key } | { error: string } {
  if (type === "NAT") {
    const ranges = input.ranges ?? [];
    if (!ranges.length || ranges.length > 4) return { error: "Give one to four accepted ranges." };
    if (ranges.some(([a, b]) => !Number.isFinite(a) || !Number.isFinite(b) || a > b)) return { error: "Each range needs two numbers, the smaller one first." };
    return { key: { options: [], ranges } };
  }
  const options = [...new Set(input.options ?? [])].sort();
  if (!options.length || options.some((o) => !optionIds.includes(o))) return { error: "Choose from the options of this question." };
  if (type === "MCQ" && options.length !== 1) return { error: "An MCQ has exactly one correct option." };
  return { key: { options, ranges: [] } };
}

export const keyText = (k: Key) =>
  k.ranges.length ? k.ranges.map(([a, b]) => (a === b ? String(a) : `${a} to ${b}`)).join(" or ") : k.options.join(", ") || "none";

export type Target = { kind: "pyq" | "forge" | "other" } | { kind: "study"; slug: string; topic: string };

/** A report's question_id is a past-year id, a Forge id, or "study:<chapter>.<topic>". */
export function reportTarget(id: string): Target {
  if (/^GATE_/.test(id)) return { kind: "pyq" };
  if (/^FORGE_/.test(id)) return { kind: "forge" };
  const m = /^study:([^.]+)\.(.+)$/.exec(id);
  return m ? { kind: "study", slug: m[1], topic: m[2] } : { kind: "other" };
}
