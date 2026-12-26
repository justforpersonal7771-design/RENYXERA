/** node --experimental-strip-types scripts/check-admin-roles.ts : the hierarchy rules of the admin console. */
import assert from "node:assert/strict";
import { ROLE_IDS, ROLES, assignableRoles, can, canDecide, canManage, canSeeEmail, needsSecondFactor, permissionsOf } from "../lib/admin/roles.ts";
import { CREDIT_DAILY_CAP, needsApproval, planAfter } from "../lib/admin/learners.ts";
import { checkKey, keyText, reportTarget } from "../lib/admin/content.ts";
import { checkCoupon, switchNeedsApproval, toCsv } from "../lib/admin/ops.ts";

const who = (role: (typeof ROLE_IDS)[number], id: string = role) => ({ id, role });

assert.deepEqual(assignableRoles("owner"), ROLE_IDS);
assert.deepEqual(assignableRoles("admin"), ["editor", "checker", "support", "marketer", "viewer"]);
for (const r of ["editor", "checker", "support", "marketer", "viewer"] as const) assert.deepEqual(assignableRoles(r), []);

for (const a of ROLE_IDS) {
  assert.equal(canManage(who(a), who(a)), false, `${a} must not manage themself`);
  for (const t of ROLE_IDS) {
    const got = canManage(who(a, "x"), who(t, "y"));
    const want = a === "owner" || (a === "admin" && ROLES[t].level < 3);
    assert.equal(got, want, `${a} managing ${t}`);
  }
}

assert.equal(canSeeEmail(who("viewer", "x"), who("viewer", "y")), false);
assert.equal(canSeeEmail(who("viewer", "x"), who("viewer", "x")), true);
assert.equal(canSeeEmail(who("editor"), who("viewer")), true);
assert.equal(canSeeEmail(who("editor", "x"), who("support", "y")), false);
assert.equal(canSeeEmail(who("admin"), who("editor")), true);
assert.equal(canSeeEmail(who("admin"), who("owner")), false);
for (const t of ROLE_IDS) assert.equal(canSeeEmail(who("owner", "x"), who(t, "y")), true);

// helpers must not get free study access or the money numbers
for (const r of ["support", "marketer", "viewer"] as const) assert.equal(can(r, "study.all"), false);
for (const r of ["editor", "checker", "support", "marketer"] as const) assert.equal(can(r, "insights.view"), false);
for (const p of permissionsOf("viewer")) assert.ok(p.endsWith(".view"), `viewer must only view, has ${p}`);

// learners: Support looks up and notes, nothing else; emails only for Owner and Admin; only the Owner approves
assert.deepEqual(permissionsOf("support").filter((p) => p.startsWith("learners.")), ["learners.view", "learners.note"]);
for (const r of ["editor", "checker", "marketer"] as const) assert.equal(can(r, "learners.view"), false);
assert.deepEqual(ROLE_IDS.filter((r) => can(r, "learners.email")), ["owner", "admin"]);
assert.deepEqual(ROLE_IDS.filter((r) => canDecide(r, "learner.plan")), ["owner"]);
assert.deepEqual(ROLE_IDS.filter((r) => canDecide(r, "content.key")), ["owner", "admin"]);

// reports and content: helpers stay in their lane
assert.deepEqual(permissionsOf("support").filter((p) => p.startsWith("content.") || p.startsWith("reports.")), ["reports.view", "reports.triage"]);
assert.equal(can("marketer", "content.view") || can("marketer", "reports.view"), false);
assert.equal(can("checker", "content.publish"), false);

// answer keys
const opts = ["A", "B", "C", "D"];
assert.deepEqual(checkKey("MCQ", opts, { options: ["B"] }), { key: { options: ["B"], ranges: [] } });
assert.deepEqual(checkKey("MSQ", opts, { options: ["C", "A", "C"] }), { key: { options: ["A", "C"], ranges: [] } });
assert.deepEqual(checkKey("NAT", [], { ranges: [[2, 2.5]] }), { key: { options: [], ranges: [[2, 2.5]] } });
for (const bad of [checkKey("MCQ", opts, { options: ["A", "B"] }), checkKey("MCQ", opts, {}), checkKey("MSQ", opts, { options: ["E"] }), checkKey("NAT", [], { ranges: [[3, 2]] }), checkKey("NAT", [], { ranges: [] }), checkKey("NAT", [], { ranges: [[NaN, 1]] })]) assert.ok("error" in bad);
assert.equal(keyText({ options: [], ranges: [[1, 1], [4, 5]] }), "1 or 4 to 5");
assert.equal(keyText({ options: ["A", "C"], ranges: [] }), "A, C");

