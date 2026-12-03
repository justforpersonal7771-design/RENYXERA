# Books v3: what changed, the new standard, and what we must build

Written 3 Dec 2026. v3 replaces the v2 plan wherever they differ. v2 files stay as the record of how we got here (`docs/study-materials/v2/`); the section-by-section gap lists in the v2 merge docs are still valid inputs.

## 1. Why v3

The owner read the Data Structures and C chapters and said they are not worth buying: a heap chapter with one intro diagram and one insert diagram, no delete-minimum traversal, no heap-sort trace, and other topics just as thin ("there might be several other topics that are lacking"). The same owner then supplied a large reference folder and asked that every subject be rebuilt against it: the three topic-wise PYQ volumes for the topic list, the GFG short notes and GATE-O-Pedia for revision-level coverage, the Unacademy notes for how concepts are explained simply, and the textbooks the lecturers teach from for depth.

A measurement I ran shows how large the gap is (chapter files as of 3 Dec 2026, before the new heap/AVL/B-tree/BST work):

| Book | Chapters | Figures | Step-by-step frame sequences | Old block format |
|---|---|---|---|---|
| Programming in C | 23 | 115 | 28 | 0 |
| Data Structures | 17 | 96 (now more) | 32 (now 44) | 0 |
| Discrete Mathematics | 30 | 60 | **0** | 30 |
| Computer Networks | 25 | 50 | **0** | 25 |
| Theory of Computation | 19 | 39 | **0** | 19 |
| Algorithms | 11 | 27 | **0** | 0 |
| Operating System | 9 | 28 | **0** | 0 |
| Databases | 11 | 22 | **0** | 0 |
| Computer Organisation | 8 | 21 | **0** | 0 |
| Digital Logic | 7 | 14 | **0** | 0 |

Only C and Data Structures have any step-by-step traces. The other eight books average about two figures per chapter, and 74 of their chapters (TOC, Networks, Discrete Maths) are in the older block format rather than the textbook format. The Unacademy Digital Logic notes carry a circuit on almost every page (148 figure captions in 199 pages); our Digital Logic book has 14 figures in total. The owner's complaint about heaps therefore applies to eight of the ten books, not just to Data Structures.

**Second finding, from the owner: the exercises are not GATE standard.** I measured the check-question sections (the only exercises the books have):

| Book | Chapters | Questions | Per chapter | Marked 2-mark | Average question text (characters) |
|---|---|---|---|---|---|
| Computer Organisation | 8 | 64 | 8.0 | 36 | 94 |
| Programming in C | 23 | 202 | 8.8 | 98 | 70 |
| Data Structures | 17 | 136 | 8.0 | 69 | 83 |
| Algorithms | 11 | 88 | 8.0 | 57 | 77 |
| Operating System | 9 | 72 | 8.0 | 44 | 84 |
| Databases | 11 | 88 | 8.0 | 47 | 72 |
| Digital Logic | 7 | 56 | 8.0 | 36 | 67 |
| Theory of Computation | 19 | 95 | 5.0 | 57 | 59 |
| Computer Networks | 25 | 125 | 5.0 | 70 | 48 |
| Discrete Mathematics | 30 | 150 | 5.0 | 79 | 44 |

For comparison, the real GATE CS questions in our own bank (825 non-aptitude questions) have a median question text of **231 characters for 1-mark and 361 for 2-mark questions** (means 244 and 404). Our exercise questions marked 2 marks average 44 to 94 characters: about a quarter of a real 2-mark stem. They are mostly one-line recall or one-step calculations with the 2-mark label attached. Question length is only a proxy, since GATE questions also carry code, tables and figures, but the gap is large enough to confirm the owner's reading. Chapters have only 5 to 9 questions each; a topic that the PYQ Volumes show with 30 or 50 questions has no more exercise than a topic with 3.

## 2. Changelog (everything done on 3 Dec 2026)

