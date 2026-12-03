# Book base specification (v1, 3 Dec 2026)

This is the document every book is written from. It joins three things: the owner's standard, the second-round audit of all uploaded ChatGPT and Gemini reviews (nothing treated as final), and the verified list of what each book still lacks. Per-subject detail lives in each subject's `01-REVIEW-MERGE-AND-PLAN.md`; this file holds the rules, the register of data defects, the ownership of shared topics, the build order and the "feel" the book must give.

Read order for a writer: section 1 (standard), section 2 (feel), the subject's block in section 6, the subject's merge-and-plan file, then the inventory file where one exists.

---

## 1. The standard (owner's rule, "at any cost")

A book is a full textbook-depth course, not notes. For every official GATE syllabus line (`OFFICIAL-SYLLABUS-2027.md`) it must:

1. start from zero: every prerequisite is taught first, in the book or by a link to the book that owns it;
2. cover the concept at the depth GATE can reach, including the twisted form that joins two or three ideas;
3. work **every** previous-year question tagged to the chapter, with a full explanation (the method, the trap, the check), and work every picture question from its figure;
4. carry real diagrams of the right structure (a tree is drawn as a tree, a schedule as a Gantt chart, a state machine as states and arrows); at least 3 per chapter and never more tables than diagrams;
5. link forward and back to the chapters, in this and other subjects, that it depends on or feeds;
6. pass the ten-check final gate in `docs/study-materials/TRACK.md`: v2 written, PYQs worked, picture PYQs worked, rich diagrams, keys verified, inventory closed, twisted questions, cross-links, signed-in browser pass, owner sign-off.

Hard rules that apply to every chapter: solutions are never labelled AI; no figure-less "see the diagram" answers; every number in an example is traced by hand or by a program, never guessed; dates and times are IST; full-width screens; desktop and mobile, each in light and dark; backslash-heavy content (TeX, regex) is written with Write/Edit only.

## 2. The "crack-GATE feel": what the student must be able to say afterwards

Content coverage alone does not give this. Each book must pass these tests, which a reviewer can check by reading it.

| # | The feel | How the book creates it | How we check it |
|---|---|---|---|
| F1 | "I have seen this question before" | A **pattern index** at the end of each chapter: the 4 to 8 shapes in which GATE asks this topic, each with the 2 to 3 PYQs that show it | every tagged PYQ appears in exactly one pattern of its chapter |
| F2 | "I know the trap before I fall in it" | A **trap list** per chapter, each trap tied to the PYQ where it cost marks (for example `2024_FN_Q4`: the longest edge changes after a fold) | each chapter has at least 3 named traps, each with a PYQ id |
| F3 | "I know how long this should take" | A time budget per question type (1-mark in 60 s, 2-mark in 2 min; NAT with a method note) and a "skip signal" for the questions that eat time | the subject's last chapter lists budgets and skip signals |
| F4 | "I can check my answer in 10 seconds" | A **sanity check** for every method: units, bounds, a small case, parity, a count that must add up | every worked example ends with a `check` line (already enforced) |
| F5 | "A twisted question does not scare me" | Twisted examples that join two or three chapters, solved aloud, with the join named | at least 4 per subject; 8 in the big subjects |
| F6 | "I remember it on exam day" | A one-page recall sheet per chapter (the formulas, the rules, the five traps) and a subject recall sheet | recall block present, no new content in it |
| F7 | "I can do it without the book" | Practice with the answer hidden first, then the steps; wrong-option explanations on MCQ and MSQ | each worked PYQ shows why each wrong option is wrong |
| F8 | "I know what is worth my time" | Weight tags per chapter from the bank (marks per paper, asked in how many of 10 years) with an honest "skip this if short of time" line | tags regenerated from `audit-pyq-coverage.ts`, never hand-typed |

A book that has full coverage but fails F1 to F4 is not final.

---

## 3. Audit of the uploaded reviews (second round)

