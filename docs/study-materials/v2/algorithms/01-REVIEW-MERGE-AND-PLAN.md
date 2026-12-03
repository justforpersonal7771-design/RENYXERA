# Algorithms: review merge and plan v1

> **Complete (24 Nov):** both full reviews are merged (ChatGPT `reviews-received/chatgpt-review-algorithms.md`, Gemini `reviews-received/gemini-complete.txt`). The earlier partial Gemini reply is kept as `reviews-received/gemini-partial.txt`.

Merged: ChatGPT (`reviews-received/chatgpt-review-algorithms.md`) and Gemini (`reviews-received/gemini.txt`). Note: I read ChatGPT's plan, scope and PYQ audit in detail and Gemini's data findings and feelings; Gemini's lesson-level plan was skimmed and is to be compared lesson by lesson when each chapter is written.

## 1. How good were they
Both agree that the nine headline chapters are right and the syllabus line list is right; what is missing is the lessons inside, an explicit foundation chapter, and tooling around correctness proofs, recurrences and evaluation order. Both found one real transcription error in our bank.

## 2. Critical decision: keep every concept
Keep all four syllabus lines in full: searching, sorting and hashing; asymptotic worst-case time and space; greedy, dynamic programming and divide and conquer; graph traversals, MSTs and shortest paths. Extras the reviewers mention beyond the bank's tags (Floyd–Warshall, SCCs, articulation points and bridges, universal hashing, median of medians, Bellman–Ford and negative cycles, LNDS) are **kept as [SHOULD]**, not dropped just because the bank tags few questions there. NP-completeness and advanced complexity stay out of this book (they are not in the four lines).

## 3. Cross-subject ownership (decided here, to avoid two books with different formulas)
- **Hashing: the two reviewers disagree.** Gemini says the core belongs in Data Structures D12 and links here; ChatGPT says one clear owner is needed. **Decision, by the official 2027 text:** hashing is named in the **Algorithms** line ("Searching, sorting, hashing") and not in the Programming and Data Structures line, so **Algorithms owns the full hashing chapter**. The Data Structures D12 becomes a short bridge (idea, chaining, linear probing by example) that points here. The `04-DATA-STRUCTURES.md` header is updated to match.
- **Recurrences, growth rates, Big-O:** the maths toolkit chapter in Data Structures (D1) is the beginner on-ramp; this book's chapter 1 goes deeper (Master theorem, substitution, log-log recurrences, floor/ceil).
- **Graph representation, BFS/DFS as traversals:** Data Structures chapter 13; this book adds DFS edge classes, topological sort, SCCs and the proofs.

## 4. Data findings in our question bank
| Question | Problem | Status |
|---|---|---|
| 2025_AN_Q41 | Printed `1 = i = n`; official page has `1 ≤ i ≤ n` (bitonic array) | **Fixed** (checked on the official page text) |
| 2021_FN_Q50 | Recurrence says `n > 0`; at n = 1, ⌈1/2⌉ = 1 so it never ends, so the paper probably meant n > 1 | **Open**: 2021 paper is image-only; check the page image. Key (Θ(n)) is supported by the tree argument either way |
| 2021_AN_Q55 | ChatGPT flags a wording issue | **Open**: check the page image |
| 11 questions | Their figures are not in the text (MST, BFS, DFS, hashing, DAG figures) | Check images when writing each lesson |
| Forge | 29 Forge questions counted, not provided in the review | Include in the next round |
| All records | No official paper link, session or key status | Add a `source` field |

Both reviewers re-solved the PYQs and agreed with the official keys except for the wording issues above.

## 5. The plan (chapters, lessons, tags)
Bank evidence (coarse, shared labels): asymptotics 19 q / 27 marks; graph traversals and shortest paths 14 / 25; searching, sorting, hashing 17 / 23; MST 13 / 23; DP 4 / 7; greedy and divide-and-conquer 6 / 9. Study priorities, not forecasts.

**0 · Foundations before algorithms** [MUST, Foundation] ~4 h. A0.1 what an algorithm is, input size, counting operations, correctness, loop invariants, edge cases; A0.2 the tools algorithms assume (arrays, recursion, logs, sums; links to Data Structures D1).