| What | Where | Commit |
|---|---|---|
| Second full pass over every ChatGPT and Gemini review, per book | `docs/study-materials/v2/*/01-REVIEW-MERGE-AND-PLAN.md` (new second-pass sections) and `BOOK-BASE-SPEC.md` section 11 | 79e3ecc |
| Open answer keys settled (2023 FN Q27 now C and D, 2021 FN Q3 now C, 2020 FN Q22 stays Marks To All), text fixes, migration 0073 (run by the owner) | `data/Aggregated_Output.json`, `supabase/migrations/0073_key_and_text_corrections.sql` | d79f60f |
| Heap chapter: 6 frame sequences (insert, delete-min, wrong-child trap, build-heap, heapsort, decrease-key), a decrease-key and arbitrary-delete section, and a cost table | `content/study/CS/pds-d10.ts` | 2344781 |
| AVL chapter: LR double rotation, the full 10, 20, 30, 40, 50, 25 build with three rotations, deletion with a balanced child, and a deletion section | `pds-d9.ts` | aef681e |
| B-tree chapter: order-3 build to a root split, delete with borrow, delete with cascading merges, and the underflow rules | `pds-d11.ts` | e9552d9 |
| BST chapter: search (found and absent), the eight-key insert sequence, and the three delete cases | `pds-d8.ts` | 5da8bfc |
| Section 9 "Complete contents as built" in the merge doc of all 10 written books (chapters, sections, figures, examples), generated from the chapter files | `docs/study-materials/v2/*/` | d7af2d7 |
| Reference folder analysis: inventory, Unacademy teaching moves, per-subject strengths and verified gaps, plus 12 topic outlines with page numbers | `docs/study-materials/v2/reference-analysis/` | a82da96 |
| PYQ Volumes taxonomy: all 430 topics with question counts and a coverage status; GFG short notes, GATE-O-Pedia and textbook-edition analysis (`02-SHORT-NOTES-HANDBOOK-AND-TEXTBOOKS-ANALYSIS.md`) | `docs/study-materials/v3/01-PYQ-VOLUMES-TAXONOMY.md` | this commit |
| Logged as L-075 to L-079; checklist updated | `ISSUES-LOG.md`, `checklist.md` | various |

Build check on the pushed-ready state: `tsc`, `study-validate` and `npm run build` pass. The new figures have not been looked at in a browser (light and dark, desktop and mobile), and nothing has been pushed.

## 3. The v3 chapter standard (a chapter is not done until all hold)

Every item here is something the owner asked for or something the reference notes do well. The first column is the gate; run it as a review checklist per chapter.