### 3.1 What was reviewed

| Subject | ChatGPT | Gemini | Notes |
|---|---|---|---|
| Programming in C | 3 files (review, review 2, master review) | 1 | older format, no "Part 8" |
| Data Structures | in the master review | 1 | older format |
| Algorithms | 1 | 2 (complete and partial) | read both Gemini |
| Theory of Computation | 1 | 1 | |
| Compiler Design | none | 1 | |
| Operating Systems | 1 | 1 | |
| Computer Networks | 1 | 1 | |
| Computer Organisation | 1 | 1 | |
| Digital Logic | none | 1 | |
| Databases | 1 | 1 | |
| Discrete Mathematics | 1 | 1 | |
| Linear Algebra | none | 1 | |
| Probability and Statistics | none | 1 | |
| Calculus | none | 1 | |
| Quantitative Aptitude | none | 1 | |
| Analytical Aptitude | none | 2 (one carries a 12-subject summary) | read both |
| Spatial Aptitude | none | 2 | read both; they disagree on one key (below) |
| Verbal Aptitude | none | 1 | |

Honest limit of this round: the five aptitude and calculus subjects and both Programming reviews were re-read in full this round. For Computer Organisation, Databases, Digital Logic, Discrete Mathematics, Operating Systems, Computer Networks, Theory of Computation, Linear Algebra and Probability, the earlier merge documents (written from full reads on 28 to 30 Nov) were re-checked against the question bank for the data defects, but their Part 8 lists were not re-read line by line again. Where this spec states a gap for those subjects it comes from the merge document and is marked "per merge doc".

### 3.2 How reliable the reviewers were

Gemini was the more complete reviewer on structure (chapter lists, diagram lists, weights); ChatGPT was the better source of failing-PYQ detail and of ordering problems. Neither can be trusted for keys or counts without a check.

**Errors found in the reviews themselves (so no review is treated as final):**

| Claim in a review | What the bank and a recomputation show |
|---|---|
| Spatial review 1 and the analytical file's summary: `2024_FN_Q4` key A (18 cm) is wrong, the working gives 21 | **Wrong.** After two folds the sheet is 5 × 8; the longer edge is now 8, so the third fold halves 8 to 4: 5 × 4, perimeter 18. Key A is right. Spatial review 2 caught this; the teaching point is "re-find the long edge after every fold" |
| `2021_FN_Q27`: S1 printed with `→ p` | Bank text already has `→ q`; S1 is a tautology, S2 is not (p and q both true), key B holds |
| `2022_FN_Q45`: stem asks for U32 | Stem asks for U33; hand LU gives L32 = −1/2, U33 = −1/2, x1 = 0, key D holds |
| `2026_FN_Q21`: negation overline missing | Bank text has it; F = (P̄+Q)(P+Q̄) = XNOR, keys A and C hold |
| `2025_AN_Q40`: `bac` instead of `bAc`; `2026_AN_Q41`: α instead of a | Both already correct in the bank; keys were verified by a program (`scratchpad/lr.py`) |
| `2024_FN_Q64`: T2 prints `a = 2 + a` | Bank has `2 * a` |
| `2026_AN_Q51`: option C has four asterisks | Bank has three; all three of A, B, C are possible |
| "Over 75 questions have missing figures" (several reviews) | True of the **review input text** (tags like `[IMAGE_Q_17_1]`), not of the app: every figure question has its image in `public/images/<paper>/`. What is open is that each such key must still be read from its figure (about 134 across subjects) |
| Calculus: `2026_FN_Q46` options C and D lost the prime on f′ | **Right** and now fixed in the bank (3 Dec) |
| Digital Logic: `2021_AN_Q17` key mis-mapped | **Right**: smallest normalised positive has exponent 00000001, mantissa 0 = option A. The DB was corrected by migration 0067; the JSON is now fixed to match (3 Dec) |
| Verbal: "all 33 keys are solid" | Not independently verified by us; treat as unverified until check 5 is run for the book |
| Counts of figure-less questions differ between reviews (Spatial 10, 11 and 12; Analytical 7 and 10) | The reviewers counted different tag patterns; the real list comes from `public/data/image-manifest.json` |
| ChatGPT and Gemini disagree on weights for small subjects | Weights in this spec are regenerated from the bank, not copied from either |

