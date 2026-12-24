# RENYXERA: progress and pending work, 24 Dec 2026 (updated later the same day)

Built from `checklist.md` (about 340 ticked, 319 open), `docs/open-work/` (open items, owner tasks, decisions), the roadmap files R09 to R29, the study, forge and growth docs, and this week's work. Open items are grouped by area, and each group says who must act: **(you)**, **(me)** or **(both)**. Detail for any line is in `checklist.md` and `ISSUES-LOG.md` (last entry L-195).

Marks: 🔒 waits on a decision, ⏸ on hold by you, 🟡 costs money so waits for revenue.

---

## 0. Summary

| Area | State |
|---|---|
| Release track A to E | A mostly done, B first pass done, C in progress, D and E not started (section 1) |
| Reels | 18 rendered in `reels/ALL-REELS/`, waiting for you to post (section 8) |
| Study books | 14 deep-pass docs written; OS, COA, Databases, P&DS books live; Networks next; paused 3 Dec for reels (section 5) |
| Forge | CS 329 of 800 live; other branches on hold (section 6) |
| Admin console | ⏸ on hold until the non-negotiables are done; admin-lite exists; admin account chosen, SQL template ready for you to run (section 7) |
| Mobile, Android and stores | The installed web app is the phone app today; install prompt, iPhone card, web push, Play Store and Microsoft Store are open (section 4b) |
| Looks (Design Studio) | Six per-screen looks planned, none signed off (section 4c) |
| Security, privacy | Headers and RLS done; 2FA, CSP enforce, DPDP records open (section 9) |

## Status by group (counted from the boxes below)

| Section | Group | Done | Open |
|---|---|---|---|
| 1 | Release track | 5 | 25 |
| 2 | Owner-only actions | 0 | 19 |
| 3 | Revenue and trust: the non-negotiable set | 0 | 11 |
| 4 | Product features | 1 | 11 |
| 4b | Mobile, Android and stores | 2 | 23 |
| 4c | Design Studio looks and design system | 0 | 5 |
| 4d | Community, trust and business ideas awaiting your pick | 0 | 3 |
| 5 | Study materials and books | 1 | 8 |
| 6 | Forge and the question bank | 1 | 6 |
| 7 | Admin console | 2 | 4 |
| 8 | Marketing and growth | 0 | 8 |
| 9 | Security and privacy | 1 | 4 |
| 10 | Performance toolkit | 1 | 1 |
| 11 | Bugs and tech debt | 0 | 3 |
| 12 | Later: waiting on revenue or a trigger | 0 | 0 |

**Decisions already made (do not re-ask):** Forge F2 to F6 (Free does not see Forge Mock solutions, one teaser per channel, CS weekly and others fortnightly, order CS then EC EE ME CE DA, keep the name); Study S1 subject packs Rs 99 to 149 plus bundles, S3, S5, S6, S7; study materials no refunds; share cards show profile details only; GST and licences later; Battles seasons, badges and speed scoring approved; keep the original logo and the current wordmark; keep "Continue as guest"; plan names Start, Rank, Topper; unslop scope is this app only.

---

## 1. Release track (the fixed order: A, then B, C, D, E)

### A. Finish the redesign (me)
- [x] A1 Interview, A2 Review, A3 Study reading and Profile phone layout, A4 AI desk body, A6 Test Centre, A7 Tools.
- [ ] A4 left: Mentor chat check.
- [ ] A5 Planner: To-do panel and Focus target in dark mode.
- [ ] Remaining rounded or pastel pieces: custom dropdown, Downloads lock panel, History tooltip, Mentor New chat, Interview older sections, Mocks, Admin, exam hall.
- [ ] Look at the referral share card and the result card in the browser.
- [ ] Sweep for pale fills in dark mode and any purple; check the dark Home footer.
- [ ] Avatar foil mats with a real Rank or Topper account; plans window on mobile.
- [ ] Study packs screen was not re-looked.

### B. Rate every screen (me)
- [x] First pass (18 Dec) and 18 screens measured one at a time (23 Dec): `docs/reports/SCREEN-REPORT-2026-12-23.md`, findings F-1 to F-12.
- [ ] Rate the screens not yet seen, on layout, type, colour, motion, states, light and dark, desktop and phone.
- [ ] Mentor leaf outline and mobile Admin are unverified.

