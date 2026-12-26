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
  | "audit.view_own";    // read your own entries

const GRANTS: Record<Permission, Role[]> = {
  "insights.view": ["owner", "admin", "viewer"],
  "funnel.view": ["owner", "admin", "editor", "marketer", "viewer"],
  "links.use": ["owner", "admin", "editor", "marketer"],
  "study.all": ["owner", "admin", "editor", "checker"],
  "staff.view": ["owner", "admin"],
  "staff.manage": ["owner", "admin"],
  "audit.view": ["owner", "admin"],
  "audit.view_own": ["owner", "admin", "editor", "checker", "support", "marketer"],
};

export const can = (role: Role, p: Permission) => GRANTS[p].includes(role);
export const permissionsOf = (role: Role) => (Object.keys(GRANTS) as Permission[]).filter((p) => can(role, p));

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