**Where the reviews were unanimous (so treated as safe):** Digital Logic should teach number representation first; Databases needs a Chapter 0 on the three-schema view; Operating Systems should teach deadlock after processes, scheduling and synchronisation; Probability should teach descriptive statistics before the named distributions; every math book needs a Chapter 00 of prerequisites; Quantitative Aptitude's TSD and Time-and-Work chapters are over-allocated (zero CS PYQs); Algorithms is missing amortised analysis, Akra–Bazzi, LIS and edit distance.

**Where I overrule a review:** both aptitude reviewers want the 8-chapter stubs for Analytical and Spatial split into 5 and 4 modules. I keep the **module** structure for teaching, but each module keeps the old chapter ids as sections so the PYQ tags and the app's chapter list do not break.

### 3.3 Verified defects in the question bank (register)

| Id | Defect | Status |
|---|---|---|
| 2026_FN_Q46 | options C and D lost the prime | fixed in JSON (3 Dec); DB text migration optional |
| 2020_FN_Q35 | option C text | fixed in JSON (3 Dec) |
| 2021_AN_Q17 | key letter | DB fixed by 0067; JSON fixed to match (3 Dec) |
| 2025_AN_Q50 option D | printed text fails at all eight D = 1 points yet the key says D | open: needs the original paper's text |
| 2017_FN_Q01 | key 0.7^k assumes a leading zero is allowed; for true k-digit integers it is (10/9) × 0.7^k | keep key; explain in the lesson |
| 2020_FN_Q3 | stem omits that P, Q, R, S, T are in geometric progression | add a note to the stem |
| 2021_FN_Q1 | official keys C and D (existential import) | explain both readings; accept both |
| 2023_FN_Q2 | all four options accepted (the word "kind") | explain; accept all |
| 2019_FN_Q12 | two official keys, 1 and (n−1)!/2 | explain the two readings |
| 2020_FN_Q22 | all four options marked correct (marks to all) | banner in the lesson |
| 2023_FN_Q2, 2021_FN_Q1 | multi-key notes | in the lessons |
| DB keys to settle from images | 2026 FN Q31, 2026 AN Q46, 2017 FN Q39, 2025 AN Q54, 2025 AN Q57, 2020 FN Q12 | open: verify myself, then fix |
| About 134 figure-dependent keys | read from the picture, not from the transcription | open, done subject by subject at check 5 |

Rule for a key doubt: settle it from the image and a recomputation, fix the bank, log it in `ISSUES-LOG.md`, and give the owner only the DB migration to run.

---

## 4. Ownership of shared topics (write once, link everywhere else)

| Topic | Owner (full treatment) | Others |
|---|---|---|
| Hashing: chaining, open addressing, probe cost | Algorithms | Data Structures D12 keeps the structure, links for the analysis (or the reverse, but one place only; per merge doc, Algorithms owns the analysis) |
| Graph traversal, MST, shortest paths | Algorithms | Data Structures owns the representation; Discrete Mathematics owns graph theory (colouring, planarity, matching, connectivity) |
| Counting and probability puzzles in aptitude | Discrete Mathematics (counting) and Probability (probability) | Quantitative Aptitude teaches only the GA-level patterns and links |
| Series (AP, GP) and sequences | Discrete Mathematics | Quantitative and Analytical link |
| Logic: implication, contrapositive | Discrete Mathematics | Analytical Aptitude teaches the sentence-level use and links |
| Integration, even/odd, King's property | Calculus | Probability links for PDFs |
| Eigenvalues, determinants | Linear Algebra | Calculus and Probability link |
| IEEE 754, number systems | Digital Logic (Chapter 1) | Programming in C links; COA links |
| Memory hierarchy, cache, virtual memory | Computer Organisation (cache) and Operating Systems (paging) | each links to the other, one definition each |
| Parsing (LL, LR) | Compiler Design | Theory of Computation owns grammars and pushdown automata |
| Transactions, B+ trees | Databases | Data Structures D11 owns the tree mechanics; Databases links |

