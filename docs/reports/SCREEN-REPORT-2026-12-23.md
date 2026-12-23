# Screen-by-screen report, 23 Dec 2026

Commit measured: `c1eee1d` plus the checklist commits (production build, run locally). Signed-in test account, free tier, a device that has already finished onboarding. Light theme.

## 1. How this was measured, and what to trust

**Tool:** Playwright with Chrome. CPU slowed 4 times, network 1.6 Mbps down with 150 ms delay (a mid-range phone on a poor 4G link). Desktop 1280 x 800 and mobile (iPhone 13 profile). 60 screens, both sizes, 116 runs.

**Two passes.**
1. **Pass 1 (all 58 screens):** three pages loaded at once, so every time is inflated about 3 to 4 times. Use it to rank screens against each other and to find errors and layout faults, not for absolute seconds.
2. **Pass 2 (18 key screens):** one page at a time. These are the numbers in the tables below.

**What the columns mean.**
- **LCP:** when the biggest thing on screen appeared. Under 2.5 s is good. A `0` means the browser did not report one (page restored from cache or no large element); ignore those.
- **Blocking (TBT):** total time the page froze while its scripts ran, counted beyond 50 ms per task. This is the number that matters for "feels slow". Under 0.6 s is good; this test is 4 times slower than a normal phone, so divide by about 4 for a real mid-range phone.
- **JS:** script downloaded, in KB, uncompressed.

**Things that look like errors but are not.**
- `Access to XMLHttpRequest ... cloudflareinsights`: the Cloudflare analytics beacon is blocked on localhost. It does not happen on the live site.
- `429 /api/telegram/actions`: the test account was rate limited because the audit opened it dozens of times. Not a user bug, but see finding F-9.

**What I did not measure.** Real devices, the live site over a real network, dark theme speed (dark checked only for layout on the screens redone today), signed-out speed, paid-tier speed. Visual ratings below come from the screens I redesigned and screenshotted during this work; screens I did not look at today say "not re-reviewed".

## 2. Scoreboard

Ratings are out of 10. **Speed** comes from the measured blocking time. **Look** is the visual design against our own Swiss Poster and Forest system. **Access** is labels, headings, tap size and focus from the automated checks plus what I saw. **Solid** is errors, layout shift and redirects.

| Screen | Speed | Look | Access | Solid | Overall | One line |
|---|---|---|---|---|---|---|
| Home `/` | 7 | 8 | 7 | 8 | 7.5 | Fast for returning users (LCP 2.3 s). Many small controls on mobile. |
| Study hub `/study` | 6 | 8 | 7 | 8 | 7.3 | LCP 2.3 s but 5.3 s of blocking while it builds the hub. |
| Study chapter `/study/*` | 3 | 8 | 4 | 7 | 5.5 | Slowest real screen: LCP 9 to 11 s, 5 to 6 s blocking, no page heading, unlabelled buttons. |
| Analytics | 5 | 7 | 7 | 8 | 6.8 | LCP 2 to 7 s, 2.5 s blocking; charts are fine but late. |
| Test Centre hub | 7 | 8 | 7 | 8 | 7.5 | Good. Mobile LCP 6.6 s is the image-late case. |
| Test builder `/test-centre/build` | 7 | 7 | 7 | 8 | 7.3 | Good. Heaviest script load on mobile (1.7 MB). |
| AI Mentor chat | 6 | 8 | 8 | 8 | 7.5 | LCP 6.3 s: the first screen waits on the profile and chat history. |
| AI Tutor | 7 | 8 | 8 | 5 | 7.0 | Layout jumps while loading: shift 0.17 desktop, 0.54 mobile. |
| Profile | 7 | 8 | 7 | 8 | 7.5 | Good. No page heading on mobile. |
| Plans | 5 | 7 | 7 | 8 | 6.8 | Only 256 KB of script but 4 s of blocking: heavy rendering of the comparison. |
| Mistakes (Review) | 6 | 8 | 7 | 8 | 7.3 | 3.3 s blocking; mobile loads 2.5 MB of script. |
| Previous papers `/pyq` | 3 | 6 | 5 | 8 | 5.5 | 9.4 s blocking: a very large list rendered at once. |
| GATE CS syllabus | 1 | 5 | 4 | 8 | 4.5 | Worst screen: 21.7 s blocking desktop, 13.1 s mobile; 33 of 82 controls are small. |
| Study plan tool | 4 | 6 | 3 | 8 | 5.3 | 6.5 s blocking; 32 of 61 controls are under 32 px. |
| Calendar | 7 | 7 | 7 | 8 | 7.3 | Fine; LCP 5.8 to 6.8 s because events arrive late. |
| Interview hub | 7 | 8 | 8 | 8 | 7.8 | Good; mobile LCP 7.1 s (image-late). |
| Battles hub | 8 | 8 | 7 | 7 | 7.5 | Fast; no page heading; arena shifts on mobile (0.31). |
| Login | 9 | 8 | 7 | 8 | 8.0 | Fastest screen. 9 of 11 mobile controls are small (links). |

