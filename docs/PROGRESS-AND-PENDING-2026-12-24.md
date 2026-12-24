# RENYXERA: progress and pending work, 24 Dec 2026

Read from `checklist.md` (883 lines: about 340 ticked, 319 open, many of the open ones are old and parked) and from this week's work. Open items are grouped by who must act. Detail for any line is in `checklist.md` and `ISSUES-LOG.md` (last entry L-195).

Release track order is fixed: A finish the redesign, B rate every screen, C performance, D sign-off, E content.

## 1. Where the release track stands

| Phase | State | What is left |
|---|---|---|
| A. Finish the redesign | Mostly done | Planner to-do panel and Focus target in dark mode; a few rounded or pastel pieces (custom dropdown, Downloads lock panel, History tooltip, Mentor New chat, Interview older sections, Mocks, Admin, exam hall); look at the referral share card and result card in the browser |
| B. Rate every screen | First pass written (18 Dec), 18 screens measured one at a time on 23 Dec | Unseen screens still to rate. Report: `docs/reports/SCREEN-REPORT-2026-12-23.md` |
| C. Performance | In progress | Slow pages (see group 3). Returning users already get first paint in about 2 s |
| D. Sign-off | Not started | Timer-to-zero run, owner walkthrough, tag a stable release |
| E. Content | Partly | GATE 2027 paper code and session, videos, study materials, wordmark-based images are decided (keep current wordmark) |

## 2. Done this week (21 to 24 Dec)

- **Speed:** pop-up hosts load only when needed (L-189); Analytics charts split out (L-190); layout shifts fixed on Analytics, AI Desk and the Battles arena skeleton (L-172, L-191).
- **Headings and taps:** study chapters and Fresh mock now have a page heading (L-191, L-192). Footer links, "Back to top", "Try a sample test", header icon buttons and syllabus rows now have 44 px tap areas on phones (L-193, L-195).
- **Exam safety:** timer counts real seconds (L-185); second tab is locked (L-175); offline and reload resume checked.
- **Look:** dark mode is one green family everywhere checked; plans window and page restructured; avatars as stickers; plan names Start, Rank, Topper; em-dash copy rewrite in app, lib, server messages and lessons.
- **Report:** per-screen report with ratings, measured load times and findings F-1 to F-12.
- **Reels:** 18 reels rendered and in one folder, `reels/ALL-REELS/` (see group 5). Logo fixed to the real colours on a paper tile (L-194).
- **Checks on the last push:** tsc clean, production build OK, `e2e-smoke.mjs` all passed.

## 3. Pending: needs a decision or action from YOU

| Item | Why it waits on you |
|---|---|
| OK to collapse long lists behind a tap: GATE CS syllabus (22 s freeze), `/pyq` (9 s), study plan tool and study hub (5 to 6 s) | It changes what people see first. Detail in report section 9 |
| Name the test account to make admin | Making someone admin is a database write; I write the SQL, you run it. Admin checks and the admin console wait on this |
| GATE 2027 paper code and session | Needed for content and dates |
| Run `supabase/migrations/0067_bank_corrections.sql` once | Text fixes plus one answer key fix (2021_AN_Q17, C to A). Database writes are yours |
| Real timer-to-zero run | The test browser cannot drive the clock to zero. One real run with a short practice test |
| Owner walkthrough, then release tag | Phase D |
| Check on a real phone | Payment, More sheet drag, onboarding Telegram step, Mentor to Tutor switch, Focus target, paid-tier avatars and plans window |
| Reels: watch, set comment words in your comment-to-DM tool, record voice-over if wanted, post in number order | See group 5 |
| Decisions still marked open: Forge items F2 to F6, study items S3, S5 to S7, refund policy, which of the 56 feature ideas to approve | Defaults are written next to each in `checklist.md`; say "go with defaults" to close them |
| Accounts and setup | 2FA everywhere, GitHub protections, Razorpay UPI fee check, Instagram professional account and token, Telegram folders and bot menu, Microsoft Store account, Google OAuth logo upload |

## 4. Pending: I can do now (no decision needed)

| Item | Notes |
|---|---|
| AI Tutor list reorder shift (0.17 on desktop) | F-5 |
| Unlabelled buttons on the Trees study page, other missing labels | F-3, F-8 |
| Analytics takes 7.6 s for returning users | Profile its data calls first |
| Fresh-device sign-in waits about 7 s behind the setup cover | Fetch the profile earlier or show the page behind the cover |
| Re-measure the Battles arena layout shift on the live site | Fixed on dev, not re-measured live |
| Finer tap-size check on remaining public pages | The first syllabus anchor measured 34 px |
| Remaining rounded or pastel pieces and dark-mode sweep | Phase A list above |
| Study content: depth passes (TOC, CN, COA, DB, Algorithms, Discrete Maths) | Paused on 3 Dec for the reels priority; resume from `docs/study-materials/v3/PAUSED-STATE-2026-12-03.md` |
| Load-time next step: find the biggest first-load chunks on Home | Home 2.3 s returning, 7 s fresh device |

## 5. Reels

All 18 are in `reels/ALL-REELS/` with a script beside each. Order and comment words are in `reels/ALL-REELS/README.md` and `reels/POSTING-ORDER.md`.

| # | Reel | Comment word | Sound |
|---|---|---|---|
| 01 | Cache memory, 10 saal | CACHE | silent |
| 02 | Sabse zyada poochhe gaye 6 topics | TOPICS | silent |
| 03 | Cache tag: ek formula | TAG | silent |
| 04 | Galat answer, sahi answer: 8-way cache | TRAP | silent |
| 05 | Study materials: padho, phir lab | STUDY | silent |
| 06 | AI Mentor: aaj kya padhna hai | MENTOR | silent |
| 07 | Apna test khud banao | TEST | silent |
| 08 | Analytics: kahan khade ho | STATS | silent |
| 09 | Battles: sawaal solve karo, citadel banao | BATTLE | silent |
| 10 | 975 sawaal, 15 papers | PYQ | silent |
| 11 | Seven topics, 10 saal | PYQ | **voice-over** |
| 12 to 18 | Cache tag, DFA, Parsing, IEEE 754, Heap and BST, Paging, CPU scheduling (earlier reels, upgraded) | CACHE, DFA, PARSING, IEEE, HEAP, PAGING, GANTT | silent |

Notes:
- Reels 12 and 03 overlap on cache tags, so post them far apart or skip one.
- The earlier reels also show a "Save karo" post box before the end; their look now matches the new set.
- **Ideas not yet made:** Interview Studio, Calendar and planner, Forge questions, Notes and Mistakes review, more PYQ patterns by subject. Ask and I build the next batch.
- **Your part:** watch, pick the order, create one keyword reply per reel in the comment-to-DM tool (read its privacy and verified pages first), add the bio link, record voice-over from the scripts if wanted.

## 6. Parked on purpose (not forgotten)

- Admin console, until the non-negotiables are done.
- Telegram marketing, while Instagram reels are the priority.
- Generated question sets (mocks on hold; real PYQs for every branch first).
- Custom domain, email, AdSense, OAuth branding: after the app earns revenue.
- Paid tools: only free tiers.