---

## 5. Build order

Programming in C and Data Structures are done to 9 of 10 (owner sign-off open). Next:

1. **Algorithms**: checks 5 to 10; thin chapters A0, A3, A4, A8, A9, A10; add Akra–Bazzi, amortised analysis, LIS, edit distance, the P/NP scope note.
2. **Digital Logic**: 7 thin chapters; build the K-map and waveform figure kinds first; number representation moves to Chapter 1.
3. **Computer Organisation**: 4 thin chapters; Chapter 0 hardware foundation.
4. **Operating Systems**: 8 thin chapters; deadlock after synchronisation.
5. **Databases**: 11 thin chapters; Chapter 0 three-schema; settle the six open keys.
6. Missing books: **Compiler Design**, **Linear Algebra**, **Probability**, **Calculus**, **Quantitative**, **Analytical**, **Spatial**, **Verbal** (aptitude and calculus are small and fast: 2 to 4 days of focused work each once the figure kinds exist).
7. Rewrites: **Theory of Computation**, **Computer Networks**, **Discrete Mathematics** (old-style, to the v2 standard).

For each book, in this order: (1) chapter-zero prerequisite, (2) the heavy chapters first (by weight), (3) twisted examples and pattern index, (4) figure and key checks, (5) inventory review, (6) cross-links, (7) signed-in browser pass, (8) owner sign-off.

Figure kinds still to build before the books that need them: K-map, waveform/timing (Digital Logic, COA), pipeline timeline (COA), Venn with regions (Analytical, Probability, Discrete), 2-D plot with shaded regions and tangents (Calculus, Quant), cube net and fold sequence, paper-fold sequence, orthographic views (Spatial), compass and map (Quant), family tree and seating circle (Analytical), sentence-parse tree and number line of qualifiers (Verbal).

---

## 6. Per-subject blocks

Format: status, verified content gaps (what is missing), the plan, the diagrams that must exist, the twisted themes, the weights. Weights come from the bank (15 CS papers 2017 to 2026) and must be regenerated before writing.

### 6.1 Programming in C and 6.2 Data Structures (9 of 10)
Done: all 22 and 17 chapters, PYQs worked, figures, twisted questions, cross-links, signed-in pass. Open: owner sign-off. Remaining watch items: re-trace the keys the reviewers marked as program-verified only (2025_AN_Q40, 2026_AN_Q41 are Compiler Design, not C); the figure-dependent C and DS keys have been read from images (six rows tagged "verified from the figure 3 Dec 2026").

### 6.3 Algorithms
Per merge doc. Gaps: Akra–Bazzi, amortised analysis (aggregate, accounting, potential), LIS, edit distance, a scope note on P, NP and NP-complete as GATE asks it, hashing analysis (owner). Thin: A0, A3, A4, A8, A9, A10. Diagrams: recurrence trees, DP tables filled step by step (edit distance, LCS, knapsack), graph algorithm frames (Dijkstra, Bellman–Ford, Prim, Kruskal), a flow network. Twisted themes: recurrence + master theorem + substitution; DP + graph (shortest path as DP); sorting + lower bound; hashing + probing. Weight: about 7.6% of marks (73 questions), 21 of them Hard (28.8%): the Hard rate is the highest in the exam, so twisted depth matters more than breadth.

