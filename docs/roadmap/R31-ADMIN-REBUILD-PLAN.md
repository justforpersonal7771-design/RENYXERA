# R31: Admin rebuild, plan v2 for approval (26 Dec 2026)

[← Docs index](../README.md) · builds on [R10 Admin spec](R10-ADMIN-SPEC.md) · [Progress and pending](../PROGRESS-AND-PENDING-2026-12-24.md)

Status: **phases 1 to 8 are built (26 Dec 2026)**, with the gaps listed below. The owner has run `0075_admin_roles.sql`; `0076_admin_learners.sql` adds support notes. Differences from this plan in phase 1:
- What each role may do is kept in code (`lib/admin/roles.ts`, tested by `scripts/check-admin-roles.ts`), not in database tables; who holds a role is in the database. This keeps rights under code review.
- The approvals table is created by 0075, but the inbox arrives in phase 2 with the first action that needs approval (none of the phase 1 actions do).
- The admin command palette is not built yet.
- Admins see learner emails (assumed from "continue"; say if not).

Differences in phase 2:
- The daily cap (20 credit top-ups and paper moves per Admin, IST day) is counted from the append-only audit log, so there is no `admin_credit_grants` table. Two clicks at the same instant could pass by one.
- "Delete a learner's data" is not built. Viewers do not see support notes or payments.
- Not built yet from section 7: the Devices tab and "view as learner".

Differences in phase 3:
- No migration was needed.
- The console changes answer keys and Forge status only. Question wording, figures and study text live in the repo, so those reports are marked Accepted and fixed in code. Study "publish" and chapter comments are not built.
- A key change does not re-mark past tests or rewrite the written solution.

Differences in phase 4:
- No nightly job or rollup tables: at the current size the numbers are computed live (`0077_admin_insights.sql`). Add rollups when a view takes more than a second or two.
- Not built: session length, streak spread, time per question (not recorded well), content-quality ages, platform health meters (phase 7), branch and tier filters, CSV export.

Differences in phases 5 to 8 (`0079_admin_operations.sql`):
- Refunds are not in the console (owner: later).
- Not built: community moderation (Battles reports, leaderboard bans), view as learner, data-request tracker, staff sessions, saved views, density toggle, scheduled CSV reports, suspicious-activity checks.
- Sign-ups cannot be switched off and there is no maintenance page; an announcement bar covers notices.
- Jobs that run on GitHub Actions (backup, Telegram channel posts, Instagram) are not run from the console; the Social posting switch pauses the posting ones.
- The social calendar is the copy from the last deploy and is edited in `content/calendar.json`.
- Draft announcements are published by an Owner or Admin on the Growth screen, not through the Approvals inbox.

Before this rebuild the admin was "admin-lite": one page (`app/(dashboard)/admin/page.tsx`, 149 lines), one API (`/api/admin/overview`), a yes/no gate (`public.admin_users`, checked in `lib/server/admin.ts`). There are no roles, no audit trail, no way to act on anything. R10 already specifies the modules. This plan keeps R10's modules and adds what R10 lacks: the design language, the role model with a permission matrix, how admins reach it (More menu), and a build order that gives something usable after every phase.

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
| **Least privilege, few roles** | Too few roles breaks least privilege; too many ("role explosion") is unmaintainable | Four main roles plus three narrow helper roles (section 4) |
| **Audit everything that matters** | Log every significant action, and someone must read the log | Append-only audit log, a weekly digest to the owner, alert on any role or money change |
| **Segregation of duties** | RBAC plus approvals for sensitive actions | A short list of critical actions needs approval from someone higher (section 4.3) |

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

Seven roles in four levels. A person holds one role. Roles and their rights are stored in the database, so adding a helper or changing a right never needs a deploy.

| Level | Role | In one line | Who can give this role |
|---|---|---|---|
| 4 | **Owner** | Complete control: money, plans, roles, kill switches, audit log | Owner |
| 3 | **Admin** | Runs the product: learners, support, content, community, switches | Owner |
| 2 | **Editor** | All content: questions, study, mocks prep, social drafts | Owner, Admin |
| 2 | **Content checker** (helper) | Only the report queue, question and study corrections | Owner, Admin |
| 2 | **Support** (helper) | Only learner lookup, support notes and the report replies | Owner, Admin |
| 2 | **Social and marketing** (helper) | Only the content calendar, campaigns, tagged links, funnel | Owner, Admin |
| 1 | **Viewer** | Reads dashboards and reports, changes nothing | Owner, Admin |