### C. Performance (me, one item needs you)
- [x] Pop-ups load lazily (L-189), Analytics charts split (L-190), layout shifts fixed (L-172, L-191), returning users get first paint in about 2 s (Home 2.3 s, Study 2.1 s).
- [x] **F-1 syllabus and F-2 `/pyq` folded behind a tap (you said yes, L-198):** syllabus longest task 21.7 s to 5.1 s desktop and 13.1 s to 2.1 s phone; `/pyq` 9.4 s to about 1 s.
- [ ] F-4 study plan tool and study hub: same fold still to do (5 to 6 s). Syllabus desktop is still 5 s: next cut is rendering the unit lists only when opened.
- [ ] F-3 Study chapters 5 to 6.5 s: heading added; slow render still open.
- [ ] Analytics 7.6 s for returning users; profile its data calls.
- [ ] Fresh-device sign-in waits about 7 s behind the setup cover.
- [ ] F-5 AI Tutor list reorder shift 0.17; Battles arena shift to re-measure on the live site.
- [ ] Find the biggest first-load chunks on Home.
- [ ] Unlabelled buttons on the Trees page (F-8); finer tap-size sweep (F-7).
- [x] Tap areas: footer, sample-test link, header icons, syllabus rows (L-193, L-195).

### D. Sign-off (both)
- [ ] (you) Timer to zero: one real run with a short practice test (the test browser cannot drive the clock).
- [ ] (me) Network-drop and second-tab cases are done (L-175); run the full smoke again before the tag.
- [ ] (you) Owner walkthrough of every screen on desktop and phone, light and dark.
- [ ] (me) Tag a stable release after your walkthrough.
- [ ] (you) Real-phone checks: payment, More sheet drag, onboarding Telegram step, aptitude images, Civil practice, Mentor to Tutor switch, Focus target, paid-tier avatars, plans window.
- [ ] (you) Free, Rank and Topper accounts through the Forge and practice-set gates; Battles comparison and rematch screens; the share card fields.

### E. Content (both)
- [ ] (you) GATE 2027 paper code and session (the official schedule is already in; code matches per L-147).
- [ ] (me) Em-dash rewrite finished for lessons and study content (app, lib, server and AI prompts are done).
- [ ] (both) Videos and study materials: sections 5 and 8.

---

## 2. Owner-only actions (you)

### Database
- [ ] Run `supabase/migrations/0067_bank_corrections.sql` once (text fixes, plus 2021_AN_Q17 key C to A).
- [ ] Confirm whether `0054_season_awards.sql` and `0055_mentor_topups.sql` were run; they are still unticked in `OWNER-TASKS.md` (E11, E12). Run 0054 before 0055.
- [ ] Admin account: run `docs/open-work/ADMIN-GRANT.sql` with the email filled in (section 7).

### Accounts and setup
- [ ] 2FA on GitHub, Cloudflare, Supabase, Google, Razorpay, Meta, Telegram (steps from me).
- [ ] Instagram: professional account, Meta app, tester, token, secrets `IG_USER_ID` and `IG_ACCESS_TOKEN`, then `social-check` (`docs/growth/instagram/01-SETUP.md`).
- [ ] Telegram: Premium boosts, six branch folders, BotFather menu and commands, pinned welcome post, link preview refresh.
- [ ] Microsoft Partner Center individual account and app name (R17).
- [ ] Restore drill before 31 Jan 2027 (`docs/engineering/SECURITY-RUNBOOK.md`); Supabase Performance Advisor warnings sent to me (indexes only for real ones).
- [ ] Check `/.well-known/security.txt` opens after deploy.
- [ ] Working tree: confirm deleting `docs/og-*.png` and keeping `docs/*.zip` out of git. Your `fonts/` folder stays uncommitted.

### Decisions still open
- [ ] D6 pick from the 56 feature ideas (`docs/roadmap/FEATURES.md`), or say "none yet".
- [ ] D9 Looks and Mentor choices (R26 section 9, R27 section 4).
- [ ] U1 review the UI/UX overhaul plan (4 decisions, section 10).
- [ ] Chatterbox Hindi voice test (needs your OK).

### Reading and review
- [ ] Forge: read the 12 X-tier items (b011) and about 10 of b010; mark wrong keys.
- [ ] Study lessons accuracy (S4): you spot-check CS lessons.
- [ ] Read `/refunds` and `/privacy` sections 2 and 8, then tick.
- [ ] Watch the ad builds `video/out/ad-vertical.mp4` and `ad-landscape.mp4`; watch the v8 films; upload the film to YouTube and send me the video id.
- [ ] Check the Unlock banner is gone on `/study` for a student who owns every pack; check the live Chapter 10 on your phone.

