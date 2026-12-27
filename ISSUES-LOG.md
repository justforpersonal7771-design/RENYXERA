# Issues and fixes log

Every bug, issue, request and fix is logged here, newest first, with date and time (local time of the work machine, taken from the commit when there is one), what was reported, the cause, the fix, the files, the commit and a code snippet where there is one. Small things count. Status: **Fixed**, **Open**, **Owner** (needs you), **Watch** (fixed but not yet confirmed live).

**How to add an entry:** copy the template at the bottom, give it the next id (`L-0xx`), put it at the top of its day.

---

## 2026-11-29

### L-057 · 30 Nov · Databases book rewritten (D0 to D10); Operating Systems sweeps finished · Fixed
- **Done:** eleven textbook chapters on the eight existing routes (ER with foundations, relational model, algebra and calculus, SQL, functional dependencies with normal forms, indexing, transactions, concurrency control with the practice chapter); all 72 bank questions re-solved; programs reproduce the numbers (closure and keys, normal-form tester, chase, precedence-graph tester that also counts the 54 serializable interleavings, SQL and algebra evaluations, index sizing, scheduler of the OS book earlier); 72 PYQs tagged to shelf rows.
- **Checks:** chapter-check 11/11; `study-validate` clean; browser sweep (desktop and phone) clean on the 8 Databases routes and on the OS memory, virtual-memory and files routes; contrast audit clean on transactions, normal forms, SQL and memory (the scheduling audit was cut off; run it next session). The temporary `ZZTEMP` patch of `canReadTopic` was reverted.
- **Answers worth the owner's eye:** 2026 FN Q31 (A, B, C by reasoning), 2026 AN Q46 (A: both true under textbook definitions), 2017 FN Q39 (D rests on the active-domain convention), 2025 AN Q54 (D needs a unique (rollno, courseno)), 2025 AN Q57 (33, copy-up convention), 2020 FN Q12 (the picture lists S1 twice and has no S2: 3 as drawn, 4 by the key; the book states 4), 2025 AN Q27 (B, C).
- **Files:** `content/study/CS/db-v2*.ts`, `lib/study/chapters-server.ts`, `lib/study/catalog.ts`, `lib/study/pyq-chapter-map.json`, `scripts/study-validate.ts` · **Commit:** see git log

### L-056 · 29 Nov · Operating Systems book rewritten (S0 to S8), lint error in the Study page fixed · Fixed
- **Done:** nine textbook chapters on the seven existing routes (processes with foundations, synchronisation, deadlock, CPU scheduling, memory management, virtual memory, file systems and disk with the practice chapter); all 78 bank questions re-solved with programs, brute force or simulators (scheduler, page replacement, SSTF, Banker's, fork counts, interleaving enumerators); 78 PYQs tagged; shelf rows reordered to the teaching order, so the free sample is now the processes row (foundations and processes are the two free topics).
- **Lint:** my edit of `app/(dashboard)/study/page.tsx` moved the `eslint-disable` comment off its line (`react-hooks/set-state-in-effect`); fixed before the push. `tsc` and eslint clean on all changed files.
- **Answers worth the owner's eye:** 2021 AN Q13 (my reasoning A, B, C); 2023 FN Q27 (C, D, with a second accepted key that adds A); 2022 FN Q63 (153: 101 contiguous + 52 linked); 2025 FN Q51 (65468 bytes); 2020 FN Q37 (155.0 under the paper's reading).
- **Not done:** browser sweep and contrast audit of the memory, virtual-memory and files routes, and the contrast audit of all OS routes; run them next session with the `ZZTEMP` patch (revert after).
- **Files:** `content/study/CS/os-v2*.ts`, `lib/study/chapters-server.ts`, `lib/study/catalog.ts`, `lib/study/pyq-chapter-map.json`, `scripts/study-validate.ts`, `app/(dashboard)/study/page.tsx` · **Commit:** see git log

### L-055 · 29 Nov · Computer Organisation book rewritten (O0 to O7) and Study tile shows subject progress · Fixed
- **Done:** eight textbook chapters on the six existing routes (O0 words and performance, O1 instructions and addressing, O2 ALU and data path, O3 pipelining, O4 cache, O5 main memory, O6 I/O, O7 practice); all 72 bank questions re-solved (14 programs compiled and run with gcc, a pipeline simulator, a cache simulator); 72 PYQs tagged to shelf rows; first Study tile now reads "Subject progress" (subjects started out of subjects with books).
- **Checks:** chapter-check 8/8, browser sweep (desktop light, phone dark) and contrast audit clean on all six routes; the temporary `ZZTEMP` patch of `canReadTopic` was reverted.
- **Answers worth the owner's eye:** 2021 AN Q59 (1.875, key accepts 1.87 to 1.88) and 2020 FN Q27 (13.5; 13.3 if the miss time excludes the hit time).
- **Files:** `content/study/CS/coa-v2*.ts`, `lib/study/chapters-server.ts`, `lib/study/catalog.ts`, `lib/study/pyq-chapter-map.json`, `scripts/study-validate.ts`, `app/(dashboard)/study/page.tsx` · **Commit:** see git log
- **Open:** the shelf "ready" counts for rows whose text says "chapters" make the Study total of topics ignore them (`totalTopics` parses "N topics"); not changed here.

### L-054 · 29 Nov · Study shelf: roadmap badge overlapped the marks pill; unlocked card left a gap · Fixed
- **Reported:** the "#2 ON YOUR ROADMAP" text sat on the "% of marks" pill; place the number at the left of the book instead. When every book is unlocked the packs card was a small green strip with empty space under it; use the purple card at the purchase card's height.
- **Cause:** the rank was a long text stamp in the right-hand stack; the all-unlocked state used the pastel strip with no `flex-1`.
- **Fix:** the rank is now a heavy number (Archivo Black) inside the coloured left strip of each slab (no bubble), strip widened for two digits; every shelf book is ranked (books still being written follow the written ones in shelf order); the next book gets an inset edge and a "Read next" stamp; aria-label carries the rank; slab titles resized (27px at most, 15px on phones) so words never split; the unlocked state uses the purple `plan-peri` card, `flex-1`, with a "Browse the books" button.
- **Files:** `components/study/bookshelf.tsx`, `components/study/study-roadmap.tsx`, `app/globals.css` · **Commit:** see git log
- **Open:** checked on the dev server at desktop and phone widths (light shown; dark follows the same tokens).

### L-053 · 28 Nov · Open points closed: option order, CI, phone reading · Fixed
- **2024 AN Q23:** option B in the app shows the exponent-11111110 picture; the earlier review's 'C' is logged in `docs/QUESTION-BANK-DISCREPANCIES.md` for the owner to confirm against the stored key; chapter L6 now says which option the app lists.
- **2022 FN Q41:** already in the discrepancy file; the picture cannot be edited here, the chapter reads the register as 0x42100000.
- **CI:** `gh` is not installed; instead the live site was fetched: `/study/number-codes`, `/minimisation`, `/asymptotics`, `/shortest-paths` all return 200 with the new chapters, so the deploy of the pushed work succeeded.
- **Phone reading:** L1 and A0/A1 read on a 390 px screen in light and dark: no sideways scroll, tables, code and worked examples fit.

### L-052 · 28 Nov · Digital Logic book written and wired (L1 to L7) · Fixed
- **Reported:** continue on the book that was paused.
- **Fix:** seven chapters (number representation, Boolean algebra, minimisation, combinational circuits, sequential circuits, IEEE 754, previous-year patterns) with all 69 questions solved, 25 picture questions read from `public/images`, programs compiled with gcc. Six shelf rows and routes (`/study/number-codes`, `boolean-algebra`, `minimisation`, `combinational`, `sequential`, `computer-arithmetic`), 69 PYQs tagged in `pyq-chapter-map.json`. Array figures can now carry Gray-code or text labels (`colLabels`, `rowLabels`); the K-maps and the LCS table use them instead of showing meaningless cell numbers.
- **Files:** `content/study/CS/dl-v2*.ts`, `lib/study/catalog.ts`, `lib/study/chapters-server.ts`, `lib/study/figures.ts`, `components/study/figures/linear.tsx`, six `app/(dashboard)/study/*/page.tsx`
- **Checked:** chapter-check 7/7, browser sweep (desktop and phone) and contrast audit clean on all six rows.
- **Open:** 2024 AN Q23's option letter (the picture with exponent 11111110): the question lists it as option B by file order, while the earlier review said C, so the chapter names the picture, not the letter; 2022 FN Q41's third register is printed with an extra digit in the bank.

### L-051 · 28 Nov · Clay controls audit: chips, search, switches, dropdowns · Fixed
- **Reported:** search bar, buttons, toggles and chips in the Clay Look were not proper.
- **Cause:** the first Clay pass styled cards, `.btn-*` and inputs only; outlined pill buttons stayed flat, the search input got a second inset inside its own well, and switches and dropdown triggers were untouched.
- **Fix:** `app/looks-clay.css` controls audit: outlined buttons become raised clay (pressed purple when on), search wrapper is the single debossed well with a bare input, switches have a debossed track and raised knob, dropdown triggers are wells, option hovers, selected tab raised, native controls accent purple.
- **Checked:** Study planner (order chips, subjects chips, search, Reset, Apply) in light and dark. **Open:** account switches, the dropdown menu list, exam setup and the Studio preview not looked at on screen.

### L-050 · 28 Nov · Clay (claymorphism) Look added to the Design Studio, Pro tier · Fixed
- **Reported:** add claymorphism in the Design Studio for Pro; research it and build with the design skills.
- **Research:** Smashing Magazine, LogRocket and SetProduct (2026): large radius, tinted outer shadow, bright top-left inner rim, darker bottom-right inner shade; inputs debossed; WCAG 1.4.11 means shadow alone cannot carry meaning.
- **Fix:** `app/looks-clay.css` (tokens, pastel backdrop, inflated surfaces, puffy buttons that sink when pressed, debossed inputs, light and dark); `lib/looks/looks.ts` marks Clay ready, fonts Lilita One and Rubik, font choices; spec section in `docs/design/LOOKS-SPEC.md`.
- **Checked:** Study page in light and dark with the attribute applied. **Open:** the Studio preview card and the contrast audit for Clay not run; the Design Studio page did not finish loading in my headless run.

### L-049 · 28 Nov · Purple packs card and four 3D tiles restored · Fixed
- **Reported:** the packs card should be the purple purchase card; place the four 3D tiles as before, arranged properly.
- **Fix:** the four tilt tiles (topics read, chapters started, highlights, library) are back as the first row; below, the hero (2.1 parts) beside the purple `PremiumCard` (1 part, same height); the planner and path follow.
- **Files:** `app/(dashboard)/study/page.tsx`, `components/study/bookshelf.tsx`

### L-048 · 28 Nov · Study home redesigned: hero, planner with Apply, ring card · Fixed
- **Reported:** still not good; add an Apply button for the roadmap filters and search; research the placement; fresh look for the Study homepage.
- **Research:** NN/g and Baymard say to filter in batch with an Apply button when a change reshapes the page, keep Apply at the end of the options, show the result count, and keep Apply sticky on phones; learning apps (Brilliant, EdApp, Tutor LMS) lead with one resume or next card plus progress and an Up next list.
- **Fix:** `RoadmapPanel` is now the hero (Resume if a book is open, else the next chapter, with marks and PYQ chips, one big button and four Up-next chapters). New `StudyPlanner` (search, order, ready-only, subjects) stages a draft and applies on Apply or Enter, shows how many changes are pending and how many books will show, Reset restores defaults, sticky on phones. Reading stats became a ring card; packs a slim card.
- **Files:** `components/study/study-planner.tsx`, `components/study/study-roadmap.tsx`, `components/study/bookshelf.tsx`, `lib/study/roadmap-prefs.ts`, `app/(dashboard)/study/page.tsx`
- **Watch:** selected chips use the text colour as fill because the tint variable is only set inside tinted cards.

### L-047 · 28 Nov · Study hub cards reorganised by hierarchy · Fixed
- **Reported:** rearrange the cards; research, then design skills, then reorganise.
- **Research:** learning dashboards put the resume/next action first and progress compact (LearnDash student dashboard guide, Domo 2026 dashboard guide); bento guidance says the largest tile carries the most important content and smaller tiles support it (SaaSFrame 2026 bento guide, freeCodeCamp).
- **Fix:** focal point is the Next-on-your-roadmap block (largest type, one primary button); order pills and subjects sit under it; the right column stacks Resume, a compact Your reading card (replaces four equal stat cards) and a one-line Study packs card; search and filters became one slim toolbar above the path and shelves.
- **Files:** `components/study/study-roadmap.tsx`, `components/study/bookshelf.tsx`, `app/(dashboard)/study/page.tsx`

### L-046 · 28 Nov · Roadmap joins the library hero; choices filter the shelves; focus target hides outside chapters · Fixed
- **Reported:** remove the roadmap modal; fold the GATE CS library card into the roadmap; the roadmap should filter and apply on the screen itself; the focus target should show only subjects, topics and chapters inside it.
- **Fix:** `lib/study/roadmap-prefs.ts` shares order and included subjects. `RoadmapPanel` replaces the library card (order pills, subjects, resume, next chapter); search moved to its own bar; `RoadmapPath` is a collapsible path list; the bookshelf hides excluded subjects and shows each book's place on the roadmap. With a Focus Target, a book's Contents lists only chapters with marks inside the target, with a Show them button.
- **Files:** `components/study/study-roadmap.tsx`, `components/study/bookshelf.tsx`, `lib/study/roadmap-prefs.ts`, `app/(dashboard)/study/page.tsx`
- **Open:** not yet checked with a Focus Target set on screen; shelf badges not screenshotted.

### L-045 · 28 Nov · Algorithms: picture questions solved, PYQs tagged, old files removed · Fixed
- **Reported:** finish the eleven picture-only questions, tag Algorithms PYQs, remove unused files, read on a phone.
- **Fix:** all 12 picture questions read from the images in `public/images` and solved (2017 AN Q13 D; Q59 225; 2017 FN Q30 C; 2018 FN Q57 4; 2021 AN Q19 929; Q30 A, B; 2021 FN Q25 C; Q48 3; Q49 C; 2024 AN Q53 9; 2025 AN Q59 6; 2025 FN Q64 5), each as a worked example in its chapter. All 73 Algorithms questions tagged in `lib/study/pyq-chapter-map.json` (books now pds, ds, algo). Old `algo-a..d.ts` deleted; `algo-v2.ts` holds the chapter shells. Trace tables no longer split words on a phone.
- **Files:** `content/study/CS/algo-v2*.ts`, `lib/study/pyq-chapter-map.json`, `components/study/figures/linear.tsx`, `scripts/study-validate.ts`
- **Open:** `scripts/focus-check.ts` already failed before this change (it expects the old P&DS chapter ids).

### L-044 · 28 Nov · Algorithms book rewritten as a textbook (A0 to A10) · Fixed
- **Reported:** start and complete the next book.
- **Fix:** eleven numbered chapters (toolbox, asymptotics, sorting, hashing, divide and conquer, greedy, DP, traversals, MST, shortest paths, practice) with real GATE questions re-solved, programs compiled with gcc, figures, traps and checks. All nine shelf rows wired to them. Browser sweep (desktop and phone) and contrast audit clean on all rows. Graph figure labels shortened to fit their circles.
- **Files:** `content/study/CS/algo-v2*.ts`, `lib/study/chapters-server.ts`, `lib/study/catalog.ts`
- **Open:** figure-only questions (2017 AN Q13, 2017 AN Q59, 2018 FN Q57, 2021 AN Q19, Q30, 2021 FN Q25, Q48, Q49, 2024 AN Q53, 2025 AN Q59, 2025 FN Q64) are covered by method, not solved on the picture; old algo-a..d.ts files kept but unused by the shelf; PYQ tags for Algorithms not yet in pyq-chapter-map.json.

### L-043 · 28 Nov · Study roadmap opens as a modal · Fixed
- **Reported:** the roadmap should be a modal.
- **Fix:** a one-line launcher card on the Study page (shows Next up); the full roadmap opens in a portal dialog (bottom sheet on phones), closes on Esc, backdrop or X, and locks page scroll while open. Subject chips folded into a disclosure.
- **Files:** `components/study/study-roadmap.tsx`

### L-042 · 28 Nov · Roadmap sort is the reader's choice · Fixed
- **Reported:** do not force the logical order; offer other ways to sort.
- **Fix:** six orders (Balanced, Marks first, Logical, Most past questions, Continue reading, Shelf order) and Include chips to drop subjects; both saved on this device.
- **Files:** `components/study/study-roadmap.tsx`
- **Open:** dev overlay showed '1 Issue' in the screenshot; cause not yet checked.

### L-041 · 28 Nov · Study roadmap added · Fixed
- **Reported:** study needs a guide to the flow: where to start, high-weightage books, logical order.
- **Fix:** new Study roadmap above the shelf with three modes (Balanced, Marks first, Logical order), a Next up card, stages by cumulative marks share and per-chapter cards with % of marks, PYQs, progress and access chip. Balanced works in prerequisite tiers (C, then Data Structures, then Algorithms/Digital Logic, and so on); weight breaks ties inside a tier.
- **Files:** `components/study/study-roadmap.tsx`, `app/(dashboard)/study/page.tsx`
```ts
const score = (id) => mode === "marks" ? wRank(id) : mode === "logical" ? learnRank(id) : tierOf(id) * 100 + wRank(id);
```
- **Watch:** check on a phone and in dark mode.

### L-040 · Chapter numbers and labels were selectable (highlight popup appeared on them) · Fixed
- **Reported:** the heading badges (7.5.1) and the EXAMPLE 7.1 label could be selected, which opened the highlight palette. They should not be selectable.
- **Fix:** `select-none` on the heading number badges (all four levels), the Example, Chapter and Topic labels and the Worked example label. **Files:** `components/study/lesson-renderer.tsx`

### L-039 · Page still said "Programming and Data Structures" (header, tab) · Fixed
- **Cause:** the part chapters copied the old combined subject name.
- **Fix:** `subject` is now "Programming in C" for the four C parts and "Data Structures" for every Data Structures chapter (also the names the bank uses, so the PYQ drawer filters correctly). **Files:** `content/study/CS/pds-cparts.ts`, `content/study/CS/pds-ds.ts`

### L-038 · PYQ count and percentage missing on most rows · Fixed
- **Cause:** weights for the combined book came from `lib/study/pyq-chapter-map.json`, which tagged all 42 C questions to chapter `c`; the new rows had no tags (and the new Data Structures book id was not in the tag list). My earlier regex fix did not apply because tagged books ignore `match`.
- **Fix:** retagged the 98 questions (C by bank topic: `c` 11, `c2` 26, `c3` 20; Data Structures rows `linked` 6, `stackq` 8, `trees` 17, `heaps` 10, `choose` 1) and let both books use the tags (`books: ["pds", "ds"]`). Rows with no question of their own show nothing. **Files:** `lib/study/pyq-chapter-map.json`, `lib/study/focus.ts`

### L-037 · Data Structures chapters integrated into the subject rows; the single "From arrays to graphs" row removed · Fixed
- **Reported:** remove that chapter and put the chapters under their own topics.
- **Fix:** rows now Foundations (D0, D1), Arrays (D2), Linked lists (D3), Stacks and queues (D4, D5), Recursion (D6), Trees and BSTs (D7, D8, D9, D11), Binary heaps (D10), Hashing (D12, route `/study/ds-hashing`), Graphs (D13, D14), Choosing the right structure (D15, D16). The older single-draft pages for these routes are replaced by the new chapters. **Files:** `content/study/CS/pds-ds.ts`, `lib/study/chapters-server.ts`, `lib/study/catalog.ts`, two new route pages.

### L-036 · Calculator bar: controls jumped between left and right · Fixed (Watch)
- **Reported (L-032):** the expand, minimise and close buttons are not on the left.
- **Cause:** in the small state the buttons followed the number, in the open state they were pushed right (`ml-auto`).
- **Fix:** the buttons always sit on the left after the drag handle, the result is right-aligned beside them. If you meant the right side, it is a one-line change. **Files:** `components/exam/virtual-calculator.tsx`
- **Also fixed:** a lint error in the same file (a state update inside an effect), the likely cause of the failed CI lint job. Line: `if (!open) return;` and the reset moved to the effect cleanup.

### L-035 · Question bank discrepancy file · Fixed
- **Reported:** log every discrepancy found in the bank in a separate file. **Done:** `docs/QUESTION-BANK-DISCREPANCIES.md` (59 rows, with the full detail of 2021 AN Q17 for you to confirm).

### L-034 · Four figure questions re-checked (2026_FN_Q37, 2023_FN_Q21, 2022_FN_Q40, 2017_AN_Q45) · Fixed
- **Reported:** recheck what had only been taken on Gemini's word. **Result:** all four keys correct from the pictures (next-state table solved by program: option B; mux with feedback is a D latch; decoders and a 2:1 mux; T inputs T1 = Q1'Q0, T0 = (Q1Q0)').

### L-033 · Compiler Design and Digital Logic figures checked; two more bank defects · Fixed (Owner step)
- **Reported:** next item on the list: check the Compiler Design (11) and Digital Logic (21) figures.
- **Done:** every key checked against the pictures in `public/images` (liveness, available expressions, parse tables, SDDs, circuits, counters, IEEE formats). All keys hold.
- **Defects found:** 2023_FN_Q37 option D printed `B2: {a, i, j}` (true: `{a, j}`); 2023_FN_Q44 function printed `A + A'C' + AB'C` (paper: `A' + A'C' + AB'C`); 2022_FN_Q41 picture prints `0xC42100000` (stray C; true value `0x42100000`).
- **Fixed in** `data/Aggregated_Output.json` and `public/data/questions.json`; the database copy is `supabase/migrations/0068_bank_corrections_2.sql` (**owner runs it once**). The picture typo cannot be edited.
- **Docs:** `compiler-design/` and `digital-logic/` `01-REVIEW-MERGE-AND-PLAN.md` updated.

### L-032 · Calculator bar: screenshot with the three round buttons circled, no text · Open
- **Reported:** a screenshot of the floating calculator bar (display 785, then history, expand and close buttons) with the buttons circled. No message came with it, so the request is unclear (too big? wrong place? should show more?).
- **Next:** ask the owner what to change before touching `components/study/lesson-tools.tsx`.

### L-031 · Data Structures D6, D11, D12, D14 added · Fixed
- **Reported:** complete the remaining chapters of the book.
- **Done:** D6 recursion on data structures (2023 FN Q47, figure read from the app), D11 B and B+ trees (2019 FN Q20, 2024 FN Q11, 2020 FN Q51, 2017 AN Q54, 2025 FN Q21, 2025 AN Q57), D12 hashing bridge (2026 FN Q24, 2026 AN Q30, 2025 FN Q65, 2020 FN Q28), D14 tries and disjoint sets. The book is now 17 chapters, D0 to D16. All programs compiled with gcc; chapter-check, browser sweep (desktop and phone) and contrast audit clean.
- **Files:** `content/study/CS/pds-d6.ts`, `pds-d11.ts`, `pds-d12.ts`, `pds-d14.ts`, `pds-ds.ts`, `lib/study/catalog.ts`