Rules of the hierarchy:
- The Owner can give any role to anyone. An Admin can give, change or remove only level 1 and 2 roles.
- Nobody can change their own role. Nobody can act on a person at their level or above. The last Owner cannot be removed.
- **Email visibility:** a staff member sees the email of staff in levels **below** their own only. Viewers see no emails. Owner sees every email.
- **Learner emails:** Owner and Admin see them; everyone else sees usernames only. *(My reading of your answer: tell me if Admin should not see learner emails.)*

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

Helper roles in this matrix: **Content checker** has the Editor's rights in the Question reports, Question bank and Study rows only. **Support** has the Admin's rights in Learners (search, profile, notes) and reports, with no credits, plans or bans. **Social and marketing** has the Editor's rights in the Social and Marketing rows only. Admin may also *request* the Owner-only actions in 4.3.

Rules around the matrix:
- **Least privilege:** a new staff member starts as Viewer or Editor and is promoted on purpose.
- **Last-owner guard:** the last Owner cannot be removed or demoted, and nobody can change their own role.
- **Caps for Admin:** at most 20 AI credit top-ups a day, each with a reason; going over becomes an approval request.
- **Reason box** on every ◐ action; it is saved with the audit entry.
- **Fresh sign-in** (re-enter password or magic link within 10 minutes) before any ◐ action.
- **Quarterly review:** a screen lists staff, role and last active, with a "still needed?" button, so access does not pile up.
- Roles are plain-words cards in the UI, each with a "what this role can do" preview, rather than a 30-column checkbox grid.

### 4.3 Approval by a higher level (only for critical actions)

Everything else happens at once. Only these wait for approval:

| Action | Who can ask | Who approves |
|---|---|---|
| Grant, extend or revoke a paid plan by hand | Admin | Owner |
| Ban a learner or delete a learner's data | Admin | Owner |
| Create or raise a coupon | Admin | Owner |
| Turn off sign-ups or payments, or start maintenance mode | Admin | Owner |
| Change the answer key of a live question | Editor, Content checker | Admin or Owner |
| Send an announcement or message to all learners | Editor, Social | Admin or Owner |
| Export a list that contains learner emails | Admin | Owner |
| Refunds (when added later) | Admin | Owner |

How it works:
1. The person presses the action, writes a reason, and it becomes a **request** showing exactly what will change (before and after).
2. The approver gets it in an **Approvals** inbox and a Telegram alert from the existing bot, with no learner details in the message.
3. Approve or reject, with a note. Nobody can approve their own request.
4. Approval runs the action once, after checking again that nothing changed meanwhile. An unanswered request expires after 48 hours.
5. The request, the decision and the result all go to the audit log.

The Owner has nobody above, so the Owner's own critical actions need two-factor, a reason and typing the action name to confirm.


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

**Live, not sample data.** Every number comes from the real database. "Today", queue sizes and errors refresh on their own every 60 seconds, each card shows "as of HH:MM IST", and a card with no data says so instead of showing zero.

**Added for the guest limit:** guests who reached 30 minutes, how many of them signed up, time from first visit to sign-up, sign-ups by branch, and accounts that still have not finished setup.

## 7. Screens (first versions)

- **Home (Owner)**: KPI strip (Revenue 30 d, New learners, DAU, Activation, Open reports, AI p95 latency), "Needs you" list (refund requests, reports older than 3 days, failing jobs, plans expiring), one growth line chart, one health strip.
- **Learner profile**: header (username, plan, branch, last seen), tabs: Activity, Tests, Plan and payments, Devices, Notes, Actions. Actions are buttons with the reason dialog.
- **Reports queue**: split view, list on the left (filters: source Question or Study, reason, age), right shows the content with the reported place, reporter note, and buttons Accept (opens the correction), Reject, Duplicate. Study reports carry `study:<chapter>.<topic>` so they open at the right topic.
- **Content calendar**: week view, status chips, approve in one click.
- **Staff and roles**: role cards, add by email (invites by magic link, never shown in chat or docs), last active, "still needed?" review.
- **Audit log**: filter by person, area, date; row opens before/after.

## 7b. More features