---

## 3. Revenue and trust: the non-negotiable set (N1 to N11)

- [ ] N1 Real traffic: post the week 1 pack with tagged links (you), read `node scripts/growth-metrics.mjs` weekly (me). 1,200 visitors in 30 days, 0 real paying customers at 6 Nov.
- [ ] N2 First-visit conversion: sample-test button built; measure whether the 7% test rate rises (me).
- [ ] N3 Upgrade moments (R13 A1 to A6): Forge locks, plans page refresh, season-pass campaign, smart upgrade sheet, bundling nudge, post-purchase tour (me). Plans page and tour are partly done.
- [ ] N4 Payment trust: monthly billing report to Telegram; legal review of refund and terms text 🟡. UPI fee and refund test are done.
- [ ] N5 Privacy and consent: DPDP retention and consent records (R16-D3), privacy policy update (D4) (me).
- [ ] N6 Account security: 2FA and key-rotation runbook (you with my steps).
- [ ] N7 Platform security: enforce CSP after a week of traffic, shared rate limits, Turnstile on waitlist, report and contact, webhook replay protection, security.txt, Sentry alerts, restore drill (me).
- [ ] N8 Forge to 800 CS questions (section 6).
- [ ] N9 Study materials Phase 0 (section 5).
- [ ] N10 Single-screen rule leftovers; markdown-table render check (`GATE_CS_2025_AN_Q8`, an unresolved parser bug); exam timer 3 h fallback.
- [ ] N11 Accuracy of what we sell: March 2027 PYQ refresh and official marks-to-rank data (4J).

---

## 4. Product features (me, priority order from 22 Oct)

### Monetisation (R13)
- [ ] B1 study pass, B2 affiliates, B3 sponsorship kit, B4 college licences, B5 formula-sheet packs, C2 monthly billing report; B6 ads 🟡 after a domain.

### Battles and the Arena (R19, R25, R29)
- [x] Friends, presence, invites, points, Elo, leaderboard, live lobby, rematch, seasons and badges (migration 0054).
- [ ] Hints near the end, Telegram share, taster for Battles, look at the comparison and rematch UI.
- [ ] ⏸ R25 Arena rooms and rotating Setter.

### AI Mentor and Tutor (R21, R27)
- [ ] Cloud-synced memory, Telegram weekly check-in, photo doubts, 50-question evaluation set, live real-model test, dictation, read aloud, PDF questions, talk mode, weak-topic memory, top-up packs, export and share chats, streaming.

### Solutions for every question (R20)
- [ ] Solution format and validator, `question_solutions` table, review panel and flag-an-error; CS first, then EC, EE, ME, CE, DA, GA. Solutions are never labelled AI. AI pre-generation throughput is the limit.

### Looks and the app shell (R18, R22, R26)
- [ ] Move runner and stores out of `app/(dashboard)/exam`; merge challenge, checkpoint and fresh-mock routes; mock countdown on the hub; one `TestConfig`.
- [ ] Move "full picture" out of `/analytics/coach`, then delete the route.
- [ ] ⏸ Other ten Looks (Liquid Glass, HUD Terminal, Blueprint, Editorial, Clay, Minimal Mono, Midnight, Ocean Bento, Sunrise Soft, Paper) until you say go.
- [ ] Landing motion: how-it-works line draw, button states, headline word reveal, count-up with real numbers.

### Depth and community (R9)
- [ ] Spaced repetition (FSRS) with a daily adaptive set, freeze tokens, XP, daily goals, moderated community, AI depth, flashcard leftovers, Telegram phone verification and weekly report.


### Other releases (4 to 8 leftovers)
- [ ] Readiness predictor reads calibration; opt-in anonymised scorecards; recent-year PYQ weighting; upstream timeouts; second exam picker.

---

## 4b. Mobile, Android and stores (plan: `docs/roadmap/R24-MOBILE-APP.md` and `R17-MICROSOFT-STORE.md`)

The phone app today is the installed web app (PWA): one codebase, zero cost. iPhone stays a PWA (Apple rejects thin web wrappers). Android Play Store and native features wait for revenue or for a feature that needs them.

