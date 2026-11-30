/**
 * Blend: how many questions of each source a mixed test gets, and in what order they are laid out.
 * Pure functions (no React, no storage), so every edge case can be tested: see scripts/test-blend.ts.
 *
 * Rules:
 *  - The shares are percentages of the test volume. Forge and Spark are capped by what is actually available in the chosen scope.
 *  - A source that is not available (Forge on a Free plan, Spark with nothing saved) gets 0, and its shortfall is filled with PYQs.
 *  - PYQs are also capped by what exists. If the three together cannot reach the volume, the test is shorter and says so.
 *  - The counts always add up to the final size, and each count is a whole number.
 */
export type BlendInput = {
  total: number;                      // the volume the student asked for
  forgePct: number; aiPct: number;    // shares, 0 to 100 each, together at most 100
  avail: { pyq: number; forge: number; ai: number };
  forgeOk: boolean;                   // plan allows Forge and Forge is live
};
export type BlendPlan = {
  pyq: number; forge: number; ai: number; size: number;
  wanted: { pyq: number; forge: number; ai: number };
  /** Plain-language reasons, in the order a student would want them. Empty when the plan is exactly as asked. */
  notes: string[];
};

const whole = (n: number) => (Number.isFinite(n) ? Math.max(0, Math.floor(n)) : 0);
const pct = (n: number) => (Number.isFinite(n) ? Math.min(100, Math.max(0, n)) : 0);

export function planBlend(i: BlendInput): BlendPlan {
  const total = whole(i.total);
  const f = pct(i.forgePct);
  const a = Math.min(pct(i.aiPct), 100 - f);
  const have = { pyq: whole(i.avail.pyq), forge: i.forgeOk ? whole(i.avail.forge) : 0, ai: whole(i.avail.ai) };
  let wantF = Math.round((total * f) / 100);
  let wantA = Math.round((total * a) / 100);
  if (wantF + wantA > total) wantA = Math.max(0, total - wantF);       // rounding can overshoot on tiny volumes
  const wantP = total - wantF - wantA;
  const forge = Math.min(wantF, have.forge);
  const ai = Math.min(wantA, have.ai);
  const pyq = Math.min(total - forge - ai, have.pyq);                  // shortfalls of Forge and Spark are filled with PYQs
  const notes: string[] = [];
  if (!i.forgeOk && wantF > 0) notes.push("Forge is not open on this plan, so its share is filled with PYQs.");
  else if (forge < wantF) notes.push(`Only ${have.forge} Forge question${have.forge === 1 ? "" : "s"} fit this choice, so ${wantF - forge} more PYQ${wantF - forge === 1 ? " is" : "s are"} added.`);
  if (ai < wantA) notes.push(have.ai === 0 ? "No Spark questions saved for this choice yet: make some in the Spark tab. PYQs fill that share." : `Only ${have.ai} Spark question${have.ai === 1 ? "" : "s"} fit this choice, so PYQs fill the rest.`);
  const size = pyq + forge + ai;
  if (size < total) notes.push(`Only ${size} question${size === 1 ? "" : "s"} exist for this choice, so the test has ${size}, not ${total}.`);
  return { pyq, forge, ai, size, wanted: { pyq: wantP, forge: wantF, ai: wantA }, notes };
}

/**
 * Lays the three lists out in one order with the sources spread evenly (not three blocks), keeping each list's own order.
 * Takes exactly plan.pyq, plan.forge and plan.ai items, or fewer when a list is shorter. Ids are never repeated.
 */
export function assembleBlend<T>(pyq: T[], forge: T[], ai: T[], plan: Pick<BlendPlan, "pyq" | "forge" | "ai">): T[] {
  const lists = [pyq.slice(0, plan.pyq), forge.slice(0, plan.forge), ai.slice(0, plan.ai)].filter((l) => l.length);
  const n = lists.reduce((s, l) => s + l.length, 0);
  const out: T[] = [];
  const used = lists.map(() => 0);
  for (let k = 0; k < n; k++) {
    // take from the list that is furthest behind its fair share at this point
    let best = -1, bestGap = -Infinity;
    for (let j = 0; j < lists.length; j++) {
      if (used[j] >= lists[j].length) continue;
      const gap = ((k + 1) * lists[j].length) / n - used[j];
      if (gap > bestGap) { bestGap = gap; best = j; }
    }
    out.push(lists[best][used[best]++]);
  }
  const seen = new Set<unknown>();
  return out.filter((x) => (seen.has(x) ? false : (seen.add(x), true)));
}

/** Widths for the mix bar from the real counts, so an empty source takes no room. All zero gives all zero. */
export function barShares(plan: Pick<BlendPlan, "pyq" | "forge" | "ai" | "size">) {
  if (plan.size <= 0) return { pyq: 0, forge: 0, ai: 0 };
  return { pyq: (plan.pyq / plan.size) * 100, forge: (plan.forge / plan.size) * 100, ai: (plan.ai / plan.size) * 100 };
}
