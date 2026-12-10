# Books v3: where we paused (3 Dec 2026)

Paused by the owner for a priority item: Instagram reels and marketing. Telegram is explicitly not the priority; keep concerns separate.

## Done (all committed locally on master, none pushed)
- Reference analysis, Unacademy outlines, Volumes taxonomy, v3 spec with gates T1 to T15 (T15 = plain English, see 03-WRITING-STYLE-SIMPLE-ENGLISH.md).
- Deep passes: Digital Logic (books/digital-logic.md), Operating Systems (books/operating-systems.md + operating-systems-pyq-index.md, 318 questions).
- DS depth frames: heap, AVL, B-tree, BST.

## Next when we resume
1. Deep pass for TOC, Networks, COA, Databases, Algorithms, Discrete Maths, then the new books (Compiler, Linear Algebra, Calculus, Probability, four aptitude books), same format as books/operating-systems.md.
2. Short Notes feature: strategise, research design, use 5 to 10 design skills, build on each book's contents page, bundled with the book purchase; desktop and mobile, light and dark.
3. Rebuild the thin books in order: Digital Logic, OS, TOC, CN, COA, DB, Algorithms, Discrete Maths. Exercises to standard 3.1; concept map per chapter; writing per T15.
4. Open items: unverified keys (2017_FN_Q39, 2022_FN_Q55), five spatial shape keys, crossed captions (2019_FN_Q9, 2021_FN_Q8), stray images, check:figures failure, browser check of the new DS figures, push of the unpushed commits (owner confirmation pending).
5. OS: recover and rewrite material from the unshipped older os-*.ts files (DMA, RAID, buddy/slab, clock, spooling) in the v3 style.

## Update 4 Dec 2026: resumed
- TOC deep pass done: `books/theory-of-computation.md` (Unacademy read by headings only, GFG in full; textbook scan still needs OCR).
- Next in order: Networks, COA, Databases, Algorithms, Discrete Maths, then the new books.

## Update 4 Dec 2026 (later): deep passes written
TOC, Networks, COA, Databases, Algorithms and Discrete Maths deep-pass docs are in `v3/books/` with PYQ index files (279, 193, 218, 250, 308, 360 questions tagged by chapter). Next: Compiler, Linear Algebra, Calculus, Probability and the four aptitude books, then Short Notes design.

## Update 4 Dec 2026 (end of turn): all deep passes and Short Notes design written
- Deep-pass docs now exist for all 14 books in `v3/books/` (new: compiler-design, linear-algebra, calculus, probability-and-statistics, verbal, quantitative, analytical, spatial aptitude). Index generators: `scripts/volumes-pyq-index.py` (now also reads older and other-branch headers, so counts match the Volume bookmarks: CN 195, DB 251, DM 361, Calculus 47; Linear Algebra 79 of 80, one header still unparsed) and `scripts/volumes-pyq-index-2.py`.
- Short Notes strategy and design: `v3/04-SHORT-NOTES-FEATURE-DESIGN.md` (no UI built; design research and skills run at the start of the build turn; pilot on Operating Systems).
- Next: owner decisions in section 9 of the Short Notes doc; chapter-tag review (done only for completeness of counts, not question by question); then rebuild the thin books in order.

## Update 4 Dec 2026 (rebuild started): Digital Logic
- Chapter L3 (minimisation) now has a K-map step sequence (`l3-f3`, GATE 2018 essential primes: 6 primes, 3 essential, verified by `scripts/dl-kmap-frames.py`). Not yet browser-checked (desktop and mobile, light and dark).
- Remaining Digital Logic targets are in `books/digital-logic.md` section 5 (counters, flip-flop conversion, carry look-ahead, Booth trace, circuit-reading chapter, exercises). Then OS, TOC, CN, COA, DB, Algorithms, Discrete Maths.
- Known pre-existing check failures: `check:figures` (gantt and diagram have no sample) and `chapter-check` (gcc missing on this machine, 11 C compile checks).

- Digital Logic L5: Johnson counter frame sequence added (`l5-f3`, 8 states, verified by `scripts/dl-counter-frames.py`). Browser check of l3-f3 and l5-f3 (desktop and mobile, light and dark) still pending: the existing `scripts/chapter-figures-browser.mjs` is wired to the C book and needs the dev server on :3111 plus a topic-selector change for Digital Logic.