---

## 2026-11-28

### L-030 · 10:33 · CI build failed: React error #418 (hydration) · Fixed (Watch)
- **Reported:** GitHub Actions "check" job failed on `/`, `/mistakes`, `/bookmarks`, `/revision` (phone and desktop, light and dark) with "Minified React error #418".
- **Cause:** the icon-watermark script (L-027) added an SVG child to pastel cards before React had hydrated them. Error 418 is a server/client HTML mismatch.
- **Fix:** mark a card only after React has hydrated it (React puts a `__reactFiber$…` key on hydrated nodes); start after 1.2 s, retry every 1.5 s for 20 s.
- **Files:** `components/layout/icon-watermarks.tsx` · **Commit:** aaeb167
```ts
const hydrated = (el: Element) => Object.keys(el).some((k) => k.startsWith("__reactFiber"));
function mark(card: Element) { if (!hydrated(card)) return; /* … clone the icon … */ }
```
- **Also:** the "lint" job failed in the same run. `npm run lint` prints no errors locally, so the cause is unknown. **Open:** need the lint log of the next run if it fails again.

### L-029 · 10:33 · Share-as-image preview too large, under the options · Fixed
- **Reported:** the preview image is huge; put it to the right at a readable size.
- **Fix:** two columns on large screens (options left, preview right, up to 28rem, sticky); stacked on phones.
- **Files:** `components/growth/share-card.tsx` · **Commit:** aaeb167
```tsx
<div className="grid gap-4 … lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:items-start">
```

### L-028 · 01:25 · Mentor screen scrolled the whole page · Fixed
- **Reported:** a scrollbar on `/ai-mentor/chat`; the page should be one screen, only inner content flows.
- **Cause:** `.mentor-stage::before` (a soft glow with `inset: -20% -10%`) reached outside the stage and made the page scroller 93 px taller than the screen (scrollHeight 981 against 888). Found by hiding elements one at a time and watching `scrollHeight`.
- **Fix:** clip the stage. After the fix scrollHeight = 888.
- **Files:** `app/globals.css` · **Commit:** 37dbbf3
```css
.mentor-stage { position: relative; overflow: clip; }
```

### L-027 · 01:25 · Watermark should be the card's own icon · Fixed (Watch)
- **Reported:** pastel cards showed generic shapes (circle, ring, star, diamond); the watermark should be the icon, everywhere it exists.
- **Fix:** a small client component copies each pastel card's first lucide icon into the bottom-right corner, large and faint. Cards with no icon keep the shape (the shape rule skips cards that contain `.tile-mark`).
- **Files:** `components/layout/icon-watermarks.tsx` (new), `components/layout/client-layout.tsx` · **Commit:** 37dbbf3 (hydration fix in L-030)
- **Not yet checked on screen** by me.

### L-026 · 01:25 · Shelf collapsed into one column · Fixed
- **Reported:** "why the stacking became like this": all books in one long column, Data Structures above Programming in C.
- **Cause:** I had made four stacks; the grid only switches to columns for 2 or 3 stacks, so four fell back to a single column. The shelf stacks bottom to top, so the first id is the bottom book.
- **Fix:** three stacks again.
- **Files:** `components/study/bookshelf.tsx` · **Commit:** 37dbbf3
```ts
stacks: [["os","dbms","cn"], ["algo","pds","ds"], ["toc","cd","coa","dl"]]
```

### L-025 · 01:25 · Percent of marks and PYQ count missing on most book rows · Fixed (Watch)
- **Reported:** show the percentage and number of PYQs for every row that has them; show nothing only when there are none.
- **Cause:** the rows' `match` patterns did not hit the bank's topic names ("Functions, Parameter Passing, Scope Rules, Recursion", "Pointers, Multi-Dimensional Arrays, Structures", …).
- **Fix:** patterns written from the real topic labels (Programming in C: 11 + 26 + 20 questions; Data Structures: 42). "Reading code and practice" has no questions of its own and shows nothing.
- **Files:** `lib/study/catalog.ts` · **Commit:** 37dbbf3

### L-024 · 00:49 · Data Structures D13, D15, D16 added · Fixed
- Graphs (representation, BFS, DFS), choosing the right structure (2025 AN Q38), patterns and mixed practice (26 real questions grouped). Book is 13 chapters. **Commit:** 704534b, 618ae55

### L-023 · 00:36 · Bank text errors found by the reviews · Fixed (Owner step)
- **Fixed in `data/Aggregated_Output.json`** (11 text fixes): 2021_FN_Q27 `→ q`, 2022_FN_Q51 `5·2^n`, 2025_AN_Q40 `bAc`, 2026_AN_Q41 `a` for α, 2026_FN_Q21 missing overline, 2025_AN_Q43 option A fourth term, 2022_FN_Q45 `U33`, 2026_FN_Q38 `K = 2^L`, 2022_FN_Q56 `NOT EXISTS`, 2023_FN_Q18 "Let and".
- **Owner:** run `supabase/migrations/0067_bank_corrections.sql` once (done 28 Nov). It also moves the key of 2021_AN_Q17 from C to A.
- **Open:** 2025_AN_Q50 option D is not an identity as printed; the original paper is needed. 2020_FN_Q12 picture lists supplier S1 twice (no S2).
- **Commit:** ca9bdfa

### L-022 · 00:30 · Extreme lag at the end of a long chapter · Fixed (Watch)
- **Reported:** heavy lag across the app when at the last topic or bottom of the contents.
- **Cause (measured):** painting. Scrolling at the bottom used 9.5 s of raster time per 40 scroll steps. The full-screen ambient gradient (four radial gradients, drawn on html, body and the shell) plus the grain texture were repainted on every frame. Removing background images cut it to 2.5 s.
- **Fix:** draw the gradient once on its own fixed composited layer (`::after`), drop the duplicate html/body copies, make the grain layer fixed too, add `content-visibility: auto` to topics, measure scroll height at most every 2.5 s in the top bar. Raster time 9.5 s to 1.7 s.
- **Files:** `app/globals.css`, `components/layout/topbar.tsx` · **Commit:** 7c8caef
```css
.ambient-gradient { background-image: none; }
.ambient-gradient::after { content:""; position:fixed; inset:0; z-index:-2; will-change:transform; transform:translateZ(0); background-image: radial-gradient(...) /* x4 */; }
.study-lesson [data-topic] { content-visibility: auto; contain-intrinsic-size: auto 1400px; }
```
- **Measured in dev mode in a headless browser, not on your GPU.** Tell me if it still lags.

### L-021 · 00:30 · Rail text wrapped under the number badge · Fixed
- **Reported:** the text should never go below the numbering at any level.
- **Cause:** the badge and the label were inline, so a second line started under the badge.
- **Fix:** badge and text in a flex row (text in its own column).
- **Files:** `components/study/lesson-renderer.tsx` (`SecLabel`) · **Commit:** 7c8caef

### L-020 · 00:30 · Study page scrolled the outer card (14 px) · Fixed
- **Reported:** a scrollbar on the outer card; only the inner content should flow.
- **Cause:** the lesson height allowance (`--lesson-chrome` 9.5 rem) was about 14 px too small. Measured at four screen sizes.
- **Fix:** 10.5 rem. App scroller height now equals its content at 1920x940, 1440x900, 1366x768, 1280x720.
- **Files:** `components/study/lesson-renderer.tsx` · **Commit:** 7c8caef

### L-019 · 00:30 · Programming in C and Data Structures as separate books · Fixed
- **Reported:** two separate books; remove the "1. 2." numbering from the C parts.
- **Fix:** two shelf books under one pack (₹129); C parts renamed without numbers.
- **Files:** `lib/study/catalog.ts`, `lib/study/packs.ts`, `components/study/bookshelf.tsx` · **Commit:** 7c8caef

### L-018 · 00:01 · Reviews merged and verified (7 subjects) · Fixed
- Databases, COA, Discrete Maths (Gemini + ChatGPT), Compiler Design, Digital Logic, Linear Algebra, Probability (Gemini). Docs: `docs/study-materials/v2/<subject>/01-REVIEW-MERGE-AND-PLAN.md`.
- **Reviewer errors found:** ChatGPT COA 2023_FN_Q64 (tag is 19 for every block size); Gemini difficulty counts in COA, Discrete Maths, Probability; ChatGPT refused two questions that are solvable from the text. **Commit:** 18d4af2

---

## 2026-11-27

### L-017 · 23:52 · Data Structures D2 to D10 added · Fixed
- D2 arrays, D3 linked lists, D4 stacks, D5 queues, D7 trees, D8 BSTs, D9 AVL, D10 heaps, each with the real GATE questions explained, programs compiled with gcc, chapter-check, browser sweep and contrast audit. **Commits:** 70ae7f9, e386c51, a5a7a13, f81c426

### L-016 · 23:13 · Programming in C split into four parts · Fixed
- 22 chapters on one rail was overloaded. Routes `/study/c-programming`, `/study/c-functions`, `/study/c-pointers`, `/study/c-reading`. **Commit:** 70ae7f9

### L-015 · 23:13 · Rail number badges empty for D chapters · Fixed
- **Cause:** `SecLabel` only recognised labels starting with a digit; "D1.1 …" starts with a letter, so the badge was blank.
- **Fix:** `/^[A-Za-z]{0,2}\d/`. **Commit:** 70ae7f9
```ts
const num = sp > 0 && /^[A-Za-z]{0,2}\d/.test(sec.label) ? sec.label.slice(0, sp) : "";
```

### L-014 · 23:13 · Rail jumps stuttered · Fixed (Watch)
- Far jumps used smooth scrolling across many lazily drawn topics. Now instant when the target is more than 1.2 screens away. **Files:** `components/study/lesson-renderer.tsx` · **Commit:** 70ae7f9

### L-013 · 20:00 · Rail chip showed 19 for chapter 18 · Fixed
- The chip used the list position; now `t.no ?? i + 1`. **Commit:** 876eeb4

### L-012 · 19:58 · Study tabs: no separators, controls always visible · Fixed
- Separator lines between tabs; the ⋯ and ✕ appear on hover only and the title shrinks with an ellipsis. **Commit:** 0e5ba9f

### L-011 · 19:58 · Figures overflowed on phones (D1) · Fixed
- `grid-cols-[minmax(0,1fr)]`, `min-w-0` on figure frames, a compact call-tree mode. **Commit:** 0e5ba9f

### L-010 · 19:27 · Focus mode: capsule clipped, dock in the wrong place · Fixed
- Dock drops to the bottom when the nav is hidden; wrapping dock with a row break so the capsule never leaves the screen on phones; calmer accent-ring capsule. **Commits:** b5f4e09, 2e88f84

### L-009 · 19:15 · Low contrast in the code editor · Fixed
- Line numbers, comments, file names and the "Output" label were below 4.5:1. **Files:** `app/globals.css` · **Commit:** b5f4e09
```css
--ce-gutter: #74654e; --ce-cmt: #6b5d47; --ce-out-label: #166534;  /* light */
```

### L-008 · 19:01 · Programming in C chapters C0 to C21 finished · Fixed
- **Commits:** 15379ee … f7b357b (one per chapter).

---

## Template

```
### L-0xx · HH:MM · short title · Status
- **Reported:** what you saw or asked (your words if short).
- **Cause:** why it happened (measured or read from the code).
- **Fix:** what changed.
- **Files:** paths · **Commit:** hash
\`\`\`ts
// the key code, if any
\`\`\`
- **Open / Owner / Watch:** anything left.
```


## L-058 · 30 Nov 2026 · Answer keys re-checked against data/Aggregated_Output.json
- **Cause:** I had flagged 11 keys for the owner. The repo's own key file settles them.
- **Result:** 10 match my working (OS 2021 AN Q13 A,B,C; 2022 FN Q63 153; 2025 FN Q51 65468; 2020 FN Q37 154.5-155.5; DB 2026 FN Q31 A,B,C; 2026 AN Q46 A; 2025 AN Q54 A,C,D; 2025 AN Q57 33; 2017 FN Q39 D; 2020 FN Q12 A).
- **Fixed:** OS 2023 FN Q27 key is A, C, D (FIFO included: a process that never finishes starves the queue behind it); the book said C, D. Edited os-v2-s4.ts.

## L-059 · 30 Nov 2026 · All 975 PYQs tagged; Forge in the lesson panel; C gaps
- **Tagging:** 975 of 975 tagged (script tag-pyqs-theory.py and tag-pyqs-rest.py, keyword rules on the question text, topic label as the base). One question (2023 FN Q47) had subject C but a DS tag, so DS Contents and panel disagreed; retagged to the C row c2 and worked in C8 (tree recursion, prints 3 8 16 13 24 50).
- **Shared row ids:** `hash` (Algo and DS) and `logic` (DM and Analytical) shared one tag key, so a chapter panel could list another book's questions. Rows now take an optional `tag` (catalog.ts); map keys algo-hash and numrel.
- **Forge lesson panel:** migration 0069 adds forge_items.study_book and study_chapter (226 of 330 items mapped by topic label); API `/api/forge/items?set=chapter&book=&chapter=`; list and answer dialog in the PYQs window (components/study/forge-lesson.tsx). Free sees the taster only plus a count; nothing redirects to the Test Centre.
- **Flashcards (Forge):** maths was shown as raw TeX; fixed with a shared ForgeText. The screen asked for 60 items; now up to 400. Count chips on the subject, difficulty and card-set choices.
- **C book:** lvalues (C3), prototypes (C6), memcpy/memmove/memset (C12), self-referential structures (C14): four programs checked by chapter-check.

## L-060 · 1 Dec 2026 · Other branches' questions, Blend, Forge counts, tiers tested
- **Data:** the 586 shared maths and aptitude questions a CS account sees (from EC, EE, DA, ME, CE papers) are tagged to chapter rows when the topic is in the CS syllabus (533); 53 are not and are never offered (scripts/tag-pyqs-shared.py). "Familiar" = has a chapter in our books.
- **Tag:** foreignBranch() (lib/branch/other-branch.ts) compares the question's paper with the account's branch, so a CS account sees ECE, EE, DA, ME and CE tags and an ECE account sees CS ones. scripts/test-other-branch.ts checks all six branches (7,306 checks).
- **Switch:** one global setting (store/use-other-branch-store.ts, default on); the repository filters every list by it, and the switch sits in Test Centre, flashcards, Spark, Browse, the lesson PYQ panel and Citadel Clash. Chips on questions in the exam, review, mistakes, bookmarks, flashcards, lesson panel and Citadel rounds; counts and sublabels in the subject, topic and Spark dropdowns; the books count them in Contents and show them in the panel.
- **Blend:** Forge availability was hard-coded 0; the bar showed the sliders, not the test; "of 65" ignored the volume; Spark could be taken from other subjects; Flashcards tab shown. Fixed (lib/exam/blend-plan.ts, 17 groups of edge cases; Forge questions registered by id only, kept out of every pool). Guest cap (15) now planned for and stated in the panel; mix-bar colours made distinct (the theme tints were nearly identical).
- **Flashcards:** PYQ count was 1561 (975 CS + 586 shared, unlabelled); now 975 + 533 familiar with a visible split and the switch. Forge difficulty codes E/M/H/X were read as words, so everything showed Medium.
- **Tested (Playwright, 248 checks):** unsigned, Free, Plus, Pro x desktop/phone x light/dark; plus one signed-in run with the real session (full volume 73, no guest cap, 22 Forge questions registered and shown in the exam). Plans and Forge responses were mocked per tier; the real account could not be changed. Note: the test account hit its monthly new-device limit (each signed-in browser run registers a device).

## L-061 · 1 Dec 2026 · TOC: all 77 tagged PYQs worked into the lessons; three key questions flagged
- **Done:** every question tagged to the six TOC rows (regular 26, closure 17, CFG/PDA 14, CF properties 8, TM 2, decidability 10) now has a worked example in the matching topic (content/study/CS/toc-pyq-a..d.ts, spread into each topic before its check block by scripts/wire-toc-pyq.py). Audit: `audit-pyq-coverage.ts toc` reports 0 unexplained; study-validate and tsc clean. Image questions were solved from the figures in public/images.
- **Numbering:** books cite the number in the bank id (2024 FN Q36), not the sequence number in Aggregated_Output (which was 50). The audit reads the id number.
- **Flag 1, 2025 FN Q44 (alpha beta alpha):** stored key C (L1 not regular). The working shows both languages regular (alpha can be a single symbol), option A. The lesson states the working and a key note.
- **Flag 2, 2021 FN Q26 (ends with 011):** stored key D, but option (d) has the accepting state looping on 1 and so accepts 0111. Option (a) is the correct DFA. Likely a reordered option set. Lesson explains the check and notes the mismatch.
- **Flag 3, 2021 AN Q18 option D:** printed as w x x w^R w^R (not context-free), key says it is context-free; matches w x x^R w^R. Probable transcription slip.
- **Also:** 2020 FN Q22 (odd number of 1s) is stored with all four options correct: none matches exactly (A makes 1111, B misses 10, C and D miss 01), so it is the marks-to-all case; the lesson shows the counter-examples.
- **Owner action:** check these three against the official papers; I changed no key.

## L-062 · 2 Dec 2026 · CN and DM: all 151 tagged PYQs worked into the lessons
- **Done:** Computer Networks 76 (layers 5, data link 18, IP 29, TCP 15, application 9) and Discrete Maths 75 (logic 6, FOL 8, sets 8, posets 3, groups 10, counting 7+3, recurrences 6, graphs 24 with colouring) now have a worked example each, in content/study/CS/cn-pyq-a..c.ts and dm-pyq-a..b.ts, spread into the topics by scripts/wire-pyq.py. Audit: 0 unexplained for toc, cn and dm; validator and tsc clean. Every number was recomputed (CRC remainders by register, fragment sizes by the multiple-of-8 rule, windows, DV updates); image questions read from public/images.
- **Key notes:** 2019 FN Q12 (Hamiltonian cycles) is stored with C and D accepted; the working gives (n-1)!/2, which equals 1 only at n = 3. 2024 AN Q63 (chromatic number of the octagon drawing) is taken from the key (2) with the colouring argument; I could not verify every chord from the picture.
- **Tool:** scripts/dump-pyq-rows.py dumps the tagged questions of chosen rows with keys and image names; scripts/wire-pyq.py inserts a worked-example map before each topic's check block (CRLF and LF aware).

## L-063 · 2 Dec 2026 · Flagged keys verified and corrected
- **Method (standing rule):** every flagged key is now settled by me, from the images and by recomputation, not left to the owner.
- **2025 FN Q44:** brute force on the definition: both languages regular. Key C changed to A.
- **2021 FN Q26:** read all four DFA pictures: (d) accepts 0111, (a) is the correct machine. Key D changed to A.
- **2021 AN Q18 option D:** printed w x x w^R w^R (not context-free) against key B, C, D; text corrected to w x x^R w^R in both bank files.
- **2020 FN Q22:** tested all four expressions on every string up to length 8: each one misses or adds strings (A misses 01, B misses 10, C and D miss 01). Marks-to-all stays as stored.
- **2019 FN Q12:** (n-1)!/2 is correct; "1" is true only at n = 3. Both stay accepted, as in the official key.
- **2024 AN Q63:** read the figure: 8 vertices on an octagon, with the 8 sides plus the 8 chords that skip two vertices, i.e. every edge joins vertices of opposite parity. The graph is bipartite: chromatic number 2. Key confirmed.
- **Files:** data/Aggregated_Output.json, public/data/questions.json, lessons toc-pyq-a, b, d, and supabase/migrations/0070_toc_key_corrections.sql (**owner runs it once**).

## L-064 · 2 Dec 2026 · Diagram quality (stacks, queues, hashing), track diagram counts, Forge rules
- **Cause (owner report):** the Stacks chapter (D4) drew a stack as one horizontal row of boxes, which looks like a queue, and showed postfix evaluation as a table. Queues (D5) had two figures and hashing (D12) had no hash-table figure although the engine has one.
- **Fix:** D4 now draws the stack as a vertical column (helper `stk`), with step-by-step push and pop frames, postfix evaluation as nine frames, a bracket-matching trace, an infix-to-postfix trace and a call-stack figure (7 figures, up from 5, 3 new diagrams plus 2 turned from tables or a row into real stack pictures). D5 gains a queue-in-array step-by-step figure and a two-stack queue trace. D12 gains a chaining step-by-step hash table and a linear-probing tombstone figure.
- **Check:** tsc and study-validate clean. The Data Structures pages are behind sign-in, so I could not screenshot them in the browser this turn; the figure kinds and fields were checked against the renderer (components/study/figures/linear.tsx). **Still to do:** a signed-in browser sweep of D4, D5, D12 in desktop and mobile, light and dark.
- **Still open from the owner's request:** review the figures of the other finished books (C, Data Structures D0-D16, Algorithms, Digital Logic, COA, OS, Databases) for the right structure in each picture. Known thin chapters: D13 graphs (one network figure), D14 sets and tries (two trees), D15 and D16 (none), D7.
- **Track:** gen-track.ts now shows diagrams v1, diagrams v2, net added and step-by-step counts per subject.
- **Forge, Plus rule:** Plus sees a chapter's Forge items from the last 7 days, or the 10 newest if fewer than 10 are that recent (app/api/forge/items/route.ts). Pro keeps the full archive; Free keeps the taster.
- **Forge, unmapped items:** scripts/forge-chapter-sql.py now places every label that has no tagged past-year question by hand (aptitude to the quant and analytical rows, CS labels to the chapter that teaches them). 330 of 330 items mapped; migration 0071_forge_chapter_fill.sql (**owner runs it once, after 0069**).

## L-065 · 2 Dec 2026 · Graph, disjoint-set and trie diagrams (Data Structures D13, D14)
- **Cause:** D13 had one real graph picture (BFS and DFS were tables or text) and D14 had two crude trees.
- **Fix:** D13 BFS and DFS are now step-by-step frames drawn on the graph itself (discovered vertices shaded, used edges bold, queue or stack in the caption). D14 gains path compression (before and after), union by rank (bad merge versus good merge) with two paragraphs of text (rank rule, 2^r nodes, O(m alpha(n))), and a trie built step by step. 5 new figures.
- **Check:** tsc and study-validate clean. Not yet seen in a signed-in browser (pages are behind sign-in).
- **Migration 0071:** reported done by the owner.