### Phase 0: make the installed app excellent (me, ₹0)
- [x] Manifest and icons fixed (31 Oct): name, separate maskable icon, shortcuts, screenshots.
- [ ] Install prompt (card after second visit done 24 Dec, L-199; still open: an "Install app" item in the account menu, and a small card after the second visit or the first finished test, never on the first screen.
- [x] iPhone guidance card: a short, dismissible "Share, then Add to Home Screen" for iPhone Safari users after the second visit.
- [ ] Offline in the exam: a started test must survive airplane mode and resume (reload resume is checked; an airplane-mode run is not); paid downloads read offline.
- [ ] Safe areas and keyboard: notch and gesture-bar insets on the tab bar and exam footer; the keyboard must not cover the NAT answer box or Submit.
- [ ] Deep links: Telegram, Instagram and share links open the installed app, not a browser tab (scope and `launch_handler` are set; verify on a phone).
- [ ] Web push (free, own VAPID keys): daily question, revision due, mock starts; ask after a finished test; Telegram stays the main channel. 🔒 needs your yes.

### Phase 1: phones first, screen by screen (me)
- [ ] Single-screen audit on a 390 x 844 phone (`scripts/zz-fit.mjs`, add a phone size); fix screens that scroll the page for no reason.
- [x] Touch targets: public pages and header icons now 44 px (23 to 24 Dec). Still to do: remaining app screens.
- [ ] Speed on a ₹15,000 phone on 4G: LCP under 2.5 s, INP under 200 ms on the exam screen.
- [ ] Wide formulas scroll inside their own box; a data-saver setting (no animations or heavy effects).
- [ ] Storage safety on iPhone: Safari clears site data after about 7 days; nudge sign-in after the first finished test.

### Phase 2: Android on Google Play 🟡 (you pay, I build)
- [ ] (you) Decide when to pay the one-time fee (about ₹2,100; recommended: wait for revenue). New personal accounts must run a closed test with a minimum number of testers for a set number of days.
- [ ] (you) Create the Play Console developer account and finish identity verification (I give click-by-click steps).
- [ ] (me) Build the Android package (Trusted Web Activity) from the live site, test it, then the store listing, screenshots, privacy and data-safety forms.
- [ ] (me) Keep checkout on the website (Razorpay); no purchases inside the shell until Google's billing policy is read.
- [ ] Optional: Samsung Galaxy Store and other Android stores after Play.

### Phase 3: native features, only when one is worth it
- [ ] Photo doubts (works through the file picker today), home-screen widgets, notification actions, share extension. These need a Capacitor wrapper.

### Windows: Microsoft Store (R17)
- [ ] (me) Manifest leftovers: window-controls overlay, share target, taskbar badge; desktop polish and a keyboard-shortcuts help sheet; store policies and age rating.
- [ ] (you) Partner Center individual account, reserve the name "RENYXERA", send Package ID, Publisher ID and publisher name.
- [ ] (me) PWABuilder MSIX package, sideload test (sign-in, Turnstile, payments, MathJax, offline), submit, then the "Get it from Microsoft" badge on the site. A future custom domain changes the start URL and needs a new package.

### Real-device checks (you)
- [ ] Chrome menu, Install app: the dialog shows the new name and screenshots; long-press shows the five shortcuts; the maskable icon is not clipped.
- [ ] iPhone: Share, Add to Home Screen; check name, icon and full-screen look.
- [ ] Each release: Android Chrome mid-range, Samsung Internet, iPhone Safari (current and previous), installed app on both, light and dark, online and offline, portrait plus rotation on the exam screen.
- [ ] Numbers to watch: phone share of sessions, install rate (target 10 %), day-7 return of installed vs browser users, store rating 4.3 or better after Play.

---

## 4c. Design Studio looks and design system (me)

- [ ] Looks recomposition (`docs/design/LOOKS-RECOMPOSE-PLAN-AND-CHECKLIST.md`, started 12 Dec): six looks (Sticker Bento, Liquid Glass, Acid Mono, Tactile Console, Terminal, Manuscript), each screen rebuilt per look with research, design skills, per-look CSS generated by `scripts/gen-looks-studio.py`, then a test matrix (24 views per screen, contrast, empty and error states, keyboard, reduced motion, smoke with `LOOK=<id>`). Not started: navbar edge cases, results review, exam diagnostics and mocks, Review tabs, Study hub and lesson reader and labs, Browse, Calendar and onboarding, AI Mentor and Tutor.
- [ ] 🔒 You said the other ten Looks wait until you say go: confirm whether this recomposition continues or pauses behind the release track.
- [ ] Save a Look to the account, per-screen audit of every Look, server-side trial record.
- [ ] Apply the remaining entries of `docs/design/UIUX-COVERAGE-MATRIX.md` and `MOTION-INTERACTION-CATALOGUE.md` using one motion language (slide-up text, hard-shadow lift, reduced motion respected).
- [ ] Final WCAG AA audit of public pages (R18 U8); run the contrast audit every UI turn.

---

## 4d. Community, trust and business ideas awaiting your pick (`docs/open-work/FEATURE-IDEAS.md`, `docs/roadmap/FEATURES.md`)

- [ ] Report-a-mistake on any question or lesson with a visible "fixed" note; reviewer badges for trusted toppers; community Question of the week to Forge.
- [ ] Commute mode (audio recall cards, one-handed swipe quiz); referral squads; college and coaching mode (class heatmap, possible paid tier); bundle suggestions at the right moments.
- [ ] Pick numbers from the 56 ideas, or say "none yet".

---

## 5. Study materials and books (me, you review accuracy)

- [x] Live books: Operating Systems (S0 to S8), COA (O0 to O7), Databases (D0 to D10), P&DS; Digital Logic rebuild in progress; deep-pass docs for all 14 books and PYQ indexes in `docs/study-materials/v3/books/`.
- [ ] Resume the paused rebuild: `docs/study-materials/v3/PAUSED-STATE-2026-12-03.md`. Order: Computer Networks (next), TOC, Algorithms, Discrete Maths, then Compiler, Linear Algebra, Calculus, Probability, four aptitude books.
- [ ] Rule: one highest-weight chapter per book at full depth first, then deeper by weight; every official syllabus item at textbook depth; all PYQs worked; many real diagrams; plain English (gate T15).
- [ ] Digital Logic left: circuit-reading chapter, 281 worked exercises, other flagged targets.
- [ ] Short Notes feature: design doc written (`v3/04-SHORT-NOTES-FEATURE-DESIGN.md`); needs your answers in its section 9, then build with design research, desktop and phone, light and dark.
- [ ] Phase 0 (R12): coverage matrix, content schema, renderer, protection (entitled-only API, watermark), Deadlock reference chapter, entitlement and checkout (live, migration 0063), go/no-go; pilots OS, DBMS, Algorithms.
- [ ] Key checks: 2017_FN_Q39, 2022_FN_Q55, five spatial shape keys, crossed captions (2019_FN_Q9, 2021_FN_Q8), stray images, `check:figures` failure. I settle keys from images and recomputation.
- [ ] Every study topic gets a lab; no offline caching of study content.
- [ ] Rail focus test for sub-sub topics; tabs with 4 or more open (split view, groups, pinned).

---

## 6. Forge and the question bank (me, you read)

- [x] CS 329 live (b007 to b011), 249 older items audited, subject and difficulty fixes. Other-branch questions: 975 own plus 533 shared, tagged by paper.
- [ ] CS buffer to 800 (471 to go) with a real X tier; Forge-grade quality.
- [ ] Daily Forge 06:00 IST with streak and board, CI fails if fewer than 14 days queued; Forge Mocks Sundays 10:00 IST; calibration loop; Telegram teasers; launch marketing.
- [ ] Forge in built tests (the exam engine reads the static bank, so shares are PYQ-only); owner-only beta flag; `forge.json` per branch.
- [ ] PYQs for every branch first (Claude extracts from images, no Gemini), then GATE-level generated questions; mocks on hold. Resume from `docs/forge/PYQ_EXTRACTION_HANDBOOK.md`.
- [ ] ⏸ Forge for the other five branches; verbal and picture Aptitude.
- [ ] March 2027: official marks-to-rank and category curves (4J), PYQ refresh; rename `data/Aggregated_Output.json` to `data/pyq/CS/gate_cs_pyqs.json`.

---

## 7. Admin console (⏸ until the non-negotiables are done)

- [x] Admin-lite exists (Overview, Funnel, Links); one admin registered; server-side check via `admin_users`.
- [x] You named the account (kept out of the repo on purpose).
- [ ] (you) Open `docs/open-work/ADMIN-GRANT.sql`, paste the account email where it says PUT_THE_ADMIN_EMAIL_HERE, run it in the Supabase SQL editor, do not commit the edited file, then tell me "admin done".
- [ ] (me) Admin checks once an admin login exists: screens, mobile, permissions.
- [ ] (me) Full spec R10 (`docs/roadmap/R10-ADMIN-SPEC.md`), stays at `/admin`, after your go.
- [ ] Admin has no page heading and some rounded pieces (Phase A list).

---

## 8. Marketing and growth

### Reels (you post, me build)
All 18 are in `reels/ALL-REELS/` (01 to 10 new set, 11 voice-over, 12 to 18 earlier reels upgraded). Order and comment words: `reels/ALL-REELS/README.md`.
- [ ] (you) Watch, pick the order, set one keyword reply per reel in the comment-to-DM tool (read its privacy and verified pages first), add the bio link, record voice-over from the scripts if wanted.
- [ ] (me) Ideas not yet made: Interview Studio, Calendar and planner, Forge questions, Notes and Mistakes review, more PYQ patterns by subject.
- [ ] (me) Add reels to `content/calendar.json`; week 2 content pack after you report week 1 numbers.

### Instagram and YouTube
- [ ] Four-week calendar, carousel generator (R14 B2, B3); films frame-check, publish, 30 s, 15 s and 4:5 cuts (A1 to A5); first YouTube upload; three Shorts (V-1); optional YouTube skill pack install (reviewed safe).
- [ ] Growth tasks G-5 tracking sheet, C-3 community posts, P-1 three partner offers, Q-1 five answers (I draft, you post).

### Telegram ⏸ (not the priority)
- [ ] Deep links and branch commands, story images, per-branch folder links, Forge teasers.

### SEO and site
- [ ] Monthly Search Console fixes; programmatic pages for every branch; branch pages.
- [ ] Official GATE 2027 schedule page from the brochure.

---

## 9. Security and privacy

- [x] Dependencies, headers (CSP report-only), sanitising, RLS probe, GitHub protections.
- [ ] 2FA (you), key-rotation runbook, optional TOTP for paid students (R16 B1, B2, B4).
- [ ] Enforce the CSP, shared rate limits, Turnstile on waitlist, report and contact, webhook replay protection, Sentry alerts (R16 C1 to C4, E1 to E4).
- [ ] DPDP retention and consent records; privacy policy update for Forge, study, shares, channels (D3, D4).
- [ ] GitHub reports 46 dependency alerts on the default branch (4 critical, 28 high): review and update dependencies in a safe batch.

---

## 10. Performance toolkit (R15, R28) (me)

- [x] Unused deps, caching headers, WebP, Sentry and recharts deferral, paging for long lists, skeletons.
- [ ] PrismLight, fonts, `next.config` hygiene, bundle size CI budget; question image sizes and WebP; per-paper bank files, hashed data files, shared pool on demand; LazyMotion; exam render profile; MathJax per container; edge caching; indexes; service worker (not for study content); Lighthouse CI.

---

## 11. Bugs and tech debt

- [ ] Markdown tables render check (unresolved parser bug), `exam-timer.tsx` 3 h fallback, dead code (`design-system/*`, duplicate `PersonalNotesDrawer`), share-card browser test and Playfair "Q" swash.
- [ ] `/api/telegram/actions` is called on every signed-in page; trim it.
- [ ] Recurring zero-byte file corruption in the repo dir (see memory): keep committing as you go.

---

## 12. Later: waiting on revenue or a trigger

- 🟡 Custom domain and business email (then Google OAuth logo, AdSense), GST registration, textbook licence check before selling study materials, legal review of refund and terms text, Play Store listing, welcome email series, phone OTP, paid Supabase features, move the repo to the renyxera account.

---

## 13. Done this week (21 to 24 Dec)

- Speed: lazy pop-ups, charts split, layout shifts fixed, per-screen report with ratings.
- Headings and taps: study chapters and Fresh mock headings; 44 px tap areas on footer, sample-test link, header icons, syllabus rows.
- Exam safety: real-time timer, second-tab lock, offline resume.
- Look: one green family in dark mode, plans window and page restructured, avatars as stickers, plan names Start, Rank, Topper, em-dash rewrite across app, server, AI prompts and lessons.
- Reels: 18 rendered, real logo on a paper tile, scripts beside each, one folder.
- Last checks: tsc clean, production build OK, `e2e-smoke.mjs` all passed.
