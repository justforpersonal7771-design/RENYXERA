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

Coverage of this audit: every review in the table was re-read in full for its missing-topics list (Part 8, or Part 3 for the older Programming and Data Structures reviews), including both Gemini files where a subject has two, and each named topic was searched for in our written chapters. The result is the verified gap register in section 9. Not done by this audit: the 72-question key recomputation for every subject (that is each book's check 5), and the 30 Forge practice questions the reviewers never received.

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
| Verbal: "all 33 keys are solid" | **Confirmed** (3 Dec): all 33 keys re-derived by hand from the question text (articles by sound, within/for, as well as, fare/fair, inference by qualifier, parajumble order); no key is wrong |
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
| 2025_AN_Q50 option D | printed text fails at all eight D = 1 points yet the key says D | resolved 3 Dec 2026: right side was AD + CD' (spurious overline removed; migration 0072) |
| 2017_FN_Q01 | key 0.7^k assumes a leading zero is allowed; for true k-digit integers it is (10/9) × 0.7^k | keep key; explain in the lesson |
| 2020_FN_Q3 | stem omits that P, Q, R, S, T are in geometric progression | add a note to the stem |
| 2021_FN_Q1 | official keys C and D (existential import) | explain both readings; accept both |
| 2023_FN_Q2 | all four options accepted (the word "kind") | explain; accept all |
| 2019_FN_Q12 | two official keys, 1 and (n−1)!/2 | explain the two readings |
| 2020_FN_Q22 | all four options marked correct (marks to all) | banner in the lesson |
| 2023_FN_Q2, 2021_FN_Q1 | multi-key notes | in the lessons |
| DB keys to settle from images | 2026 FN Q31, 2026 AN Q46, 2017 FN Q39, 2025 AN Q54, 2025 AN Q57, 2020 FN Q12 | resolved 3 Dec 2026: all six settled from images and recomputation |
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

---

## 9. Verified gap register (line-by-line re-read of every review, 3 Dec 2026)

Method: every "missing from the subject" list (Part 8, or Part 3 for the older Programming and Data Structures reviews) was re-read in full for all 18 reviews, then each named topic was searched for in our written chapters (`content/study/CS`). "Absent" means the words are not in any chapter of that subject (a text search, so a topic taught under another name can look absent; each item is confirmed when its chapter is written). "Thin" means the merge document or the chapter inventory says it is only touched. Written books: Programming in C, Data Structures, Algorithms (v2 partly), Digital Logic, COA, OS, Databases (all v2 drafts); older: TOC, CN, DM.

### 9.1 Scope decisions the reviews forced (official 2027 syllabus wins)

| Question | Decision |
|---|---|
| Computer Networks: the 2027 line drops ARP, DHCP, ICMP, UDP, SMTP, FTP, e-mail, flooding, IPv6, bridging by name; Gemini wants security and RSA, ChatGPT wants them out | Core = the 2027 line (layering, switching and performance metrics, error detection, MAC and Ethernet, DV and LS routing, IPv4 fragmentation, CIDR, NAT, TCP flow and congestion control, socket API, DNS, HTTP). Everything asked in 2017 to 2026 outside it is tagged **[LEGACY-ASKED]** and kept as an appendix lesson (RSA, digital signature and the three security PYQs 2019_FN_Q46, 2017_FN_Q28, 2017_FN_Q47 go there). Nothing on QUIC, HTTP/3, BGP detail, TLS |
| Theory of Computation: P, NP, NP-complete, deep CSL theory | Not in the four syllabus lines: a one-page **[BEYOND]** note. But the Chomsky hierarchy, CSL and LBA get a short real lesson because 2017_AN_Q38 needs them |
| Algorithms: P and NP | Same: a scope note saying it is not examined, no chapter |
| COA: virtual memory, secondary storage, floating point, cache coherence | Short bridge lessons only (TLB, page table, page fault against TLB miss; seek, rotation and transfer time); floating point is Digital Logic's; no coherence, out-of-order, advanced predictors, RAID or disk scheduling in COA |
| Data Structures: AVL, B and B+ trees, tries, red-black, splay, union-find | We keep AVL and the B and B+ mechanics (asked in the bank). Red-black, splay, 2-3, tries, Fenwick and segment trees stay **[BEYOND]** one-paragraph notes. Hashing analysis and union-find analysis are owned by Algorithms (section 4) |
| Discrete Mathematics: Hall and König, distributive and complemented lattices, general recurrence solving | After the essentials, labelled **[LATER]** |
| Operating Systems: advanced real-time, distributed, kernel internals | Out of the core path; RMS and EDF as a short [LEGACY-ASKED] note |
| Databases: 4NF and 5NF | Short enrichment [LATER]; priority unknown (both reviews say "not sure") |

### 9.2 Programming in C (done to 9 of 10; these are the remaining items)
Absent by search: variable-length arrays and the C89, C99 and C11 differences (VLA, `//`, `for (int i...)`, implicit int removed, `gets` removed in C11), the Turbo C myths (`void main`, `conio.h`, `clrscr`, `getch`, `fflush(stdin)`, 16-bit int), `strncpy` and its missing-terminator trap, the bit tricks `n & (n - 1)` and `n & -n` (the eight patterns use digit loops, not these), `CHAR_BIT` and "a C byte is not necessarily 8 bits", the words "indeterminate value" for uninitialised objects, constant-initialiser rule (`static int y = x;` is an error), the translation stages (preprocess, compile, assemble, link, load) by name, integer-constant suffix typing (`0xffU`, `010L`), header guards, the `"GATE" + 2` and `1["GATE"]` string-pointer puzzles, `char s[3][10]` against `char *s[3]`, and tail padding. Present but worth tightening against ChatGPT's list of 15 facts: pointer sizes and two's complement are labelled as assumptions in C2 and C22; "read-only memory" for string literals was softened to "usually kept in read-only memory, and writing is undefined behaviour" (fixed 3 Dec).
Plan: one C23 chapter "Rules that GATE tests as traps" (the missing items above) plus bit tricks added to C22 and the version and Turbo C note added to C1. Recursion, mystery functions and endianness (Gemini's first three gaps) are already written (C8, C19 to C21, C2).

### 9.3 Data Structures (9 of 10)
Absent by search: the k-ary leaf formula L = (k − 1)I + 1 and node count kI + 1, the terminology warning (full, complete, strict, almost complete; edge height against node height), the BST "can this be a search sequence" test and the count of insertion orders giving one BST (binomial times subtree counts), array addressing with arbitrary lower bounds and the special-matrix packing (lower and upper triangular, symmetric, tridiagonal, Toeplitz; only the triangular case is touched), hashing probability (birthday collision, expected empty buckets, expected probes 1/(1 − α)), quadratic-probing failure after about m/2 probes and the double-hashing validity rule gcd(h2, m) = 1, counting labelled graphs, maximum bipartite edges, planar bound 3v − 6 (Discrete Mathematics owns the proof; DS needs the one-line link), 3-colour cycle detection, prefix-evaluation operand order, dummy header node, stack permutation test and its Catalan count. Present: edge classification, path compression, deque, build-heap, tombstones, dynamic array.
Plan: one added DS chapter "Counting and conventions that GATE tests" and a short matrix-packing section in D1; hashing probability goes to the Algorithms hashing chapter with a link from D12.

### 9.4 Algorithms (not yet 10 checks)
Absent by search: little-o and little-omega rules, auxiliary against stack space, Akra–Bazzi, Stirling and log(n!), tournament minimum and maximum (3n/2 − 2), finding a non-maximum in one comparison, median of medians (BFPRT) as a named algorithm, randomised quicksort and the worst-pivot probability, decision-tree lower bound, dynamic and extendible hashing, LIS and LNDS, edit distance, DFS edge types as a named theorem set, amortised analysis (aggregate, accounting, potential), the P/NP scope note. Merge-doc extras: coupled recurrences, √n substitution, void merges, DAG shortest path, edge insertion into an MST in Θ(V), counting distinct MSTs, Johnson reweighting. Rewrite note from ChatGPT: three questions need their wording checked, 2021_FN_Q50, 2021_AN_Q55, 2025_AN_Q41.

### 9.5 Digital Logic
Absent by search: subtractor (adder-subtractor), race-around, setup and hold and f_max, rounding in IEEE 754 (guard, round, sticky), fractional base conversion. Thin per merge doc: K-map procedure (wrap-around, don't-cares, cyclic ties), Quine–McCluskey (named in the 2027 syllabus), sequential design, hazards, state minimisation, IEEE 754 addition, multiplication and division (2026_FN_Q36, 2023_FN_Q45, 2020_FN_Q59), unknown-radix equations, sign-magnitude overflow, Gray and BCD. Moves: number representation to Chapter 1.

### 9.6 Computer Organisation
Absent by search: carry-lookahead adder, inclusive and exclusive caches, critical-word-first, chip-select decoding for memory interfacing (named in the 2027 syllabus), word-addressable memory. Thin per merge doc and review: instruction encoding and expanding opcodes (six questions), Booth's algorithm and bit-pair shortcut, hardwired against microprogrammed control as two real lessons (both named in 2027), multi-cycle EX structural stalls, branch prediction, split I and D cache CPI, local against global miss rate, burst and cycle-stealing DMA rates, DRAM refresh overhead, interrupt steps, vectored against daisy chain. Add: Chapter 0 (clock, byte against word addressing, endianness, ISA against microarchitecture).

### 9.7 Operating Systems
Absent by search: rate-monotonic scheduling, exponential-average burst prediction, TSL, optimal page size, the stack property proof of Belady's anomaly, `fsck`. Thin per merge doc and review: Chapter 0 (dual mode, privileged instructions, interrupt against trap against exception, library function against system call), IPC (shared memory, message passing, pipes, signals), fork loop and short-circuit trees, thread shared against private memory, non-atomic LOAD-ADD-STORE interleavings, monitors (Hoare against Mesa), barriers, priority inversion, TLB reach, non-divisible multilevel paging, minimum and maximum page-table pages, inverted against hashed page tables, 2-D array page faults, dirty-page EMAT, Unix inode counts, disk geometry, SCAN and LOOK against C-SCAN and C-LOOK, hard against soft links. Reorder: deadlock after synchronisation.

### 9.8 Databases
Absent by search: "specialization" as a word (ISA mapping), canonical cover as a named three-step procedure. Everything else named was found in some form, so the work is depth, not coverage: ER-to-relational mapping rules (weak entity, double diamond, many-to-one merge, ternary, ISA), referential actions in cycles, relational division and its rewrite, outer-join selection pushdown failure, TRC safety (2017_FN_Q39), NOT IN and NULL, the chase test, 3NF synthesis, byte arithmetic for B and B+ trees, copy-up against push-up splits, recovery with a crash during recovery, view serializability with blind writes, Thomas' rule, wait-die and wound-wait, phantom reads. Add Chapter 0 (three-schema, data independence, schema against instance).

### 9.9 Computer Networks (rewrite)
Absent by search: performance metrics as a named lesson, queuing delay, VLSM, leaky and token bucket, digital signature. Thin per both reviews: delay and bandwidth-delay product with store-and-forward pipelining, sliding-window ARQ moved to the data-link chapter, CRC by XOR division from first principles, CSMA/CD (2Tp) and the Ethernet frame, CIDR alignment and route aggregation, longest-prefix match, multi-hop fragmentation with 8-byte offsets, NAT state and header changes, distance-vector convergence and count-to-infinity, link-state with a Dijkstra trace, TCP sequence wrap-around, simultaneous close and FIN-WAIT-2, round-indexed slow start and congestion avoidance, timeout against three duplicate ACKs, the socket API calls (listen, accept, connected UDP), iterative against recursive DNS, HTTP persistent and pipelined timing. Legacy appendix per 9.1.

### 9.10 Theory of Computation (rewrite)
Absent by search (words): left-linear grammars, transducers (Mealy and Moore machines), null-production removal, linear bounded automata, and the words "sink state" and "epsilon" (the book writes ε and "trap state"; check). Thin per both reviews: Chapter 0 (alphabet, string, language algebra, ε against {ε} against ∅, Lᵏ, countability and Cantor's diagonal for 2019_FN_Q50), DFA minimisation with Myhill–Nerode and group DFAs, FA to regex (Thompson, state elimination, Arden), decision properties (membership, emptiness, finiteness, universality, equivalence) for regular languages and CFGs, CNF with the 2n − 1 step count and GNF, ambiguity against inherent ambiguity, DPDA against NPDA and DCFL, both pumping lemmas with proof templates, TM variants and enumerators, mapping reductions, Rice's theorem traps, co-RE, PCP.

### 9.11 Discrete Mathematics (rewrite)
Absent by search: squarefree factorisation, Bernays–Schönfinkel finite-model bound (2018_FN_Q38), injection counting as a named lesson, M₃ and N₅ lattice tests, direct-product self-inverses, arborescence, Josephus recurrence, the twelvefold way. Thin per both reviews: proof toolbox as Chapter 0, English arrow traps ("only if", "unless"), backward falsification, "exactly one" templates, free-variable scope flip, relation counting by matrix, circular relations, linear extension counting, pointwise function lattices, algebraic structures with custom operators, exponent-2 groups, Petersen graph, vertex cover bound deg ≥ k + 1, path matchings, chromatic bounds, Vizing, repeated-letter derangements, binary and Josephus recurrences, OGF identities. Split graph theory into structure and theorems.

### 9.12 Linear Algebra, Probability, Compiler Design (new books)
Linear Algebra: Chapter 00 vectors, norms, angle, bisector, maximum orthogonal set, subspaces and Null(A) closure, the four subspaces; matrix powers (A² = 5I), trace identity tr(AB) = tr(BA), skew-symmetric odd determinant zero, outer product, det(kA), Vandermonde, row echelon rank and rank inequalities, rank–nullity; Rouché–Capelli, underdetermined nullity ≥ m − n, affine solution space; six eigenvalue shortcuts, AM against GM and defective matrices, Frobenius norm of a symmetric matrix; Doolittle against Crout against Cholesky, PA = LU. Restore the figure of 2023_FN_Q30.
Probability: Chapter 00 equally-likely counting, event Venn algebra, the integrals and quadratic inequalities; shrinking sample space, exclusive against independent, pairwise against mutual independence, Pólya's urn symmetry, Bayes tree and joint table, infinite waiting trials; mixed CDF, joint PMF and PDF, E[XY], indicators and symmetry, conditional expectation, covariance and Cauchy–Schwarz, generating functions; descriptive statistics (grouped formulas, change of origin and scale, skewness relation, combined mean and variance) before the distributions; geometric, binomial, Poisson, uniform, exponential (memoryless), normal. Restore the figure of 2021_FN_Q57.
Compiler Design: Chapter 00 (phases, front against back end, symbol table through all phases, error classes); lexical (maximal munch and priority); left recursion removal, left factoring, FIRST and FOLLOW with nullable cascades, LL(1) elimination; shift-reduce, LR(0) closure and goto with conflict counts, SLR against LALR against CLR; SDD against SDT, S- against L-attributed; activation records and static against dynamic links, display; three-address code, quadruples against triples, SSA and φ, backpatching, basic blocks and leaders, DAGs, peephole, Ershov numbers; live variables, available expressions, reaching definitions, constant propagation. Fix 2020_FN_Q35 duplicate option C; restore 11 figures.

### 9.13 What the "feel" still needs beyond topics
The reviews rarely mention it, so these are added here from the F1 to F8 tests in section 2: a pattern index and trap list per chapter (not yet in any written book except where the C and Data Structures "patterns" chapters supply them); a timed pass per subject (the subject's PYQs in exam order with the time budget); a one-page recall sheet per chapter; and a "where marks are lost" note per subject built from the bank (the questions with the lowest correct rate, once real user data exists).

## 10. Figure-key verification (3 Dec 2026)
Recomputed from the images: Networks (9), Algorithms (all), Databases (most), Operating Systems (9 of 9), Quantitative (13 of 13), Spatial and Analytical (the arithmetic and counting ones: 2024_FN_Q7, 2026_AN_Q8/Q9, 2025_AN_Q10, 2024_AN_Q2, 2020_FN_Q6, 2019_FN_Q8, 2023_FN_Q42 and others). No key changed.
Not recomputed (shape-matching, trusted to the published key): 2026_FN_Q2/Q7, 2026_AN_Q2/Q7, 2025_FN_Q9, 2025_AN_Q4, 2023_FN_Q10, 2022_FN_Q10, 2021_FN_Q3, 2021_AN_Q10/Q5, 2022_FN_Q5, 2019_FN_Q9, 2024_AN_Q63, 2022_FN_Q50 C.
Doubt: 2022_FN_Q55 (a /21 option also aggregates exactly; key says B, D). 2025_AN_Q53 image typo W1(X) should read W2(X); key B stands.
Image corruption: 76 files under public/images had a damaged first byte; replaced from images/. scripts/check-image-integrity.mjs guards against repeats.

## 11. Second full pass over every merge doc (3 Dec 2026)
Every `01-REVIEW-MERGE-AND-PLAN.md` (and the C and Data Structures merge docs) now ends with a "second full pass" section: reviewer statements checked, keys re-solved, verified gaps with a policy tag and PYQ anchor, PYQ coverage, and what was rejected. These sections are the gap register per book; section 9 above stays as the cross-subject summary. What the pass added beyond the first round:
- **All keys of the new subjects re-solved:** Linear Algebra 30, Probability 31, Compiler Design 55, Calculus 18, Quantitative 53, Analytical 49, Verbal 33, Spatial 15 (see below for the 6 Spatial exceptions). Every other subject's second-pass section lists its own re-solved items. No key changed in the bank.
- **Section 10 update, shape-matching figure keys:** re-derived 2026_FN_Q2 (multiple-of-4 tile count), 2026_AN_Q7 (Lo Shu magic square), 2025_AN_Q4 (cube net opposites), 2025_FN_Q9 (by elimination), 2024_FN_Q7 (12-square symmetric closure), 2023_FN_Q10, 2022_FN_Q5 (palindrome plates), 2019_FN_Q9 (the compass cross is drawn at 45 degrees), 2022_FN_Q9 (by program). **Still on the published key, not derivable from the schematic pictures:** 2026_FN_Q7, 2026_AN_Q2, 2022_FN_Q10, 2021_AN_Q10, 2021_AN_Q5. **Open: 2021_FN_Q3** (a measurement of the picture favours option C; the bank key is A; settle against the official answer sheet; see the Spatial merge doc, section 6.3).
- **Newly found data items (none changes a key):** 2026_AN_Q35 spacing in `[A - Za - z]`, 2020_FN_Q3 missing "geometric progression" sentence, three typos in Quantitative (macoutrients, unpainted are, that that): all for the next bank-correction migration (0073, not yet written); picture captions and option letters are crossed for 2019_FN_Q9 and 2021_FN_Q8; two stray images in `public/images/2018-FN` (`50.png`, `54.png`) belong to no displayed question.
- **Syllabus-named items with no PYQ at all (lessons must be written from the syllabus):** Compiler: runtime environments, constant propagation, peephole and loop optimisation; Calculus: Taylor series and Rolle (SHOULD); Verbal: instructions and word groups.

### 11.1 Key decisions made later on 3 Dec 2026 (no owner action needed except running migration 0073)
- **2021_FN_Q3:** key changed A to C (see Spatial 6.8).
- **2023_FN_Q27:** key changed to C, D; first-in first-out cannot starve a process.
- **2020_FN_Q22:** confirmed Marks To All: a brute-force check of all four expressions over every binary string up to length 8 shows none matches "odd number of 1's" (A fails on 01, B on 10, C and D on 01). The four flags stay true.
- **2017_FN_Q39:** key D kept (tuple-relational-calculus safety convention used in the Databases merge doc); **2022_FN_Q55:** key B, D kept (the table's subnets span 12.20.164.0 to 12.20.171.255, so /22 plus /22 aggregates exactly; the /21 also covers exactly, the /20 does not).