`Overall` is a plain average, not a promise. Screens not in this table are covered in section 4.

## 3. Measured numbers, one page at a time

| Screen | LCP desktop | LCP mobile | Blocking desktop | Blocking mobile | JS desktop | JS mobile |
|---|---|---|---|---|---|---|
| Home | 2.3 s | 2.1 s | 2.3 s | 2.0 s | 1.3 MB | 1.8 MB |
| Study hub | 2.3 s | 2.1 s | 5.3 s | 3.3 s | 0.4 MB | 0.4 MB |
| Study chapter (Trees) | 10.9 s | 8.7 s | 6.5 s | 5.5 s | 1.9 MB | 2.8 MB |
| Analytics | 7.2 s | 2.1 s | 2.5 s | 1.8 s | 2.5 MB | 1.7 MB |
| Test Centre | 2.2 s | 6.6 s | 3.2 s | 2.6 s | 1.0 MB | 1.2 MB |
| Test builder | 2.3 s | 6.3 s | 2.4 s | 2.0 s | 1.3 MB | 1.8 MB |
| AI Tutor | 2.0 s | 5.4 s | 2.2 s | 1.5 s | 1.4 MB | 1.9 MB |
| AI Mentor chat | 6.3 s | 6.3 s | 2.3 s | 2.1 s | 2.4 MB | 1.8 MB |
| Profile | 2.1 s | n/a | 2.3 s | 1.5 s | 1.5 MB | 1.7 MB |
| Plans | 2.2 s | n/a | 4.0 s | 3.3 s | 0.3 MB | 0.4 MB |
| Mistakes | 2.5 s | 5.9 s | 3.3 s | 1.9 s | 1.0 MB | 2.5 MB |
| Previous papers | 2.7 s | n/a | 9.4 s | 7.5 s | 0.8 MB | 0.6 MB |
| GATE CS syllabus | 2.4 s | n/a | 21.7 s | 13.1 s | 0.5 MB | 0.4 MB |
| Calendar | 6.8 s | 5.8 s | 3.0 s | 2.0 s | 1.4 MB | 1.7 MB |
| Interview hub | 2.1 s | 7.1 s | 2.1 s | 2.2 s | 2.6 MB | 1.6 MB |
| Battles hub | 2.2 s | 7.1 s | 1.6 s | 2.1 s | 2.9 MB | 2.9 MB |
| Study plan tool | 2.2 s | n/a | 6.5 s | 4.5 s | 0.8 MB | 0.6 MB |
| Login | 2.3 s | 5.3 s | 0.8 s | 0.9 s | 1.2 MB | 1.1 MB |

**Reading it.** The first paint is mostly good (about 2 s). The problem is the time the page stays frozen after that: syllabus, previous papers, study plan, study chapters and the study hub all do a lot of work in one go. A slow phone feels that as taps that do nothing for several seconds.

## 4. Every other screen (pass 1, relative only)

Times are inflated; the order is what counts. "Heavy" means above 2 s of inflated blocking relative to its neighbours.

| Group | Screens | Result |
|---|---|---|
| Public info | About, Contact, Privacy, Terms, Refunds, Disclaimer, Cookies | Load fine, no layout faults. Each has a heading. 16 to 19 of about 33 controls are small (footer and inline links). Light on script (0.5 to 1.5 MB). |
| Public updates | GATE updates, GATE 2027 changes | 2027 changes redirects to GATE updates (intended). 26 of 45 controls are small. |
| Public tools | Tools hub, Score calculator, Cut-off | Work. 15 to 19 small controls; Score calculator and Cut-off are heavy (about 2 s blocking, inflated). |
| Study chapters | Scheduling, SQL, Trees (all 90 chapters share one template) | Heaviest page type. No page heading on any of them. Trees has 6 buttons with no label. |
| Review | Bookmarks, Notes, Revision | Fine. Bookmarks mobile is lighter than desktop. |
| Mocks and tests | Mocks, Setup, Forge, Practice, History, Mock list | Mocks, Setup, Forge and Practice redirect to the Test Centre pages (intended). History and the mock list are fine. |
| Battles | Arena, Shop, Challenge | Fast. Challenge redirects to Battles. Arena shifts on mobile. |
| Interview | Learn, Practise, SQL | Fine. Learn redirects to Read (intended). No heading on Learn. |
| Account | Signup, Design studio | Signup is fast. Design studio redirects to Profile. |
| Other | Browse, Checkpoint, Compare, Downloads, Fresh mock | Work. Compare, Downloads and Fresh mock have no page heading. |
| Admin | `/admin` | See section 6. |

## 5. Findings, worst first