| Gate | Rule | Source of the rule |
|---|---|---|
| T1 Topic list | The chapter's sections cover every topic the PYQ Volumes list for it (see `01-PYQ-VOLUMES-TAXONOMY.md`), plus every item of the official syllabus | owner: "like in verbal one we missed a lot"; Volumes |
| T2 Trace | Every algorithm and every data-structure operation has a step-by-step frame sequence: input, then one frame per step with the state after it, then the result. Insert, delete, build, search, rotate, merge, split, traverse each get their own | owner's heap complaint; Unacademy TOC p48 to 50, Algorithms p24 to 25 |
| T3 Circuits and automata | Digital Logic: a figure for every circuit built (one per gate network, per adder, per counter stage). TOC: the automaton redrawn after each construction step (minimisation round, subset-construction row, state elimination) | Unacademy DL (148 captions), TOC |
| T4 Derive | A formula is derived once from first principles before it is used (Amdahl, efficiency of stop-and-wait, carry look-ahead depth, Θ(n) build-heap) | Unacademy COA p73, DL p71 |
| T5 Question first | Each section opens with the problem the idea solves, as a question the student can try to answer ("Can you guess what the mechanism is?"), then answers it | Unacademy CN p47, DBMS p147 |
| T6 Try-it box | A 1 to 3 question "try this" box directly after each idea, with the answer hidden until opened | Unacademy "Rack Your Brain" |
| T7 Counting | Where the subject has "how many" questions (DFAs, spanning trees, schedules, subnets, page tables), a counting section with the case method | Unacademy TOC p45 |
| T8 Textbook depth | After the simple explanation comes the textbook-level treatment: the proof, the edge cases, the variants. For each subject the named textbook is the depth reference (section 5) | owner: textbooks "that most lecturers refer" |
| T9 PYQs worked | Every PYQ of the topic from the Volumes is either worked in full in the chapter or listed with its key and a one-line reason; none is left unaddressed | Volumes counts |
| T10 Summary and formulae | A chapter summary and an "important formulae and facts" box | Unacademy OS p226 |
| T11 Cross links | Links to the prerequisite chapter and to the chapters that use this one | v2 spec |
| T13 Interlinked concepts | Each chapter carries a **concept map** of what GATE asks around the topic: the prerequisite ideas it needs, the neighbouring topics a question can combine it with, the standard variants, and the traps. Every link is named and points to the chapter that teaches it. Example: heaps link to complete binary trees and array indexing (prerequisites), priority queues and Dijkstra and Prim (users), heapsort and its comparison with quicksort and merge sort (neighbours), and the build-heap Θ(n) proof (variant). A concept GATE has asked in combination with this one in a past year, or is likely to, must appear on the map even when it belongs to another chapter | owner: "cover all the interlinked associated concepts that GATE usually asks and will ask in future" |
| T14 GATE-level exercises | The exercise section is built to the standard in section 3.1, not as recall questions | owner: "the exercise section currently in our books is not a gate level standard it is just basic questions" |
| T15 Simple English, deep steps | Plain words and short sentences; the fixed topic order and a step trace, per `03-WRITING-STYLE-SIMPLE-ENGLISH.md` | owner: "simple english explanation and a deeper step by step, bullet points, paras" |
| T12 Check | `tsc`, `study-validate`, `npm run build` and a desktop and mobile, light and dark look at every new figure | owner's test matrix |

### 3.1 The exercise standard (replaces the current check questions)

1. **Same shape as GATE.** The stem is a full GATE-style statement: code to trace, a table or a schedule to analyse, a multi-condition scenario. Target median stem length of 230 characters for 1-mark and 360 for 2-mark items, with code, tables or a figure where the topic needs them.
2. **Mix by marks and type.** Per chapter, at least half the items are 2-mark, with MCQ, MSQ and NAT in roughly the proportions of the real papers (MSQ and NAT never fewer than a third together). NAT items carry a range or exact value and a worked answer.
3. **Real PYQs first, then variants.** Each chapter's exercise contains the PYQs for its topics from the Volumes (as many as the topic has, shown with year and shift) in order of difficulty, then original variants that change one condition so the memorised answer fails. The exercise count per chapter scales with the topic's PYQ count, not a fixed 5 to 9.
4. **Three levels labelled.** Warm-up (a single idea, GATE 1-mark), core (two ideas combined, GATE 2-mark), stretch (three ideas combined or a trap, the hardest 2-mark items and past "Marks to All" disputes). A chapter is not done without all three.
5. **Combination items.** At least a quarter of each chapter's exercise combines this topic with a neighbour from its concept map (T13), because that is how GATE raises difficulty: heap with Dijkstra's running time, B+ tree height with disk blocks, cache with pipeline stalls, DFA minimisation with counting.
6. **Every answer is solved.** The solution walks the steps with the frame figure where the topic has a trace, names the concept map link it used, and states the trap if there is one. Keys are verified by recomputation, with the official key as the final word and any disputed key documented.
7. **Coverage proof.** An appendix table per book lists every Volumes topic, its PYQ count, the chapter, the exercise items that cover it and the PYQs worked in the text, so a gap in either shows at once.

A chapter is rated by counting: sections, frame sequences, figures, worked PYQs, try-it boxes. Chapters that fall below the minimum for their kind go on the upgrade list in section 4.

