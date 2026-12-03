# Analytical Aptitude: review merge and plan v1 (3 Dec 2026)

Sources: Gemini (`gemini.md`, which also carries a 12-subject summary) and Gemini 2 (`gemini 2.md`). Part of [BOOK-BASE-SPEC.md](../BOOK-BASE-SPEC.md).

## 1. How good were they
Gemini 2 is the better one for this subject: it ties every topic to PYQ ids and lists 13 concrete diagrams. Gemini 1 gives the clean weight table and a good prerequisite list but is thinner and repeats a wrong key doubt on a spatial question (see the base spec). Bank facts (both agree): 49 questions, 70 marks (4.7%), 14 to 20 Easy, 26 to 32 Medium, 3 Hard; the two disagree on the Easy and Medium split (20/26 against 14/32). Recount from the bank before publishing weights.

## 2. Data defects and notes
| Question | Problem | Action |
|---|---|---|
| 2021_FN_Q1 | official keys C and D | teach the modern (empty sets allowed) and classical (existential import) readings; accept both |
| 2023_FN_Q2 | all four options accepted (the word "kind") | explain; accept all four |
| 2017_FN_Q01 and 2020_FN_Q3 | see Quantitative | |
| figure questions | 2026_AN_Q8, 2026_AN_Q9, 2025_AN_Q10, 2024_AN_Q2, 2022_FN_Q5, 2020_FN_Q6, 2019_FN_Q8 and others | images exist in the app; read each key from its figure |

## 3. Modules (old 8 chapters kept as sections)
| Module | Content | Marks |
|---|---|---|
| 1 Logic deduction and statements | conditionals (statement, converse, inverse, contrapositive; "only if", "unless", sufficient and necessary), categorical syllogisms A E I O with Venn tests, square of opposition, knights and knaves, three-box riddle, counterfactual wording | 20 (12 questions) |
| 2 Critical reasoning and induction | strictly necessary conclusions, assumption against inference, strengthen and weaken, paradox, patterns from input-output tables, Venn counts for two and three sets | within 1 |
| 3 Analogy, coding, blood relations | agent-tool-product-habitat-cause analogies, intensity scales, polysemy, alphabet index table A = 1 to Z = 26, mirror coding, family trees and the gender trap | 12 (10 questions, mostly Easy) |
| 4 Numerical relations and reasoning | inequality bounding, prime and LCM-remainder properties, min and max with |x − y|, ratio isolation, sequences (second difference, backward Fibonacci, decaying factorials), cost sharing, relative speed | 18 (15 questions, the most) |
| 5 Operational puzzles and arrangements | graph puzzles (Euler, Hamiltonian, spanning bridges, shortest path with tolls), grid deduction (nonogram, minesweeper), circular and linear seating, height ladders, tournament tracking, midpoint geometry, room allocation | 20 (12 questions, 2-markers) |

## 4. Diagrams
Square of opposition; syllogism Venn pairs (two worlds); 2 × 2 conditional card with the equivalence arrow; knights-and-knaves hypothesis grid; three-circle Venn with region numbers; family tree with generation tiers; alphabet index ruler with a shift trace; height ladder; circular seating with facing arrows; bridge graph with its spanning tree; Hamiltonian cycle trace; nonogram trace; toll network with the shortest route.

## 5. Twisted themes (6)
syllogism + Venn counts; contrapositive + a chain of three conditions; seating + a handedness rule + counting; graph puzzle + minimum cost; coding + number theory; family tree + ages.

## 6. Weights and plan
Very high: modules 1, 4, 5 (58 of 70 marks, 83%). High: module 3 (easy marks). 94% of the questions are Easy or Medium: visual templates make most of them 90-second questions.

## 7. Open
All unwritten; figure keys to read; a Venn-with-regions and a seating-circle figure kind to build; the 12-subject summary in `gemini.md` is not copied (its numbers were checked against the bank and several defect claims were stale).


## 6. Second full pass (3 Dec 2026)
Both Gemini reviews were re-read line by line. Section 2 above left "figure keys to read" open. This pass closes it: **all 49 keys were re-solved, the 8 figure questions were read from the pictures in the app, and the geometry puzzle 2022_FN_Q9 was brute-forced by program.** No Analytical book exists yet in `content/study/`.