**Must have**
- Approvals inbox (4.3) and a "Needs you" list on Home.
- Global search across learners, questions, orders and reports.
- **View as learner**, read-only, with a reason, logged, and a visible banner while on.
- Announcements: banner or in-app message, by branch and plan, with a schedule and an end time.
- Feature switches, to turn a feature off without a deploy.
- Data requests tracker: export or delete my data, with due dates (DPDP).
- Alerts to the Owner: error spike, AI failures, free-tier meter above 80%, new staff, any role change.
- Staff sessions: see who is signed in and end a session at once.
- Error log view: the latest app errors by page, so a "this page did not load" report can be traced.
- Undo for reversible actions, and a preview ("this changes 42 rows") before any bulk action.

**Nice to have**
- Daily summary to the Owner on Telegram: sign-ups, active learners, revenue, open reports.
- Suspicious activity: many accounts on one device, unusual answer-fetch volume.
- Saved views and scheduled CSV reports.
- Learner timeline: everything one learner did, in order.
- Content freshness board: chapters and questions not reviewed for a long time.
- Release log: what changed in each deploy, next to the error chart.

## 8. Security design

- Gate order on every page and API: signed in → in `admin_users` → role has the permission → (for ◐ actions) fresh sign-in within 10 minutes and a reason.
- Cloudflare Access is skipped while the app is on `workers.dev`; revisit with a custom domain. Turnstile on sign-in is already in place.
- **Two-factor is required** for Owner and Admin (Supabase TOTP), from phase 1.
- Rate limits per staff member; session length 12 hours; sign-in alerts to the Owner.
- Audit log is append-only: inserts only through a security-definer function, no update or delete for any role. Weekly digest to the Owner.
- Service-role key never reaches the browser; admin API runs on the server only; the existing CI check "no service-role key in the bundle" must keep passing.
- Privacy: emails follow the visibility rules in section 4; exports mask email unless approved. Support notes never contain passwords or card data.
- The admin email you gave is never written into any file; the grant SQL keeps the placeholder.

## 9. Data model (each a migration the owner runs, one per phase)

- Phase 1: `admin_roles` and `admin_role_permissions` (seven seeded roles with their levels), `admin_approvals`; `admin_users` gets `role`, `added_by`, `added_at`, `last_active_at`; `admin_audit_log` (append-only); `app_settings` (switches, banners).
- Phase 2: `admin_notes`, `admin_credit_grants` (cap tracking), views for learner search.
- Phase 3: `admin_daily_metrics`, `admin_cohorts` and the nightly job.
- Later: `campaigns`, `social_posts`.
- The current `admin_users` rows (the owner's) become role `owner` in the same migration, so nothing breaks.

## 10. Build order (each phase ends with something usable)

1. **Foundation** (2 sessions): seven roles and migration, permission helper `can(person, permission, target)`, two-factor, `/api/admin/me`, More-menu Admin item, new `/admin` shell (left rail, command palette, role-aware Home), audit log, Staff and roles screen, Approvals inbox. *Owner: run migration 1.*
2. **Learners and support** (1 session): search, profile, notes, plan grant/extend/revoke with reason, AI credits with cap. *Owner: migration 2.*
3. **Reports and content** (1 session): reports queue (questions and Study), correction flow, Forge review, Study status.
4. **Insights** (2 sessions): rollups and the nightly job, Growth/Engagement/Retention/Outcomes/Revenue/AI views. *Owner: migration 3.*
5. **Money** (1 session): orders, coupons, reconciliation, failed payments, plan expiries. Refunds come later.
6. **Growth and social** (1–2 sessions): campaigns, content calendar, approvals, Telegram and Instagram controls.
7. **Operations** (1 session): automations with Run now (GitHub token secret), kill switches, health and free-tier meters, security view.
8. **Governance polish**: quarterly access review, exports, the nice-to-have features.

Each phase: build, check on desktop and phone in light and dark, run the build and smoke test, push, log in `ISSUES-LOG.md`.

## 11. The owner's answers (26 Dec 2026)

| Question | Answer |
|---|---|
| Roles | The four roles, plus helper roles; Owner assigns any, Admin assigns the levels below |
| Two-factor | Yes |
| Refunds from the console | Later |
| Admin cap of 20 AI top-ups a day | Agreed |
| Who sees emails | Each level sees the levels below; Viewers see none; Owner sees all |
| First insights (funnel, learning outcomes, AI latency) | Yes, real and live, and more |
| Cloudflare Access | My choice: skipped for now |
| Approval layer | Yes, for a few critical actions only |

Still to confirm: whether **Admin** may see learner emails (planned: yes).