## 4. What we must build (work packages, in order)

### 4.1 Rebuild the eight thin books to the standard, in this order
Order is by distance from the standard and by exam weight (PYQ counts from the Volumes).

| # | Book | Chapters now | Frame sequences | Volumes PYQs | First targets (traces that are missing) |
|---|---|---|---|---|---|
| 1 | Digital Logic | 7 | 0 | 281 | K-map grouping step by step, prime implicant chart, carry look-ahead build, counters (ripple, ring, Johnson, mod-n), flip-flop conversions, Booth multiplication, IEEE 754 encode and decode |
| 2 | Operating System | 9 | 0 | 318 | scheduling Gantt charts (FCFS, SJF, SRTF, RR, priority) per algorithm, page replacement tables (FIFO, LRU, OPT, Belady), Banker's algorithm iteration, synchronisation attempts shown failing (lock variable, strict alternation, Peterson, test-and-set, compare-and-swap), disk scheduling head movement, paging address translation with TLB |
| 3 | Theory of Computation | 19 (block format) | 0 | 279 | convert to textbook format; DFA minimisation by partition rounds, NFA to DFA, epsilon removal, state elimination, CYK table, PDA runs, TM tape traces, Mealy and Moore, counting DFAs |
| 4 | Computer Networks | 25 (block format) | 0 | 195 | convert to textbook format; sliding-window timelines (stop-and-wait, Go-Back-N, selective repeat), CSMA/CD, subnet carve-up, distance-vector rounds, TCP congestion window per RTT, CRC division, Hamming code |
| 5 | Computer Organisation | 8 | 0 | 218 | cache mapping address splits and fill sequences, pipeline timing diagrams with stalls and forwarding, microprogram sequencing, addressing-mode effective address per mode, DMA cycle stealing |
| 6 | Databases | 11 | 0 | 251 | normalisation by decomposition, schedule precedence graphs, 2PL and timestamp traces, B+ tree insert and delete (reuse the DS frames), relational algebra step by step, SQL evaluation order |
| 7 | Algorithms | 11 | 0 | 308 | recurrence trees, quicksort partition, merge sort, Dijkstra, Bellman-Ford, Prim, Kruskal, DP tables (LCS, matrix chain, knapsack, Floyd-Warshall), Huffman tree build |
| 8 | Discrete Mathematics | 30 (block format) | 0 | 387 | convert to textbook format; truth-table and resolution traces, Hasse diagrams, relation closures with matrices, graph colouring and planarity, generating function and recurrence solves, group tables |

The two books already at the standard for format (C and Data Structures) still need an audit against the same gates (section 4.3).

### 4.2 Write the missing books
Using the Volumes topic list as the table of contents and the Unacademy and textbook material as sources.

| Book | Volumes PYQs | Topics | Primary sources |
|---|---|---|---|
| Compiler Design | 210 | 28 (grammar 45, parsing 41, runtime environment 20, parameter passing 14, SDT 13, compilation phases 11 ...) | Unacademy Compiler (structure), the 1,035-page Compiler textbook (depth), GFG CD notes (first/follow, LL(1), optimisation), PW Compiler PYQs |
| Linear Algebra | 80 | 8 (eigen value 28, matrix 23, system of equations 13 ...) | Unacademy Eng Maths p1 to 27, Engineering Mathematics textbook, AIR 1 LA notes |
| Calculus | 47 | 7 (limits 11, integration 10, maxima and minima 10 ...) | Unacademy Eng Maths p28 to 78, textbook, RBR Calculus DPPs |
| Probability and Statistics | 76 | 11 (conditional 13, random variable 8, expectation 7, uniform 7 ...) | Unacademy Eng Maths p113 to 141, textbook |
| Verbal Aptitude | 320 | 21 (most appropriate word 83, passage reading 46, English grammar 40, verbal reasoning 40, meaning 35, word pairs 22, tenses 16 ...) | Unacademy Aptitude (verbal part), GFG aptitude, Made Easy English workbook (scan) |
| Quantitative Aptitude | 516 | 74 (numerical computation 24, geometry 23, ratio and proportion 20, percentage 19, speed time distance 19, functions 18, work and time 17, Venn 15 ...) | Unacademy Aptitude (quant part), Quantitative Aptitude textbook (scan, needs OCR) |
| Analytical Aptitude | 96 | 12 (logical reasoning 33, statements follow 19, direction sense 10, sequence and series 9 ...) | Unacademy Aptitude (analytical part) |
| Spatial Aptitude | 16 | 7 | PYQs only; five shape-match keys still unverified |