### 6.4 Digital Logic (per merge doc)
Gaps: number representation at Chapter 1; K-map (up to 5 variables, don't-cares, hazards), sequential design (state tables, counters, registers), timing and waveforms, hazard, ROM and PLA, MUX and decoder as function generators. Defects: 2025_AN_Q50 D (open), 2021_AN_Q17 (fixed), the two overline defects (already fixed in the bank). 25 of 69 questions carry figures. Weight: 6.9%, 87% Easy or Medium: high return. Twisted themes: IEEE 754 + range and precision; K-map + hazard; counter + state diagram + timing.

### 6.5 Computer Organisation (per merge doc)
Gaps: Chapter 0 hardware foundation (byte addressing, powers of 2, clock to time, endianness, registers PC IR MAR MDR SP), pipeline hazards with timelines, cache mapping with address-field splits, AMAT with multi-level, instruction formats and addressing modes, DMA and interrupts. Diagrams: pipeline timelines, cache address splits, datapath, memory hierarchy. Twisted themes: pipeline + branch penalty + cache miss; cache + virtual memory (TLB).

### 6.6 Operating Systems (per merge doc)
Gaps: deadlock moved after synchronisation; synchronisation primitives traced with output patterns (semaphore questions such as 2026_AN_Q51); scheduling Gantt charts for all algorithms; paging and segmentation address arithmetic; disk scheduling; file system allocation. Defects: 2020_FN_Q22 (marks to all), 2024_FN_Q64 (text correct now). Twisted themes: semaphore + scheduling; paging + TLB + page-fault time; deadlock + resource graph.

### 6.7 Databases (per merge doc)
Gaps: Chapter 0 three-schema and data independence; ER to relational mapping; relational algebra and calculus; SQL with nulls, group by, nested subqueries; normalisation with decomposition tests (lossless, dependency-preserving); transactions (conflict and view serializability, 2PL, recovery); indexing with B+ tree order and counts. Open: six keys from images. 16 of 72 questions carry figures. Twisted themes: SQL + algebra; FD closure + normal form + lossless join; B+ tree + I/O cost.

### 6.8 Discrete Mathematics (rewrite, per merge doc)
Gaps: the largest Hard rate in the exam (41.3%). Chapter 00 proof toolbox: induction, divisibility, modular arithmetic, summation formulas. Graph theory depth (Euler and Hamiltonian, colouring, planarity, matching), counting with recurrences, groups and lattices, partial orders, propositional and first-order logic. Defects: 2019_FN_Q12 (two keys), 2021_FN_Q27 text fine. Twisted themes: counting + recurrence; poset + lattice + Hasse; logic + quantifiers + counting models.

### 6.9 Theory of Computation (rewrite, per merge doc)
Gaps: DFA minimisation by table filling, regular expression to automaton and back, pumping lemmas (use and misuse), closure tables for regular, CFL, decidable, RE; Turing machine design and reductions; Rice's theorem; undecidability matrix. Weight 8.1%, 23.4% Hard. Diagrams: automata as state diagrams (the figure kind exists), closure table as the one allowed table, reduction chains.

### 6.10 Compiler Design (new)
Gaps (per merge doc): lexical analysis and regular expressions, first and follow, LL(1), LR(0), SLR, LALR, CLR with item sets (generate with `scratchpad/lr.py` to avoid hand errors), conflicts, SDT and attribute grammars (S- and L-attributed), intermediate code (three-address, quadruples), basic blocks, flow graph, DAG, optimisation (local and loop), runtime (activation records). Defects: none in the bank now. Diagrams: parse tables, item-set automata, DAGs, flow graphs, annotated parse trees.

### 6.11 Computer Networks (rewrite, per merge doc)
Gaps: Chapter 00 units and delay arithmetic (transmission, propagation, queueing); sliding window ARQ with timelines; Ethernet and CSMA; IP addressing, subnetting and CIDR step by step; routing algorithms (distance vector, link state) with tables; TCP (handshake, flow and congestion windows as plots), application layer protocols, security basics at GATE depth. Diagrams: timelines, TCP window plots, subnet bit strips (strip kind exists). Weight 7.9%, only 5.3% Hard: breadth and calculation fluency matter.

### 6.12 Linear Algebra (new)
Gaps (per merge doc): Chapter 00 vectors, norms, dot product, span, basis, dimension; systems and rank; determinants; eigenvalues and eigenvectors with the properties GATE asks (trace, determinant, powers, similarity); LU decomposition; Cayley–Hamilton; diagonalisation. Defect: 2022_FN_Q45 text is correct in the bank. Diagrams: geometric views of a system (lines meeting, planes), eigenvector stretching, rank as dimension. Weight 3.0%, 13.3% Hard.

### 6.13 Probability and Statistics (new, per merge doc)
Gaps: descriptive statistics before the distributions; conditional probability and Bayes with trees; random variables, expectation, variance; standard discrete and continuous distributions; joint, covariance, correlation; Chebyshev, CLT at GATE level; the integrals needed (link Calculus). Diagrams: probability trees, Venn with regions, density plots with shaded areas. Weight 3.4%, 29% Hard. Overlap with Quantitative GA probability: link, do not duplicate.

### 6.14 Calculus (new, 18 PYQs, 21 marks, 1.4%)
Status: 4 chapters, none written. Review found it consistent: Chapter 00 pre-calculus, 01 limits-continuity-differentiability (57% of the marks), 02 maxima and minima, 03 mean value theorems and Taylor, 04 integration including multiple integrals. See `calculus/01-REVIEW-MERGE-AND-PLAN.md`.

### 6.15 Quantitative Aptitude (new, 53 PYQs, 86 marks, 5.7%)
17 stub chapters; 98% of the questions are Easy or Medium; TSD and Time-and-Work have no CS PYQs. See `quantitative-aptitude/01-REVIEW-MERGE-AND-PLAN.md`.

### 6.16 Analytical Aptitude (new, 49 PYQs, 70 marks, 4.7%)
See `analytical-aptitude/01-REVIEW-MERGE-AND-PLAN.md`.

### 6.17 Spatial Aptitude (new, 15 PYQs, 24 marks, 1.6%)
See `spatial-aptitude/01-REVIEW-MERGE-AND-PLAN.md`.

### 6.18 Verbal Aptitude (new, 33 PYQs, 45 marks, 3.0%)
See `verbal-aptitude/01-REVIEW-MERGE-AND-PLAN.md`.

---

## 7. Prerequisite modules the reviews asked for (one per base book)

| Id | Module | Content |
|---|---|---|
| C0 / COA00 / OS00 | Hardware and memory foundation | byte addressing, powers of 2 from 2^10 to 2^32, clock and period, endianness, register set |
| DM00 / ALGO00 | Proof and growth toolbox | induction as dominoes, divisibility, modular arithmetic, log identities (a^(log_b c) = c^(log_b a)), Stirling, series sums |
| CALC00 / PROB00 | Pre-calculus | graph envelopes (max, min), unpacking |x|, odd and even, inequality sign charts, basic definite integrals |
| LA00 | Vector geometry | norms, dot product as angle and projection, linear combination, span, basis |

## 8. Definition of done for a chapter (copy into each writing task)

- [ ] zero-level start; prerequisites linked
- [ ] every concept the inventory lists, with a worked example
- [ ] every tagged PYQ worked, wrong options explained; picture PYQs worked from the figure
- [ ] 3 or more diagrams of the right kind; tables not more than diagrams
- [ ] pattern index, trap list with PYQ ids, sanity checks, recall block
- [ ] twisted examples (counted per subject in section 6)
- [ ] cross-links both ways, checked
- [ ] figures pass `figure-review.ts`; content passes `study-validate.ts`
- [ ] desktop and mobile, light and dark, signed in; contrast clean
- [ ] keys verified and logged
