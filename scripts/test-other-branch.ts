// Other-branch tagging, checked for every branch: own questions are never tagged, other branches' questions always are with the right paper,
// and switching branch flips the tags. Run: npx tsx scripts/test-other-branch.ts
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { BRANCHES, type BranchCode } from "../lib/branches";
import { foreignBranch, isFamiliar } from "../lib/branch/other-branch";

type Q = { question_id: string; origin_branch?: string; subject?: string };
const load = (file: string): Q[] => {
  const d = JSON.parse(readFileSync(file, "utf8")) as { questions?: Q[]; papers?: { questions: Q[] }[] } | { questions: Q[] }[];
  const papers = Array.isArray(d) ? d : (d.papers ?? []);
  return papers.flatMap((p) => p.questions);
};
const own: Record<string, Q[]> = {}, shared: Record<string, Q[]> = {};
for (const b of BRANCHES) {
  const f = b.code === "CSE" ? "public/data/questions.json" : `public/data/${b.code}/questions.json`;
  own[b.code] = existsSync(f) ? load(f) : [];
  shared[b.code] = existsSync(`public/data/shared/${b.code}.json`) ? load(`public/data/shared/${b.code}.json`) : [];
}
let checks = 0;
for (const b of BRANCHES) {
  const code = b.code as BranchCode;
  const mine = own[code], other = shared[code];
  console.log(`${code}: own ${mine.length}, shared from other branches ${other.length}`);
  assert.ok(mine.length > 0, code + " has no own questions");
  // 1. Own questions are never tagged as another branch's
  for (const q of mine) { assert.equal(foreignBranch(q, code), undefined, `${code}: own ${q.question_id} tagged foreign`); checks++; }
  // 2. Every shared question is tagged, with a branch that is not this one, and that matches the paper code in its id when it has one
  const byBranch: Record<string, number> = {};
  for (const q of other) {
    const f = foreignBranch(q, code);
    assert.ok(f, `${code}: shared ${q.question_id} not tagged`);
    assert.notEqual(f.code, code);
    const m = /^GATE_([A-Z]{2})_/.exec(q.question_id);
    if (m) assert.equal(f.paper, m[1], `${code}: ${q.question_id} tagged ${f.paper}`);
    byBranch[f.code] = (byBranch[f.code] ?? 0) + 1; checks++;
  }
  console.log("   tagged as", JSON.stringify(byBranch));
  // 3. No id is both own and shared
  const ids = new Set(mine.map((q) => q.question_id));
  assert.equal(other.filter((q) => ids.has(q.question_id)).length, 0, code + ": id both own and shared");
}
// 4. Switching branch flips the tag: a CS question is foreign for ECE and own for CSE; an EC question the other way round
const cs = own.CSE[0], ec = own.ECE[0];
assert.equal(foreignBranch(cs, "CSE"), undefined); assert.equal(foreignBranch(cs, "ECE")?.code, "CSE");
assert.equal(foreignBranch(ec, "ECE"), undefined); assert.equal(foreignBranch(ec, "CSE")?.code, "ECE");
// tags use the origin_branch field, so an own question that happens to carry one is judged by it: CS question tagged "CS" in a CSE account
assert.equal(foreignBranch({ origin_branch: "CS" }, "CSE"), undefined);
assert.equal(foreignBranch({ origin_branch: "CS" }, "DA")?.name.startsWith("Computer"), true);
// 5. Familiar topics: for CS, exactly the shared questions that have a chapter; for the other branches, all of them
const fam = shared.CSE.filter((q) => isFamiliar(q, "CSE")).length;
console.log(`CSE: familiar from other branches ${fam} of ${shared.CSE.length}`);
assert.ok(fam > 400 && fam < shared.CSE.length, "familiar count looks wrong");
for (const b of BRANCHES) if (b.code !== "CSE") assert.equal(shared[b.code].filter((q) => !isFamiliar(q, b.code as BranchCode)).length, 0);
for (const q of own.CSE) assert.ok(isFamiliar(q, "CSE"));
// 6. Unknown or empty origin never crashes
assert.equal(foreignBranch({}, "CSE"), undefined); assert.equal(foreignBranch({ origin_branch: "ZZ" }, "CSE"), undefined);
console.log(`\nall ${checks} tag checks passed for ${BRANCHES.length} branches`);