Verbal is called out by the owner as a place where we missed a lot; the Volumes list has 21 topics with 320 questions, led by "most appropriate word" (83). The v2 Verbal plan should be checked topic by topic against that list before any chapter is written.

### 4.3 Depth audit of C and Data Structures (done: heap, AVL, B-tree, BST)
Still to audit and extend with the same gates: queues, recursion (add a Tower of Hanoi frame sequence), hashing (chaining and probing tables insert by insert), binary trees terminology (no figures at all), graphs (the DS chapter stops at BFS and DFS; the Algorithms book must carry edge classification and topological sort), tries and disjoint sets, and the 23 C chapters (storage classes, operators, type conversion, pointers and 2-D arrays, structures).

### 4.4 Close the verified gaps in existing books
From `reference-analysis/REFERENCE-MATERIAL-ANALYSIS.md`: TOC (state-equivalence minimisation, linear bounded automata, right quotient, dovetailing, counting DFAs), OS (compare-and-swap, lock variable, dispatch latency), Databases (graph-based protocols, ER specialization and generalization, irrecoverable schedules), Networks (Manchester coding, leaky and token bucket, token ring, byte stuffing), COA (Flynn, VLIW, horizontal and vertical microprogram), Digital Logic (race-around, 7-segment decoder, array multiplier, carry generator), Algorithms (optimal BST, multistage graph, amortized analysis, TSP), Discrete Maths (Havel-Hakimi, well-ordered sets, Burnside), C and DS (prefix expressions). From the Volumes: "balls in bins" (Discrete), "network flow" (Networks, 5 questions), "programming paradigms" and "variable binding" (Programming), "assembly code" (COA).

### 4.5 Rebuild every exercise section to the standard in 3.1, and add the concept maps
Both apply to all ten written books and to every new book, and both are part of "done" for a chapter, not a later polish.
- **Exercise rebuild:** replace the 5 to 9 recall-level questions per chapter with the GATE-shaped set of 3.1, sized by the topic's PYQ count in the Volumes. For example Operating System has process synchronization (52 PYQs), process scheduling (44) and virtual memory (39) as its three heaviest topics; Databases has SQL (54), normalization (50), relational algebra (27) and B-trees (28); Digital Logic has number representation (51), circuit output (40) and Boolean algebra (31). Their chapters need many times the exercise they have now.
- **Concept maps:** one per chapter (T13). Build them by listing, for each topic, the past questions that combined it with another topic (the 910 tagged questions in the spreadsheet carry a "framing" note that helps) and the Volumes topics adjacent to it. Add the likely future combinations from the syllabus.
- **A PYQ-combination index:** a table of the cross-topic questions GATE has asked (for example "Dijkstra with a binary heap and with a Fibonacci heap", "TLB with multilevel paging and EMAT", "B+ tree order from the block size"), tagged with the chapters involved; it feeds both the concept maps and the combination items.

### 4.6 Short Notes: a separate item in each book, bundled with the book
**Owner decision (3 Dec 2026):** Short Notes is not a page inside a chapter. It is its own entry on the book's contents page (the modal that lists the chapter groups, for example Data Structures with 01 Foundations to 10 Choosing the right structure), shown beside the chapters but not as one of them, and it comes with the book the user buys. It opens a tabbed experience like the books but looks different, so a student feels they are in a revision space and not in a lesson. The owner left the exact design open and asked for more than they could put into words, so it is ours to design.