**1 · Asymptotics and recurrences** [MUST, High: 19 q] ~14 h. A1.1 counting work; A1.2 O, Ω, Θ, o, ω with formal constants; A1.3 comparing growth rates (ratio and limit reasoning, `n^log n`, `n^√n`, `log(n!)`); A1.4 space complexity and the recursion stack; A1.5 recurrences from code; A1.6 solving recurrences: recursion tree, substitution, Master theorem with its conditions, unequal subproblems, floor/ceil, `T(√n)` and log-log recurrences; loop analysis (`j += i` harmonic, `i = i/2`).

**2 · Searching and sorting** [MUST, High: 17 q with hashing] ~16 h. A2.1 linear and binary search, transition search, bitonic search; A2.2 insertion, selection, bubble (swap and comparison counts); A2.3 merge sort (trace, void merges, `n log n` proof); A2.4 quicksort (partition trace, worst case, randomised pivot probability); A2.5 heap sort, stability, in-place, adaptiveness [SHOULD]; A2.6 min-max (⌈3n/2⌉ − 2), selection, median of medians [SHOULD]; comparison-sort lower bound.

**3 · Hashing** [MUST/SHOULD] ~9 h (one owner). A3.1 tables and chaining (expected chain length, load factor); A3.2 open addressing: linear, quadratic, double hashing, tombstones; A3.3 universal hashing and adversarial keys [SHOULD]; dynamic and tree-organised hashing (2021 style) [SHOULD]. Formulas separated by scheme (chaining vs open addressing), as agreed in the Data Structures plan.

**4 · Divide and conquer** [MUST] ~6 h. A4.1 the pattern and its recurrence; A4.2 maximum subarray, recursive min-max; A4.3 selection and deterministic pivot [SHOULD].

**5 · Greedy** [MUST] ~7 h. A5.1 greedy choice and the proof (exchange argument); A5.2 activity selection; A5.3 fractional vs 0/1 knapsack (greedy fails on 0/1), Huffman coding (prefix codes, expected length).

**6 · Dynamic programming** [MUST] ~11 h. A6.1 recognising a DP problem (state, base case, transition, memoisation vs tabulation); A6.2 rod cutting (and counting optimal solutions); A6.3 matrix-chain multiplication; A6.4 LIS / LNDS and distance-to-sorted style problems; A6.5 evaluation order and table dependencies (row by row vs anti-diagonal).

**7 · Graph traversals** [MUST, High] ~12 h. A7.1 graph basics and representation costs in V and E; A7.2 BFS (distances, bipartite and diameter ideas, edge facts); A7.3 DFS: discovery and finish times, tree, back, forward and cross edges, which are possible in directed vs undirected graphs, cycle detection; A7.4 topological sort, SCCs, articulation points and bridges [SHOULD].

**8 · Minimum spanning trees** [MUST, High: 13 q] ~10 h. A8.1 spanning trees, cut and cycle properties, uniqueness when weights are distinct (and when they are not); A8.2 Kruskal with disjoint sets; A8.3 Prim, counting MSTs, effect of adding a constant to all weights, adding one edge to an MST. Distinct-weight statements need a proof template: they are the commonest MSQ trap.

**9 · Shortest paths** [MUST, High] ~11 h. A9.1 relaxation basics; A9.2 BFS for unweighted and DAG shortest paths (Θ(V + E)); A9.3 Dijkstra (and why negative edges break it); A9.4 Bellman–Ford, negative cycles, reweighting [SHOULD]; A9.5 Floyd–Warshall [SHOULD]; shortest path vs MST are different (the added-constant trap).

**10 · Previous-year practice** [MUST] ~6 h. Every PYQ by pattern, MCQ / MSQ / NAT.