// where a report points
assert.deepEqual(reportTarget("GATE_CS_2021_FN_Q27"), { kind: "pyq" });
assert.deepEqual(reportTarget("FORGE_CS_000007"), { kind: "forge" });
assert.deepEqual(reportTarget("study:virtual-memory.page-tables"), { kind: "study", slug: "virtual-memory", topic: "page-tables" });
assert.deepEqual(reportTarget("ai-123"), { kind: "other" });

// what goes to the Owner first
for (const k of ["plan", "ban"] as const) assert.equal(needsApproval("admin", k, 0), true);
for (const k of ["plan", "ban", "credits", "branch"] as const) assert.equal(needsApproval("owner", k, 999), false);
assert.equal(needsApproval("admin", "credits", CREDIT_DAILY_CAP - 1), false);
assert.equal(needsApproval("admin", "credits", CREDIT_DAILY_CAP), true);
assert.equal(needsApproval("admin", "branch", CREDIT_DAILY_CAP), true);

// plan changes
const now = Date.parse("2026-12-26T00:00:00Z"), day = 86400_000;
const at = (d: number) => new Date(now + d * day).toISOString();
const running = (plan: string, days: number, branch = "CSE") => ({ plan, validUntil: at(days), branch });
const grant = (tier: "plus" | "pro", days: number) => ({ op: "grant" as const, tier, days });
assert.deepEqual(planAfter(null, grant("plus", 30), "DA", now), { plan: "plus", validUntil: at(30), branch: "DA" });
assert.deepEqual(planAfter(running("plus", 10), grant("plus", 30), "CSE", now), { plan: "plus", validUntil: at(40), branch: "CSE" });
assert.deepEqual(planAfter(running("plus", 10), grant("pro", 30), "CSE", now), { plan: "pro", validUntil: at(30), branch: "CSE" });
assert.deepEqual(planAfter(running("pro", -1), grant("plus", 7), "CSE", now), { plan: "plus", validUntil: at(7), branch: "CSE" });
assert.ok("error" in planAfter(running("pro", 10), grant("plus", 30), "CSE", now));
assert.ok("error" in planAfter(running("plus", 10, "DA"), grant("plus", 30), "CSE", now));
assert.deepEqual(planAfter(running("pro", 10), { op: "revoke" }, "CSE", now), { plan: "pro", validUntil: at(0), branch: "CSE" });
assert.ok("error" in planAfter(running("pro", -1), { op: "revoke" }, "CSE", now));
assert.equal(needsSecondFactor("admin") && needsSecondFactor("owner") && !needsSecondFactor("editor"), true);
console.log("admin role rules: all checks passed");

// phases 5 to 8: money is Owner and Admin, only the Owner pauses a coupon or flips payments without asking
assert.deepEqual(ROLE_IDS.filter((r) => can(r, "money.view")), ["owner", "admin"]);
assert.deepEqual(ROLE_IDS.filter((r) => can(r, "coupons.manage")), ["owner"]);
assert.deepEqual(ROLE_IDS.filter((r) => can(r, "announce.publish")), ["owner", "admin"]);
assert.deepEqual(ROLE_IDS.filter((r) => can(r, "ops.switch")), ["owner", "admin"]);
assert.deepEqual(ROLE_IDS.filter((r) => canDecide(r, "money.coupon")), ["owner"]);
assert.deepEqual(ROLE_IDS.filter((r) => canDecide(r, "ops.switch")), ["owner"]);
assert.equal(switchNeedsApproval("admin", "checkout"), true);
assert.equal(switchNeedsApproval("admin", "ai"), false);
assert.equal(switchNeedsApproval("owner", "checkout"), false);

const coupon = { code: "FRIEND20", percentOff: 20, amountOffPaise: null, maxUses: 100, expiresOn: "2027-01-31", note: "" };
assert.equal(checkCoupon(coupon, "2026-12-26"), null);
assert.ok(checkCoupon({ ...coupon, percentOff: 61 }, "2026-12-26"));
assert.ok(checkCoupon({ ...coupon, amountOffPaise: 1000 }, "2026-12-26"), "one kind of discount only");
assert.ok(checkCoupon({ ...coupon, code: "a b" }, "2026-12-26"));
assert.ok(checkCoupon({ ...coupon, expiresOn: "2026-12-25" }, "2026-12-26"));

// spreadsheet formulas in names are defused, commas and quotes are kept
assert.equal(toCsv([["=1+1", 'say "hi", ok', -5, null]]), `'=1+1,"say ""hi"", ok",-5,`);
console.log("phase 5 to 8 rules ok");
assert.equal(needsApproval("admin", "study", 0), true);
assert.equal(needsApproval("owner", "study", 0), false);
