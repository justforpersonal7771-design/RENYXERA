/** node --experimental-strip-types scripts/check-admin-roles.ts : the hierarchy rules of the admin console. */
import assert from "node:assert/strict";
import { ROLE_IDS, ROLES, assignableRoles, can, canManage, canSeeEmail, needsSecondFactor, permissionsOf } from "../lib/admin/roles.ts";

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
assert.equal(needsSecondFactor("admin") && needsSecondFactor("owner") && !needsSecondFactor("editor"), true);
console.log("admin role rules: all checks passed");
