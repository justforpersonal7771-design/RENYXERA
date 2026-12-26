# R31: Admin rebuild, plan for approval (26 Dec 2026)

[← Docs index](../README.md) · builds on [R10 Admin spec](R10-ADMIN-SPEC.md) · [Progress and pending](../PROGRESS-AND-PENDING-2026-12-24.md)

Status: **plan only. Nothing here is built. Waiting for the owner's yes and answers to section 11.**

Today's admin is "admin-lite": one page (`app/(dashboard)/admin/page.tsx`, 149 lines), one API (`/api/admin/overview`), a yes/no gate (`public.admin_users`, checked in `lib/server/admin.ts`). There are no roles, no audit trail, no way to act on anything. R10 already specifies the modules. This plan keeps R10's modules and adds what R10 lacks: the design language, the role model with a permission matrix, how admins reach it (More menu), and a build order that gives something usable after every phase.

## 1. What good admin dashboards look like now (research)

Sources: [SaaS UI design trends 2026](https://saasui.design/blog/7-saas-ui-design-trends-2026), [SaaS permissions and roles UX patterns](https://saasui.design/blog/saas-permissions-roles-ux-patterns), [Admin dashboard design: principles and layouts](https://adminlte.io/blog/admin-dashboard-design/), [SaaS dashboard design examples 2026](https://925studios.co/blog/saas-dashboard-design-examples-2026), [Anatomy of a high-performance dashboard](https://www.saasframe.io/blog/the-anatomy-of-high-performance-saas-dashboard-design-2026-trends-patterns), [RBAC best practices (WorkOS)](https://workos.com/blog/rbac-best-practices), [10 admin panel best practices](https://backpackforlaravel.com/articles/basics/admin-panel-best-practices). Mostly vendor writing, so I used only the points that several sources agree on and that fit a one-person, zero-budget team.

| Pattern | What the research says | What we do |
|---|---|---|
| **Role-aware home** | Dashboards now show each role what it needs, not one page for all | Each role lands on its own home (Owner: money and health; Editor: queues; Support: learner lookup) |
| **One number per card, then drill down** | Stripe and Vercel style single-metric focus; Linear and Notion progressive disclosure | KPI strip of 6 big numbers with a tiny trend; click opens the detail view |
| **Chart restraint** | Few charts, labelled directly, no decoration | Line for trends, bar for splits, tables for everything else; no 3D, no pie with more than 4 slices |
| **Command palette** | Fastest way around an internal tool | `Ctrl/Cmd+K`: jump to a learner by username, open a queue, run a safe action |
| **Tables that work** | Filter, sort, saved views, bulk actions, sticky header, density toggle | One shared table component used everywhere |
| **Permission UX** | A matrix nobody can read gives false control; warn before removing your own access or the last owner; show why something is disabled | Plain-words role cards, a "what can this role do" preview, last-owner guard, disabled buttons explain themselves |
| **Least privilege, few roles** | Too few roles breaks least privilege; too many ("role explosion") is unmaintainable | Three roles plus one optional read-only role (section 4) |
| **Audit everything that matters** | Log every significant action, and someone must read the log | Append-only audit log, a weekly digest to the owner, alert on any role or money change |
| **Segregation of duties** | RBAC plus approvals for sensitive actions | Refunds, plan grants above a limit and role changes need Owner, with a reason; optional second approver later |

## 2. Principles for this build

1. **Same app, same repo, `/admin`** (R10 decision stays). Admin code lives only in `app/(admin)/` and `lib/admin/`, loaded per route, so students download none of it.
2. **Invisible to everyone else.** Non-admins get a plain 404 on every admin page and API. The More menu entry exists only after the server says the signed-in person is staff.
3. **The server decides, the screen only hides.** Every API checks the permission again. Hiding a button is a courtesy, never the control.
4. **Every write is audited**: who, when, what changed (before and after), and a reason for money or access actions.
5. **Look = the app's Swiss Poster + Forest**, denser: 13 px body, 32 px rows, square corners, 2px ink rules, mono labels, tabular numbers, light and dark, desktop first with a usable phone layout (the owner will check on a phone). App fonts only.
6. **All times IST. DB changes are owner-run.** No admin screen runs SQL. Zero budget: everything on current free tiers.
7. **Fast.** Queries hit indexed tables or pre-aggregated rollups; heavy reports are computed nightly, never on page open.

## 3. How an admin reaches it

- A small API `GET /api/admin/me` returns `{ role, permissions[] }` for staff and a plain 404 for everyone else. It is called once per session after sign-in (cached in memory and session storage, 10 minutes).
- If staff: the **More menu** (the bottom bar's More sheet on phones, the account/More menu on desktop) shows an **Admin** item with a small shield icon, as the last group item, never in the main tabs. The top bar user menu gets the same link on desktop.
- Everyone else sees nothing: no menu item, no route hints, `noindex`, no mention in the sitemap.
- Opening `/admin` asks for a fresh sign-in when the last sign-in is older than 12 hours; money actions ask again (section 8).

## 4. Roles and rights

Three working roles, from limited to complete, plus one optional read-only role. One person can hold one role. Roles are stored in the database, not in code, so adding a helper never needs a deploy.

| Role | Who it is for | In one line |
|---|---|---|
| **Viewer** (optional) | A mentor, a partner, an advisor who should see numbers | Look at dashboards and reports. Cannot change anything. Learner emails and names are masked. |
| **Editor** | A content helper: question checker, study writer, social poster | Works the content queues and the content calendar. No learner data, no money. |
| **Admin** | A trusted operator: support and community | Everything an Editor does, plus learners, support, community and switches. No money, no roles. |
| **Owner** | You | Complete control, including money, plans, roles, kill switches and the audit log. Only role that can create or remove other staff. |

### Permission matrix (✓ allowed, 👁 read only, · none, ◐ needs a reason and is logged)

| Area | Viewer | Editor | Admin | Owner |
|---|---|---|---|---|
| **Overview dashboard** (sign-ups, activity, retention, funnel) | 👁 | 👁 (content numbers only) | 👁 | 👁 |
| **Revenue, orders, refunds, MRR** | 👁 totals only | · | 👁 | ✓ refunds ◐ |
| **Learners**: search and profile | 👁 masked | · | 👁 | ✓ |
| Learner: add support note | · | · | ✓ | ✓ |
| Learner: grant, extend, revoke a plan | · | · | · | ◐ |
| Learner: add AI bonus credits, reset branch lock | · | · | ◐ up to a daily cap | ◐ |
| Learner: ban, delete account data (DPDP request) | · | · | · | ◐ |
| **Question reports queue** (the new Study reports too) | 👁 | ✓ triage and correct | ✓ | ✓ |
| **Question bank and Forge**: review, approve, retire, edit | 👁 | ✓ (second-person approve for edits to live questions) | ✓ | ✓ |
| **Study materials**: chapter status, comments, publish | 👁 | ✓ | ✓ | ✓ |
| **Mocks**: calendar, publish results, re-rank | 👁 | · | ✓ | ✓ |
| **Marketing**: campaigns, tagged links, funnel by source | 👁 | ✓ links and calendar | ✓ | ✓ |
| **Social**: content calendar, approve, post now, pause | 👁 | ✓ draft and edit | ✓ approve and post | ✓ |
| **Coupons**: create, pause | · | · | · | ✓ ◐ |
| **Community**: Battles reports, friends abuse, leaderboard bans | · | · | ✓ | ✓ |
| **Announcements and banners** | · | draft | ✓ publish | ✓ |
| **Automations**: job list, run now | 👁 | · | ✓ run content jobs | ✓ all |
| **Kill switches** (AI, Battles, sign-ups, payments, maintenance) | 👁 | · | ✓ non-money switches | ✓ all ◐ |
| **AI and platform health**, free-tier meters | 👁 | · | 👁 | ✓ |
| **Security**: CSP reports, failed sign-ins, secrets reminders | · | · | 👁 | ✓ |
| **Audit log** | · | own actions | all, read only | all, export |
| **Staff and roles** | · | · | 👁 list | ✓ create, change, remove (last-owner guard) |
| **Settings** (site text versions, legal, branches) | · | · | · | ✓ |

Rules around the matrix:
- **Least privilege:** a new staff member starts as Viewer or Editor and is promoted on purpose.
- **Last-owner guard:** the last Owner cannot be removed or demoted, and nobody can change their own role.
- **Caps for Admin:** e.g. at most 20 AI credit top-ups a day, each with a reason; going over needs the Owner.
- **Reason box** on every ◐ action; it is saved with the audit entry.
- **Fresh sign-in** (re-enter password or magic link within 10 minutes) before any ◐ action.
- **Quarterly review:** a screen lists staff, role and last active, with a "still needed?" button, so access does not pile up.
- Roles are plain-words cards in the UI, each with a "what this role can do" preview, rather than a 30-column checkbox grid.

## 5. Information architecture

Left rail on desktop, bottom sheet of the same groups on phones. Only groups the role may open are shown.

1. **Home** (role-aware)
2. **Insights**: Growth, Engagement, Learning outcomes, Funnel and sources, Revenue
3. **Learners**: Search, Profile, Support notes, Plans and credits
4. **Content**: Reports queue, Question bank, Forge, Study, Mocks, PYQ pipeline
5. **Growth**: Campaigns and tagged links, Social calendar, Referrals, Coupons, Announcements
6. **Community**: Battles, Friends, Leaderboard, Moderation
7. **Operations**: Automations, Kill switches, AI usage, Health and free-tier meters, Security
8. **Governance** (Owner): Staff and roles, Audit log, Settings

Global: top search/command palette, date range (IST) with presets, branch filter (CS, DA, EC, ...), tier filter, export CSV on every table, density toggle, "saved views".

## 6. The insights and analytics (what "real, mature" means)

Each metric has one definition, written next to it ("DAU = signed-in people with at least one question answered or test started that IST day").

**Growth**: visitors, sign-ups, activation (first test within 24 h), by source/medium/campaign (the existing funnel), by branch, by device.
**Engagement**: DAU, WAU, MAU, stickiness (DAU/MAU), session length, questions per active day, streak distribution, feature usage (Test Centre, Study, Mentor, Tutor, Battles, Planner).
**Retention**: D1/D7/D30 cohort table (heat-map), resurrection, churn of paid members, "at risk" list (inactive 7 days with a paid plan).
**Learning outcomes** (our edge): accuracy by subject and topic across all learners, hardest 20 questions, most-missed topics, mock participation and score spread, time per question, Study chapter completion, share of people improving week to week.
**Revenue**: orders, conversion by plan, ARPU, MRR estimate, refunds, failed payments, coupon impact, plan expiries in 7/30 days, season-pass spikes around mocks.
**AI**: requests per day per tier, latency (this directly answers "Mentor is slow"), error and fallback rate, cost-to-quota meters.
**Content quality**: open reports by age, accepted rate, repeat-report questions (probable wrong key), Forge approval rate, questions with unusual accuracy (too easy or probably wrong).
**Health**: deploy version, error rate, Cloudflare 1102 count, Supabase size and egress against free limits, GitHub Actions minutes, last backup, job success rate.

Computation: nightly rollup tables (`admin_daily_metrics`, `admin_cohorts`) built by one scheduled job; the dashboard reads the rollups, so opening it is instant and never loads the main database. Live numbers (today, queue sizes) come from small indexed queries.

## 7. Screens (first versions)

- **Home (Owner)**: KPI strip (Revenue 30 d, New learners, DAU, Activation, Open reports, AI p95 latency), "Needs you" list (refund requests, reports older than 3 days, failing jobs, plans expiring), one growth line chart, one health strip.
- **Learner profile**: header (username, plan, branch, last seen), tabs: Activity, Tests, Plan and payments, Devices, Notes, Actions. Actions are buttons with the reason dialog.
- **Reports queue**: split view, list on the left (filters: source Question or Study, reason, age), right shows the content with the reported place, reporter note, and buttons Accept (opens the correction), Reject, Duplicate. Study reports carry `study:<chapter>.<topic>` so they open at the right topic.
- **Content calendar**: week view, status chips, approve in one click.
- **Staff and roles**: role cards, add by email (invites by magic link, never shown in chat or docs), last active, "still needed?" review.
- **Audit log**: filter by person, area, date; row opens before/after.

## 8. Security design

- Gate order on every page and API: signed in → in `admin_users` → role has the permission → (for ◐ actions) fresh sign-in within 10 minutes and a reason.
- Optional second wall: Cloudflare Access (free for few people), only if it works on the `workers.dev` address; Turnstile on the admin sign-in is already in place.
- Optional two-factor for Owner and Admin (Supabase TOTP) before money and role changes. Recommended.
- Rate limits per staff member; session length 12 hours; sign-in alerts to the Owner.
- Audit log is append-only: inserts only through a security-definer function, no update or delete for any role. Weekly digest to the Owner.
- Service-role key never reaches the browser; admin API runs on the server only; the existing CI check "no service-role key in the bundle" must keep passing.
- Privacy: Viewer sees masked learner data; exports mask email unless Owner. Support notes never contain passwords or card data.
- The admin email you gave is never written into any file; the grant SQL keeps the placeholder.

## 9. Data model (each a migration the owner runs, one per phase)

- Phase 1: `admin_users` gets `role text check in ('viewer','editor','admin','owner')`, `added_by`, `added_at`, `last_active_at`; `admin_audit_log` (append-only); `app_settings` (switches, banners).
- Phase 2: `admin_notes`, `admin_credit_grants` (cap tracking), views for learner search.
- Phase 3: `admin_daily_metrics`, `admin_cohorts` and the nightly job.
- Later: `campaigns`, `social_posts`, `approvals` (second-person approval).
- The current `admin_users` rows (the owner's) become role `owner` in the same migration, so nothing breaks.

## 10. Build order (each phase ends with something usable)

1. **Foundation** (1 session): roles column and migration, permission helper `can(role, permission)`, `/api/admin/me`, More-menu Admin item, new `/admin` shell (left rail, command palette, role-aware Home), audit log writer, Staff and roles screen. *Owner: run migration 1.*
2. **Learners and support** (1 session): search, profile, notes, plan grant/extend/revoke with reason, AI credits with cap. *Owner: migration 2.*
3. **Reports and content** (1 session): reports queue (questions and Study), correction flow, Forge review, Study status.
4. **Insights** (2 sessions): rollups and the nightly job, Growth/Engagement/Retention/Outcomes/Revenue/AI views. *Owner: migration 3.*
5. **Money** (1 session): orders, refunds, coupons, reconciliation, failed payments, plan expiries.
6. **Growth and social** (1–2 sessions): campaigns, content calendar, approvals, Telegram and Instagram controls.
7. **Operations** (1 session): automations with Run now (GitHub token secret), kill switches, health and free-tier meters, security view.
8. **Governance polish**: quarterly access review, second-approver option, exports.

Each phase: build, check on desktop and phone in light and dark, run the build and smoke test, push, log in `ISSUES-LOG.md`.

## 11. Questions for the owner (answer these and I start phase 1)

1. **Roles**: are four roles (Viewer, Editor, Admin, Owner) right, or do you want only three (drop Viewer)?
2. **Helpers**: do you plan to add other people soon, and what would each do (content checking, support, social)? This decides how much of Editor and Admin to build first.
3. **Two-factor** for Owner and Admin before money and role changes: yes (recommended) or later?
4. **Refunds** from the console (calls Razorpay through the existing refund script logic): yes now, or view-only until live payments are on?
5. **Admin caps**: is 20 AI top-ups a day per Admin a good limit?
6. **Privacy**: should Viewer and Editor see learner usernames only (recommended), never emails?
7. **First insights to build**: which three matter most to you right now (suggested: Funnel by source, Learning outcomes by topic, AI latency)?
8. **Cloudflare Access** wall in front of `/admin`: try it, or skip while on workers.dev?
