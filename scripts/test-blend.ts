// Edge cases for the Blend planner. Run: npx tsx scripts/test-blend.ts
import assert from "node:assert/strict";
import { planBlend, assembleBlend, barShares } from "../lib/exam/blend-plan";

let n = 0;
const ok = (name: string, f: () => void) => { f(); n++; console.log("ok  " + name); };
const base = { total: 20, forgePct: 30, aiPct: 20, avail: { pyq: 500, forge: 50, ai: 30 }, forgeOk: true };

ok("exact shares when everything is available", () => {
  const p = planBlend(base);
  assert.deepEqual([p.pyq, p.forge, p.ai, p.size], [10, 6, 4, 20]);
  assert.equal(p.notes.length, 0);
});
ok("counts always add up to the size, for every volume and share", () => {
  for (let t = 0; t <= 120; t++) for (const f of [0, 10, 33, 50, 70, 100]) for (const a of [0, 10, 33, 50, 100]) {
    const p = planBlend({ ...base, total: t, forgePct: f, aiPct: a });
    assert.equal(p.pyq + p.forge + p.ai, p.size, `${t}/${f}/${a}`);
    assert.ok(p.pyq >= 0 && p.forge >= 0 && p.ai >= 0);
    assert.ok(p.size <= t);
    assert.equal(p.size, t, "enough of everything: the size is exact");
  }
});
ok("Free plan: Forge share goes to PYQs and says why", () => {
  const p = planBlend({ ...base, forgeOk: false });
  assert.equal(p.forge, 0); assert.equal(p.pyq, 16); assert.equal(p.ai, 4);
  assert.match(p.notes[0], /not open on this plan/);
});
ok("no Spark saved: its share goes to PYQs, note says make some", () => {
  const p = planBlend({ ...base, avail: { ...base.avail, ai: 0 } });
  assert.equal(p.ai, 0); assert.equal(p.pyq + p.forge, 20);
  assert.ok(p.notes.some((x) => /No Spark questions saved/.test(x)));
});
ok("few Forge in scope: capped, rest PYQ", () => {
  const p = planBlend({ ...base, avail: { ...base.avail, forge: 2 } });
  assert.equal(p.forge, 2); assert.equal(p.size, 20); assert.ok(p.notes.some((x) => /Only 2 Forge questions/.test(x)));
});
ok("one Forge question uses the singular", () => {
  const p = planBlend({ ...base, avail: { ...base.avail, forge: 1 } });
  assert.ok(p.notes.some((x) => /Only 1 Forge question fit/.test(x)));
});
ok("100% Forge with 7 available gives 7 Forge and PYQs for the rest", () => {
  const p = planBlend({ ...base, forgePct: 100, aiPct: 0, avail: { ...base.avail, forge: 7 } });
  assert.deepEqual([p.forge, p.pyq], [7, 13]);
});
ok("shares above 100 are trimmed: Spark cannot exceed what Forge leaves", () => {
  const p = planBlend({ ...base, forgePct: 80, aiPct: 80 });
  assert.equal(p.wanted.forge, 16); assert.equal(p.wanted.ai, 4); assert.equal(p.size, 20);
});
ok("negative and NaN inputs are safe", () => {
  const p = planBlend({ total: NaN, forgePct: -5, aiPct: NaN, avail: { pyq: -1, forge: NaN, ai: 3 }, forgeOk: true });
  assert.equal(p.size, 0); assert.deepEqual(barShares(p), { pyq: 0, forge: 0, ai: 0 });
});
ok("tiny volumes: 1, 2 and 3 questions never overshoot", () => {
  for (const t of [1, 2, 3]) { const p = planBlend({ ...base, total: t, forgePct: 50, aiPct: 50 }); assert.equal(p.size, t); }
});
ok("PYQ pool too small: the test is shorter and says so", () => {
  const p = planBlend({ ...base, total: 20, avail: { pyq: 5, forge: 0, ai: 0 } });
  assert.equal(p.size, 5); assert.ok(p.notes.some((x) => /Only 5 questions exist/.test(x)));
});
ok("nothing available at all", () => {
  const p = planBlend({ ...base, avail: { pyq: 0, forge: 0, ai: 0 } });
  assert.equal(p.size, 0);
});
ok("PYQ only (0 and 0) is a plain PYQ test", () => {
  const p = planBlend({ ...base, forgePct: 0, aiPct: 0 });
  assert.deepEqual([p.pyq, p.forge, p.ai], [20, 0, 0]); assert.equal(p.notes.length, 0);
});
ok("bar shares follow real counts and add to 100", () => {
  const p = planBlend({ ...base, forgeOk: false });
  const b = barShares(p); assert.ok(Math.abs(b.pyq + b.forge + b.ai - 100) < 1e-9); assert.equal(b.forge, 0);
});
ok("assemble: spread evenly, no repeats, exact counts, each list in its own order", () => {
  const out = assembleBlend(["p1", "p2", "p3", "p4", "p5", "p6"], ["f1", "f2"], ["a1", "a2"], { pyq: 6, forge: 2, ai: 2 });
  assert.equal(out.length, 10); assert.equal(new Set(out).size, 10);
  assert.deepEqual(out.filter((x) => x[0] === "p"), ["p1", "p2", "p3", "p4", "p5", "p6"]);
  assert.deepEqual(out.filter((x) => x[0] === "f"), ["f1", "f2"]);
  const firstHalf = out.slice(0, 5);
  assert.ok(firstHalf.some((x) => x[0] === "f") && firstHalf.some((x) => x[0] === "a"), "not three blocks");
});
ok("assemble: lists shorter than the plan are used as they are", () => {
  const out = assembleBlend(["p1", "p2"], [], ["a1"], { pyq: 5, forge: 3, ai: 2 });
  assert.deepEqual([...out].sort(), ["a1", "p1", "p2"]);
});
ok("assemble: empty everything", () => assert.deepEqual(assembleBlend([], [], [], { pyq: 3, forge: 1, ai: 1 }), []));
console.log(`\n${n} groups of checks passed`);
