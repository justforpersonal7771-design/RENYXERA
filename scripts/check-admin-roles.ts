/** node --experimental-strip-types scripts/check-admin-roles.ts : the hierarchy rules of the admin console. */
import assert from "node:assert/strict";
import { ROLE_IDS, ROLES, assignableRoles, can, canManage, canSeeEmail, needsSecondFactor, permissionsOf } from "../lib/admin/roles.ts";
import { CREDIT_DAILY_CAP, needsApproval, planAfter } from "../lib/admin/learners.ts";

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
assert.deepEqual(ROLE_IDS.filter((r) => can(r, "approvals.decide")), ["owner"]);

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