## 5b. Additions from the complete Gemini review (checked against the official 2027 Algorithms line, which is unchanged)
- **Chapter 0 maths toolbox** gets named content: logarithm identities (`2^log n`, swap rule, Stirling for `log(n!)`), arithmetic, geometric, AGP and harmonic sums. These decide many chapter-1 questions.
- **Sorting depth:** the decision-tree lower bound Ω(n log n); **linear-time sorts (counting, radix, bucket) [SHOULD]**; stability and in-place table; adaptive insertion sort; inversions as swap count.
- **Divide and conquer / greedy / DP:** Strassen [SHOULD]; exchange arguments; Huffman tie-breaking by the stated rule; **LCS and 0/1 knapsack** added to DP (the bank has few DP questions, but they are standard); counting optimal solutions; valid 2-D table fill orders.
- **Graphs:** connected components = |V| − |E_F| for a DFS forest; the two-BFS tree-diameter trick; DFS parenthesis theorem; BFS-tree = DFS-tree facts; DAG DP; Johnson reweighting [SHOULD].
- **Scope note adopted:** P, NP and NP-completeness are **not** in the Algorithms line (official 2027 text confirms) nor in the 2017–2026 bank, so they stay out; the book says so, to save a 100-day student's time.
- **Weights (Gemini, adopted with the bank's caveat):** graph algorithms (chapters 7 to 9) carry about 42% of Algorithms marks in the bank, asymptotics and recurrences about 24%, searching/sorting/hashing about 20%; only 7 of 73 questions are Easy and 12 are Hard, so the maths toolbox and the MST theorem templates are the fastest early wins. These are bank statistics, not forecasts.

## 6. Other adopted points
- Every algorithm trace (Gantt-style tables for sorting passes, DP tables, Dijkstra, DFS times) comes from a program, shown with the new figure kinds (`array`, `tree`, `trace`, `frames`).
- Correctness proofs get fixed templates (loop invariant, exchange argument, cut property) rather than free prose.
- Tag the 73 PYQs one per chapter, as for P&DS; the bank's label "Graph Traversals & Single-Source Shortest Paths" mixes chapters 7 and 9.

## 7. Next steps
1. Tag the 73 PYQs by lesson; check the 11 figure questions and the two wording issues from the page images.
2. Add the `source` field; attach the 29 Forge questions.
3. Build sorting, DP-table, Dijkstra and DFS-time labs on the figure engine.

## 8. Second full pass (3 Dec 2026): all three reviews read line by line, checked against the written book and the 73 PYQs

Read in full: ChatGPT (Parts 1, 3 with its 66-row topic table, 4 with 56 diagram rows, 8, 9, the Claude patch and six-lesson pilot, the fact-doubt rows), Gemini complete (Parts 1, 3 with 5 blocks, 4 with 22 diagrams, 8, 9) and Gemini partial (the earlier, shorter copy of the same text; nothing in it is missing from the complete one). Method: every claim grepped in `content/study/CS/algo*.ts` (330 KB) and each of the 73 PYQs matched to a chapter.

### 8.1 PYQ coverage
All 73 are matched: recurrences (coupled, unequal split, square-root, change of variable, exponential unrolling), function ranking, loop counting (halving, harmonic, repeated squaring), hashing (linear, double, chaining, dynamic bit-trie, universal), sorting (void merges, bubble-sort swaps, quicksort pivot probability, adaptive choice), selection (min/max, non-maximum, median of medians), bitonic and transition search, max subarray, Huffman with tie rules, 0/1 versus fractional knapsack, rod cutting with counted optima, matrix chain with sibling pairs, LNDS distance, DP table fill order, DFS times and edge types, BFS rules, articulation points, MST cut and cycle statements, distinct-MST counts, constant added to weights, reweighting, DAG product path and DAG shortest path, Bellman-Ford layers. **No PYQ topic is uncovered.**

### 8.2 Reviewer errors found on this pass (do not copy them into the book)
- **2021_AN_Q55 (ChatGPT):** says that with a = 1 the case-1 result can become Θ(log n). Wrong. With a = 1, n to the log_b a is n to the 0 = 1, and f = O(n to the minus epsilon) makes the sum of the f terms a geometric series dominated by its last term, so T = Θ(1). The key C stands even for a = 1.
- **2025_AN_Q20 (ChatGPT):** the N ≥ 2 caveat is valid (for N = 1 no non-maximum exists). Bank text unchanged; the lesson states the assumption.
- **2021_FN_Q50 (ChatGPT, also noted before):** with the ceiling, T(1) calls T(1), so the printed "n > 0" has no base case below 1. This is a genuine wording defect of the printed recurrence; the key (Θ(n)) is unaffected because the child sizes sum to 9n/10 at every level. Owner may confirm the original from the official 2021 paper; no change to the bank until then.
- **Gemini, "12 PYQs lack figures":** the figures exist under `public/images`; checked and keyed in the 3 Dec figure-key round.

### 8.3 Reviewer claims already satisfied in the written book
Little-o/omega, space complexity, median of medians, tournament min-max and non-maximum search, randomised quicksort pivot probability, universal hashing, LIS/LNDS, LCS, 0/1 knapsack, coin change, DFS edge types and the parenthesis theorem, articulation points, SCC, topological sort, bipartite test, tree diameter, Bellman-Ford with negative cycles, Floyd-Warshall, Johnson reweighting, Dijkstra failing on negative edges, the added-constant trap, cut and cycle properties, Kruskal, Prim, Huffman ties, Strassen, max subarray and Kadane, tombstones, double hashing, bitonic search, rod cutting, matrix chain.

### 8.4 Verified gaps (zero or very low hit count): to add
| # | Gap | Source | Where | Tag |
|---|---|---|---|---|
| 1 | Akra-Bazzi (the unequal-split recurrence of 2021_FN_Q50 as a rule, not only a tree) | Gemini Part 8 item 2 | A1 | [SHOULD] |
| 2 | Amortised analysis: aggregate and potential method, with the dynamic-array and counter examples | Gemini Part 3 item 2 | A1 | [SHOULD] |
| 3 | Edit distance beside LCS | Gemini Part 3 item 4 | A6 | [SHOULD] |
| 4 | Explicit scope note: P, NP and NP-completeness are not in the Algorithms line or the bank | Gemini Part 8 item 7 | A0 | [CORE] |
| 5 | DFS vertex colours (white, grey, black) named; a back edge goes to a grey vertex | Gemini diagram 16 | A7 | [CORE] |
| 6 | MST with negative weights is allowed (Kruskal and Prim unchanged); shortest path is not | Gemini Part 3 item 5 | A8, A9 | [CORE] |
| 7 | Decision-tree lower bound for comparison sorts (one hit only): the 3-element tree, leaves 3! and height at least ceil(log2 n!) | Gemini diagram 6 | A2 | [CORE] |
| 8 | Memoisation versus tabulation and **valid fill orders** (2 hits only; PYQ 2026_AN_Q39 asks it) | ChatGPT rows 76, 77, 81 | A6 | [CORE] |
| 9 | Load factor and expected chain length (2 hits) | ChatGPT rows 58, 59 | A3 | [CORE] |
| 10 | Adaptive sorting named (2 hits), with insertion sort on nearly sorted input | ChatGPT row 50, Gemini diagram 6 | A2 | [CORE] |
| 11 | Counting distinct MSTs by multiplying the tie groups (3 hits) | Gemini diagram 20 | A8 | [CORE] |
| 12 | Job sequencing with deadlines, optimal merge pattern, interval partitioning | Gemini Part 3 item 4 | A5 | [SHOULD] |
| 13 | Fast exponentiation, k-way merge, closest pair | Gemini Part 3 items 3, 4 | A4 | [BEYOND] |
| 14 | Subset sum | Gemini Part 3 item 4 | A6 | [BEYOND] |

### 8.5 Narrowed or rejected on this pass
- Gemini's rating of Divide and Conquer as Low-Medium and Greedy as Medium: kept as Medium-High in our plan because both are named in the official line and the sorting and MST chapters depend on them.
- Gemini "move hashing to Data Structures": rejected again; Algorithms owns hashing (section 3 above).
- ChatGPT "six-lesson pilot with five weak learners": remains an owner step; the first pilot lesson is already written in the C book.
- Spec section 9.4 stays the master register; this section is the line-by-line evidence behind it.

## 9. Complete contents of the book as built (3 Dec 2026)

Generated from the live chapter files, not from memory: every chapter, then its sections in reading order, with the number of figures (of which step-by-step frame sequences), worked examples and check questions. Compare this list with the gap lists above: anything a review asked for that is not here is still to be written.

### 0. Before the algorithms: the toolbox  (`cs.algo.v2.toolbox0`)
- Figures 2 (frame sequences 0) · worked examples 3 · check questions 8
  1. What an algorithm is
  2. Counting steps
  3. Correctness and the loop invariant
  4. Edge cases
  5. Logarithms, floors and ceilings
  6. Sums you must know
  7. Induction and the small proofs
  8. Chapter summary

### 1. Asymptotics and recurrences  (`cs.algo.v2.asym1`)
- Figures 3 (frame sequences 0) · worked examples 10 · check questions 8
  1. Counting work, not seconds
  2. The growth notation: O, Ω, Θ, o and ω
  3. The growth ladder
  4. Reading a loop
  5. From a recursive routine to a recurrence
  6. Solving recurrences: the recursion tree
  7. The Master theorem
  8. Subtraction and substitution
  9. Square roots and double logarithms
  10. Chapter summary

### 2. Searching and sorting  (`cs.algo.v2.sort2`)
- Figures 3 (frame sequences 0) · worked examples 9 · check questions 8
  1. Searching
  2. The three elementary sorts
  3. Merge sort
  4. Quicksort
  5. Heap sort, stability and the whole table
  6. Why n log n is the limit, and how to beat it
  7. Minimum, maximum and the median
  8. Questions that come with a picture
  9. Chapter summary

### 3. Hashing  (`cs.algo.v2.hash3`)
- Figures 2 (frame sequences 0) · worked examples 7 · check questions 8
  1. The hash function and the load factor
  2. Chaining
  3. Open addressing: the probe sequence
  4. Deletion: why a slot needs a tombstone
  5. How many probes? The expected cost
  6. Choosing a good function, and the adversary
  7. Questions that come with a picture
  8. Chapter summary

### 4. Divide and conquer  (`cs.algo.v2.dc4`)
- Figures 2 (frame sequences 0) · worked examples 3 · check questions 8
  1. The pattern and its recurrence
  2. The maximum subarray
  3. Recursive minimum and maximum
  4. Fast multiplication: fewer recursive calls
  5. Selection in linear time
  6. When divide and conquer helps, and when it does not
  7. Chapter summary

### 5. Greedy algorithms  (`cs.algo.v2.greedy5`)
- Figures 3 (frame sequences 0) · worked examples 4 · check questions 8
  1. The greedy idea and when it is safe
  2. Activity selection
  3. Knapsack: where greedy works and where it fails
  4. Huffman coding
  5. Other greedy problems, and how to recognise one
  6. Questions that come with a picture
  7. Chapter summary

### 6. Dynamic programming  (`cs.algo.v2.dp6`)
- Figures 3 (frame sequences 0) · worked examples 4 · check questions 8
  1. When a problem needs dynamic programming
  2. The four steps
  3. Rod cutting
  4. The 0/1 knapsack
  5. Longest common subsequence
  6. Longest non-decreasing subsequence and the distance to sorted
  7. Matrix-chain multiplication
  8. The order of filling a table
  9. Chapter summary

### 7. Graph traversals  (`cs.algo.v2.graph7`)
- Figures 3 (frame sequences 0) · worked examples 10 · check questions 8
  1. Representing a graph
  2. Breadth-first search
  3. Depth-first search and its clock
  4. Edges in a directed acyclic graph
  5. Components, cycles and the DFS forest
  6. Topological order and strongly connected components
  7. Articulation points
  8. BFS at work: bipartite graphs and the diameter of a tree
  9. Questions that come with a picture
  10. Chapter summary

### 8. Minimum spanning trees  (`cs.algo.v2.mst8`)
- Figures 2 (frame sequences 0) · worked examples 10 · check questions 8
  1. Spanning trees
  2. The cut property and the cycle property
  3. Kruskal's algorithm
  4. Prim's algorithm
  5. Is the MST unique? Counting MSTs
  6. When the graph changes
  7. Questions that come with a picture
  8. Chapter summary

### 9. Shortest paths  (`cs.algo.v2.sp9`)
- Figures 2 (frame sequences 0) · worked examples 3 · check questions 8
  1. Relaxation: the one operation
  2. Equal weights and DAGs: linear time
  3. Dijkstra's algorithm
  4. Bellman–Ford
  5. All pairs: Floyd–Warshall
  6. Changing weights: potentials and Johnson's idea
  7. Choosing the algorithm
  8. Chapter summary

### 10. Previous-year patterns and mixed practice  (`cs.algo.v2.practice10`)
- Figures 2 (frame sequences 0) · worked examples 2 · check questions 8
  1. Where the marks are
  2. Every question, by chapter
  3. The five patterns
  4. Method for each kind of recurrence
  5. Mixed practice
  6. A study plan from here
  7. Chapter summary

**Totals: 11 chapters, 27 figures, 65 worked examples.**