Process the owner set: finish analysing the sources and strategise first; then research the design (Dribbble, Mobbin and similar), use five to ten of the installed design skills and plugins while building, and only then build.

Content sources: GFG short notes (12 PDFs), GATE-O-Pedia, the AIR 1 notes (needs OCR), the Unacademy "Chapter Summary" and "Important formulae" boxes. Open design questions to settle after the analysis: tab set per subject (formulas, definitions, comparison tables, traps, one-line revision cards, 10-minute last-day sheet), whether notes link out to chapters and PYQs, light and dark, mobile first, how it is entitled with the book purchase (the study access model is packs and bundles, checkout live in migration 0063), and what Free sees (the "tease, don't block" rule: a small fixed sample plus a subscribe prompt).

## 5. Source hierarchy for writing a v3 chapter

1. **Depth and correctness: the textbooks.** Algorithms: CLRS. C: Kernighan and Ritchie. Data Structures: Reema Thareja. Networks: Tanenbaum. Discrete Maths: Rosen 7th edition. Operating Systems, Compiler Design, DBMS and Engineering Mathematics: the PDFs in `NOTES/Textbooks` (the OS, Compiler and DBMS titles were not checked). Computer Organization, Digital Logic, TOC and Quantitative Aptitude are scans and need OCR first.
2. **Topic list and weighting: the PYQ Volumes** (`01-PYQ-VOLUMES-TAXONOMY.md`) and the two spreadsheets (910 questions tagged by topic, difficulty and year).
3. **How to explain: the Unacademy notes** (question first, derivation, one figure per step; page references in `reference-analysis/`).
4. **Revision-level coverage: GFG short notes, GATE-O-Pedia, AIR 1 notes.**
5. **Answer keys: the official sheets**, with `AllYearsAnswerKeys.json` and the Made Easy keys as independent checks.

## 6. What is not done yet (said plainly)

- **GFG short notes and GATE-O-Pedia: outlined and sampled, not read sentence by sentence** (see `02-...`).
- **The Unacademy notes: structure and gaps recorded, but the deep pass is still to do.** For each subject the plan is: read the Unacademy treatment of every topic, read the matching textbook section, and write what the student needs that Unacademy leaves out. Not started.
- **PYQ Volumes: taxonomy and counts recorded, questions not extracted.** Extracting the 3,903 questions to compare against our bank (975 own questions plus the shared sets) and to find questions we have never worked is a separate task.
- **OCR** for the scanned notes, workbooks and textbooks.
- **The 20 topics marked NOT FOUND** in `01-PYQ-VOLUMES-TAXONOMY.md` may be wording differences (for example "identify class language" in TOC and "network switching"); each needs one manual check.
- **The exercise and concept-map work above is specified but not started.** Question counts and difficulty targets per chapter still have to be set from the Volumes counts, and the first book to rebuild (Digital Logic) needs the 281 PYQs extracted from Volume 3.
- **Browser look at the new heap, AVL, B-tree and BST figures** and the push.

## 7. Next steps, in order

1. (Done 3 Dec) Outline the GFG short notes and GATE-O-Pedia; check textbook editions.
2. Strategy for Short Notes (tabs per subject, content sources, entitlement), then design research with 5 to 10 design skills, then build.
3. Extract the PYQs from the three Volumes into a working file keyed by subject and topic (needed for the exercise rebuild and for the coverage proof).
4. Deep pass subject by subject: Unacademy against textbook against Volumes list, producing a chapter-by-chapter v3 contents list per book (replacing section 9 of each v2 merge doc with a "v3 contents and upgrade list").
5. Start rebuilding in the order of section 4.1, beginning with Digital Logic and Operating System, then the missing books in 4.2.
6. Push in batches after each book passes gate T12.