| # | Finding | Evidence | Fix direction |
|---|---|---|---|
| F-1 | **GATE CS syllabus freezes the page for 22 s** (13 s mobile). | 21.7 s blocking, only 0.5 MB of script, so it is rendering, not downloading. | Render the syllabus in sections that open on tap, or build the page on the server and keep the client part small. |
| F-2 | **Previous papers list freezes for 9 s.** | 9.4 s blocking desktop, 7.5 s mobile. | Show 30 rows and load more as you scroll. |
| F-3 | **Study chapters are slow and have no page heading.** | LCP 9 to 11 s, 5 to 6.5 s blocking, 1.9 to 2.8 MB of script, no heading, 6 unlabelled buttons on Trees. | Split the lesson tools (labs, MathJax) so the text appears first; add a visible chapter title as the page heading; label the buttons. |
| F-4 | **Study plan tool and Study hub freeze for 5 to 6.5 s.** | 6.5 s and 5.3 s blocking. 32 of 61 controls on the plan tool are under 32 px. | Build the hub lists in pieces; enlarge the plan tool's controls. |
| F-5 | **AI Tutor jumps while loading.** | Layout shift 0.17 desktop, 0.54 mobile (good is under 0.1). | Reserve the space the chat list and composer take before the data arrives. |
| F-6 | **Battles arena jumps on mobile.** | Layout shift 0.31. | Same: fix the arena's height before images load. |
| F-7 | **Small tap targets on public pages and the tools.** | 15 to 33 controls under 32 px on syllabus, tools, updates, terms, login. | Give links a 44 px tap area on mobile; the footer links first. |
| F-8 | **Pages with no heading.** | Study chapters, Compare, Downloads, Fresh mock, Battles hub, Interview Learn, Practice, Admin. | Add one `h1` each (can be visually quiet). Helps screen readers and search. |
| F-9 | **The Telegram status call is made on every public page.** | 429 responses on privacy, terms, refunds, disclaimer, cookies, syllabus, forge. | Do not call `/api/telegram/actions` for visitors who have not linked Telegram, and not on pages that never use it. |
| F-10 | **Mobile first paint waits for images on several hubs.** | Mobile LCP 5.9 to 7.1 s on Test Centre, Test builder, Mistakes, Interview, Battles, Calendar. | Give the first image a fixed size and load it first; do not start later images until it has painted. |
| F-11 | **AI Mentor chat waits 6.3 s before showing anything big.** | LCP 6.3 s both sizes. | Show the empty chat shell at once; load history after. |
| F-12 | **Fresh device sign-in waits about 7 s on "Setting up your account".** | Measured earlier today. | Fetch the profile earlier, or show the page behind the cover. |

## 6. Admin checks

I cannot sign in as an admin: admin rights are rows in the `admin_users` table, and adding one is a database write that only you run. What I could check without it:

- A normal signed-in user who opens `/admin` gets `404` from `/api/admin/overview` (so the existence of the data is hidden) and sees an empty page shell. Good.
- The check happens on the server (`lib/server/admin.ts` reads `admin_users` with the service key). It is not decided in the browser. Good.
- The shell still downloads about 1.5 to 1.9 MB of script for a non-admin and shows no heading. Cosmetic, but worth hiding the whole page for non-admins.
- The console has three tabs (Overview, Funnel, Links). Not tested with real data.

To finish this check I need one thing from you: tell me whether to prepare the one-line SQL for you to run that makes a test account an admin, and which account. I will not choose the account or touch the database.

## 7. What is good

- Home, Test Centre and the Mentor feel quick to appear (about 2 s) for returning users.
- Login and signup are the fastest screens.
- No screen showed a sideways scroll or a broken layout at 1280 or 390 px.
- No page threw a script error of its own. Redirects all go where intended.
- Images on the audited screens all have alt text.

## 8. Fix order I recommend

1. F-1, F-2, F-4: the three pages that freeze for 6 to 22 s (syllabus, previous papers, study plan tool and hub).
2. F-3: study chapters (the most visited content in the app).
3. F-5, F-6: layout shifts on the Tutor and the arena.
4. F-9, F-12: the Telegram call and the fresh-device cover.
5. F-7, F-8: tap sizes and headings.
6. F-10, F-11: first-image and chat-shell loading.

Raw data for every run is in `.tmp-c/audit.json` (pass 1) and `.tmp-c/audit2.json` (pass 2) on the working machine; both are untracked.

## 9. Follow-up on F-1 (syllabus freeze), same day
- Took a CPU profile of the page (dev server, not throttled). The time is not in the page's own scripts. It is spent when the browser first works out styles and layout for the page's 3,400 elements; whichever code asks for a measurement first (the sub-navigation, the smooth-scroll library, the scrollbar) is charged for it.
- Ruled out: the progress badges, a loop of repeated resizes or scrolls (none), running animations (a handful, one-shot), the 340 class-attribute rules in the global CSS (removing them saves about 30% of a fresh style pass, so they are a part, not the cause).
- Tried and reverted: skipping off-screen sections with `content-visibility: auto` cut the page's style time by about a quarter, but the section links then landed 30 to 100 px off target. Not worth it. The SubNav attribute write is also harmless to leave but made no measurable difference.
- Next try, needs a production profile (a 10-minute build): split each subject on this page into a collapsed list that opens on tap, so the first load draws about 17 headings instead of 3,400 elements. That changes the design (items hidden until opened), so it needs your OK.