- Digital Logic L6: Booth's multiplication section and trace (`l6-f3`, verified for all 4-bit pairs; fails only for M = 1000, noted in the text). **Browser check done** for l3-f3, l5-f3, l6-f3: desktop 1440 and mobile 390, light and dark, no overflow, no page errors. Study chapters sit behind the pack paywall, so the check used a temporary /figtest route (page source kept in `scripts/dl-figtest-page.tsx.txt`, route removed) driven by `scripts/dl-figs-browser.mjs`. A signed-in check of the real chapter pages is still pending.

- Digital Logic L4: carry-lookahead worked trace added (`l4-fcla`, 1011 + 0110; formula verified against addition for all 4-bit inputs and both carry-ins by `scripts/dl-cla-frames.py`); browser-checked (desktop and mobile, light and dark) through the temporary /figtest route. Remaining Digital Logic: flip-flop conversion, circuit-reading chapter, 281 worked exercises.

- Digital Logic L5: flip-flop conversion section and table added (`l5-f4`, JK as T, D as T; verified by simulation in `scripts/dl-ffconv-frames.py`; browser-checked). Remaining Digital Logic: circuit-reading chapter and the 281 worked exercises.

- `check:figures` now passes: added gantt and diagram samples to `lib/study/figure-samples.ts` (they were the only kinds without one). The samples are used only by the check, not rendered on a page. `chapter-check` still fails 11 C compile checks because gcc is not installed on this machine.
- Digital Logic status: done = L3 K-map frames, L4 carry-lookahead trace, L5 Johnson counter and flip-flop conversion, L6 Booth trace. Not done = circuit-reading chapter (L4 already has a worked 'Reading a circuit of gates' section), the 281 worked exercises, a signed-in browser check. Other 13 books: not started beyond the deep-pass docs.

## Digital Logic exercises (option one: all 281 Volume 3 questions worked)
Method: render the Volume page to an image (the text layer drops the maths), read each question, solve it, verify by a script, write it as an `example` block under a 'More GATE questions' heading in the chapter that owns the topic. Keys are not in the PDF, so every key is my own recomputation (standing rule: settle keys myself).
- Batch 1 done (15 of 281): 8085 (1), Adder (10), Array multiplier (2), Binary codes (2) in L1, L4, L6. Checker `scripts/dl-volume-batch1-check.py`; inserter `scripts/dl-volume-batch1-insert.py`. Note 2016 Set 2 Q07: B = 127 ties on latency but overflows, so the answer is -1.
- Remaining: 266 questions across the other Volume topics (Boolean algebra 31, circuit output 40, number representation 51, K-map 19, minimum SOP 13, multiplexer 13, counters 16, etc.).
- Batch 2 done (10 more, 25 of 281): Booth's algorithm (6) in L6, Boolean algebra 4.5.28 to 4.5.31 (4) in L2. Checker `scripts/dl-volume-batch2-check.py`, inserter `scripts/dl-volume-batch2-insert.py`. Boolean algebra 4.5.1 to 4.5.27 not yet done (pages 188 to 192). Note 2021 Set 1 Q42: B, C and D equal F-bar (my first guess in the check was wrong; the program corrected it).
- Batch 3 done (10 more, 35 of 281): Canonical normal form 4.7.1 to 4.7.7 in L2, L3 and L4, Carry generator 4.8.1 in L4. Checker `scripts/dl-volume-batch3-check.py`, inserter `scripts/dl-volume-batch3-insert.py`. Not done: 4.8.2 (the Carry generator question that continues onto the next page), Boolean algebra 4.5.1 to 4.5.27, and every topic from 4.9 (Circuit output, 40) onward.
- Batch 4 done (17 more, 52 of 281): Boolean algebra 4.5.1 to 4.5.17 in L2 (4.5.11 is the same question as 4.5.6 and is covered by that entry). Checker `scripts/dl-volume-batch4-check.py`, inserter `scripts/dl-volume-batch4-insert.py`. Interpretation note: 1998 Q1.13 reads 'n times' as n XOR operations (n + 1 copies), which is the reading that makes option D true. Remaining Boolean algebra: 4.5.18 to 4.5.27 (pages 190 to 192). Next topics: Circuit output (40), Number representation (51), Digital counter (16), K-map (19), Min SOP (13), Multiplexer (13).