### 6.1 Reviewer statements checked
| Statement | Verdict |
|---|---|
| "49 questions, 70 marks, 3 Hard" | Matches the bank; the Easy/Medium split disagreement between the two reviews is immaterial (94% are Easy or Medium). |
| "2021_FN_Q1 has keys C and D" | Confirmed as a bank multi-key item (either-or conclusion, or neither, depending on whether empty sets are allowed). Both stay accepted. |
| "2023_FN_Q2 accepts all four options" | Confirmed (all four carry `is_correct`). Same grader caveat as 2020_FN_Q22: owner-run. |
| "Gemini 1 repeats a wrong key doubt on a spatial question" | Spatial is covered in its own section; nothing in Analytical is affected. |
| "Module 4 has the most questions (15), module 1 and 5 the most marks" | Agreed with the bank. |

### 6.2 Keys re-solved by hand (all agree with the bank)
- **Logic and statements:** 2026_FN_Q5 (the converse is not implied) key C; 2026_AN_Q5 (contrapositive) key C; 2022_FN_Q4 (All and No cannot both hold when a student exists) key A; 2025_AN_Q6 (a counterfactual "even if I had known" means she did not know) key B; 2023_FN_Q4 (90% x 60% = 54%) key A; 2023_FN_Q6 key D; 2023_FN_Q9 (f(x) = g(y) for all x, y forces a constant) key B; 2024_FN_Q9 (x + y = k(x - y) fixes x/y) key D; 2019_FN_Q7 (only R's statement set gives exactly one true statement) key B; 2017_AN_Q07 (open the box labelled "Apples and Oranges") key B.
- **Analogy and coding:** 2026_AN_Q6, 2025_AN_Q2, 2024_FN_Q6, 2021_FN_Q7, 2021_AN_Q3, 2020_FN_Q8, 2019_FN_Q4 all match the answer set; 2025_AN_Q7: **the rule is "reverse the word, then shift every letter by +1"** (IMAGE gives EGAMI then FHBNJ; FIELD gives DLEIF then EMFJG; BEACH gives HCAEB then IDBFC), key B; 2023_FN_Q2 four accepted.
- **Relations and arrangements:** 2025_FN_Q4 (P and S have unknown gender of Q, but S and T are both Q's daughters, so statement 4 is false) key A; 2021_AN_Q7 (order P, T, S, R, U, Q: three taller than R, three shorter than S) key C; 2017_FN_Q05 key C; 2017_FN_Q10 (3 women forces a woman cycle, 4 women leaves too few right-handed: 2) key A; 2017_AN_Q02 (X, Z, V, W, Y) key A; 2022_FN_Q9 key B (see 6.3).
- **Numbers:** 2026_FN_Q4 (70 - 35 - 10 = 25) key D; 2025_AN_Q5 key B; 2025_AN_Q8 (X adds, Y multiplies by the same row) key A; 2024_AN_Q8 (O = 7200, C = 1800) key A; 2024_AN_Q3 (second differences 2: x = 21) key B; 2023_FN_Q3 (F1 = 4) key A; 2021_AN_Q1 (2x - 2 = x + 2) key B; 2019_FN_Q1 (relative speed 10) key B; 2019_FN_Q3 (10x = 8(x + 150), cost 6000) key C; 2019_FN_Q6 (union 225 when pair counts include the triple; 75% outside gives 900) key C; 2018_FN_Q04 (LCM 7980, plus 7) key C; 2018_FN_Q05 (multipliers 6, 5, 4, 3, 2, 1 then 0) key B; 2017_FN_Q08 (minimum) key B; 2017_AN_Q01 (3a + 11(20 - a) = 100) key B.
- **Olympics ordering:** 2026_FN_Q9 key A (the best throw cannot be in rounds 1 or 2 by clue i, nor round 4 by clue iv, nor the last rounds by clue iii and ii).

### 6.3 Figure questions read from the pictures
| Question | What the picture shows | Result |
|---|---|---|
| 2026_AN_Q8 | (i) a 4 x 4 grid graph: a Hamiltonian cycle exists; (ii) is the bipartite graph K(2,3): none | key A correct |
| 2026_AN_Q9 | row sums 3, 1, 2, 2 and column sums 2, 2, 2, 2: only picture (ii) fits | key B correct |
| 2025_AN_Q10 | zones joined by Q (Z1-Z3), R (Z2-Z3), T (Z3-Z5), V (Z3-Z4) with 4 bridges; the other options leave Z4 out | key C correct |
| 2024_AN_Q2 | last row counts 2, 4, 3, 2 | sum 11, key A correct |
| 2022_FN_Q5 | plates A, D plus option B give A, D, R, A, R (after rotation): A R D R A is a palindrome; options A, C and D all leave two letters with odd counts | key B correct |
| 2020_FN_Q6 | route costs: 1-a-c-2 = 700, 1-f-b-2 = 500, 1-b-2 = 600, 1-f-e-2 = 700 | key B correct |
| 2019_FN_Q8 | regions 70, 10, 20, 20, 40 (total 160); administrators 50 | 31.25%, key C correct |
| 2019_FN_Q9 | the compass cross is drawn at 45 degrees: the bottom side is South-West, the right column South-East; only picture (c) puts Z at the bottom, X away from the garden and Y farthest from both washrooms | key D correct (picture (c) is listed as option D) |
2022_FN_Q9 by program: over all assignments of P, Q, R, S, T, U to the 3 corners and 3 mid-points obeying the three clues, P, R and T are always corners and Q, S and U are always mid-points: key B correct, options A, C and D false.
All 49 agree with the bank. No new key defects.

### 6.4 Cosmetic finding (no key impact)
For **2019_FN_Q9** and **2021_FN_Q8** (the Quantitative question that shares this layout) the bank lists the options with their pictures crossed: option C shows the picture captioned (d), option D the one captioned (c) (2019_FN_Q9); option A shows (c), B shows (a), C shows (b) (2021_FN_Q8). The keys follow the pictures, so grading is right, but a student sees "Option D" above a picture captioned "(c)". Action: either strip the printed caption letters from those image files or re-letter the options so that the caption and the option letter agree (the options are the owner's call; do not change keys without the owner). Logged under L-075.

### 6.5 Verified gaps for the plan
| # | Gap | Tag | Anchor |
|---|---|---|---|
| 1 | Conditional statements: converse, inverse, contrapositive, with a four-line table | CORE | 2026_FN_Q5, 2026_AN_Q5 |
| 2 | Categorical statements: which pairs can be true together (All, Some, No, Some-not) and the existential-import caveat | CORE | 2022_FN_Q4, 2021_FN_Q1 |
| 3 | Counterfactual and inference wording ("even if I had known") | CORE | 2025_AN_Q6, 2023_FN_Q6 |
| 4 | Knights and knaves and "exactly one statement is true" tables | CORE | 2019_FN_Q7 |
| 5 | The three-box swap trick (open the box that cannot be right) | SHOULD | 2017_AN_Q07 |
| 6 | Coding rules: shift, reverse then shift, alternating shifts; always test the rule on both examples | CORE | 2025_AN_Q7 |
| 7 | Sequences: differences, second differences, multiplier sequences ending in zero, Fibonacci run backwards | CORE | 2024_AN_Q3, 2023_FN_Q3, 2018_FN_Q05 |
| 8 | Ordering puzzles by writing the chain (height ladders, row positions) | CORE | 2021_AN_Q7, 2017_AN_Q02 |
| 9 | Circular and square-table seating with the left and right convention | CORE | 2017_FN_Q05, 2017_FN_Q10 |
| 10 | Blood relations with unknown gender | CORE | 2025_FN_Q4 |
| 11 | Venn counts with three sets; "includes the triple" against "exactly two" | CORE | 2019_FN_Q6, 2024_AN_Q8 |
| 12 | Ratio of speeds, shared cost with a change in head count | CORE | 2019_FN_Q1, 2019_FN_Q3 |
| 13 | LCM-plus-remainder | CORE | 2018_FN_Q04 |
| 14 | Hamiltonian cycle and bipartite imbalance; spanning-tree bridge counts; shortest route with node tolls | CORE (graph-puzzle link to Discrete Mathematics) | 2026_AN_Q8, 2025_AN_Q10, 2020_FN_Q6 |
| 15 | Grid deduction (row and column sums), neighbour counting | CORE | 2026_AN_Q9, 2024_AN_Q2 |
| 16 | Palindrome construction: at most one odd letter count, rotations allowed, reflections not | GATE+ | 2022_FN_Q5 |
| 17 | Triangle corners and mid-points: a mid-segment is parallel to a side | GATE+ | 2022_FN_Q9 |
| 18 | Compass-cross floor plans; diagonal compass drawing | GATE+ | 2019_FN_Q9 |
| 19 | Venn region reading as percentages | CORE | 2019_FN_Q8 |
| 20 | Tournament and round tracking puzzles | SHOULD | 2026_FN_Q9 |
| 21 | Data sufficiency, seating around three-dimensional shapes, calendar puzzles | BEYOND | no PYQ |

### 6.6 PYQ coverage
All 49 PYQs map to a module in section 3 (module 1 logic: 12; module 3 analogy and coding: 10; module 4 numerical: 15; module 5 puzzles: 12). No question falls outside the plan.

### 6.7 Rejected
Syllogism diagrams with more than three terms, direction-sense and clock puzzles, and ranking with ties: no PYQ asks them and the official line is silent.