## L-066 · 2 Dec 2026 · Inventory gaps closed, thin Data Structures chapters, figure review of all v2 books
- **Added (Data Structures):** red-black trees in D9 (five rules, black height, height <= 2 log2(n+1), comparison with AVL, one figure); quadratic probing in D12 (primary versus secondary clustering, probe figure, warning on unreachable slots); XOR linked list in D3 (trace of the walk); preorder drawn on the tree in D7 (6 frames); a "which structure" decision diagram in D15; heap index arithmetic drawn on a heap in D16.
- **Review:** scripts/figure-review.ts counts diagrams, step-by-step figures and tables per chapter and writes docs/study-materials/v2/FIGURE-REVIEW.md. Result: 48 of the written v2 chapters are THIN (fewer than 3 real diagrams): most have exactly 2. These are the chapters to deepen next, book by book, with figures that show the right structure for the topic.
- **Not done in this entry:** the signed-in browser check (needs the owner's account) and the figure additions for the 48 thin chapters.

## L-067 · 2 Dec 2026 · Programming in C: 14 new diagrams in chapters 13 to 18
- **Added:** C13 function-pointer dispatch diagram, declaration-reading trace, array-of-pointers memory picture; C14 union byte overlay, struct node padding bytes, linked struct chain; C16 source-to-program pipeline, MAX(i++, j) double-evaluation trace; C17 static versus dynamic scope on the call stack, value-result in four memory frames; C18 file position and EOF in five frames, the number 12 as text versus binary bytes.
- **Check:** tsc and study-validate clean. Not yet seen in a browser (C pages need a browser pass: owner account not needed for C, the free chapters can be swept with scripts/book-browser-sweep.mjs, to run next).
- **Still thin (see FIGURE-REVIEW.md):** C20, C21; Data Structures D1, D2, D6, D11; Algorithms, Digital Logic, COA, OS, Databases chapters.

## L-068 · 2 Dec 2026 · C20 and C21 diagrams; the browser sweep was vacuous
- **Added:** C20 decision-flow diagram for any output question; C21 eight-pattern hub diagram.
- **Finding:** scripts/book-browser-sweep.mjs reported "all topics clean" for the C books but counted 0 figures on every topic, because a signed-out visitor is not served the lesson body. The earlier "clean" results for the browser sweep therefore proved nothing about figures. Check 9 of the final gate needs a signed-in session; until then it stays unchecked.

## L-069 · 3 Dec 2026 · First signed-in browser pass on the new figures
- **Method:** the test account was unlocked with supabase/qa/test-account-unlock.sql (owner ran it). A Playwright helper (untracked zz-figcheck.mjs, admin magic link, no captcha) opened each topic at desktop light (1440) and mobile dark (390): figures present, none wider than the page, step-by-step figures keep one size, no page errors, no sideways scroll. Lessons are deferred-loaded, so the helper waits 10 s after opening a topic.
- **Topics checked, all clean (0 wide, 0 unstable, 0 errors):** Stacks, Queues, Hashing, Graphs, Tries and disjoint sets, AVL and red-black, Trees, Choosing structures, C Pointers III, C Parameter passing, C Preprocessor, C Files, C Output-prediction, C Previous-year patterns. Not completed: C Structures (timed out, to rerun).
- **Bugs found and fixed:** (1) a pointer badge in an upright (single-column) array covered the value; now the pointer is named beside its cell (components/study/figures/linear.tsx), and the column reserves that space so step frames keep one size. (2) A trace figure with its own "step" column showed two step columns (the table adds a row number): removed from the declaration-reading figure, renamed in the macro trace. (3) The "which structure" decision diagram was unreadably small on a phone: narrowed from 720 to 520 wide.
- **Note:** the page formats some number-and-symbol text in captions as code chips (for example "40;"): cosmetic, noted, not changed.

## L-070 · 3 Dec 2026 · Programming in C: check 5 (keys) passed
- **Method:** no C compiler on this machine (gcc/clang/tcc absent, WSL has no distro, installing one was not permitted), so all 57 tagged C keys were recomputed by hand-tracing each program.
- **Result:** every key matches; the four figure-dependent ones (2024 FN Q30, 2026 AN Q19, 2023 FN Q36, Q47) stay as worked from their pictures. No key changed, no migration.
- **Track:** C passes checks 1, 2, 3 and 5 (6 of 10 at this point); twisted questions (check 7) and cross-links (check 8) followed in the next commit.

## L-071 · 3 Dec 2026 · Disk full on D: during the browser pass
- **Symptom:** the dev server logged "There is not enough space on the disk (os error 112)" while writing its Turbopack cache; D: had 239 MB free of 49 GB, and the signed-in check stalled.
- **Cause:** .next/dev (the Turbopack dev cache) had grown to 7.8 GB over several long dev sessions.
- **Fix:** stopped the dev server and the check, deleted .next (a pure build artifact), freed 7.8 GB, restarted. No source file was affected (git status and zero-byte scan clean, validator clean).
- **Rule:** delete .next after each long browser pass; next dev also rewrites next-env.d.ts and tsconfig.json, which are reverted with git checkout before committing.

## L-072 · 3 Dec 2026 · Signed-in browser pass: all 22 C chapters and 17 Data Structures chapters
- **Method:** zz-figcheck.mjs (admin magic link), desktop light 1440 and mobile dark 390, every figure visible, none wider than the page, step-by-step figures keep one size, no page errors.
- **Result:** 0 wide, 0 unstable, 0 page-side scroll, 0 errors in every chapter. Two false alarms were dev-server compile delays (a click timeout on C2 and an empty D15 body); both passed on rerun with a longer wait.
- **Track:** C and Data Structures each pass check 9; both now stand at 9 of 10 (only the owner sign-off, check 10, is open).

## L-073 · 3 Dec 2026 · Second-round review audit; three bank text/key fixes
- **Trigger:** owner asked for one more detailed pass over every uploaded ChatGPT and Gemini review and a base spec for the books.
- **Found:** many "defects" in the reviews were already fixed in the bank (2021_FN_Q27, 2022_FN_Q45, 2026_FN_Q21, 2025_AN_Q40, 2026_AN_Q41, 2024_FN_Q64, 2026_AN_Q51 all checked: text and key correct). One review (Spatial 1) wrongly doubted the key of 2024_FN_Q4 (18 cm is right: the long edge changes after two folds).
- **Real defects fixed in data/Aggregated_Output.json:** 2026_FN_Q46 options C and D (lost prime on f'), 2020_FN_Q35 option C ("II only"), 2021_AN_Q17 key letter C to A (smallest normalised positive = exponent 00000001, mantissa 0; the DB was already fixed by migration 0067, the JSON now matches).
- **Still open:** 2025_AN_Q50 option D text (needs the original paper), six DB keys, about 134 figure-dependent keys.
- **Deliverables:** docs/study-materials/v2/BOOK-BASE-SPEC.md and 01-REVIEW-MERGE-AND-PLAN.md for calculus, quantitative, analytical, spatial and verbal aptitude.

## L-074 · 3 Dec 2026 · Key verification round, 76 damaged images, 2025_AN_Q50 D
- **Verbal:** all 33 keys re-checked, all correct.
- **2025_AN_Q50 D:** printed right side had a spurious overline on A; fixed to AD + CD' in the JSON; migration 0072 holds the DB update (owner runs it). Key unchanged.
- **Databases:** the six open keys settled from images and recomputation; none needed a change.
- **Images:** 76 PNGs under public/images had a damaged first byte (broken in the browser). Replaced with valid copies from images/. New scripts/check-image-integrity.mjs: 1356 checked, 0 damaged.
- **Figure keys:** OS 9/9, Quant 13/13 and the computable Spatial/Analytical ones recomputed, all correct. Open doubt: 2022_FN_Q55.
- **Also:** pds-c12.ts string-literal note corrected (read-only memory, writing is undefined behaviour).


## L-075 · 3 Dec 2026 · Second full pass over every review merge doc
- **Trigger:** owner asked to go through the ChatGPT and Gemini reviews of every book once more, word by word, from Programming in C to Verbal, check them against the PYQs and update each merged doc.
- **Method:** each reviewer statement was checked against the bank, every key of the subjects not yet re-solved was recomputed (by hand, by numpy where needed, by program for the geometry puzzle 2022_FN_Q9, and from the pictures for figure questions), and each subject's gaps were listed with a policy tag and a PYQ anchor. 18 merge docs updated.
- **Keys:** no key changed in the bank. Open: 2021_FN_Q3 (picture measurement favours C, bank key A); 2023_FN_Q27 alternative key and 2020_FN_Q22 multi-key (grader is server-side, owner-run); 2017_FN_Q39 and 2022_FN_Q55 (optional confirmation).
- **Real data items found:** 2026_AN_Q35 token-definition spacing; 2020_FN_Q3 stem lacks the geometric-progression sentence; Quantitative typos (macoutrients, unpainted are, that that); picture captions crossed with option letters in 2019_FN_Q9 and 2021_FN_Q8; stray images 50.png and 54.png in public/images/2018-FN (unreferenced). Prepared for the next correction migration (0073), not written yet.
- **Mistake caught during the pass:** the Quantitative table first said "key C" for 2021_FN_Q8 (the picture caption) where the bank option is A; corrected before commit.
- **Gaps that matter most:** Networks (virtual-circuit switching, a named bullet with no teaching text), Theory of Computation (dovetailing, Mealy/Moore, 0 hits), Discrete Mathematics (conjugacy, 0 hits), Computer Organisation (inclusive/exclusive caches, 0 hits), Compiler (runtime environments, constant propagation).
- **Commit:** docs only; dev-server artifacts (next-env.d.ts, tsconfig.json) reverted first.

## L-076 · 3 Dec 2026 · Open keys settled; migration 0073
- **2023_FN_Q27:** bank had A, C, D; first-in first-out is starvation-free; key now C, D.
- **2021_FN_Q3:** bank key A, picture geometry and ExamSIDE say C; key now C.
- **2020_FN_Q22:** none of the four expressions is correct (brute force); stays Marks To All.
- **Text:** 2026_AN_Q35 spacing, 2020_FN_Q3 progression sentence, three typos. All in data/Aggregated_Output.json and supabase/migrations/0073_key_and_text_corrections.sql (owner runs it once).
- **Source limits:** gateoverflow and collegedunia returned 403; the official sheets were not reachable, so these rest on recomputation plus one published solution.

## L-077 · 3 Dec 2026 · Owner: DS chapters too thin (one diagram per topic, no traversals)
- **Cause:** heap, AVL, B-tree and BST chapters showed final trees or a single frame set; delete-min, build-heap, heapsort, decrease-key, double rotation, AVL delete, B-tree borrow and merge, and BST search, insert and delete cases had no step-by-step trace.
- **Fix (frame figures, each simulated so the steps are exact):** heap d10-f2 to f7 (insert, delete-min, wrong-child trap, build-heap, heapsort, decrease-key) plus a decrease-key and arbitrary-delete section and a cost table; AVL d9-f5 to f7 (LR double rotation, full 10..25 build with three rotations, delete with a balanced child) plus a deletion section; B-tree d11-f4 to f6 (order-3 build, borrow, cascading merge) plus the underflow rules; BST d8-f5 to f7 (search found and absent, eight-key insert sequence, leaf, one-child and two-child delete).
- **Merge docs:** section 9 added to all 10 written books: complete as-built contents (chapters, sections, figures, examples), generated from the chapter files.
- **Commits:** 2344781, aef681e, d7af2d7 and two more (B-tree, BST). tsc and study-validate pass. Not yet checked: browser view in light and dark, desktop and mobile.
- **Still open:** audit of the C chapters and the remaining DS chapters (queues, recursion, hashing) for the same depth; Compiler and Linear Algebra books not started.

## L-078 · 3 Dec 2026 · Reference material analysed (Unacademy notes in depth)
- **Folder:** reference material (2.6 GB, 299 PDFs). Unacademy notes (12 PDFs, about 2,500 pages) fully text-extracted, outlined (docs/study-materials/v2/reference-analysis/unacademy-outlines/), measured, 12 pages viewed, about 15 passages read. Not read line by line.
- **Output:** docs/study-materials/v2/reference-analysis/REFERENCE-MATERIAL-ANALYSIS.md (inventory, teaching moves to copy, per-subject strengths, verified gaps in our books, priority list).
- **Not readable:** AIR 1 notes, Made Easy workbooks, several textbooks are scans (0 characters per page); need OCR. PYQ files inventoried only.
- **Verified gaps (0 hits in content/study):** TOC state-equivalence minimisation, LBA, right quotient, dovetailing; OS compare-and-swap, lock variable; DBMS graph-based protocols, ER specialization/generalization, irrecoverable schedules; Networks Manchester, leaky/token bucket; COA Flynn, VLIW; DL race-around, 7-segment; Algorithms OBST, multistage, amortized, TSP; DM Havel-Hakimi, well-ordered, Burnside. Compiler, Linear Algebra, Calculus, Probability have no books.

## L-079 · 3 Dec 2026 · Books v3 specified (owner: exercises not GATE standard; interlinked concepts)
- **Measured:** 8 of 10 books have no step-by-step frame sequences and average about 2 figures per chapter; 74 chapters are in the old block format. Exercises: 5 to 9 questions per chapter, average question text 44 to 94 characters for items marked 2 marks; real GATE 2-mark median 361 characters (1-mark 231) in our own bank.
- **Written:** docs/study-materials/v3/00-BOOKS-V3-SPEC-AND-BUILD-PLAN.md (changelog, chapter gates T1 to T14 incl. concept maps and the GATE-level exercise standard, work packages, source hierarchy, what is not done) and 01-PYQ-VOLUMES-TAXONOMY.md (430 topics, 3,903 PYQs, coverage status).
- **Not done:** GFG short notes and GATE-O-Pedia read-through, deep Unacademy-vs-textbook pass per subject, PYQ extraction from the Volumes, OCR, the exercise rebuild itself.

## L-080 · 3 Dec 2026 · GFG short notes, GATE-O-Pedia, textbooks analysed; Short Notes decision
- **Owner decision:** Short Notes is a separate entry on each book's contents page (not a chapter page), bundled with the book purchase, tabbed but looking different; analyse and strategise first, then research design and use 5 to 10 design skills, then build.
- **Written:** docs/study-materials/v3/02-SHORT-NOTES-HANDBOOK-AND-TEXTBOOKS-ANALYSIS.md. Textbook editions identified (Networks and DBMS 4th editions, CLRS 3rd, Rosen 7th: outdated only in non-syllabus content); no downloads made (files look like unofficial copies).
- **New verified gaps:** subtract-and-conquer master theorem, Toom-Cook, optimal merge pattern, left factoring, leaders and basic blocks, indirect triples, VLSM, canonical cover, line graph, dominating set, LU decomposition, null/row/column space, Bayes, Jacobian.
- **Rule recorded:** reference notes are copyrighted; our books must be original text.

## L-081 · 11 Dec 2026 · Array figure: pointer pill covered the cell value (Clock hand)
- **Cause:** in a grid (rows > 1) the pointer is a badge in the cell's top corner, and the value is centred, so the badge hid part of the digit.
- **Fix:** components/study/figures/linear.tsx drops the value 4 px lower in a grid cell that has a pointer. The pill sits above it.
- **Check:** Clock figure s6-f6 browser-checked at 390 and 1440 earlier (no overflow); re-check of this nudge pending with the next figure batch.

## L-082 · 11 Dec 2026 · Owner: Interview section felt unlike Study
- **Cause:** the interview reader was a separate layout (sticky room bar, plain outline, side cards); no tabs, rail progress, focus mode, floating dock or Mentor.
- **Fix:** lessons now open in the Study lesson shell via lib/interview/to-study.ts (Markdown to Study nodes) and components/interview/iv-lesson.tsx. The dock swaps PYQs for Interview Qs and Calc for a Code compiler window (lesson-tools.tsx `dock`). Home rebuilt like the Study hub. New Kit room (STAR, introduce yourself, questions to ask, day-of checklist). Mock interview shows a per-question timer. Plan: docs/design/INTERVIEW-IA-V2.md.
- **Check:** tsc and eslint pass; desktop and mobile screenshots of lesson, home and kit looked right (light only). Not yet checked: dark mode, the other Interview pages (Learn, Practise, Review) in the new style.
- **Known gaps:** old interview highlights (DB notes) do not show in the lesson, which now uses Study highlights; Interview Qs panel is empty for chapters with no tagged cards; Mock has no saved history; Kit is device-only.

## L-083 · 11 Dec 2026 · Interview follow-ups to L-082
- **Done:** dark mode of lesson, home and Kit checked (desktop and mobile, no side scroll). Learn page has a search over every lesson. Notebook now also lists highlights made in the Study-style lesson shell (read from /api/study/notes, matched by "Book: Lesson"), editable and deletable. Interview Qs window falls back to the book's cards when a chapter has none. Mock interview keeps the last 20 sessions on this device and shows them on the start screen.
- **Still open:** mock types (behavioural, coding, HR) need question data; Kit and mock history are device-only; Practise and Review pages not restyled beyond the shared card style.

## L-084 · 11 Dec 2026, evening IST · Owner: Interview must not share Study's books and tabs; full fresh redesign
- **Cause:** v2 (L-082) reused the Study lesson shell, tab strip, Book button and pastel tile grids, so Interview looked like a copy of Study.
- **Fix (Interview Studio v3):** research from both Gemini responses (D:\Projects\interview-books\gemini-response-1/2.txt) and docs/design/INTERVIEW-STUDIO-V3.md. Its own world in components/interview/studio.css: warm paper / soot, hairline rules, the app fonts (IBM Plex was tried and removed at the owner's request), one accent per role, borders-only depth. It works by re-reading the app's own variables inside .iv-studio, so every older interview screen changes world too.
  Rail with seven places (Today, Library, Drill, Mock Room, Stories, Review, Last night) and a countdown; folds to icons in a lesson; segmented strip on phones. Today = countdown ruler, one next step (ranked by chance of being asked), three steps, weak spots, readiness by role, Mock Room, Stories. Library = roles and books on the left, lessons ranked by how often asked (front-matter likelihood: 471 high, 135 medium, 2 low), search, sort, short path. Mock Room = round picker, live timer (amber 2 min, red 3 min), scorecard Content / Coverage / Delivery (delivery measured from the answer text: spoken length, filler words), past rounds table with change. Drill rebuilt as a ledger. Stories header rebuilt; copy now says saved to your account (migration 0074 applied by owner). Lessons have no Study tab strip; Study tabs no longer keep interview tabs.
- **Checked:** desktop 1440 and phone 390, light and dark, for Today, Library, Mock Room, Drill, Stories, Review and a lesson; no side scroll. tsc clean, eslint clean.
- **Still open:** dock windows (Notes, Code, Interview Qs, Mentor) are portalled outside .iv-studio, so they keep the app look; Review, Notebook, Last night, Code lab and SQL bodies use the re-skin only, not a rebuild; no spoken (microphone) answers yet.
- **Dev note:** a Turbopack Google-font fetch error (DotGothic16 in app/layout.tsx) appeared once in dev and cleared on restart; not caused by this change.
- **Commit:** see git log, 'Interview Studio v3'.

## L-085 · 11 Dec 2026, night IST · Interview Studio follow-ups to L-084
- **Dock windows:** Notes, Code, Interview Qs and the Mentor are portalled to <body>, outside .iv-studio, so they kept the app look. Fix: InterviewDock takes a className; the Portal wraps its windows in a display:contents element with `iv-tokens` and the Plex font classes (components/interview/studio-fonts.ts); studio.css now applies its tokens and component rules to `:is(.iv-studio, .iv-tokens)`. The dock buttons lose their lift inside the Studio.
- **Review rebuilt:** one place with two views (Fix list, Notebook) under a shared header (components/interview/review-head.tsx). Fix list shows five open mistakes at a time with the real question text (from attempt detail.q), why it was wrong, wrong n of m, last date (IST) and Retry; then weak skills by share answered right, practice by kind, reading by role. Notebook: search, colour filter, copy as Markdown, lessons as sheets in two columns, inline note editing.
- **Spoken answers:** Mock Room has Speak it (browser speech recognition, en-IN, continuous); text lands in the answer box; the button is hidden where the browser has none. With speech, Delivery shows real spoken time and words a minute (fast over 170, slow under 110).
- **Checked:** 1440 and 390, light and dark: Review, Notebook, a lesson with Code and Interview Qs open, a live Mock question. tsc and eslint clean.
- **Still open:** Last night, Code lab and SQL bodies use the re-skin only; speech recognition was not tested with a real microphone in headless runs.

## L-086 · 12 Dec 2026 · Whole-app redesign: shell (concept C chosen by owner)
- **Owner:** disliked the first shell (left rail + top search, branch redesign/shell-try-1 history). Asked for research on Outlyn (outlyn.ai, a GATE CS prep product): public site is white and near-black, medium-weight tight headlines, pill buttons, big rounded sheets, hairlines, no shadows, one blue. Four navigation concepts were mocked (scratchpad concept-a..d); owner chose C, the floating bottom dock.
- **Built (local, not pushed):** five places (lib/nav/destinations.ts: Today, Study, Tests, Interview, Clash) as a floating dock on every screen with Search and Mentor (components/layout/app-rail.tsx NavDock); the current place's pages as underline tabs under the top bar (SectionStrip); old 8-item top nav, More sheet and bottom tab bar removed; Tools moved under Tests; paper and soot tokens plus flat cards and buttons in app/rx-desk.css (Classic look only). Old screens keep their layouts until each is rebuilt.
- **Still to do:** rebuild each screen (Today first, black next-step card), pages that still use old pastel tiles, dock vs the dev-tools badge on phones (dev only), Citadel Clash keeps its own shell.
- **Not tried:** signing in to Outlyn to see the logged-in app (owner asked; I do not create accounts on other services or take passwords; owner to share screenshots).

## L-087 · 12 Dec 2026 · Redesign build: Swiss Poster + Forest base, Notebook reading areas
- **Owner:** chose Swiss Poster with Forest as the base; Notebook (keeps its paper, margin and strip colours; Forest accent inside) for Study and Interview reading; navbar retained, Dashboard renamed Home; phones should let the browser address bar hide on scroll; later Looks: Sticker Bento, Liquid Glass, Acid Mono, Tactile Console, Terminal, Manuscript.
- **Done:** reverted the trial dock shell (topbar, client-layout, bottom bar, iv-nav restored; app-rail and lib/nav removed). app/rx-desk.css rewritten: Forest tokens (brand ramp, tints = notebook strip colours), flat Swiss cards, buttons, navbar and tab bar, Today styles, Notebook paper for .study-lesson and .iv-studio, phone scroll change. Caveat added as --font-hand (headings of notebook areas only).
- **Phone scroll:** below 1024px body, wrapper, main and #app-scroll no longer scroll internally, so the document scrolls and Chrome can hide its bar. Not verifiable in headless; check on a phone. Side effects to watch: scroll position restore in lessons (uses #app-scroll), sticky outline panels.
- **Open:** hydration warning seen on /test-centre in dev (not investigated); remaining screens still carry old pastel layout inside the new tokens.

## L-088 · 12 Dec 2026 · Redesign pass 2: remaining screens in Swiss + Forest
- **Cause 1:** active tab/pill text was unreadable (dark on forest) on Review and Profile: globals.css forces `:has(> .nav-active-pill) { color: lilac-ink !important }`. **Fix:** override in rx-desk.css to the accent ink.
- **Cause 2:** lavender/indigo/magenta leftovers: `.grad-brand` heroes (Profile header), `.plan-peri` (Study "Every book is unlocked"), indigo/violet buttons (Suggest a bio, Validate answer), tinted selected pills (`--btn` followed the card tint), exam header/palette (`--tint-lilac`/`--tint-peri`), results gradient washes. **Fix:** rx-desk.css overrides (forest buttons, paper heroes, forest plan-peri, `--btn` = accent, exam head/side paper with ink rule); results page container and glow blobs replaced with a paper sheet; Test Centre sticker and step pills made square and the grey blob removed.
- **Cause 3:** Review tab strip (4 tabs) was wider than a phone once the page itself scrolls (side scroll). **Fix:** strip scrolls inside itself (`overflow-x-auto no-scrollbar`, tabs `shrink-0`); desktop strip does not shrink. Swept 14 phone screens: no side scroll.
- **Navbar icons:** now use the text colour (no multicolour tints); the icon group has an ink hairline box.
- **Hydration warning:** "Hydration failed" seen in dev during scripted runs; not reproduced in two clean reruns. The script flips `html.dark` right after load, which can land mid-hydration on a slow dev compile, so treated as a test-script artefact. Re-check if it appears in normal use.
- **Not done:** results accuracy figure still blue gradient; revision chart tints; Interview inner pages. Commit: see git log (local, not pushed).

## L-089 · 12 Dec 2026 · CI failed after the redesign push: results screen scrolled on phones
- **Cause:** the phone page-scroll rule (L-087) made the document scroll below 1024px; the results page is designed to fit one 390x664 screen with no page scroll, so e2e-smoke "results 390px fits one screen" failed (light and dark) and blocked the deploy. Lint failure is informational (continue-on-error).
- **Fix:** results container has `.results-fit`; the phone scroll block in app/rx-desk.css skips any page containing it. Full scripts/e2e-smoke.mjs run against dev: all checks passed.
- **Lesson:** run scripts/e2e-smoke.mjs before pushing UI changes.


## L-090 · 12 Dec 2026 · Six new Looks recomposed; calculator, Terminal and motion fixes found while testing
- **Scope:** Sticker Bento, Liquid Glass, Acid Mono, Tactile Console, Terminal, Manuscript now recompose navigation, Home, Test Centre, Results and the Review header per look (generator `scripts/gen-looks-studio.py` is the single source of `app/looks-studio.css`).
- **Cause 1:** Sticker's `main .grid { gap: 1.1rem }` also hit the exam calculator (inside `main`), making it taller than a phone screen so the "tap outside closes it" smoke checks failed. **Fix:** rule excludes exam pages and `.calc-root`.
- **Cause 2:** Terminal's `[ ]` bracket pseudo-content was read as part of each button's accessible name (broke `getByRole` and screen readers). **Fix:** every decorative `content:` in the generator now has empty alt text (`/ ""`).
- **Cause 3:** Terminal scanlines animated `background-position` on a full-screen fixed layer with a blend mode (full repaint each frame; headless Chrome crashed). **Fix:** compositor-only `transform` animation, no blend mode.
- **Cause 4:** Classic calculator and many pages still carried the old pastel/pill/offset-shadow style. **Fix:** Forest calculator, plus a Classic normaliser in `app/rx-desk.css` (squared and flattened legacy buttons, tabs, inputs, gradient cards, arbitrary-radius classes). Old `.fixed`/dialog button rules in globals.css have ID-level specificity, so calculator rules use `:is(#exam-root, .fixed).calc-root` and a repeated class.
- **Cause 5:** Liquid dark muted text 4.33:1 and Tactile light results text 4.23:1. **Fix:** token tweaks.
- **Intermittent:** React hydration error #418 seen once on /revision (Sticker) and once on /analytics phone dark (Terminal); not reproduced in 12 further loads across Sticker, Clay and Classic, so not look-specific. Needs a time-dependent text audit later.
- **Testing lesson:** run one smoke at a time and let it finish (parallel runs and killing at a short timeout produce fake "Page crashed" failures); use a production build for stable runs.
- **Motion layer (app/motion-fx.css, components/ui/roll-text.tsx):** slide-up text hover on navbar and footer labels, Classic button slide-up fill, scroll-driven card reveal, link-card lift; hover-only, reduced-motion safe, off in exams.
- **Verified:** tsc clean; production build; e2e-smoke 118/118 for Classic and all six looks.

## L-091 · 12 Dec 2026 · Classic navbar, Mocks hero, Flashcards chips, Design Studio preview
- **Navbar:** boxed pill dock with a filled active pill and a red-gradient Citadel button looked off against Swiss Poster. **Fix:** text-only uppercase items on the hairline bar, a 4px forest rule that glides under the active page, Citadel as a plain item with a red icon; tighter spacing from 1024 to 1699px so the dock never touches the wordmark or the action cluster (it overlapped at 1440).
- **Mocks hero:** lavender gradient card. **Fix:** a rule flattens large coloured-gradient heroes to paper with an ink top rule and hides glow blobs; the time-split bar uses accent-scale tones.
- **Flashcards page:** the "Other branches' questions" toggle showed twice (header plus the Flashcards view). **Fix:** header toggle hidden when the view is Flashcards.
- **Design Studio preview:** scrollbars and clipped content in the 176px iframe (phone-width page-scroll rule applied inside it). **Fix:** iframe `scrolling="no"` and overflow hidden. Classic now named Classic / Swiss Poster with a matching blurb and swatch.

## L-092 · 12 Dec 2026 · Premium Home (signed-out landing), per-letter nav hover
- **Why:** owner chose mockup K (editorial Swiss, kinetic) and asked to start from Home. The old pastel welcome card above a guest dashboard did not feel premium.
- **Built:** `components/landing/landing.tsx` + `app/landing.css`. Signed-out Home is now hero, marquee, scrub statement, pinned 4-step story with rolling counter, pinned horizontal toolkit gallery, stacking week cards and a full-screen curtain footer (real legal and social links, real stats from `BANK_SUMMARY`). Progress bar and a 64px ring cursor (fine pointers only). Phones and narrow screens: pinning and curtain are off, sections stack, the toolkit becomes a swipe row.
- **Per-letter hover:** `RollText` now rolls each letter with a 24ms stagger (navbar, footer links, buttons); plain text copy for screen readers; off for reduced motion and in exams.
- **Bug found while building:** the sticky curtain footer showed as a dark strip above the hero and below the page (scroller padding) and had no scroll room. **Fix:** wrap gets `margin-bottom: var(--H)`, footer hidden until the wrap's bottom reaches it, `bottom: -2rem` and `.ld` margin cancel the desktop padding. On phones the page scrolls, not `#app-scroll`, so the scroll code detects that.
- **Open:** signed-in Home restyle (mockup V), plan names Start/Rank/Topper in the real app (needs owner scope), dark-mode visual pass of the landing.
- **Verified:** tsc, eslint, production build, Classic e2e smoke all pass.

## L-093 · 13 Dec 2026 · Navbar, full-bleed landing, mobile effects, plan names
- **Plan names:** display labels now Start / Rank / Topper (ids free/plus/pro unchanged).
- **Navbar:** text-only items (no icons), RENYXERA text wordmark, desktop actions reorganised: Search, Results, Theme, a Workspace menu (AI chat, planner, to-do, focus target, tools), branch, account. Phones keep the old icon cluster. Scrollbar thumb is forest green in Classic.
- **Cursor:** dot that inverts what is under it (visible on dark), OPEN disc over cards, native cursor hidden on Home.
- **Landing:** hero fits one screen at any size (sized from the scroller height); full bleed (scroller and page-shell padding removed on Home); pinned story shortened to 2.5 screens; on phones pinning, gallery, stacking and the curtain footer all work, using the measured top bar and dock heights (--T, --B, --O).
- **Other:** Today restyle, Study hide-read toggle and readable stamps, pinned plans and grouped comparison table on Pricing. Logo prompts: docs/brand/LOGO-MASTER-PROMPT.md.
- **Not visually checked:** signed-in Today, Study toggle, Pricing on phone, dark mode of the landing.
- **Verified:** tsc, production build, Classic smoke pass.

## L-094 · 13 Dec 2026 · Editorial pass: app cursor, Workspace sheet, Citadel nav, signed-in Home, screen headers, Test centre, Results
- **Cursor (pink on green):** the landing-only difference-blend dot made pink on green buttons and vanished over the navbar. Replaced by a global `AppCursor` (components/ui/app-cursor.tsx): the dot reads the surface under it, black on light and green, green on black; over `[data-cur]` it becomes a solid OPEN disc. Classic look only, never in exams.
- **Navbar:** Workspace is now a full-width sheet (click to open, Escape closes, five numbered tiles, paper/branch row) replacing the dropdown. GATE CS chip removed from the bar (branch is changed in the sheet or Profile). Citadel Clash keeps the game's brown-crimson and gold with cut corners. Leaderboard "new results" state is green, not rose.
- **Home:** one page for everyone. Signed-in students get the landing with their name, own numbers, Resume/Start, and a Today row. The old dashboard moved to Analytics (`components/dashboard/dashboard-sections.tsx`).
- **Headers:** shared editorial header (`components/ui/editorial.tsx`, `app/editorial.css`) on Test centre, Study, AI desk, Review, Analytics, Pricing, Tools.
- **Test centre** rebuilt (dark mission block, modes grid, recent attempts table). **Exam results** rebuilt (dark score block, breakdown, question grid).
- **Pinned plans:** cards were a blank gap under the taller Pricing header; reveal now starts while the stage enters.
- **Logo:** interim BrandMark SVG (ink stem, forest bowl, bright leg); prompts v3 ask for a green and black premium mix.

## L-095 · 13 Dec 2026 · Footer overflow, cursor over text, scrollbar gutter
- **Seen:** Home footer content overflowed its fixed viewport-height curtain (heading touched link columns, wordmark overlapped Disclaimer, copyright row cut off); the cursor dot vanished over black/green words; a separate scrollbar strip sat beside the page; the dot froze at the grab point while dragging a scrollbar.
- **Cause:** `.ld-ft` height is the viewport height but its type sizes were width-based only; the dot colour followed the background, not the text on it; native bar reserves a gutter; pointer events stop over a native bar.
- **Fix:** footer sizes use `vh` caps and a flex gap; dot has an opposite-colour ring; new `AppScrollbar` (native bar hidden in Classic desktop, thumb inside the page, colour follows the surface); cursor listens in capture phase and hides on mouseout.
- **Code:** app/landing.css, app/rx-desk.css, components/ui/app-scrollbar.tsx, components/ui/app-cursor.tsx.

## L-096 · 13 Dec 2026 · Brand marks and intro replaced
- **Change:** owner's R mark and tree (Mentor) mark redrawn as vector (`scripts/make-brand-svgs.py` → `public/brand/renyxera-mark.svg`, `mentor-mark.svg`, 1920px PNGs); the gaps beside the tree's stem carry a faceted fill stepping from #3FCF95 to #0F6B4A. Favicons, PWA, maskable, apple-touch, OAuth icons regenerated from the R. `BrandMark`, `MentorLogo`, auth modal and navbar use them; wordmark gradient is now green. New splash (leaves assemble, letters rise, line fills, upward wipe).
- **Code:** components/brand/*, components/layout/launch-intro.tsx, topbar.tsx, auth-modal.tsx, app/globals.css.
- **Not done:** OG/promo images and the `video/` assets still show the old art.

## L-097 · 13 Dec 2026 · Mentor logo redesigned (no sparkle, no bubble)
- **Change:** owner rejected the Gemini-like sparkle and the chat bubble. After research (AI marks converge on gradient circles/sparkles; 2026 branding moves to flat, layered, motion-ready marks; named states and honest motion for assistants) the Mentor mark is a four-petal leaf pinwheel from the R's greens. States: still, blink, think (petals open like an aperture and turn), speak (opens once and settles); hover turns it a quarter; static under reduced motion. The R mark got hover (leaves slide apart) and load (leaves breathe) modes.
- **Code:** components/brand/mentor-logo.tsx, wordmark.tsx, app/globals.css, scripts/make-brand-svgs.py, public/brand/mentor-mark*.

## L-098 · 13 Dec 2026 · CI smoke crashed after the new intro (check job)
- **Symptom:** GitHub Actions `check` failed in the end-to-end smoke: `smoke run crashed: locator.click: Timeout 30000ms exceeded` right after "calculator closes on a quick tap outside" (the guest exam flow).
- **Cause:** the new splash is built from one span per letter and stayed in the page, hidden, after it finished. The smoke step picks answer option A with `getByText(/^A$/).first()`, and the first match was the hidden "A" of the splash, so the click waited 30 s for an element that never shows.
- **Fix:** the splash now removes itself once its exit animation ends (`useState`, returns null), so its letters are never found by text search or read by screen readers; the smoke test now picks only visible matches (`text=/^A$/ >> visible=true`).
- **Code:** components/layout/launch-intro.tsx, scripts/e2e-smoke.mjs.

## L-099 · 13 Dec 2026 · Mentor and R mark motion reworked; RENYXERA nameplate
- **Change:** Mentor "think": each leaf turns four quarter turns on its own centre changing colour (leaf after leaf), then the four leaves close into a circle with a hairline gap, hold, open, repeat; "speak" and hover are one quarter turn. R mark hover and load: the two leaves trade colours, shapes do not move. New `BrandPlate` nameplate (owner's pick of 10): logo first, the ink plate opens from behind it so the logo moves right and the name (Unbounded 700, new `--font-wordmark`) is revealed; then cream, light green and dark green colour waves, no glow; phone shows the logo only. Used in the navbar and on login/signup.
- **Code:** components/brand/wordmark.tsx, mentor-logo.tsx, app/globals.css, app/layout.tsx, components/layout/topbar.tsx, app/(auth)/layout.tsx.
- **Not done:** the footer big word and the splash still use the old type; owner still to choose among the other wordmark styles for those.


## L-100 · 13 Dec 2026 · Nameplate redone with the owner's lettering; splash updated
- **Change:** BrandPlate now uses the owner's traced lettering (components/brand/wordmark-paths.ts), no background, full logo height. Opening: plate slides out from behind the logo (logo moves right) while each letter rolls up (dark green, light green, text colour). Splash (`closing`): two flat colour bands sweep right to left and erase the name while the plate slides back left and the logo follows. Leaves swap once after opening and once after closing. Unbounded font removed.
- **Code:** components/brand/wordmark.tsx, wordmark-paths.ts, app/globals.css (.brand-plate), components/layout/launch-intro.tsx, app/layout.tsx.
- **Not done:** footer big word, OG/promo images still on old lettering; production build + smoke not yet run for this change; not pushed.

## L-101 · 13 Dec 2026 · Mobile full-screen menu, dock hide on scroll, leaf cursor
- **Change:** Mentor "think" is only the turn-on-own-centre (circle removed); the navbar Mentor button has no animation. Phone: one Workspace button in the navbar and the dock's More open a full-screen menu (Workspace + More) that sweeps three colour layers on open and close; the dock hides on scroll down and returns on scroll up, and its active pill flashes the three colours on page switch. Cursor: leaf shape (square top-left), thick ring, short smooth three-colour tail at the back, bigger OPEN text, OPEN over any large internal link; the cursor now lives in the top layer so it no longer hides behind full-screen views (AI Mentor full mode, book contents).
- **Cause (cursor hidden):** it sat in a normal stacking context, so dialogs and full-screen portals drew above it.
- **Incident:** the D: drive filled up (ENOSPC) during a production build; freed 10 GB by deleting the generated .next folder.
- **Code:** components/layout/mobile-menu.tsx, bottom-tab-bar.tsx, topbar.tsx, mentor-nav-button.tsx, components/ui/app-cursor.tsx, app/rx-desk.css, app/globals.css.

## L-102 · 13 Dec 2026 · Cursor covered the whole app (opaque ::backdrop) + Test Centre redesign
- **Symptom:** any screenshot of a real page went solid cream while the cursor was shown; the cursor (top layer, `popover`) painted a full-screen background-coloured backdrop over the app.
- **Cause:** two global rules `::backdrop { background: var(--background) }` (app/globals.css) also match popover backdrops; since the cursor became a top-layer popover (L-101) it painted a full-screen opaque layer. Found by disabling rules in halves until the page rendered.
- **Fix:** the rules now apply to `:fullscreen::backdrop` only, and `.app-cur::backdrop`, `.app-cur-tail::backdrop` are transparent. Verified: page renders with both popovers open.
- **Change (Test Centre):** hub and menu keep only Build a test, Mocks, History (Practice, Flashcards, Citadel Clash removed; /test-centre/practice redirects to Build). Build a test rebuilt as four numbered steps: 01 Source (four cards), 02 Test type (five cards, replaces the dropdown), 03 Scope, 04 deploy bar; blueprint panel stays. Research: UWorld create-test flow, design-system guidance (cards for 5 or fewer choices, live summary, progressive disclosure).
- **Code:** app/globals.css, app/(dashboard)/setup/page.tsx, test-centre/page.tsx, practice/page.tsx, components/layout/test-centre-menu.tsx, test-centre-bar.tsx.
- **Not done:** Mocks and History screens not yet redesigned; Forge/Spark/Blend and custom builder flows not yet checked end to end.

## L-103 · 13 Dec 2026 · Google result: globe icon and "Did you mean rexera"
- **Symptom:** Google search for "renyxera" showed a grey globe instead of the logo and suggested "rexera".
- **Cause:** only 16px and 32px favicons and no /favicon.ico (Google needs a square icon of at least 48px, ideally also /favicon.ico). "Did you mean" is Google's spelling correction for a brand it does not know yet.
- **Fix:** added favicon.ico (16-64px), 48px and 192px icon links, and `alternateName` in the WebSite JSON-LD. Wordmark in the navbar reduced from 40px to 30px; new leaf-thumb switch and button press/hover effects (globals.css).
- **Owner steps (Google, cannot be done in code):** in Search Console request indexing for the home page; the globe stays until Google re-crawls the icon (days to weeks). The "did you mean" fades as more pages and links use the exact name RENYXERA.
- **Code:** app/layout.tsx, app/favicon.ico, public/brand/favicon-48.png, app/globals.css.

## L-104 · 13 Dec 2026 · Selected filter chip unreadable (all Segmented controls, classic look)
- **Symptom:** in History the selected "All" chip was a dark navy blob with invisible text.
- **Cause:** the classic-look rule in rx-desk.css styled the selected state for `aria-selected`/`aria-pressed` only; Segmented uses `aria-checked`, so the thumb kept the old navy fill under dark text.
- **Fix:** added `[aria-checked="true"]` to the selected rule and hid the thumb in the classic look. History rebuilt (summary strip, table rows, score bars, empty states).
- **Code:** app/rx-desk.css, app/(dashboard)/test-centre/history/page.tsx.

## L-105 · 13 Dec 2026 · Navbar: Mentor + Focus target up front, Leaderboard moved into Workspace
- **Change:** top bar (desktop and phone) now shows AI Mentor and a new Focus target button where the trophy was; Leaderboard is a tile in the Workspace menu (desktop sheet has six tiles, phone menu too). Focus target button: leaf-cornered tile, outlined / mint with % when a target is set / solid when open. Mentor logo enlarged (38px desktop, 34px phone). Desktop "Ctrl K" hint hidden below 1600px to make room.
- **Cause (logo looked tiny on phones):** `.topbar-island .nav-act svg { 16px }` forced every navbar SVG to 16px, including the Mentor logo; exempted `.mentor-logo svg`.
- **Code:** components/layout/topbar.tsx, focus-nav-button.tsx (new), mentor-nav-button.tsx, mobile-menu.tsx, leaderboard-panel.tsx (`bare` prop: the panel stays mounted, the trophy button is hidden), app/globals.css, app/rx-desk.css.

## L-106 · 13 Dec 2026 · Mocks redesigned; results stat row
- **Change:** Mocks screen rebuilt in the Swiss style: header, one "ticket" for the live or next paper (countdown or start button), your record (or a sign-in card), weekly challenge strip, exam-day timeline, coming-up and past-mocks tables. Same logic as before (start, resume, entry window, results release).
- **Bug found:** every date and time on this screen used the device time zone; all now use Asia/Kolkata (lib/time/ist.ts) and say IST. Results link now goes to /test-centre/mocks/results.
- **Results:** the four score stats (accuracy, correct, wrong, time taken) wrap onto two rows; now one row.
- **Checked, not changed:** exam hall (session) and results already use the editorial layout; looked at both at 1440 and 390.
- **Code:** app/(dashboard)/mocks/page.tsx, app/editorial.css.

## L-107 · 13 Dec 2026 · Blank Home on phones after navigating from another screen; Home "Start a test" button unreadable
- **Symptom 1:** on a phone, tapping Home from another screen showed a blank page (document 621,168px tall). A direct load of Home was fine.
- **Cause:** Home sizes its sections from `--H`, measured from the scroller's height. After a client-side navigation on a phone the scroller briefly sized to its own content, so the measured height fed back into the sections' heights every frame (runaway loop).
- **Fix:** `--H` is capped at the window height (components/landing/landing.tsx). Checked in the dev server at 390px: client-side navigation now gives a 9,234px page with the hero visible.
- **Symptom 2:** signed-in Home: the main button ("Start a test") was a solid dark block with no visible label. **Cause:** a global link colour made link-style `.ld-btn` ink on ink (the button version was fine). **Fix:** `a.ld-btn` colours set in app/landing.css. Verified colour in the dev server.
- **Other edits today (not built or tested yet):** switch track is leaf-shaped and its thumb no longer overshoots (Tailwind's own `translate` was adding to mine); Mentor button same height as its neighbours; Test Centre hub: All-India Mock card removed, Build a test and Mocks doors moved into the right column; Mocks redesign.
- **Code:** components/landing/landing.tsx, app/landing.css, app/globals.css, components/layout/mentor-nav-button.tsx, app/(dashboard)/test-centre/page.tsx.
- **Not pushed:** per the owner, build and test tomorrow. The blank Home bug is still on the live site until then.

## L-108 · 14 Dec 2026 · Performance pass 1: Test Centre hub and Build a test
- **Measured (production build, desktop, fast connection):** Test Centre hub shows content in ~0.7 s, Build a test ~0.9 s, Mocks ~1.0 s, History ~0.7 s. The slowness the owner saw is most likely the dev server or a slower phone/network; device not yet known.
- **Change:** hub no longer runs the full analytics pass (reads every attempt, writes a daily snapshot) on mount: it runs when the browser is idle (card below the fold only); the three cards below the fold load lazily. Build a test: Spark generator, Forge hub and the challenge VS screen load only when used (`next/dynamic`).
- **Code:** app/(dashboard)/test-centre/page.tsx, app/(dashboard)/setup/page.tsx.
- **Not done:** per-screen pass on the other screens; measure on a mid-range phone with throttling; owner to say which device felt slow.

## L-109 · 14 Dec 2026 · Look and feel batch: buttons, scrollbar, cursor, hub, Review, checkboxes
- **Owner asks:** use the Home button style everywhere; scrollbar should hide when idle; cursor without the OPEN tile; remove the Test Centre hover menu; place the Study loop card properly; Review screens: headline is one scroll and pins the workspace, lists scroll; green checkboxes and radios.
- **Changes:** primary buttons share the ink fill + accent wipe + arrow nudge (app/rx-desk.css); idle scrollbar opacity 0; OPEN tile removed (components/ui/app-cursor.tsx); Test Centre dropdown removed; hub: recent attempts left, Study loop card right; Review layout pins `.rv-stage` and `components/layout/review-snap.tsx` snaps one wheel turn (desktop mouse only); leaf-cornered checkbox and round radio in green with mint tick (app/globals.css).
- **Checked:** tsc clean, production build passed, full smoke passed. Dev screenshots light + dark.
- **Not checked:** Review snap with real data / phone / dark; owner to look at the live site.

## L-110 · 14 Dec 2026 · GATE 2027 dates are out per branch
- **Owner report:** the paper dates are published per branch; the app used one date (6 Feb) for everyone.
- **Source:** gate2027.iitm.ac.in/examination_schedule (marked tentative). CS 6/6/7 Feb, EE 7 Feb, EC 13 Feb, ME 13 Feb, DA 14 Feb, CE 20 Feb.
- **Fix:** `branchExamDate()` in lib/goals/goal-engine.ts; `examDateFor` uses the current branch (lib/goals/exam-year.ts), so the countdown, plan, calendar, mentor and Telegram text follow it. A date the learner sets themselves still wins. The year roll-over still uses the base date.
- **Limit:** CS has three sets; we show the first (6 Feb). Dates are tentative and must be re-checked when IIT Madras updates.

## L-111 · 14 Dec 2026 · Planner redesign, step 1 (Calendar page, planner cards, To-do and Calendar panels)
- **Owner ask:** research and redesign Study planner, To-do, Calendar, Focus target, AI Mentor and Tutor.
- **Research:** study-planner apps (Focusplan, YourStep, My Study Life, Todoist) bundle calendar + tasks + focus timer on one surface; the calendar is the main thing, quick capture is one tap, the timer must stay visible. Web results were vendor pages, so used only as pattern examples.
- **Done (step 1):** /calendar now opens with a Swiss headline and three numbers (days to your branch paper day, blocks today, left this week), the calendar first, then "Your plans" (plan manager, insights) below instead of above. Indigo/violet/fuchsia gradients in the planner cards and the To-do and Calendar top-bar panels replaced with the forest accent; calendar card is flat with an ink top rule.
- **Not done yet:** Focus target panel, AI Mentor chat, AI Tutor screens; to-do list layout itself; phone check of the panels; production build and push.

## L-112 · 14 Dec 2026 · Planner redesign, step 2: Focus target panel
- **Was:** blue-pink gradient header with drifting glows, purple syllabus line, orange marks line, purple checkboxes and badges, rounded-3xl card: off our system.
- **Now:** paper header with an ink rule, flat square card, marks line forest with a soft fill, syllabus line grey, ink rank badges, forest ticks and bars. Same behaviour (drag the curve, presets, set, launch). Checked at 1440 and 390, light.
- **Code:** components/layout/goal-slider-panel.tsx. **Not checked:** dark mode, in production build.
- **Step 3 (same day):** AI Tutor page: leftover indigo/violet (user bubble, step badges, shortcut box, buttons) moved to ink and forest. AI Mentor desk already used the app palette, nothing changed there.

## L-113 · 14 Dec 2026 · Focus target and To-do redesigned (square), study tools no longer float over dialogs
- **Owner feedback:** (1) Focus target was only recoloured, it still did not match the redesigned screens; (2) the study tools (Notes, Calc, PYQs, Ask Mentor) appeared on top of the Focus target and other screens; (3) make the curved things square and redesign them properly.
- **Cause (2):** the tools dock sits at z-index 280, above dialogs at 100. **Fix:** `body:has([aria-modal="true"])` hides the dock and its floating panels while any dialog is open (app/globals.css, components/study/lesson-tools.tsx). Checked the rule in the browser.
- **Cause (3):** an old "bold button" rule gives every dialog button a 14px radius and an offset shadow, keyed on class names. **Fix:** flat buttons in dialogs use `.sq-hover` instead; number stepper is square and forest (violet focus ring and hover removed, used app-wide).
- **Focus target:** new layout: title + save state, one band with the two big numbers (study % → marks %) and square presets, chart with square handles, four numbers in one strip (no cards), topics as hairline rows with square ticks, flat ink launch bar. Same behaviour. Checked at 1440 and 390, light and dark.
- **To-do panel:** count is the headline with a flat progress bar, square add button, priority and filter as flat tabs, hairline rows with square checkbox, no gradients. Checked at 1440 and 390, light and dark.
- **Also:** planner cards, plan manager, schedule modal and quick Calendar panel: rounded corners removed.
- **Not checked:** Focus target with a goal rank set (Goal button and strip), Calendar quick panel on phone, production build (running next).

## L-114 · 14 Dec 2026 · Planner day list
- Day list beside the calendar: the date is the headline ("Monday / 14 Dec" and the block count); empty state says what to do and has an "Add a block" button (was a grey icon and "No planned tasks scheduled."). Checked at 1440, light. AI Mentor desk checked: already in the Swiss look, no change.

## L-115 · 14 Dec 2026 · Home button style on every button; calendar redesigned; one-scroll headline on all headline screens
- **Owner:** "use the same effects as the Start a test button in the Home hero on all the buttons". **Cause:** the first pass only matched buttons inside `main` with a few colour classes, so dialogs, panels and the new ink buttons were missed. **Fix:** one rule in app/rx-desk.css for every filled button (classes bg-ink, bg-accent, indigo/violet/blue/emerald 600, grad-brand, btn-main, pill-ink), dialogs and panels included: ink fill, accent wipe rising on hover, uppercase, arrow nudge. Toggle-like buttons (aria-pressed/selected/checked), tabs, switches, absolutely positioned buttons and `data-no-wipe` are left alone. Checked on the Focus target launch button and the Calendar buttons.
- **Owner:** the calendar looked dull with small numbers. **Research:** month views work best with today, selected and busy days clearly different, consistent event sizes, an overflow label ("+2 more"), and a side panel for the chosen day (calendar design guides; no single authority). **Change:** big month title, square controls, text view tabs, day numbers 24px black weight, today as an ink cell, selected day outlined in forest, weekends tinted, event titles with a colour bar inside the cells (dots on phones), "+N more", your branch's paper day marked "Paper", taller grid so six weeks fit. Checked at 1440 and 390 with seeded events, light (dark seeded, screenshots taken).
- **Owner:** the single-scroll headline from Review should be on every screen with the big sentence. **Change:** ReviewSnap is now mounted for all dashboard screens and snaps under any page-opening headline (`.ed-head`), not only the Review workspace. Works on Calendar, Study, Test Centre, AI desk, Plans, Review; Analytics fits one screen so nothing to snap to (guard added so the wheel is never swallowed when the page cannot scroll that far). Desktop mouse only.
- **Not checked:** Marketing Tools page (separate layout); real trackpad feel; dark-mode of the new calendar by eye.
- **Open (intermittent):** the smoke run once reported React error #418 (hydration text mismatch) on /bookmarks at desktop/dark; the next full run passed. Not reproduced yet; to find which text differs between server and browser render (likely a date or time shown before hydration). Review screens only, not blocking.

## L-116 · 15 Dec 2026 · Performance pass 2: Test Centre on a slow phone
- **Measured (production build, phone 390px, 4x CPU, 200 KB/s, 150 ms latency):** the hub's content showed in 3.0 to 3.6 s over 870 KB on the wire (502 KB scripts, 76 KB styles, fonts). One earlier run took 5.9 s because a 224 KB MathJax file from a CDN was downloaded at the same time.
- **Cause:** the app-level MathJax provider (components/layout/client-layout.tsx) started that download on every first page, including screens with no formulas.
- **Fix:** new `components/layout/lazy-mathjax.tsx`: same context value, but the download starts at once only on screens that show maths, and on the Test Centre hub, History, Mocks, Planner, Profile and Plans only after 8 s idle (or the moment a maths screen opens). Checked: hub and Calendar request it at ~9 s, Study at 2 s, Mistakes at 1 s; MathJax is ready on Study; full smoke passed.
- **What is left:** the rest is the shared app shell (React, sign-in client ~61 KB, styles 76 KB, fonts). Next ideas, each needing care: load the sign-in client after first paint, split the stylesheet, subset fonts.

## L-117 · 15 Dec 2026 · Navbar icons back, square profile, no cursor style, full-screen Study/AI screens, Contents dialog, thinking state
- **Owner:** (a) remove the Workspace menu and put its icons back on the navbar; (b) polish the profile icon; (c) drop the custom cursor; (1) redesign the book Contents dialog; (2) Study chapters: no notebook background, no navbar, only the logo mark (home) and a Back button, tabs on top, full height and width; (3) same for AI Mentor and AI Tutor; (5) Start a test button style on all buttons; (6) logo hover swaps the two leaf colours, the Mentor mark swaps petal colours on hover and turns only while thinking; (7) a current "thinking" animation.
- **Done:** (a) desktop bar now shows Search, Mentor, Focus target, Planner, To-do, Leaderboard, Tools, theme, branch and profile as square icon buttons (components/layout/topbar.tsx, app/rx-desk.css). (b) profile avatar is square with an ink hairline and a forest offset shadow on hover; its menu is square with ink tiles, no violet or pink gradients (components/layout/account-button.tsx). (c) AppCursor no longer mounted (client-layout.tsx); the system cursor is back.
- **(1):** Contents dialog rebuilt: flat two-column sheet with ink border and offset shadow, book name as a poster headline, three-number strip, hairline chapter rows with square tags and flat weight bars (components/study/bookshelf.tsx).
- **(2)/(3):** new `lib/layout/bare.ts` and `components/layout/bare-bar.tsx`; `client-layout.tsx` hides the Topbar and bottom tab bar on `/study/<chapter>`, `/ai-mentor*` and `/ai-tutor*`, and draws a 48 px bar. Study: bar holds logo mark, Back (Books) and the tab strip (lesson-renderer.tsx); the notebook paper, ruled lines, margin line and punch holes are removed there; the reader uses the full height (`--lesson-chrome: 3rem`). AI: bar holds logo, Back (AI desk) and the screen name; panels, composer, switch and menus squared.
- **(5):** the global filled-button rule (rx-desk.css) now also catches gradient buttons (`from-indigo-… text-white`, etc.) and more colour fills, so buttons such as "Track this plan in RENYXERA" take the Home style.
- **(6):** cause of the logo not swapping: the plate's intro animation kept its last frame (`fill-mode: both`) so the hover colour could never apply; it now uses `backwards`. Mentor mark: hover trades petal colours (no turn); only `data-mode="think"` turns.
- **(7):** new thinking state (components/mentor/mentor-thinking.tsx, used by the Mentor chat and the Tutor): turning mark, stage name that slides up (Reading, Working it out, Checking the steps, Writing the answer), mono clock, four flat stage segments, swept placeholder lines.
- **Checked:** tsc clean; dev screenshots at 1440 (study dialog, reader light/dark, chat light/dark, tutor) and 390 (reader, chat). **Not checked yet:** thinking state on a real reply, Mentor hover swap by eye, profile menu open, mobile Tutor, production build and smoke (running next).
- **Not done:** AI Mentor/Tutor are squared and flattened but not yet fully re-laid-out; Interview module redesign (needs a signed-in allowed account to see it); the remaining 12 tools of the Substack article are behind its paywall.

## L-118 · 15 Dec 2026 · Unslop treatment of the whole app (detector 1390 hits, 566 files)
- **Method:** unslop-anything detector (`detect.js`, web) on app/ and components/; wiring recorded before editing (`record.js`) and checked after: 353/353 links, 1868/1868 handlers, 780/780 files kept. Scripted, reversible edits (git diff), type-checked.
- **Generated look removed:** purple/indigo/violet/fuchsia/pink Tailwind colours (text, bg, border, ring, gradients) mapped to Forest and Mint across 157 files (828 colour tokens, 220 gradient stops); coloured glow shadows (shadow-violet-* removed, purple rgba glows made neutral ink); the old blue-violet-magenta brand gradient on sign-in, sign-up, auth modal and About replaced with forest to mint; Sparkles icons now the brand Leaf (43 files); `transition-all` to `transition` (35); 3 hover-scale removed. Skipped on purpose: `looks` (theme looks), avatar styles, chart series colours, share cards, labs diagrams.
- **Honesty and access:** 14 "Something went wrong / An error occurred" messages now say what failed and what to do (Tutor, Mentor, practice, sign-in, friends, lobby, clubs, exam screen, page error); 49 inputs that used a placeholder as the only label got an aria-label (28 files); the exam template name is now a real button; a visible Forest focus ring (mint in dark) on all keyboard focus, replacing the old blue one; forest text lifts to mint on dark surfaces.
- **Not changed (decision):** 141 tracked-caps labels = the Swiss Poster mono labels, accepted by the design system; em-dash and "template punctuation" copy (77+42) needs a rewrite list, not a script; stopPropagation wrappers flagged as clickable divs (false positives); count-up, icon tiles, status dots, entrance animations (judgement per screen).
- **Detector after:** 1390 to 1106 hits (slop-gradient 136 to 45, oops 15 to 1, placeholder label 29 to 3, default accent 45 to 2). Sparkle hits remain by name because the import is aliased to the Leaf icon.
- **Open:** Tools pages in dark mode use a muddy brown (peach tint on dark); needs its own pass. "Other applications": not started, see the question to the owner.

## L-119 · 15 Dec 2026 · AI desk bar, sign-in/sign-up/onboarding, Plans, Tools, Analytics redesign
- **AI desk:** the Back button is gone; the bar now holds the logo, the page title, the Mentor/Tutor switch and a Settings button. Settings opens a square modal in place (theme light/dark/device, motion, study reminders, Look name, link to all settings). The page's own duplicate Mentor/Tutor switch is hidden.
- **Sign-in, sign-up, reset, onboarding:** research first (split layout only where sign-up is the whole surface, social sign-in first, shortest path to first value, short setup form). Wide screens get a forest poster panel (real claims only, no invented numbers) beside an ink-bordered sheet; phones get the sheet alone. Fields are square with ink borders, mono labels, the Home "Start a test" button style. The modal and the account-setup screen use the same flat sheet (no blur, no gradient, no glow blobs). Logic, Turnstile, terms tick and guest link untouched.
- **Plans:** three square ink columns; Topper is the inverted one with a mint offset shadow; square segmented billing switch; silver/gold gradients and spotlight removed; confirm window flat. Pricing logic unchanged.
- **Tools:** hub rebuilt with ink tabs, forest icon squares, one lead card with offset shadow; tool pages lose the pastel patchwork (flat paper cards, square inputs, poster title); chart purples (violet, indigo, fuchsia, pink) replaced by forest, mint and amber; the dark-mode brown panels are gone.
- **Analytics:** flat ink cards, mono section labels, big forest key numbers (scoped class `an-flat`). **Not seen signed in** (needs an account): check live.
- **Cause of a false alarm:** the dev server served an old client bundle after edits (hydration mismatch); restarting with a clean .next fixed it.

## L-120 · 15 Dec 2026 · AI Desk is its own insights page at /ai-desk
- **Owner's rule:** only the Mentor chat and the Tutor are chatbots and go full screen. The AI Desk is the AI's read of the student, so it keeps the normal navbar like Home and Test Centre.
- **Done:** hub moved from /ai-mentor to /ai-desk (permanent redirect kept for old links, Telegram messages, the manifest shortcut and the payment return URL; all in-app links updated); /ai-mentor/chat and /ai-tutor keep the slim bar; navbar and bottom tab light up AI Desk on all three. Page rebuilt: headline "AI that studies you back.", signals (expected marks, open mistakes, tests), two entry rows (Mentor chat, Tutor), next best actions, today's plan, what the AI knows, practice, goals, patterns, check-in, focus timer, study plan suggestions. Removed: the quick-ask box and chat chips (chatbot parts), the revision strip and study strip (not AI), the upsell moved to the bottom. Flat ink cards.

## L-121 · 15 Dec 2026 · /ai-mentor redirect target; study strip squeezed on phones
- **Owner's rule:** the bare /ai-mentor URL is the chatbot, not the AI Desk. It now redirects (temporary) to /ai-mentor/chat; /ai-desk is the insights page. Fixed L-120's redirect.
- **Study strip ("Start with a free sample topic"):** on a 390px phone the text column was squeezed to one word per line beside the button. The text now keeps a 13rem minimum and the buttons drop to their own full-width row. (The AI Desk no longer shows this strip; other screens do.)

## L-122 · 15 Dec 2026 · Interview Studio moved into the Forest Swiss Poster system
- **Done:** the Studio world (components/interview/studio.css) re-themed: paper and ink are the app's (cream, deep green ink, dark `#08110d`), every radius 0, sheets and the studio frame get 2px ink borders and the offset shadow, primary buttons use the Home "Start a test" press (forest fill, offset shadow, presses down), labels are mono caps, bars are forest and square, the rail's current place is forest. Per-role pastel accents are kept as small marks only.
- **New on Today:** a four-number readiness strip (lessons read, mock average, cards due, stories ready), all from the student's own data; nothing invented.
- **Not seen:** the section is shown only to allowed accounts (others get a 404), so I could not screenshot it. Owner: open /interview signed in, light and dark, desktop and phone, and tell me what looks off.
- **Account setup:** a four-segment progress bar (name, username, status, phone/branch) with a plain count above the form.

## L-123 · 15 Dec 2026 · Mentor chat and Tutor blank on phones; book goes dark when held
- **Mentor/Tutor on phones:** the screen body was empty under the header. Cause: the phone rule in rx-desk.css (max-width 1023px) turns `#app-scroll` into normal flow with 72px top padding, which assumes the site navbar; on the chat and tutor screens (no navbar, slim bar) the fixed-height layout collapsed to 72px. Those rules now skip pages that have `#app-scroll[data-bare="ai"]`. The slim bar's title is hidden under 480px so it no longer wraps.
- **Book turns black when held:** the browser's tap flash and text selection (dark highlight) showed while a finger or the mouse was held on a book. Book cells and all links/buttons now have no tap flash, no selection or callout, and the pressed state shows the same mint (dark) or ink (light) fill as hover.
- **Checked:** dev screenshots at 390px of Tutor (light) and Mentor chat (dark) after the fix; desktop dark hover and press of a book (mint, as designed). Not checked on a real phone: the long-press feel.

### L-124 · 15 Dec 2026 · Study tools, switches, formatting, sticky bars
- **What:** worked-example question and options ran together; tool dock sat over the calculator; panels were not draggable on phones; Mentor button had a purple outline; Focus button not needed; switches broke (double knob); Study card sat at the bottom of Test Centre; filter bar was sticky; Contents bar hid under the top bar; chapter list overflowed.
- **Cause:** one `pre` for the given text; dock/panels offsets too high; drag gated to width >= 640; legacy `.mentor-btn` gradient; global switch CSS clashed with Tailwind utilities; no ordering on phones.
- **Fix:** `splitOptions` in lesson-renderer; dock moved to bottom 0.75rem, panels/calculator to 4.75rem; touch drag on all panels and calculator; Mentor button now ink/forest; FocusDock removed; one `.rx-sw` / `input[role=switch]` square switch in rx-desk.css; Study card `order-first` on phones; sticky removed from filter bar; Contents bar `top-12`; PYQ list flat rows.
- **Commit:** 15 Dec batch.

### L-125 · 15 Dec 2026 · Exam screen "could not open" after switching section
- **Cause (most likely, not reproduced as a guest):** the question was held in state set by an effect, so after a section jump one render paired the new question's answer with the old question; a failing render hit the whole-page error boundary. `goToQuestion` also read the id from `Object.keys(responses)`.
- **Fix:** question derived with `useMemo` in the same render; each question wrapped in `QuestionGuard` (try again / next question, timer and answers untouched); `goToQuestion` reads the id from the draft. Stress run: 14 Save & next on a guest test, no break.
- **Commit:** pending.

### L-126 · 15 Dec 2026 · Mocks "How to split your 180 minutes" bar
- **Cause:** all four segments were the same green; the last had green text on a pale green fill.
- **Fix:** four distinct flat colours with ink-safe text, matching left rule on each tip; square ink-bordered card.

### L-127 · 15 Dec 2026 · Question grid: Marked / Marked & answered numbers invisible
- **Cause:** `data-state` was guessed from a class name ("violet") that no longer exists, so the cell fell to "idle" while keeping white text.
- **Fix:** `data-state` taken from the real status; solid forest cells with white numbers (light and dark).

### L-128 · 15 Dec 2026 · AI Mentor and Tutor: blank on switch, fullscreen button, old look
- **Cause:** both screens drew inside a container created after mount (`WideFrame` / portal host), and the Tutor returned `null` until mounted, so a switch showed a blank page; `loading.tsx` was an empty box. The look was still rounded, pastel and gradient.
- **Fix:** fullscreen (wide) feature removed from Mentor, Tutor (`tutor-home.tsx`) and the composer's enlarge icon; screens render directly; new `AiDeskSkeleton` used as the loading state for both (never blank); flat house-style CSS for the bare AI desk (square, 2px ink rules, forest accent, flat rail, ink composer with offset shadow, flat topic tiles, forest chosen chips, forest Upgrade). Checked at 1440 and 390, light and dark.

### L-129..L-131 · 15 Dec 2026 · Mentor/Tutor round 2, Interview, Study tabs
- **Mentor/Tutor:** Upgrade moved to the top bar (and out of the page header); chat icon and Tutor cap replaced by the Mentor logo; "New chat" button removed from the header (the rail has one); thinking timer removed; copy/regenerate buttons beside the message box were covered by a full-width click-catching wrapper (now only the composer catches clicks); chat is one centred column with plain answers and a forest rule; user bubbles forest; Tutor list rows no longer show raw `\( k \)` TeX; preview sheet is square, sits low, drags on touch. Signed-in checks (test account) on desktop and phone: search, list/board, open a question, queue, filters, Mentor/Tutor switch, copy click, no page errors. The account is out of free AI tries, so a real answer and "Teach me" could not be exercised.
- **Interview:** now in the bare layout like Study (logo, Home, seven places as notebook tabs, days left); the left rail is gone; date card and Library header wrap on phones. All 11 interview routes load on phone and desktop with no page errors and no sideways overflow except the Library's role strip (scrolls by design).
- **Study + Interview tabs:** notebook index tabs in the top bar, in the same place, hand-lettered with the app's own `--font-hand` (the font of the lesson headings); active tab lifts, joins the page and gets a marker underline.
- **Study scroll:** wheel scroll verified signed-in on a chapter (desktop inner scroller moves, phone page scrolls) and the hub; the symptom you saw is not reproduced yet.

### L-132 · 16 Dec 2026 · Exam phone grid, section tabs, Tutor list
- **Phone question grid did not close after tapping a number**, and its dark backdrop then covered Submit and the paper (you had to find the X). It now closes on jump. The sheet is square and its info card and legend are tighter, so the number cells are the main thing you see.
- Section tabs on phones are real tabs (`role="tab"`, selected state) for screen readers and tests.
- Tutor on phones: the question list was squeezed under the filters. Group/sort now sit behind the Filters button and the source chips scroll sideways, so the list gets the space.
- Signed-in phone exam run (real 3-section paper): pause/resume, switch sections after resume, grid jump, submit with unanswered (confirm), cancel confirm, real submit all pass, no page errors. Desktop run (5 sections) passed earlier. Not yet run: timer expiry, network drop.

### L-133 · 16 Dec 2026 · Interview Studio redesign (poster layer, course map, Playbook)
- **Why:** the Interview screens still looked like a separate notebook product, and the Placement Ready book was one flat list of 282 lessons.
- **Look:** Today, Library, Drill and the new Playbook now use the same poster pieces as Study (giant display title, mono eyebrows, 2px ink grids, dark hub block, mint button); every other Interview page title uses the display face. Lessons keep the notebook look.
- **Placement Ready:** now a course map. 9 parts as poster cells (hours, lessons, core count, progress), then one part opens with its subjects as folding groups (first unread subject opens), part chips to jump, previous/next part, "About this book" on top. Search, "Most asked first" and "Short path only" still work. A role with one book opens straight into it.
- **Today:** countdown cell, week phase (Build / Practise / Polish / The eve / Interview day), lessons a day, mocks before then, the one next step beside a readiness score out of 100 (lessons 35%, mocks 25%, drill accuracy 15%, stories and intro 20%, cards 5%, all from your own data), a five-stage path with your week highlighted, today's three steps, weak spots, and the score breakdown.
- **New place, Playbook:** what each round tests and how to answer (online test, technical 1 and 2, managerial, HR), company types, a day-by-day plan that highlights where you are, 11 copyable scripts (why hire you, weakness, salary, negotiating, time to decide, declining, thank-you email, nudge), questions to ask, green and red flags, and a resume check.
- **Checked (signed-in test account):** part map to part, fold open, next part, chip jump, open a lesson, search, short path, all six Playbook tabs, copy, resume ticks, Today path; desktop and phone, no page errors. Screens seen in light and dark.
- **Not done:** Stories, Review and Mock Room keep their layouts with the new titles only; company-specific question banks and a resume/JD-based mock need content or AI that is not built yet.

### L-134 · 16 Dec 2026 · Stories, Review, Mock Room redrawn; company banks; resume + JD mock
- **Stories:** poster title, four status cells, tabs with counts. Introduce yourself shows a live 30-second answer in a dark block with a length meter (target about 75 words). STAR stories are numbered cards with a parts and word count and a "complete" mark. Questions to ask and the morning checklist are ruled tick lists with counts.
- **Review:** poster title and tabs shared by the Fix list and the Notebook.
- **Mock Room:** poster setup with five rounds (Technical, Behavioural, HR, Company style, Your resume and job).
- **Company-style banks:** four employer types (service, product, startup, captive), 9 to 12 questions each, with the company name you type woven into the "why us" questions. These are the kinds of questions such employers lean on, not leaked questions from any named company, and the screen says so.
- **Resume + JD mock:** paste a job description and your resume text; skills are found in the browser (30 known skills), then the round asks about each skill, deep-dives on your own resume lines, and ends with a "why this company" question. Scoring uses a new technical rubric in `/api/interview/ai` (mode `mock_open`, track `technical`). Nothing is stored; only the question and your typed answer go to be scored.
- **Checked (test account):** all screens on desktop and phone, light and dark, no page errors or sideways overflow; the JD round and the company round each start and show their first question. A scored answer was not run because the test account is out of free AI tries.

### L-135 · 18 Dec 2026 · Mock Room question and scorecard screens
- Question screen is a dark poster block with a big question and a live timer (green, amber at 2 minutes, red at 3). Scorecard is three poster cells (Content, Coverage, Delivery) with large scores and green or red bars. The repeated round label under the question is hidden. Checked desktop and phone, light and dark, no page errors. The scorecard itself was not seen live because the test account has no AI tries.

### L-136 · 18 Dec 2026 · Review screens compacted on phones
- On a phone the Review page opened with a 3-line headline, a rounded Study strip and a gold upgrade strip before any list. Headline now clamps 28 to 44px (2 lines), the Study strip and upgrade strip are square 2px-ink poster strips with a 2-line text clamp, so the list starts sooner. Rules in `app/rx-desk.css` (the strip needed `.card-pastel` plus `!important` to beat its base style).
- A hydration-mismatch page error showed on the first desktop load after a dev-server restart only; it did not repeat on a warm server in three further runs. Treated as a dev compile first-load artefact, not reproduced in the built app; re-check in the production smoke run.

### L-137 · 18 Dec 2026 · Profile phone layout
- On a phone the Profile page repeated the section title, an icon tile and a subtitle, then a second heading and icon inside the card, and the cards were rounded with deep padding. Phone rules in `app/rx-desk.css` hide the repeated icon tiles and subtitle, square the cards and cut padding so the first form field shows sooner. Desktop unchanged. Checked light and dark, desktop and phone, no page errors. Open: the "Profile complete" bar track is faint in light mode.

### L-138 · 18 Dec 2026 · Study chapter reading on phones
- Lesson paragraphs and lists were justified on phones, which left wide gaps between words on a 390px screen, with 2rem line height. Now left-aligned with a tighter line height on phones (`max-sm:text-left`, `max-sm:leading-7` in `components/study/lesson-renderer.tsx`); justified text stays from the sm breakpoint up. The chapter head card is a flat 2px strip with its note, topics and arrows in one row (`app/rx-desk.css`). Checked Deadlock chapter, desktop and phone.

### L-139 · 18 Dec 2026 · Dark hub block and poster headline on phones
- The AI Desk first screen on a phone was a 2-line headline plus a dark hub block whose title, paragraph and rings filled the screen before any action. Phone rules for the shared `.ed-dark` block and `.ed-head .ed-title` (smaller headline, tighter padding, smaller ring) apply to every screen that uses them. Checked AI Desk and Tutor, desktop and phone, light and dark. Mentor chat not re-looked. The dev overlay showed "1 Issue" once on the phone run; the page-error hook saw none, to be confirmed in the production smoke run.

### L-140 · 18 Dec 2026 · Planner phone layout and day empty state
- The three headline numbers stacked into two rows on a phone and pushed the calendar off the first screen; they are now three columns with short labels and no hints. The "Nothing planned for this day" panel was centred in a tall box so its text sat at the bottom; it now starts at the top (`components/dashboard/study-planner.tsx`, `app/(dashboard)/calendar/page.tsx`). Mentor chat start screen looked fine (one nit: each quick card repeats its title as its subtitle, e.g. "Review my last test"). Not yet looked at: To-do panel, Focus target dark mode.

### L-141 · 18 Dec 2026 · Tools dock brown pill, Test Centre check
- The active pill in the Tools dock took the tint of its slot (butter, peach), which reads as brown in dark mode (seen on Planner). In dark mode every active pill is now forest green with light text (`app/rx-desk.css`). Tool header lead paragraph is smaller on phones (`components/seo/tool-shell.tsx`). Tools hub, score predictor and syllabus showed no other brown panels in dark desktop.
- Test Centre hub, Mocks, History and Build looked fine on desktop and phone, light and dark; no edits. Exam hall and results are covered by the smoke run.

### L-142 · 18 Dec 2026 · Rating doc, Mentor card hints
- First pass at `docs/design/RATING-2026-12.md`: only screens seen in a browser this month are scored; motion and the unseen screens are listed as not rated. To-do panel and Focus target checked in dark desktop: fine. Mentor start cards now show their own one-line hint instead of repeating the prompt. Desktop profile ring track uses the border colour. Open: phone completeness bar track is still faint in light mode.

### L-143 · 18 Dec 2026 · Avatar corners everywhere
- Owner screenshot: avatar images are square but the rainbow ring and the preview frame were rounded, so image corners poked out of the ring (profile header, Avatar studio preview), and the selected-style check badge hung off the tile corner. Ring, preview, glow, style tiles, variation tiles and the lock and check badges are now square and sit inside the tile (`app/globals.css` `.hero-avatar-ring`, `components/profile/avatar-picker.tsx`, `components/profile/profile-header.tsx`). The picker is shared with onboarding. Round avatars in Citadel Clash and battles clip their own image, so they were left. Checked Avatar studio on desktop light.

### L-144 · 19 Dec 2026 · Locked-feature cards and season pass label
- Locked cards (offline downloads, other tier gates) were rounded gradient cards off the poster style. They are now square with a 2px ink edge and offset shadow, the gold or silver tint kept (`app/rx-desk.css`, `.plan-card`). The Plans toggle label "GATE season pass" wrapped on phones; it reads "Season pass" below the sm breakpoint (`components/billing/plans-content.tsx`). Analytics phone greeting is the dashboard header and stays. Open: the pale panel around the Downloads lock card is still tall and rounded.

### L-145 · 21 Dec 2026 · Sign-in wordmark invisible on the dark side panel
- On the desktop login and signup pages the RENYXERA wordmark in the dark left panel was dark green on near-black. `.brand-plate` sets its own text colour, so the colour set on the wrapping link was ignored. The panel now has an `auth-aside` class with a light wordmark (`app/(auth)/layout.tsx`, `app/rx-desk.css`). Checked login on desktop. Login and signup checked in light and dark, desktop and phone, no page errors. Noted for the owner: login shows "Continue as guest instead", which cuts against the never-advertise-no-login rule.

### L-146 · 21 Dec 2026 · Performance baseline; AI Desk layout shift
- First measurements in `docs/design/PERF-2026-12.md`. AI Desk layout shift 0.229 came from the hub summary, button and a late first name (greeting wrapped to two lines) pushing the page; space is reserved now (`app/rx-desk.css`, `app/(dashboard)/ai-desk/page.tsx`): 0.011 on the production build. Analytics layout shift 0.289 is not fixed (tried a minimum height; no change). Open: Home LCP about 5s on first visit, shared JS 1.2 to 2 MB per page.

### L-147 · 21 Dec 2026 · GATE 2027 paper dates checked against the owner schedule
- Owner pasted the IIT Madras GATE 2027 paper schedule (tentative): CS1 and CS2 on Sat 6 Feb, CS3 on Sun 7 Feb; EE on 7 Feb; EC1 on 13 Feb, ME on 13 Feb; DA1 on 14 Feb; CE1 and CE2 on 20 Feb. `GATE_2027_PAPER_DATES` in `lib/goals/goal-engine.ts` already holds these first-paper dates per branch, so no change. The Planner hint now says "IIT Madras schedule, tentative" for 2027 (`app/(dashboard)/calendar/page.tsx`). Open: paper code and session (FN 9:30 to 12:30, AN 2:30 to 5:30) beside the date for branches with several papers.

### L-148 · 21 Dec 2026 · Mentor and Tutor history panels off the poster style
- The phone history drawer of the Mentor chat is portalled to the page body, so the rules scoped to the AI desk never reached it: it kept the old blue, rounded panel. It now has a `mentor-drawer` class with the same flat paper panel, square corners, 2px ink rules, forest current row (`app/rx-desk.css`, `app/(dashboard)/ai-mentor/chat/page.tsx`; the old `!rounded-r-3xl` utility was removed because an important utility beats the stylesheet). The Tutor History menu and the Tutor chats group were rounded cards; they are square with a 2px ink edge, an offset shadow and a mono header (`components/mentor/tutor-history.tsx`). On phones the History menu opened to the left of its button and ran off screen; it now opens toward the side with room. Checked on phone in light and dark.

### L-149 · 21 Dec 2026 · Mentor to Tutor switch gave no answer while the next half loaded
- Pressing Tutor left the Mentor screen and the Mentor thumb in place until the Tutor code arrived. I could not reproduce a fully blank screen (the Tutor shows its skeleton, then the question board); the gap with no feedback is what I could see. The switch thumb now moves the instant you press (`components/mentor/mentor-switch.tsx`). Open: confirm on the production build and the owner's device whether a blank still appears.

### L-150 · 21 Dec 2026 · Phone top bar had a second Workspace button
- On phones the top bar had a Workspace button and the dock had More, and both opened the same full-screen menu. The top bar button is removed (`components/layout/topbar.tsx`); the menu opens from the dock's More only. The Mentor and Focus target buttons stay in the bar.

### L-151 · 21 Dec 2026 · Focus target opened a blank frame, then the panel, late
- The panel code was loaded on demand and a pulsing empty frame with a different backdrop showed first; the code was prefetched only on fast connections. Now the code is prefetched on idle on every connection except Data Saver, there is no placeholder frame (the button opens the real panel the moment its code is ready), and the chart mounts one frame after the dialog so the title, numbers and presets appear at once (`components/layout/topbar.tsx`, `components/layout/goal-slider-panel.tsx`). Dev timings are not meaningful; to be timed on the production build.

### L-152 · 21 Dec 2026 · Study packs, Leaderboard, tool pages, Tools dock, search and favicon brought into the poster style
- Study packs and bundles (the /study section and its modal) were still rounded, purple and pastel. A `shop-poster` scope in `app/rx-desk.css` makes them flat paper with square 2px ink cards, offset shadows, mono kickers, square chips, a forest tab switch and forest uppercase buttons with press and hover motion (`components/study/study-shop-modal.tsx`, `study-plans.tsx`). The Leaderboard panel is rebuilt as a scoreboard: ink header with the board name and your rank block, mint tab switch, ruled rows with big two-digit ranks and scores, skeleton rows while loading, square footer (`components/layout/leaderboard-panel.tsx`). Its trophy button had a muddy green tile with a dark icon when open; it is now solid forest with a white icon. Tool pages: the title block sat on the page edge with no padding; it is now a bordered poster header (`components/seo/tool-shell.tsx`). Tools dock: the hover pill bounced (spring with low damping, plus the label jumped up and scaled) and showed a muddy yellow tile and a rounded browser tooltip; it is now a square dock with a flat 2px hover frame, a solid forest current tool, no bounce, no native tooltip (`components/seo/sub-nav.tsx`). Top bar search is an icon only (`components/layout/topbar.tsx`). Favicons had a solid dark square behind the mark; they are transparent now (`public/brand/favicon-*.png`, `icon-192.png`, `app/icon.png`, `app/favicon.ico`; the Apple touch icon keeps its background). Checked tools page and leaderboard in light and dark on desktop; study packs and phone views not yet looked at.

### L-153 · 21 Dec 2026 · Sign-in is a full-screen page; sheet and onboarding redesigned
- Every "Sign in" and "Create account" button opened a small popup. The popup host now sends the visitor to the full-screen `/login` or `/signup` page and back to where they were (`components/auth/auth-modal.tsx`, redirect kept in the `redirect` query). The form side is redesigned: no framed box, a Sign in / Create account switch and Back to site on top (`components/auth/auth-tabs.tsx`), a very large headline, big underlined fields whose line thickens in forest on focus, square checkbox, forest button with offset shadow, fields rising in one by one (`app/rx-desk.css`, `app/(auth)/layout.tsx`, login and signup forms). The Google button and the guest link are kept. Onboarding is now a full-screen set-up with one question per step (name and username, exam year and status, paper when there are several, mobile, avatar), a step list on the left, progress segments, Back and Continue, Enter to advance, and a finish screen with the student ID (`components/auth/onboarding-gate.tsx`); the save logic is unchanged. Checked login and signup on desktop and phone in light and dark. NOT yet seen on screen: onboarding (the test account is already set up), signup success states, forgot-password.

## L-154 · 21 Dec 2026 · Onboarding fields, Back and Continue buttons still looked old
- **Cause:** the onboarding container is `.fixed`, so the exam/dialog pill-button rules in globals.css (rounded 14px, purple outline) won over the poster styles; the form `<main>` lacked the `auth-main` class so underline fields did not apply.
- **Fix:** `auth-main` on the onboarding main; `.onb-cta` / `.onb-back` classes with boosted selectors in `app/rx-desk.css` (square, 2px ink, forest Continue with offset shadow, dark-mode mint); stepper gets the 2px square frame.
- **Code:** components/auth/onboarding-gate.tsx, app/rx-desk.css.

## L-155 · 21 Dec 2026 · Study packs window: rounded close button and pastel "You own" banner
- **Cause:** the window is `.fixed`, so the dialog pill-button rules styled Close (rounded, purple ring); the owned banner used a mint tint pill.
- **Fix:** `shop-close` square 2px button with offset shadow and press motion; `shop-owned` ink-bordered left-aligned banner. Verified desktop light/dark and phone light.
- **Code:** components/study/study-shop-modal.tsx, study-plans.tsx, app/rx-desk.css.

## L-156 · 21 Dec 2026 · Dropdown, Mentor New chat and lock panels still soft/rounded
- **Cause:** CustomDropdown (rounded-xl, blurred glow ring), Mentor "New chat" (pill, sheen, glow shadow) and tier-gate lock panels/cards/buttons (rounded-2xl/3xl, pills, gradient button) predated the poster system.
- **Fix:** square 2px ink borders, offset shadows, mono uppercase labels, forest buttons. Dropdown and sidebar verified desktop light; lock panels not screenshotted.
- **Code:** components/ui/custom-dropdown.tsx, components/mentor/chat-sidebar.tsx, components/billing/tier-gate.tsx.

## L-157 · 21 Dec 2026 · Folder tabs (Forge hub) broken: ghost label on active tab, rounded tabs, tinted wrapper
- **Cause:** five generations of `.folder-wrap` CSS in globals.css (cut-out corners, dashed stitch, tinted wrapper) still applied to the classic look; the stitch box covered the active label.
- **Fix:** classic-look overrides at the end of `app/rx-desk.css`: flat framed tab strip, forest active tab with white text, stitch/corners/wrapper removed. Verified desktop light and dark.
- **Code:** app/rx-desk.css.

## L-158 · 21 Dec 2026 · Downloads lock panel: gold gradient, crown, purple-black button
- **Cause:** tier-gate lock card used the `plan-gold`/`plan-silver` gradient classes, a crown image and a gold wash over the page.
- **Fix:** flat paper card, forest top bar, mono kicker, ink-bordered button, no crown, no gradient wash. Verified desktop light.
- **Code:** components/billing/tier-gate.tsx.

## L-159 · 21 Dec 2026 · Wrong favicon, old logos in share images, purple highlight and gradients
- **Cause:** favicons were made by deleting the dark body from the icon art, so the tab showed loose leaves, not the in-app mark. Old logo (blue/violet hexagon) still lived in public/brand (mark-light/dark, lockup, wordmark, tagline), in every social card (og/*.png, og/share, branch badges) via scripts/make-og.py. The search palette had a boxed input, a purple gradient underline and a lilac rounded selected row; `.grad-brand`, the avatar ring and some dialog gradients were purple/blue.
- **Fix:** favicons, app/icon.png, favicon.ico, mark-light/dark rebuilt from renyxera-mark-1920.png (the real mark); old lockup/wordmark/tagline files deleted; make-og.py uses the new mark, forest palette and new branch badges, and all social cards regenerated; palette is now a square poster panel with a bare input, forest underline and forest selected row; classic-look overrides make `.grad-brand`, avatar ring and dialog gradients flat forest; flashcard/forge "picked" states and study-loop bar no longer lilac. Palette verified desktop light and dark.
- **Code:** components/exam/command-palette.tsx, app/rx-desk.css, app/globals.css, scripts/make-og.py, public/brand/*, public/og/*, app/icon.png, app/favicon.ico.
- **Not done:** the `logo/*.jpeg` source photos still show the old hexagon; they are no longer used by the cards.

## L-160 · 21 Dec 2026 · New account went straight into the app without onboarding
- **Cause:** the onboarding gate failed open: if the profile had not loaded (slow or failed request, or the moment right after sign-up) it waited 6 s and then returned nothing, so the dashboard opened. Only a loaded profile with no `onboarded_at` showed the setup.
- **Fix:** fail closed. A signed-in account with no profile is held on a "Setting up your account" screen that re-fetches the profile every 2 s (after 3 tries it offers Try now / Sign out). A device that has already seen the account finish setup (`renyxera_onboarded:<id>`) is let through so a returning user offline is not locked out. Tested with a test account whose profile was forced to onboarded_at=null on /, /study, /test-centre/build, /ai-desk, /interview, /analytics, /profile, /ai-mentor/chat, /exam/session (gate showed on all) and with the profile request forced to 500 on three routes (held, never opened).
- **Not covered:** /login for an already signed-in unfinished account still shows the login form (no app access).
- **Code:** components/auth/onboarding-gate.tsx.

## L-161 · 21 Dec 2026 · Guests could not pick a paper in Test Centre
- **Fix:** `GuestBranchPicker` (square "Paper · GATE CS" button) beside the other-branches switch on Build a test; opens the paper dialog; hidden for signed-in accounts. Paper dialog restyled square. Tested: guest picker visible, switching CS→EE persisted, signed-in test account saw no picker.
- **Code:** components/branch/guest-branch-picker.tsx, branch-modal.tsx, app/(dashboard)/setup/page.tsx.

## L-162 · 21 Dec 2026 · Dark mode showed pale panels (footer, landing hover cards, marquee, account menu upgrade row)
- **Cause:** the "hall" and ink fill tokens invert in dark mode, so panels became pale mint with light text (unreadable on the account menu row).
- **Fix:** dark hall token is a deep forest (#12281e) with light ink; landing/desk hover wipes and the marquee use it; account menu row fixed dark. Verified dark Home and the paper dialog.
- **Not done:** other places that fill with the inverted ink token (buttons are intentionally pale in dark); sweep more screens.
- **Code:** app/rx-desk.css, components/layout/account-button.tsx.

## L-163 · 21 Dec 2026 · Social, share and result cards redesigned (poster look)
- **Cause:** cards still used the lavender gradient, rounded chips, glow shadows and soft plates; on the lockup the mark's dark body blended into the gradient.
- **Research:** a quick search found only general quiz-result guidance: put the result in the first view, use a portrait format for stories, keep text short. Applied: big paper code and question count first, portrait result card, short labels.
- **Fix:** scripts/make-og.py rewritten: paper ground, deep ink panel with the paper code and question count (default card: six square paper tiles), square offset-shadow chips, forest bar; on ink the mark sits on a paper tile so its dark body never merges. Share-card canvas (sender plate with square avatar, ink footer band) and result-card canvas (square score tiles with offset shadow, forest accent) updated to match. All PNGs regenerated.
- **Code:** scripts/make-og.py, components/growth/share-card.tsx, components/share/share-result-button.tsx, public/og/**, public/brand/branch/*.
- **Not verified:** the two canvas cards as drawn in the browser (smoke test downloads one result card; not eyeballed).

## L-164 · 21 Dec 2026 · 404 page unreadable in dark mode (default Next.js page)
- **Cause:** no `app/not-found.tsx`, so the framework default (black text, no theme) showed.
- **Fix:** poster 404 ("Not here."), theme-aware, two ways out. Verified dark. Dark Study, AI Desk and Analytics checked: panels now dark.
- **Code:** app/not-found.tsx.

## L-165 · 22 Dec 2026 · Mentor logo had a dark square behind the leaves
- **Cause:** components/brand/mentor-logo.tsx drew a dark tile (#03241a) under the four leaves, so the navbar button looked like a boxed icon.
- **Fix:** tile removed everywhere: the component (all places it is used), public/brand/mentor-mark.svg, the 1920px PNG (now transparent) and scripts/make-brand-svgs.py. Both greens read on light and dark pages. Checked in the navbar, light and dark.
- **Code:** components/brand/mentor-logo.tsx, public/brand/mentor-mark.svg, public/brand/mentor-mark-1920.png, scripts/make-brand-svgs.py.

## L-166 · 22 Dec 2026 · Avatar frames redesigned as stickers; profile card fixes
- **Cause:** avatars wore a rotating rainbow outline with a pink glow (and a soft blurred halo behind the studio preview); the navbar avatar was small; on the profile card the name rendered dark on forest (the old shine gradient was removed but the text stayed transparent), the completeness ring was purple, and the collapse button showed a white icon on a white tile.
- **Research:** a quick search found 2026 UI trend roundups naming neo-brutalism (hard offset shadows, dark outlines) and a scrapbook/sticker style; nothing avatar-specific, so the avatar treatment is my own application of those two.
- **Fix:** no ring, no glow. Avatar is a die-cut sticker: solid tile in the tier colour (mint free, silver Rank, gold Topper), ink edge, hard offset shadow, a small tape strip and a slight tilt that straightens on hover (profile card and studio preview). Navbar avatar 32 to 40px with the same tile, edge and shadow (tilts on hover). Name forced paper-white, ring mint, Free chip ink with mint text, collapse buttons paper tile with ink icon.
- **Code:** app/rx-desk.css (end), components/layout/account-button.tsx, components/profile/profile-header.tsx.
- **Not verified:** mobile, the one-line collapsed card, Rank and Topper tier tiles with a real paid account.

## L-167 · 22 Dec 2026 · Avatar redone as passport plates (sticker look rejected); Mentor logo gets a forest border
- **Cause:** the sticker look (tilt, tape strip) from L-166 was not liked.
- **Research:** searches found 2026 guidance on border indicators for gamified avatars, a status badge on the rim, layered frames and reduced-motion care; nothing specific to a premium tier look, so the plate design is mine.
- **Fix:** profile avatar (96px) sits in a tier-coloured foil mat (mint, silver, gold) with a 2px ink edge, hard offset shadow, four viewfinder corner marks that open on hover, and a START / RANK / TOPPER tag on the bottom edge; straight, no tilt, no glow. Studio preview uses the same plate with ink corner marks. Navbar avatar 44px with the mat, edge, shadow and a live dot. Mentor logo: each leaf outlined in dark green (stroke on the petals inside the SVG, not a square frame), so it scales at every size and place (navbar, chat, Tutor, lessons, history, thinking state), plus the public SVG/PNG.
- **Code:** app/rx-desk.css, components/profile/profile-header.tsx, components/profile/avatar-picker.tsx, components/layout/account-button.tsx, components/brand/mentor-logo.tsx, public/brand/mentor-mark.*, scripts/make-brand-svgs.py.
- **Not verified:** mobile, collapsed one-line card, Rank and Topper foil mats with a real paid account.

## L-168 · 22 Dec 2026 · Dark mode is one deep-green family
- **Cause:** blue-black page, brown-black header and green panels mixed in dark.
- **Fix:** all dark surface and border tokens, tints and the old blue-black hexes in globals.css moved to deep greens; theme-color and manifest colours updated. Checked dark Study and Plans.
- **Code:** app/rx-desk.css, app/globals.css, app/layout.tsx, public/manifest.json.

## L-169 · 23 Dec 2026 · Plans window redesign
- **Cause:** plan cards listed every feature, so the buy button sat far down; the Plans window was a rounded gold-gradient sheet with a round purple close button, a pale kicker and rounded recharge cards.
- **Done:** feature lists show the best 3 to 5 first with a "View all N features" toggle per card, then the buy button; window is now a poster sheet (2px ink edge, offset shadow, forest top bar, mono title, square close); modal heading compacted; recharge section squared. Checked light and dark.
- **Fixed after:** the generic ink and pill button rules out-ranked the buy-button styles, so the plan buy buttons now have their own class (rx-cta, mint on Topper) and the recharge Buy buttons their own (rc-buy), both square with an offset shadow; checked light and dark in the Plans window.
- **Code:** components/billing/plans-content.tsx, upgrade-modal.tsx, mentor-recharges.tsx, app/rx-desk.css.

## L-170 · 23 Dec 2026 · Profile card sub-lines unreadable on mobile
- **Cause:** a global rule that recolours white text inside gradient cards turned the username, "GATE 2027, N days left", branch and "Profile complete" lines dark green on the forest card (found in the 390px mobile check).
- **Fix:** those lines now have their own class (ph-sub) with a high-specificity paper colour. Checked mobile light and dark; avatar plate, tier tag and brackets look right at 390px.
- **Not verified:** Rank/Topper foil mats with a real paid account.
- **Code:** components/profile/profile-header.tsx, app/rx-desk.css.

## L-171 · 23 Dec 2026 · Plans page first impression
- **Cause:** the free Start card came first and the cards wiped in one by one while scrolling, so visitors saw a long free list, a huge headline and blank space before any paid plan.
- **Fix:** Rank and Topper now lead (two columns); Start is a slim strip at the end with a "View all features" toggle; the pinned wipe-in is off; the Plans headline is smaller and the intro line is hidden on mobile so the first plan shows on screen at 390px and 1440px. Checked light and dark.
- **Code:** components/billing/plans-content.tsx, app/(dashboard)/plans/page.tsx, app/rx-desk.css.

## L-172 · 23 Dec 2026 · Analytics layout shift
- **Cause:** the loading placeholder used a 2-column grid on mobile (the real cards are 1 column), nothing held the space of the insights block, and the "days to GATE / streak" chips appeared late and pushed the page down.
- **Fix:** placeholder grid matches the real one, an insights-sized placeholder while loading, and a reserved row for the chips. Measured on a production build with 4x CPU slowdown: Analytics CLS 0.259 to 0.038 on mobile; all four screens under 0.1.
- **Not fixed:** load time (LCP) is still 4 to 7 s under that slowdown on Home, Study and Analytics; needs a bundle and CSS split.
- **Code:** app/(dashboard)/analytics/page.tsx, components/today/today-view.tsx.

## L-173 · 23 Dec 2026 · Load-time check (no big win found)
- **Measured:** CSS is about 83 KB compressed in total, so splitting it is not worth the risk to the many override rules. The 3.4 MB of JavaScript seen on Home is mostly background prefetch of other pages (recharts is in a prefetched chunk), not blocking.
- **Fix:** MathJax (970 KB) no longer starts at once on Analytics, Analytics coach and the leaderboard (they have no formulas); it waits for idle time like the other formula-free screens.
- **Code:** components/layout/lazy-mathjax.tsx.

## L-174 · 23 Dec 2026 · Study new tab, reader scrollbar, dark card colours
- **Cause:** (1) /study/new was treated as a "bare" chapter screen, so the navbar was hidden but the page still left a 48px empty strip. (2) The chosen subject on the New tab had only a thin ring that the poster look hides. (3) The app scrollbar thumb only followed the page, but the study reader scrolls inside its own lesson column, so no bar showed. (4) Dark card panels were still blue-black (older "edge" dark style, the default) with brown and navy tints taken from a violet accent.
- **Fix:** /study/new uses the normal navbar; chosen subject is an ink row with paper text, mint bar and offset shadow, others lift on hover; the thumb now follows the lesson column in the reader; dark cards, nested cards and all section tints use the forest-green tokens in every dark style. Checked New tab and a chapter in light and dark at 1440px.
- **Not checked:** mobile for these screens.
- **Code:** lib/layout/bare.ts, app/(dashboard)/study/new/page.tsx, components/study/lesson-renderer.tsx, components/ui/app-scrollbar.tsx, app/rx-desk.css.

## L-175 · 23 Dec 2026 · Exam edge cases: second tab
- **Checked (guest practice test, desktop):** going offline and saving an answer keeps the exam running with no errors; reloading mid-test resumes on the same question.
- **Cause (second tab):** opening the exam in two tabs ran two timers and two savers on the same session, so the last write would win and could drop answers.
- **Fix:** the tab opened or reloaded last claims the test (BroadcastChannel); an older tab shows "This test is open in another tab" with a "Use this tab" button and stops drawing the exam, so its timer and saves stop. Tested with two tabs and a take-over.
- **Not verified:** timer expiry auto-submit. Code reading: remaining time hits 0 and the session is submitted; practice tests count ticks on screen, mocks use a wall-clock deadline. A browser simulation of 45 minutes of ticks crashed the test page, so this needs a manual run with a short limit.
- **Code:** lib/exam/single-tab.ts, app/(dashboard)/exam/session/page.tsx.

## L-176 · 23 Dec 2026 · Citadel Clash moved to the forest-green family
- **Cause:** the game screen was brown (walnut panels, brown cliffs and night sky) while the rest of the app is green; owner said it can be changed.
- **Fix:** panel, wood and felt tokens, ground gradient, gate door, cliffs, night and dusk sky now deep greens; brass gold and cue red kept as the game accents. Checked desktop and mobile.
- **Code:** app/(dashboard)/citadel-clash/game.css, components/game/citadel-scene.tsx.

## L-177 · 23 Dec 2026 · Em-dash rewrite in screen copy
- **Cause:** about 180 on-screen sentences used em dashes, which read as machine-written.
- **Fix:** 71 files in app and components rewritten with plain punctuation (full stops, colons, commas, brackets); page titles use "Name | RENYXERA"; paired dashes reworked by hand in privacy, terms and results copy. Left alone: code comments, server routes, lib prompts, the Telegram messages, plan data and lesson content.
- **Not done:** em dashes still in lib/ (billing plans, Telegram, AI prompts) and in study content.

## L-178 · 23 Dec 2026 · Toast timing and look
- **Cause:** every toast vanished after 3.2 s, too fast for a three-line message such as "Results are out"; that one also showed the mock's old date; toasts were rounded and pastel.
- **Fix:** time on screen now follows message length (3.5 to 10 s, errors a little longer); the mock date is dropped from that message; toasts are square with an ink edge and offset shadow.
- **Code:** store/use-toast-store.ts, components/layout/leaderboard-panel.tsx, components/ui/toast-container.tsx.

## L-179 · 23 Dec 2026 · Leaderboard "By subject" bug and rounded picker
- **Cause:** the subject list was read from the question bank once, when the panel mounted. If the bank was still loading, the list stayed empty for good: no subject picker, a subtitle of " · marks this week" and a board stuck on its loading skeleton. The first subject was also chosen alphabetically (Verbal Aptitude), so the board was often empty. The picker itself kept a rounded pill look from an old dialog rule.
- **Fix:** the list is read again when the bank finishes loading; the default is the subject the student has practised most; with no subject the board says "Subjects are still loading" instead of a skeleton; the picker is square with an ink edge and offset shadow (needed an id-strength selector to beat the dialog pill rule). Checked light and dark.
- **Code:** components/layout/leaderboard-panel.tsx, app/rx-desk.css.

## L-180 · 23 Dec 2026 · Em-dash rewrite, lib copy
- **Done:** on-screen copy in lib (house promos, sign-in messages, plan text, branch lock text, test names such as "Year Paper: ...", exam integrity reason, the AI Mentor report export) now uses plain punctuation. Type-check clean. Test names already saved keep their old text.
- **Left:** Telegram messages and tiers (Telegram is deferred), AI prompt text, server-only messages and the study lesson content.
- **Code:** lib/ads/house-promos.ts, lib/auth-messages.ts, lib/billing/plans.ts, lib/branch/account.ts, lib/exam/describe-test-config.ts, lib/exam/integrity-rules.ts, lib/export/markdown-export.ts.

## L-181 · 22 Dec 2026 · Em-dash rewrite round 3
- **Done:** server error messages (answers, billing, report, sponsor, exam start, AI limit), Telegram bot replies and command list, AI prompt text, env error text, five lesson lines, the disclaimer, gate-updates, a few labels. Saved mock titles that still hold a long dash now show a colon through `plainTitle` (leaderboard, mocks, results, status card, upcoming, planner, analytics).
- **Kept on purpose:** a lone dash used as an empty value ("—" in tables and stats, and the plan-table marker the code compares against), and code comments.
- **Code:** `lib/text/plain-title.ts`, the files above.

## L-182 · 22 Dec 2026 · Navbar: links ran into the icons at laptop widths
- **Cause:** at 1024 to 1440 px the nav links plus the wide Citadel Clash button needed more room than was left; the game button sat under the Mentor and target icons.
- **Fix:** tighter link spacing below 1300 px, the game button keeps its castle icon and hides the word below 1400 px, smaller wordmark and no search icon below 1180 px. Measured at 1024, 1100, 1280, 1366, 1440, 1600: no overlap.
- **Code:** `components/layout/topbar.tsx`, `app/rx-desk.css`.

## L-183 · 22 Dec 2026 · Plan names: PRO / PLUS showed on the profile and account menu
- **Cause:** the badge printed the stored id. **Fix:** shows Topper / Rank / Start. Plan bullet "PRO badge" now says Topper badge. Checked with a Rank and a Topper view (billing answer faked in the browser, nothing saved): silver and gold plates and crowns show correctly.
- **Code:** `components/profile/profile-header.tsx`, `components/layout/account-button.tsx`, `lib/billing/plans.ts`.

## L-184 · 22 Dec 2026 · Plans pop-up: title cut off on mobile
- **Fix:** the heading wraps instead of ending in "…". Wording is "X: a Topper feature".
- **Code:** `components/billing/upgrade-modal.tsx`, `components/billing/tier-gate.tsx`.

## L-185 · 22 Dec 2026 · Practice-test timer counted ticks, not time
- **Cause:** time went up by one per timer call, so a hidden or busy tab (timers slow down) made a practice test last longer than its limit. Mocks already used the clock.
- **Fix:** each tick adds the real seconds passed (capped at 5 minutes per catch-up). Real-time check: 20.0 s wait showed 20 s used. Expiry itself (0 left submits) was read in code; a browser run to zero could not be done because the fake clock tool does not drive the app's timers.
- **Code:** `components/exam/exam-timer.tsx`, `store/use-exam-runtime-store.ts`.

## L-186 · 22 Dec 2026 · Short confirmations
- "Saved", "Done", "Copied" labels that vanished in under 2 s now stay 2.5 to 3 s (mentor edit, invite nudge, referral copy). Toast timing was already length-based (L-178).

## L-187 · 22 Dec 2026 · Start-up speed
- **Cause 1:** after sign-in the app stayed on the blank loading screen until the invite claim and the acquisition request finished (two network calls), and the profile request started late. **Fix:** profile request starts at once, the invite and acquisition calls run after the app is shown.
- **Cause 2:** every first page downloaded the 1.3 MB question bank straight away. **Fix:** on Home it loads when the browser is idle (a signed-in Home asks for it itself).
- **Code:** `components/system/auth-listener.tsx`, `components/layout/client-layout.tsx`.

## L-188 · 23 Dec 2026 · Revision page: server and browser disagreed on the date
- **Cause:** the page read today's date and the exam day while rendering, but the page is built ahead of time. A visitor on any later day got React error #418 (hydration mismatch) and a forced re-render. The smoke test caught it because a build ran across midnight IST.
- **Fix:** both are read once after the page loads; a blank placeholder shows until then.
- **Code:** `app/(dashboard)/(review)/revision/page.tsx`.

## L-189 | 23 Dec 2026 | Pop-up hosts loaded before first paint
- **What:** Upgrade, Study shop, Challenge prompt, Post-purchase tour, Device limit, Branch and Auth pop-up hosts were imported straight into the app frame, so their code was downloaded and run before the first screen.
- **Cause:** Static imports in `components/layout/client-layout.tsx`; each host draws nothing until something opens it.
- **Fix:** Loaded with `next/dynamic` (`ssr: false`), same as the command palette and toasts.
- **Result (production build, signed in, 4x CPU, 1.6 Mbps, 150 ms):** LCP Home 7.0 s, Study 2.3 s, Analytics 6.6 s (before: about 8, 8, 10 s; the test script was rewritten, so treat it as a rough gain).
- **Code:** L-189

## L-190 | 23 Dec 2026 | Analytics charts in their own lazy file
- **What:** The chart library (about 300 KB) was part of the Analytics page's first download.
- **Fix:** The three charts moved to `components/analytics/page-charts.tsx`, loaded after the page text with `next/dynamic`.
- **Result:** Charts draw in light and dark, no errors, smoke passes. LCP did not move (6.6 s to 6.8 s, noise): the charts were not what the page waits for.
- **Code:** L-190

## L-191 | 23 Dec 2026 | Battles arena jumped on phones; study chapters had no page heading
- **What:** On a phone the Arena content moved down about 200 px when the page finished loading (layout shift 0.31). Study chapters had no page heading (screen readers and search saw none).
- **Cause:** The generic dashboard skeleton showed first and the Battles shell then appeared above it; the "Season" line and the board were also added late.
- **Fix:** `app/(dashboard)/citadel-clash/loading.tsx` shows a skeleton inside the Battles shell; the Arena keeps a fixed-height line for the Season text and a skeleton the height of the final block; `components/study/chapter-view.tsx` adds a visually hidden page heading (subject and chapter).
- **Check:** type-check, production build and smoke test pass. The shift value was measured on the dev server only (noisy); re-measure on the live site.
- **Code:** L-191

## L-192 · 23 Dec 2026 · Fresh mock screen had no h1
- Cause: the loading/sign-in status screen rendered only a spinner and text, so screen readers found no page heading (audit F-8).
- Fix: added a screen-reader-only h1 "Fresh full-length mock" in app/(dashboard)/fresh-mock/page.tsx.
- Checked: tsc clean. Interview, Battles hub and Downloads already render an h1 in code; the audit saw them mid-load, so they are left as they are.

## L-193 · 23 Dec 2026 · Small tap targets on public pages (mobile)
- Cause: footer links were 21 px tall, Back to top 18 px, "Try a sample test" 21 px (audit F-7).
- Fix: footer.tsx links get py-3; landing.css adds a touch-only block giving footer links, Back to top and .ld-sub a 44 px tap area with negative margins so the layout does not move.
- Checked: measured on dev at 390 px, all now 44 to 46 px; hero looks unchanged. Header icon buttons (28 to 34 px) still to do. No production build run yet.

## L-194 · 23 Dec 2026 · Reel logo looked different and its dark body vanished on the dark background
- Cause: I had recoloured the dark body of the mark to paper, so it no longer matched the real logo; the real body (#04170f) is almost the background colour.
- Fix: reels now use the real mark colours on a paper tile (reels/_shared/assets/mark.svg); all 10 new and 8 earlier reels rebuilt and re-rendered. Earlier reels (navy and purple look) re-skinned to the Forest palette with the real logo and wordmark.
- Checked: end-card and header snapshots for three reels; seven-topics render has its audio track (40.6 s).

## L-195 · 23 Dec 2026 · Header icon buttons and syllabus rows too small to tap
- Cause: header icon buttons were 28 to 34 px, syllabus subject rows 32 px (audit F-7).
- Fix: globals.css touch-only block adds a 44 to 48 px invisible tap area to header buttons; syllabus rows get py-1.5 (44 px).
- Checked: measured on dev at 390 px; tsc clean; production build OK; e2e-smoke all passed (covers L-192, L-193 too).

## L-196 · 23 Dec 2026 · Tooltip and header hover were off-system (navy rounded pill, rainbow pastel hovers); stray indigo spinners
- Cause: tooltip-layer used a navy rounded box with an arrow; header icons hovered in six different pastel tints; three spinners and the lock panel top bar used violet or indigo.
- Fix: tooltip is now a square ink box (paper in dark) with mono caps, hard forest or mint offset shadow, a wipe-open mask and slide-up text; header icon hover is one rule (invert to ink, lift 1 px on a hard shadow); spinners and lock bar use forest or mint. Reduced motion respected; hover only on fine pointers.
- Checked: light and dark screenshots of the To-Do tooltip; tsc clean; production build OK; e2e-smoke passed.

## L-197 · 24 Dec 2026 · AI Mentor and Tutor landing screens redesigned from scratch
- Cause: Mentor landing showed the mark up to 7 times (side panel, page header, four starter rows, top bar) with a small centred heading; Tutor header repeated the mark and used rounded pastel panels.
- Fix: Mentor: one mark kept (side panel), mono eyebrow, hour-based greeting (IST) over the green question, full-width square composer, four numbered poster tiles (staggered reveal, slide-up title on hover, arrow nudge, hard shadow lift), keyboard hint on desktop. Tutor: poster heading, square ink-bordered board and topic tiles, no pastel fills, numbered empty preview. Reduced motion and fine-pointer hover respected. Research: UX Design "death of the empty state" (2026), setproduct chat UI states, Midoo and Duolingo home screens.
- Checked: light and dark, desktop and 390 px screenshots; tsc clean; production build OK; e2e-smoke passed.

## L-198 · 24 Dec 2026 · Syllabus and /pyq froze the page (owner approved folding long lists)
- Cause: first style and layout pass over about 3,400 elements on the syllabus, and all other-branch paper lists and subject groups on /pyq.
- Fix: each syllabus subject folds its unit list behind a tap (native details, closed content is skipped by the browser; a link like #subject opens it); /pyq folds the other-branch paper lists and every subject group except the first. New OpenOnHash client helper.
- Measured on production, CPU 4x: syllabus longest task 21.7 s to 5.1 s desktop and 13.1 s to 2.1 s phone; /pyq 9.4 s to 1.0 s desktop and 1.2 s phone. Smoke passed. Study plan tool and study hub still to do.
- Also: docs/open-work/ADMIN-GRANT.sql added with a placeholder (owner pastes the admin email and runs it; the email is never committed).

## L-199 — Install prompt not shown on Home, plain look (24 Dec 2026)
- **Cause:** the install card only lived on the Analytics page, so new returning users never saw it; it had no iPhone path and a rounded generic look.
- **Fix:** card rebuilt in the Swiss style; shows from the 2nd visit, only when signed in and not dismissed; Android/Chrome gets an Install button, iPhone Safari gets "Tap Share, then Add to Home Screen" steps; mounted on signed-in Home as a floating card (above the bottom bar on phones, bottom-left on desktop); removed from Analytics.
- **Code:** components/growth/install-prompt.tsx, app/(dashboard)/page.tsx, components/dashboard/dashboard-sections.tsx. Checked phone light and dark with an iPhone Safari user agent.

## L-200 — Study plan tool: small tap targets, rounded look (24 Dec 2026)
- **Cause:** paper chips and per-section hour boxes were 36 px, section chips about 30 px, all rounded pills; tools dock tabs 35 px on phones.
- **Fix:** paper chips, section chips and hour boxes now 44 px with square 2px ink borders; "Set exact hours" summary padded; dock tabs get py-3 on phones. Small controls on the page went from 32 to a handful (sliders, a date button at 42 px).
- **Code:** components/seo/study-plan-tool.tsx, components/seo/sub-nav.tsx. Checked on a 390 px phone. Blocking time (6.5 s at 4x CPU) not yet re-measured.

## L-201 — Perf re-measure: study plan tool and /study are at the site baseline (24 Dec 2026)
- **Measured (prod build, CPU 4x, signed out):** study plan tool 2.0 s longest / 6.4 s total desktop, 1.3 / 5.4 phone; /study 1.8 / 6.6 desktop, 1.4 / 5.4 phone. Plain pages (/terms, /about) give 1.4 / 5.5 desktop, 0.7-1.2 / 4.6-5.0 phone.
- **Finding:** the earlier "5.3 s" and "6.5 s" were mostly the shared app shell (layout, stores, hydration), not these pages. Nothing page-specific to fold. The remaining cost is global and belongs to the Phase C shell work. Profiler kept at .tmp-c/keep/zz-perf.mjs.

## L-202 — Startup cost, Tutor tile shift, Install app menu item, square history rail and exam hall (24 Dec 2026)
- **Startup:** profile at CPU 4x shows the shell's JS is about 3 s, mostly the first style/layout pass (forced by the scroll reset and scrollbar gutter code); MathJax (500 ms) was loading on public pages with no formulas. Those pages (about, terms, privacy, refund, contact, compare, gate-updates, gate-2027-changes, syllabus, gate-cs-syllabus, tools) now wait for idle like the app screens do. /about total blocking 5.5 s to 4.4 s desktop. Remaining cost is style/layout of the large CSS and DOM, not scripts; further gains need CSS splitting (open).
- **Tutor tile shift:** topic tiles were sorted by accuracy that loads later, so they reordered when analytics arrived. Order now uses only missed count, size and name; accuracy only tints.
- **Install app:** account menu now has "Install app" (Android/Chrome install prompt, iPhone Safari shows the Share, Add to Home Screen steps). The install event is captured once in lib/growth/install.ts and shared with the Home card.
- **Look:** history rail and exam hall corners squared (pills and dots stay round), scoped in app/rx-desk.css.
- **Code:** lib/growth/install.ts, components/layout/account-button.tsx, components/growth/install-prompt.tsx, components/tutor/tutor-home.tsx, components/layout/lazy-mathjax.tsx, components/desk/history-rail.tsx, app/rx-desk.css. Production build and smoke passed.

## L-203 to L-214 — Twelve phone bug screenshots (bugs folder, 26 Dec 2026)
Each screenshot treated as a bug. Date 26 Dec 2026.
- **L-203 Review question grid (phone):** current question and wrong cell were unclear (header said 9/65 while a black cell sat at 4; gradient cells were flattened by the Swiss CSS). **Fix:** plain solid cells (green correct, red wrong), current question has a 3px ink outline, no animated layout ring. `app/(dashboard)/exam/results/review/page.tsx`.
- **L-204 Cloudflare Error 1102 (Worker exceeded resource limits):** cannot be reproduced locally; the page is unknown. Likely a cold start or a heavy server render on the free Workers plan. **Owner step:** Cloudflare dashboard, Workers, gate, Logs, search Ray ID a6f7d362dbd987d8 (25 Dec 12:24 UTC) to see which route. Client side now survives such a page (see L-206).
- **L-205 Profile header collapsed:** sign-out button was a white square with a white icon; avatar bar used the old gradient. **Fix:** ink-bordered paper button, solid forest bar. `components/profile/profile-header.tsx`.
- **L-206 Plan & payments "Unexpected token '<', <!DOCTYPE... is not valid JSON":** the payments API returned an HTML error page (the 1102 page) and the code called `.json()` on it. **Fix:** safe parse, one retry on a 5xx, plain message and a Try again button. Same safe parse on the recheck call. `components/profile/billing-history.tsx`.
- **L-207 Profile section tabs cut at the left edge:** centring used `offsetLeft` from the wrong parent. **Fix:** measure on screen. `app/(dashboard)/profile/page.tsx`.
- **L-208 Avatar screen save bar floating high above an empty gap:** the bar sat above the bottom dock even while the dock was hidden on scroll. **Fix:** dock hidden state is exposed as `data-dock-hidden` on html; the bar drops to the bottom then; bar is square with a hard shadow. `components/layout/bottom-tab-bar.tsx`, profile page.
- **L-209 Mentor chat row menu:** soft rounded floating card. **Fix:** square, ink border, hard shadow. `components/mentor/chat-sidebar.tsx`.
- **L-210 Mentor answers taking too long:** free OpenRouter models were tried one after another for up to 22 s, and Gemini thought for a long hidden phase. **Fix:** chat-style calls (not Practice, Explain, Revision) give each free model 6 s and the group 10 s, then Gemini with thinking switched off (falls back to default if the model refuses). `lib/ai/llm.ts`, `app/api/ai/generate/route.ts`. Needs a live check on the deployed app.
- **L-211 Submit dialog text unreadable (dark on green) and Confirm button clipped:** old gradient class made the heading ink on green. **Fix:** solid forest header with light text; buttons shrink (min-w-0), icon hides under 420 px. `components/exam/exam-submit-dialog.tsx`.
- **L-212 Results page: Build a test tab highlighted and Test Centre tab clipped:** `/exam` counted as Build a test and the row centred on it. **Fix:** results pages highlight nothing; row stays at the start. `components/layout/test-centre-bar.tsx`.
- **L-213 Tutor "..." menu cut off at the left edge on phones:** menu always opened leftwards. **Fix:** opens toward the side with room; square style. `components/desk/item-actions.tsx`.
- **L-214 Tutor chats list cut off at the left edge on phones:** 22 rem panel anchored to the button. **Fix:** on phones the panel is fixed, 1 rem from both edges, below the button. `components/mentor/tutor-history.tsx`.
- **Also this turn (L-202 follow-up):** Design Studio Looks CSS (about 110 KB, all scoped to data-look) now loads only when a Look is applied or previewed (`lib/looks/load-look-css.ts`), Build a test source cards no longer pastel, history rail and exam hall corners squared. A Look user may see a split-second of Classic styling before the Look CSS arrives.
- **Checked:** production build and smoke passed; submit dialog, results bar and review grid viewed on a 390 px phone. Not viewed on screen: Tutor menus, billing retry, Mentor speed (need real device or live data).

## L-215 to L-224 - 26 Dec 2026 (evening, IST)

- **L-215 Review grid: correct answers looked black, not green.** Cause: a global rule in `app/rx-desk.css` repaints every `bg-[#0f6b4a]` button as an ink primary button. The earlier check read class names, not screen colour, so it missed this. **Fix:** `data-no-wipe` on grid cells. Checked on screen, light and dark.
- **L-216 Review grid info panel was dull.** **Fix:** one card (section and status tags, topic headline, score bar, three counts) on desktop and phone. `app/(dashboard)/exam/results/review/page.tsx`.
- **L-217 Blue box on hovering the Mentor and Search buttons.** Cause: `nth-of-type(1)` and `aria-label*=Search` tint rules. **Fix:** removed; Search gets the ink hover, Mentor logo lifts with a shadow. `app/globals.css`.
- **L-218 Tools and Calendar icons left half drawn on hover.** Cause: a draw animation left `stroke-dasharray` on. **Fix:** removed.
- **L-219 Headline snap got stuck between positions.** Cause: ReviewSnap scrolled natively while Lenis kept a stale target. **Fix:** snap goes through Lenis and swallows the trackpad tail. `components/layout/review-snap.tsx`, `components/system/smooth-scroll.tsx`.
- **L-220 Scrollbar showed on every mouse scroll.** **Fix:** it shows only when the pointer is on that scroller's own edge. `components/system/scrollbar-activity.tsx`.
- **L-221 Study had no way to report a mistake; report dialog claimed 24 hours.** **Fix:** report row per topic; claim removed. Toolbar buttons on Mentor and Tutor restyled; Next/Previous cards and the sticky chapter bar fixed; study dock buttons square on phones.
- **L-222 AI Mentor logo** now used wherever the Mentor or Tutor is referred to.
- **L-223 Home showcase (new):** pinned "Inside the app" section with playable demos for Study, Citadel Clash, AI Mentor, Test centre. `components/landing/showcase.tsx`.
- **L-224 Admin rebuild plan** written, not built: `docs/roadmap/R31-ADMIN-REBUILD-PLAN.md` (waiting for owner approval).
- **Checked:** snap and scrollbar cases on 9 screens (desktop, mouse); grid on desktop and phone; showcase light and dark. Not checked: snap with a real trackpad, Firefox, Safari.
- **L-225 (26 Dec, night) "This page did not load" on opening the Mentor.** Not reproduced locally or live afterwards; likely an old tab or a one-off server limit. **Fix:** the dashboard error screen reloads once by itself, shows the error text, and its Reload button is readable again (it was white on nothing). `app/(dashboard)/error.tsx`, `lib/stale-deploy.ts`.
- **L-226 Selected Tutor row was a black bar.** Cause: `.tutor-desk [aria-pressed="true"]` painted the row button. **Fix:** the row uses `aria-current` with its own mint highlight.
- **L-227 History collapse played on every Mentor/Tutor switch.** Cause: each screen started open, then read the saved choice. **Fix:** shared `useSideOpen`, no animation until the choice is applied. Logo history button now on the Tutor too.
- **L-228 Mentor layout:** chat title moved into the top bar; chat uses the full width.
- **L-229 Scrollbar did not appear on cursor movement.** Cause: the page thumb (`app-scrollbar.tsx`) listened to scroll only, and L-220 limited inner bars to the edge. **Fix:** both appear on pointer movement, scroll and keyboard focus.
- **L-230 Home showcase:** action buttons sit under each demo, reset buttons and cursor glow removed, Clash has five different questions and ends after one round.
- **L-231 Guests** get 30 minutes of app time, then sign up or sign in (`components/auth/guest-limit.tsx`). Client-side only: clearing site data resets it. A running test is not cut off.
- **L-232 Required setup** now also applies to accounts missing status or a confirmed paper (13 of 30 accounts on 26 Dec, 6 never onboarded). A confirmed paper is not asked again.
- **L-233 Admin plan v2:** owner's answers, seven roles, approval layer for critical actions, more features. Not built.
- **Seen, not fixed:** `/api/answers` returns 429 on several page loads for the test account.
- **L-234 Admin phase 1 built:** seven roles, hierarchy rules, two-factor, `/admin` rebuilt, Staff and roles, append-only audit log, Admin entry in the phone menu and profile menu. Needs `0075_admin_roles.sql` (owner). Until then the staff list is read only and the old numbers still work. Helpers without content rights (Support, Marketer, Viewer) do not get free study access.
- **L-235 Admin phase 2 built:** learner search and profile, support notes, plan give/extend/revoke, AI credits (Admin cap 20 a day), paper move, block sign-in, approvals inbox (48 h, no self-approval, re-checked before running once), Owner Telegram nudge with no learner details. Needs `0076_admin_learners.sql` (owner) for notes only. A block takes effect at the next sign-in token, so an open screen can work for up to an hour. Writes not exercised against the real database.
- **L-236 (26 Dec) Admin phase 3 built:** report queue (questions and study topics), question lookup with answer key correction (Editor and Checker ask, Admin or Owner approve), retire and restore Forge questions, study book status. A corrected key clears that question's cached AI text, devices that stored the old key fetch it again within 6 hours (`/api/answers/changes`), and `seed-questions.mjs` keeps console keys. Past test scores are not re-marked; wording and figures are still fixed in the repo. No migration. Real writes not exercised against the database.
- **L-237 (26 Dec) Browser error reports were blocked.** The security policy allowed `*.ingest.sentry.io` but the Sentry address is on `ingest.de.sentry.io`. Added it to `connect-src` in `next.config.ts`.
- **L-238 (26 Dec) Admin phase 4 built:** Insights section with Engagement, Retention, Learning, Revenue and AI speed, computed live by `0077_admin_insights.sql` (owner) instead of the planned nightly rollups. AI requests are now timed (`ai_request_log`, no prompt, answer or user). Staff are left out of learner numbers. The SQL was run on an in-memory Postgres with stub tables; screens checked with sample data. Time per question is barely recorded, so it is not shown.
- **L-239 (26 Dec) Analytics were full of test traffic.** Signed-in browser checks used the live database: about half of 10,774 events and 192 of 268 test attempts came from the test account. `/api/events` now ignores requests to a local server, automated browsers send nothing, and `0078_hide_test_activity.sql` (owner) moves old test events to `events_test` and leaves test accounts out of the insights.
- **L-240 (26 Dec) Bare loading, not-found and error screens.** One shared design (`components/ui/states.tsx`) now covers them in admin, the 404 page, page errors, exam screens and every "Loading…" line. The admin page also showed "Page not found" for server errors and dropped connections; only a real 404 does now.
- **L-241 (26 Dec) Adding staff needed a typed email.** The form now searches accounts by name, username or email; typing an address is Owner only (checked on the server).
- **L-242 (26 Dec) Dependency alerts.** `npm audit fix` without major bumps: Next 16.4.6 to 16.5.3, wrangler and OpenNext updated; root 12 findings to 5 (they need major versions), video project to 0.
- **L-243 (26 Dec) Admin phases 5 to 8 built.** Money (orders, check an unfinished one, coupons, plans ending, access given by hand), Growth (announcements with an in-app bar, saved campaign links, social calendar, referrals), Operations (switches for AI, payments, new challenges and social posting; three jobs with last run and Run now; database size; app errors), "Needs you" on Home, Ctrl+K search, CSV export, quarterly "Still needed" check, daily Telegram summary to the Owner. Needs `0079_admin_operations.sql` (owner). Not built: refunds, community moderation, view as learner, data-request tracker.
- **L-244 (26 Dec) Study materials could not be given by hand.** Learners now has a Study materials action (give or revoke packs, till season end or a number of days); an Admin's becomes a request to the Owner. 0079 lets `study_access.order_id` be empty.
- **L-245 (26 Dec) Admin section list looked jumbled on phones** (two loose columns of 15 entries). Now one bar that opens grouped tiles; the desktop rail has the same group headings.
- **L-246 (26 Dec) Found in review before release:** the announcement link check allowed `//other-site`. Refused in the form, the API and the database.
- **L-247 (27 Dec, 08:48) `/api/answers` 429 on the test account: explained, no code change.** Cause: the 4,000-keys-a-day limit. Each automated check starts a fresh browser, which downloads the 80 keys for its history once (about 49 runs in a day). Measured live: the first load asks for 80 and gets 80, later pages ask for none. Highest real account: 688 in a day. Future signed-in checks intercept this route.
- **L-248 (27 Dec, 09:05) `tar` alert left as it is.** It is used only by the Tailwind install script and never ships to users; production dependencies have 0 findings. An override to `tar` 8 breaks that script (the interface changed). Tailwind 4.3.5 drops `tar` but rewrites much of the compiled CSS, so it needs screenshot comparison of every screen first. Both tried and reverted.
- **L-249 (27 Dec) Invisible and unreadable text, found by capturing every screen.** The "Send a new link" button on the reset-link page had white text on no fill (a rule removes gradient backgrounds). "Profile complete" was dark on forest, the Friends card in Citadel Clash was grey on dark, and several faded labels, tabs and demo buttons were under the 4.5:1 contrast target. Fixed in `rx-desk.css`, `editorial.css`, `landing.css`, `game.css`.
- **L-250 (27 Dec) `/plans` threw a hydration error for people with reduced motion on.** The server drew the rolling price digits, the browser drew plain text. The price is now plain on the first render everywhere.
- **L-251 (27 Dec) Revision session layout.** The focus screen sat inside the Review layout, so the big headline was above the question and there was no side padding. Moved to `app/(dashboard)/revision/session` (same address) and padded.
- **L-252 (27 Dec) Two smaller ones.** `/downloads/view` with no pack showed a spinner for ever; it now says the pack is not on this device. Interview tab icons on phones had no name for screen readers.
- **L-253 (27 Dec, 11:13) Citadel Clash sent players to the Test Centre to pick topics.** Setup, opponent, lobby and taking a received battle now all happen inside the game (`citadel-clash/new`, `citadel-clash/match/[id]`). Friends, Matches and the challenge pop-up link there. The public `/challenge/[id]` page stays for links opened from outside. Lobby buttons and chips also keep the game look (the app's square button rule was winning).
- **L-254 (27 Dec) Developer page `/exam/diagnostics` was open to every user.** It now answers not found in production.
- **L-255 (27 Dec) `/receipt` with no order was a bare line.** It now has a proper empty state with two next steps.
- **L-256 (27 Dec) Legal pages on phones** had rounded cards and two stacked bars. Square card, section links at the top, one bar.
- **L-257 (27 Dec) About page:** headline now in the app fonts; the text on the bottom green card was dark on green (global rule), now white.
- **L-258 (27 Dec) Home on phones** had a blank band around the headline. The poster is shorter there, so Today's blocks show on the first screen.
- **L-259 (27 Dec) Interview notes toolbar was clipped on phones; Review headline was very tall on desktop.** Toolbar wraps; headline is smaller and on one line.
- **L-260 (27 Dec) Public pages (PYQ, syllabus, updates) had text touching a card edge and a rule on the small label.** The page wrapper was drawn as a card with no padding. The pages now sit on the paper.
- **L-261 (27 Dec) Browse topic chips were rounded pills.** Now square.
- **L-262 (27 Dec) Sideways tab rows gave no hint that they scroll.** The edge with more to see now fades (interview tabs, Tools bar).
- **L-263 (27 Dec) Downloads (free account): the Tools bar was trapped inside the blurred preview** and could not be used. Moved outside; the preview is a little clearer.
- **L-264 (27 Dec) AI Desk on phones threw a page error.** The background icons were added before React had finished with the card. They now wait until the card has settled.
- **L-265 (27 Dec) Chart bars and many progress bars were invisible.** A style rule removed gradient fills from every plain box. Empty boxes (bars and shapes) now keep their fill. Seen on the cut-off and syllabus pages.
- **L-266 (27 Dec) Sign-in pages stopped short of the bottom on phones.** They now use the full screen height.
- **L-267 (27 Dec) Compare table hid the RENYXERA column on phones.** Narrower first column.
- **L-268 (27 Dec) Interview screens: text sat 8px from the phone edge, and one Playbook label was too faint.** 16px gap; darker label.
- **L-269 (27 Dec) Study tabs were cut hard at the left and the + button was faded.** Both edges fade; + sits outside the scrolling strip.
- **L-270 (27 Dec) Analytics showed a second large greeting; the locked preview was too faint; the cut-off chart labels were hard to read.** All fixed.
- **L-271 (27 Dec) Four-view polish:** Home headline size, Home counts on phones, muted labels, top spacing on Mocks, History and Revision, streak chip, Browse headline, syllabus branch tiles.
- **L-272 (27 Dec) Clash headings looked smeared.** Cause: app-wide h1/h2 weight and tracking applied to the game's single-weight font. Fix: no synthetic bold in the game; app rules scoped out of `.game-world`.
- **L-273 (27 Dec) App buttons, cards, notices and confirm box appeared inside the game.** Cause: `app/rx-desk.css` was not scoped. Fix: excluded the game; game-style controls, toasts and confirm box.
- **L-274 (27 Dec) Phone: rating beside the avatar overflowed; friend request row was cramped.** Fixed in `game-shell.tsx` and `friends-panel.tsx`.
- **L-275 (27 Dec) Live duel: the friend saw a countdown but the host still read "Not ready".** Cause: two unconnected countdowns. Accept showed a local animation, while the server set a start only after both pressed Ready, and each step was found by polling (20 s for the invite, 2 to 4 s in the lobby). Fix: no ready buttons; sending means the host is at the table, Accept sets one server start time, and Supabase Realtime tells the other screen at once (`lib/server/duel-signal.ts`, `lib/battles/duel-channel.ts`). New tables, invite popup, synced VS screen, opponent bar with quick messages, instant rematch.
- **L-276 (27 Dec) Found by a real two-account duel on the live site: invite took 3.4 s; the rounds started 2.6 s apart; the rematch invite never appeared.** Causes: three requests in a row to send; the joining player was still loading after the start time was set; the finished result screen still counted as a round. Fix: one request creates and sends; Accept waits for the question bank and the match screen is prefetched; popups are blocked only while a round is being played.
- **L-277 (27 Dec) Challenges and rematches never reached a player inside Citadel Clash.** Causes: the game layout did not mount the invite listener, and moving between app and game destroyed it and left a half-closed live channel. Fix: mounted once at the root; a channel closes 2 s late so a screen change reuses it.
- **L-278 (27 Dec) AI Tutor topic tiles jumped about 13 s after opening on a new device (layout shift 0.29, limit 0.1).** Cause: tiles are sorted by your mistakes, and on a first visit the mistakes arrive with the cloud pull, so the board re-sorted while being read. Also the first draw did not wait for the local read. Fix: a `loaded` flag in `store/use-study-store.ts`; `components/tutor/tutor-home.tsx` keeps the order until a filter changes (labels still update). Check: with the pull held back 8 s, shift 0.29 before, 0.01 to 0.02 after.
- **L-279 (27 Dec) Analytics moved down on a second visit (layout shift 0.13).** Cause: on phones the streak chip arrived late, the two chips no longer fitted beside the title and wrapped. Fix: chips have their own full-height row on phones. Now 0.02. Also: Tutor tiles said "not tried" beside "6 missed" (skipped questions count as missed); now "none answered".
- **L-280 (27 Dec) On a new device a student with 68 tests saw "Your GATE 2027 starts with one test" and 0 solved.** Causes: answer keys were requested only when the question bank loaded, before the past tests had arrived; the request covered every question ever shown (about 3,281, cap 4,000 a day); and 0 solved was read as "new student". Fix: ask only for answered questions, mistakes and bookmarks; ask again after the cloud pull; a data change during a computation triggers one more; "new student" now means no submitted test. Check: fresh device with faked keys, 0 keys and 0 solved before; 102 keys and 76 solved after. Open: when the daily limit is reached the figures still read 0.
- **L-281 (27 Dec) 19 dependency alerts (17 high in `tar`, 2 moderate).** All development-only. Fix: Tailwind 4.1.11 to 4.1.18 (no longer uses `tar`), `terser` forced to 5.51.4; `npm audit` reports 0; compiled CSS practically unchanged.
- **L-282 (28 Dec) On phones the chapter's "you are here" bar never changed.** It showed the same section from top to bottom (seen on the live site). Cause: the tracker watched the app's scroll box, but on phones the whole page scrolls. Fix (`components/study/lesson-renderer.tsx`): measure against whichever is scrolling and listen to both; only the topic being read is measured now, not every section. Check: phone bar matches at five sections; wide view matches at seven scroll positions.
- **L-283 (28 Dec) Small follow-ups:** Analytics shows a dash and "N answers still to load" when answers are not on the device, instead of 0; the phone bottom bar has a lighter edge; the hidden desktop scrollbar no longer does layout work twice a second on phones.
- **L-284 (28 Dec) Study chapters were slow to draw on a slow phone.** Cause (browser trace): 12 `html:has(...)` rules and `:has(> .nav-active-pill)` with no element in front made the browser restyle the whole page again and again while loading. Fix: a `data-page-bare` flag on `<html>` (`lib/layout/bare.ts`, `client-layout.tsx`); pill rules limited to links, buttons and `.pill-host`. Style work on `/study/asymptotics`: 3.6 to 6.0 s before, 1.7 to 3.6 s after (four alternating runs, 4x slower CPU). Styles match live on 7 screens, phone and desktop, light and dark. Code: `app/rx-desk.css`, `app/globals.css`, `app/looks-studio.css`.
