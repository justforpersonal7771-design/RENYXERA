/**
 * Staff roles and rights (docs/roadmap/R31-ADMIN-REBUILD-PLAN.md section 4). Pure rules, no imports, so the server,
 * the screen and the test (scripts/check-admin-roles.ts) all use the same ones. The server decides; the screen only hides.
 * Who HOLDS a role lives in the database (admin_users.role). What a role MAY do lives here, under code review.
 */
export const ROLES = {
  owner: { level: 4, name: "Owner", line: "Complete control: money, plans, roles, switches, audit log." },
  admin: { level: 3, name: "Admin", line: "Runs the product: learners, support, content, community." },
  editor: { level: 2, name: "Editor", line: "All content: questions, study, mocks and social drafts." },
  checker: { level: 2, name: "Content checker", line: "Only the report queue and corrections to questions and study." },
  support: { level: 2, name: "Support", line: "Only learner lookup, support notes and report replies." },
  marketer: { level: 2, name: "Social and marketing", line: "Only the content calendar, campaigns, links and funnel." },
  viewer: { level: 1, name: "Viewer", line: "Reads dashboards and reports. Changes nothing." },
} as const;

export type Role = keyof typeof ROLES;
export const ROLE_IDS = Object.keys(ROLES) as Role[];
export const isRole = (v: unknown): v is Role => typeof v === "string" && Object.prototype.hasOwnProperty.call(ROLES, v);

export type Permission =
  | "insights.view"      // overview numbers
  | "funnel.view"        // funnel by source
  | "links.use"          // tagged link builder
  | "study.all"          // read every study chapter (content review)
  | "staff.view"         // see the staff list
  | "staff.manage"       // add, change, remove staff (only below your own level)
  | "audit.view"         // read the audit log
  | "audit.view_own"     // read your own entries
  | "learners.view"      // search learners and open a profile (Viewer: usernames only)
  | "learners.email"     // see learner email addresses and names
  | "learners.note"      // write support notes
  | "learners.credits"   // add AI credits, move the paper lock (Admin: a daily cap)
  | "learners.plan"      // grant, extend or revoke a plan (Admin: asks the Owner)
  | "learners.ban"       // block or unblock sign-in (Admin: asks the Owner)
  | "approvals.view"     // see requests (your own; Owner: all)
  | "approvals.decide"   // approve or reject (see canDecide)
  | "reports.view"       // the report queue
  | "reports.triage"     // accept, reject and close reports
  | "content.view"       // look up questions with their answer keys
  | "content.key"        // change an answer key (Editor, Content checker: asks an Admin)
  | "content.publish"    // retire or restore a Forge question
  | "money.view"         // orders, coupons, plans ending
  | "money.check"        // ask the payment company about an unfinished order
  | "coupons.create"     // make a coupon (Admin: asks the Owner)
  | "coupons.manage"     // pause or resume a coupon
  | "growth.view"        // announcements, campaign links, social calendar, referrals
  | "campaigns.edit"     // save and delete campaign links
  | "announce.draft"     // write an announcement
  | "announce.publish"   // put it in front of learners, or take it down
  | "ops.view"           // switches, jobs, health, errors
  | "ops.jobs"           // run a background job now
  | "ops.switch";        // turn a feature off or on (payments: Admin asks the Owner)

const GRANTS: Record<Permission, Role[]> = {
  "insights.view": ["owner", "admin", "viewer"],
  "funnel.view": ["owner", "admin", "editor", "marketer", "viewer"],
  "links.use": ["owner", "admin", "editor", "marketer"],
  "study.all": ["owner", "admin", "editor", "checker"],
  "staff.view": ["owner", "admin"],
  "staff.manage": ["owner", "admin"],
  "audit.view": ["owner", "admin"],
  "audit.view_own": ["owner", "admin", "editor", "checker", "support", "marketer"],
  "learners.view": ["owner", "admin", "support", "viewer"],
  "learners.email": ["owner", "admin"],
  "learners.note": ["owner", "admin", "support"],
  "learners.credits": ["owner", "admin"],
  "learners.plan": ["owner", "admin"],
  "learners.ban": ["owner", "admin"],
  "approvals.view": ["owner", "admin", "editor", "checker"],
  "approvals.decide": ["owner", "admin"],
  "reports.view": ["owner", "admin", "editor", "checker", "support", "viewer"],
  "reports.triage": ["owner", "admin", "editor", "checker", "support"],
  "content.view": ["owner", "admin", "editor", "checker", "viewer"],
  "content.key": ["owner", "admin", "editor", "checker"],
  "content.publish": ["owner", "admin", "editor"],
  "money.view": ["owner", "admin"],
  "money.check": ["owner", "admin"],
  "coupons.create": ["owner", "admin"],
  "coupons.manage": ["owner"],
  "growth.view": ["owner", "admin", "editor", "marketer", "viewer"],
  "campaigns.edit": ["owner", "admin", "editor", "marketer"],
  "announce.draft": ["owner", "admin", "editor", "marketer"],
  "announce.publish": ["owner", "admin"],
  "ops.view": ["owner", "admin", "viewer"],
  "ops.jobs": ["owner", "admin"],
  "ops.switch": ["owner", "admin"],
};

export const can = (role: Role, p: Permission) => GRANTS[p].includes(role);
export const permissionsOf = (role: Role) => (Object.keys(GRANTS) as Permission[]).filter((p) => can(role, p));

/** Learner actions are approved by the Owner only; content changes by the Owner or an Admin. */
export const canDecide = (role: Role, action: string) => can(role, "approvals.decide") && (role === "owner" || action.startsWith("content."));

/** Owner gives any role; an Admin gives only levels below Admin; nobody else gives any. */
export const assignableRoles = (actor: Role): Role[] =>
  !can(actor, "staff.manage") ? [] : ROLE_IDS.filter((r) => actor === "owner" || ROLES[r].level < ROLES[actor].level);

/** May `actor` change or remove `target`? Never yourself; never someone at your level or above (Owners may act on other Owners). */
export const canManage = (actor: { id: string; role: Role }, target: { id: string; role: Role }) =>
  actor.id !== target.id && can(actor.role, "staff.manage") && (actor.role === "owner" || ROLES[target.role].level < ROLES[actor.role].level);

/** A staff member sees the email of staff below their own level (and their own). The Owner sees all. */
export const canSeeEmail = (viewer: { id: string; role: Role }, target: { id: string; role: Role }) =>
  viewer.role === "owner" || viewer.id === target.id || (viewer.role !== "viewer" && ROLES[target.role].level < ROLES[viewer.role].level);

/** Owner and Admin must confirm changes with their authenticator code. */
export const needsSecondFactor = (role: Role) => ROLES[role].level >= 3;
