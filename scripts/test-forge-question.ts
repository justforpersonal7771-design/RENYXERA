// Forge item -> test question: all three types, maths, code fences, odd data. Run: npx tsx scripts/test-forge-question.ts
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { forgeToRenderable, type ForgeApiItem } from "../lib/forge/forge-question";

const dir = "data/forge/CS/batches/";
const items: ForgeApiItem[] = [];
for (const f of readdirSync(dir)) {
  const d = JSON.parse(readFileSync(dir + f, "utf8")) as { items?: ForgeApiItem[]; questions?: ForgeApiItem[] } | ForgeApiItem[];
  const arr = Array.isArray(d) ? d : (d.items ?? d.questions ?? []);
  for (const i of arr) if (i && typeof i === "object" && "id" in i) items.push(i);
}
const by = (t: string) => items.filter((i) => i.question_type === t);
console.log("items", items.length, "MCQ", by("MCQ").length, "MSQ", by("MSQ").length, "NAT", by("NAT").length);
let bad = 0;
for (const it of items) {
  try {
    const q = forgeToRenderable(it);
    assert.equal(q.question_id, it.id);
    assert.ok(q.contentAst && q.contentAst.length > 0, "no AST for " + it.id);
    if (it.question_type === "NAT") assert.equal(q.options.length, 0);
    else assert.equal(q.options.length, it.options?.length ?? 0);
    assert.ok(["Easy", "Medium", "Hard"].includes(q.difficulty as string));
    assert.equal((q as unknown as { isForge: boolean }).isForge, true);
  } catch (e) { bad++; console.log("FAIL", it.id, (e as Error).message); }
}
assert.equal(bad, 0);
// hand-made edge cases
for (const e of [
  { id: "FORGE_CS_999001", subject: "Algorithms", topic: "t", difficulty: "X", question_type: "MSQ", marks: 2, question_text: "Which hold? \(n^2 \le 2^n\) for \(n\ge 4\)", options: [{ option_id: "A", text: "\(n=5\)" }, { option_id: "B", text: "```c\nint x;\n```" }] },
  { id: "FORGE_CS_999002", subject: "Algorithms", topic: "t", difficulty: "E", question_type: "NAT", marks: 1, question_text: "Compute 2+2." },
  { id: "FORGE_CS_999003", subject: "Algorithms", topic: "t", difficulty: "M", question_type: "MCQ", marks: 1, question_text: "", options: [] },
] as ForgeApiItem[]) {
  const q = forgeToRenderable(e);
  assert.equal(q.question_id, e.id);
}
console.log("ok: every Forge item converts; maths, code, NAT without options, empty text all safe");
