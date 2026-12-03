# Discrete Mathematics: review merge and plan v1

Merged: Gemini (`gemini.md`, primary) and ChatGPT (`chatgpt-review-discrete-mathematics.md`, comparison). Each defect below was checked by a program or by hand on 28 Nov 2026.

## 1. How good were they
Both are strong and independently found the same three data defects. Differences:
- **Gemini** adds a Chapter 00 (proofs, divisibility, modular arithmetic) and splits graph theory into 06A and 06B, tying each lesson to PYQs. **Its difficulty count is wrong**: it says 31 Hard / 34 Medium / 10 Easy (41% Hard); the bank has **33 Hard / 34 Medium / 8 Easy (44% Hard)**. ChatGPT states that the counts "sum correctly" and is right.
- **ChatGPT** adds wording caveats (2018_FN_Q29, 2019_FN_Q54, 2020_FN_Q52) and keeps logic as two chapters but refuses to split the combined bank buckets.
- **Bank numbers (verified):** 75 questions, 113 marks (7.5% of 1500), 4 figure placeholders. Graph theory 17 + 7 advanced = 24 q / 40 marks (35%); logic 14 / 19; counting 10 / 15; groups 10 / 15; sets, relations, lattices 11 / 15; recurrences 6 / 9.

## 2. Data defects (verified)
| Question | Problem | Status |
|---|---|---|
| 2021_FN_Q27 | S1 prints `... -> p`. Truth table: falsified at p = F, q = T, so neither S1 nor S2 is a tautology (answer D), contradicting the key B. With `... -> q` S1 **is** a tautology and S2 is not, which gives B. Both reviewers say the official paper has q | **Confirmed transcription error**: change the final p of S1 to q |
| 2022_FN_Q51 | Option C prints `f(5.2^n)`. Recurrence computed for n = 1 to 8: A, B and C (with 5·2^n) are true; D is false (f(2^n + 1) = 3) | Print `5 · 2^n` |
| 2019_FN_Q12 | Two options marked official (C: 1, D: (n−1)!/2). Counted by program: K3, K4, K5, K6 have 1, 3, 12, 60 distinct Hamiltonian cycles as edge sets = (n−1)!/2; 1 only counts cycle shapes up to isomorphism | Keep both keys; explain the ambiguity |
| 2017_FN_Q55 | "(p→q)→r is a contradiction" is literally impossible (it is true whenever r is true). Read as "false for the given values": r = F and p→q = T, then (r→p)→q reduces to q, so D is right and C is false | Keep D; reword as "is false" |
| 2019_FN_Q54 | The formula depends on the divisor convention: with negative divisors the antecedent fails for every x except −1 and S3 would fail. With positive divisors S1 fails at 97 (no prime in 98 to 100) and S2, S3 hold: key C | Keep C; state "positive divisors" |
| 2018_FN_Q29 | A proper subgroup of a group of order 84 has order at most 42; 42 is attained (cyclic). Wording must say "largest possible over all groups of order 84" | Keep 42; reword |
| 2020_FN_Q52 | Distinct strings of LILAC with no letter in its original position, the two L's identical: **12** by program | Key correct; explain "identical L's" |
| Other numbers re-solved | 2017_FN_Q41 = 271 (divisible by 3, 5 or 7 up to 500), 2019_FN_Q21 = 2 (3^51 mod 5) | Keys correct |
| 2022_FN_Q50 | Petersen graph: A (chromatic number 3) and B (Hamiltonian path) true; D (largest independent set 3) false, it is 4. Option C needs the picture | A, B verified; C open |
| Figures (29 Nov update) | The images exist in the app. 2018_FN_Q28: the graph needs 3 colours (triangle a, b, c; a valid 3-colouring exists): key 3 correct. 2022_FN_Q50 option C: the picture is a 9-cycle plus a centre vertex, consistent with a drawing of the Petersen graph; not proven edge by edge. 2024_AN_Q63: eight vertices with many chords; key 2 (bipartite) not verified edge by edge. Original list: 2024_AN_Q63, 2022_FN_Q50, 2018_FN_Q28, 2017_AN_Q28 (the last is solvable from the stated relation) | Restore three |

## 3. Syllabus check
Official line: *Propositional and first order logic. Sets, relations, functions, partial orders and lattices. Monoids, Groups. Graphs: connectivity, matching, colouring. Combinatorics: counting, recurrence relations, generating functions.* Both plans cover every item. Euler and Hamilton paths, planarity, Vizing's theorem and countability are not named but are asked: tag [LEGACY-ASKED]. Chapter 00 (proof techniques, modular arithmetic) is a Foundation bridge, not a syllabus item.

## 4. The plan (merged)
**0 · Foundations** (proofs, divisibility, modular arithmetic, sets and counting vocabulary).
**1 · Propositional logic** [High]. **2 · First-order logic** [High, 14 q / 19 marks in both chapters, 6 Hard].
**3 · Sets, relations and functions** [High, 0 Easy]. **4 · Partial orders and lattices** [Medium].
**5 · Monoids and groups** [High, about one question a paper].
**6A · Graph theory A** (structure, matrices, trees, planarity) and **6B · Graph theory B** (Euler and Hamilton, matching, cover, colouring) [Very High, 40 marks].
**7 · Counting and combinatorics** [High, 0 Easy]. **8 · Recurrences and generating functions** [Medium, 4 of 6 Hard].
**9 · Previous-year practice**.

## 5. Next steps
1. ~~Correct 2021_FN_Q27 and 2022_FN_Q51 in the bank~~ Done (migration 0067 and the bank JSON: S1 ends in q, option C reads 5·2^n); the wording notes above are still to add to the lessons.
2. Restore the three figures (owner).
3. Do not reuse Gemini's difficulty tally.
4. Tag the 75 PYQs to lessons; pilot logic and graph theory.


## 6. Second full pass (3 Dec 2026)
Both reviews were re-read line by line, the book (`dm-logic`, `dm-sets`, `dm-graph`, `dm-count`, `dm-more`, `dm-more2`, `dm-pyq-a`, `dm-pyq-b`) was searched with about 100 loose patterns, and the 75 DM PYQs were listed from the bank.

### 6.1 Reviewer statements checked
| Statement | Verdict |
|---|---|
| Both: 2021_FN_Q27 prints `-> p`, official is `-> q` | **Fixed** (migration 0067; the bank now prints `-> q` and key B). Gemini also says the key was "wrong"; it was the text that was wrong. ChatGPT's source check (official paper Q.7 and key B) agrees. |
| ChatGPT: 2022_FN_Q51 `5.2^n` | Fixed (migration 0067). |
| Both: 2019_FN_Q12 has two accepted keys | Both kept (C: 1, D: (n-1)!/2). The lesson must explain the labelled against unlabelled reading. |
| ChatGPT: 2018_FN_Q29, 2019_FN_Q54, 2020_FN_Q52, 2017_FN_Q55 need wording notes | Already in section 2; carry them into the lessons. |
| Gemini: difficulty tally 31 Hard | Wrong; the bank has 33 Hard (section 1). Not reused. |
| Gemini: restore three figures (2024_AN_Q63, 2022_FN_Q50, 2018_FN_Q28) | Stale; the images exist and 2018_FN_Q28 and 2022_FN_Q50 were checked on 29 Nov. 2024_AN_Q63 is a NAT question (answer 2) whose graph is in the image; the image exists and the key was checked from the picture on 3 Dec: eight vertices on an octagon, every edge joins positions that differ by 1 or 3 (odd), so the graph is bipartite (K4,4) and the chromatic number 2 is correct. |
| ChatGPT: distributive and complemented lattices may be out of scope | The book has 37 hits; the PYQs 2025_AN_Q42 and 2017_AN_Q28 test them. Stay in. |
| Gemini: split graph theory into 06A and 06B | Adopted in section 4. |
| ChatGPT: domain must be printed above every predicate question | Valid; add as a house rule in the logic lessons (15 hits today, many solutions do not state it). |

### 6.2 Coverage confirmed (hits across `dm*.ts`)
squarefree 13, GCD 26, Fermat and modular 11, only-if and unless 20, normal forms 21, resolution 18, functional completeness 9, exactly-one 24, countability 23, quotient and partitions 23, surjections and Stirling 40, Hasse 16, lattice 51, distributive and complemented 37, Boolean algebra 28, monoids 18, Lagrange 16, cyclic 37, homomorphism and isomorphism 42, planar 57, Hamilton 17, Euler 18, Petersen 8, vertex cover and independent set 13, matching 80, colouring 39, bipartite 31, bridges and cut vertices 19, derangements 15, partitions 14, pigeonhole 18, characteristic roots 9, repeated root 7, generating functions 23, Catalan 11, Fibonacci path matchings 12. All present.

### 6.3 Verified gaps
| # | Gap | Evidence | Tag | Action |
|---|---|---|---|---|
| 1 | Conjugacy in groups | 0 hits; 2019_FN_Q35 | GATE+ | Add a short section: definition, conjugacy classes, abelian groups have singleton classes |
| 2 | Arborescences and counting parent choices in a DAG | 0 hits; 2022_FN_Q58 | GATE+ | Add the "each non-root vertex picks one parent" product rule with the 5-node example |
| 3 | Adjacency matrix inverse and A squared equals I | 0 hits for the pattern; 2024_AN_Q15, 2021_FN_Q35 | GATE+ | Add "A^2 = I iff every vertex has degree 1" with a perfect-matching figure; matrix powers have only 8 hits |
| 4 | Disjoint spanning trees and the edge-count bound | 1 hit; 2026_AN_Q36 | GATE+ | One worked example on K5 with the 2(n-1) <= n(n-1)/2 test |
| 5 | Prenex normal form | 0 hits | SHOULD | Short lesson with the free-variable pulling rule (2020_FN_Q46 uses it) |
| 6 | Finite model property for exists-star forall-star sentences | 5 weak hits; 2018_FN_Q38 | GATE+ | Add the witness-shrinking argument with a seven-element example |
| 7 | OGF odd-term extraction and shift tricks | 0 hits for extraction; 2022_FN_Q36 | GATE+ | Add the (f(x) - f(-x))/2 filter on the OGF identity card |
| 8 | Initial-condition cancellation of a dominant characteristic root | 0 hits for "initial condition"; 2024_AN_Q20 | GATE+ | State the trap and show one example where the dominant root drops out |
| 9 | Josephus or binary-rotation recurrences | 1 hit; 2022_FN_Q51 | GATE+ | Add the f(n) bit-rotation view with a table of f(1) to f(10) |
| 10 | Divisibility over negative divisors (domain convention) | 0 hits for the convention | GATE+ | Add the "positive divisors only" convention note to the logic chapter (2019_FN_Q54) |
| 11 | Function-quotient bijection | 1 hit; 2023_FN_Q49 | GATE+ | Add the "f(a1) = f(a2) classes map one to one onto the image" lemma |
| 12 | Edge colouring and Vizing | 3 hits; 2020_FN_Q53 | GATE+ | Add the chi' is delta or delta + 1 statement and a K4 against K3 example |
| 13 | Ternary strings with no equal neighbours, adjacency-pair counting | 2 hits; 2025_FN_Q30 | GATE+ | One state-table example |
| 14 | Falsification method as a named technique | 4 hits | SHOULD | Make it a boxed method with the three-line tautology check |
| 15 | Pointwise function lattices | 3 hits; 2025_AN_Q42 | SHOULD | One example |
| 16 | Bridges against cut vertices, connectivity and Menger | 7 hits for connectivity | SHOULD | Keep brief; one PYQ-free note |
| 17 | Rings and fields | 62 loose hits but mostly the word "ring" in other senses | LATER | Awareness note only |

### 6.4 PYQ coverage
All 75 DM PYQs map to lessons except where the table above lists a thin spot (rows 1 to 4 and 7 to 13 each correspond to one named PYQ). 2024_AN_Q63 (NAT, answer 2) was verified from the image: the graph is K4,4, bipartite, chromatic number 2. No other key changes found.

### 6.5 Rejected
Advanced matching theory (Hall and Konig proofs) stays at statement level. Full group theory beyond Lagrange and cyclic groups stays out.

## 9. Complete contents of the book as built (3 Dec 2026)

Generated from the live chapter files, not from memory: every chapter, then its sections in reading order, with the number of figures (of which step-by-step frame sequences), worked examples and check questions. Compare this list with the gap lists above: anything a review asked for that is not here is still to be written.

### 0. Propositions, connectives and truth tables  (`cs.dm.logic.prop`)
- Figures 2 (frame sequences 0) · worked examples 6 · check questions 5
  (older block-style topic: no section list)

### 1. Equivalences, normal forms and inference  (`cs.dm.logic.equiv`)
- Figures 2 (frame sequences 0) · worked examples 6 · check questions 5
  (older block-style topic: no section list)

### 2. Rules of inference and methods of proof  (`cs.dm.logic.proof`)
- Figures 2 (frame sequences 0) · worked examples 3 · check questions 5
  (older block-style topic: no section list)

### 3. Normal forms and functional completeness  (`cs.dm.logic.complete`)
- Figures 2 (frame sequences 0) · worked examples 3 · check questions 5
  (older block-style topic: no section list)

### 4. Predicates and quantifiers  (`cs.dm.fol.quant`)
- Figures 2 (frame sequences 0) · worked examples 8 · check questions 5
  (older block-style topic: no section list)

### 5. Valid statements and quantifier laws  (`cs.dm.fol.valid`)
- Figures 2 (frame sequences 0) · worked examples 6 · check questions 5
  (older block-style topic: no section list)

### 6. Translating nested quantified statements  (`cs.dm.fol.translate`)
- Figures 2 (frame sequences 0) · worked examples 3 · check questions 5
  (older block-style topic: no section list)

### 7. Relations and their properties  (`cs.dm.sets.rel`)
- Figures 2 (frame sequences 0) · worked examples 6 · check questions 5
  (older block-style topic: no section list)

### 8. Functions and counting relations  (`cs.dm.sets.func`)
- Figures 2 (frame sequences 0) · worked examples 8 · check questions 5
  (older block-style topic: no section list)

### 9. Set algebra, power sets and countability  (`cs.dm.sets.algebra`)
- Figures 2 (frame sequences 0) · worked examples 3 · check questions 5
  (older block-style topic: no section list)

### 10. Composition, inverses and equivalence classes  (`cs.dm.sets.compose`)
- Figures 2 (frame sequences 0) · worked examples 3 · check questions 5
  (older block-style topic: no section list)

### 11. Partial orders and Hasse diagrams  (`cs.dm.poset.hasse`)
- Figures 2 (frame sequences 0) · worked examples 5 · check questions 5
  (older block-style topic: no section list)

### 12. Lattices: distributive, complemented, Boolean  (`cs.dm.poset.lattice`)
- Figures 2 (frame sequences 0) · worked examples 4 · check questions 5
  (older block-style topic: no section list)

### 13. Boolean algebra as a lattice  (`cs.dm.poset.boolean`)
- Figures 2 (frame sequences 0) · worked examples 3 · check questions 5
  (older block-style topic: no section list)

### 14. Semigroups, monoids and groups  (`cs.dm.groups.struct`)
- Figures 2 (frame sequences 0) · worked examples 7 · check questions 5
  (older block-style topic: no section list)

### 15. Subgroups, order and cyclic groups  (`cs.dm.groups.cyclic`)
- Figures 2 (frame sequences 0) · worked examples 9 · check questions 5
  (older block-style topic: no section list)

### 16. Cosets, normal subgroups and isomorphism  (`cs.dm.groups.cosets`)
- Figures 2 (frame sequences 0) · worked examples 3 · check questions 5
  (older block-style topic: no section list)

### 17. Degrees, connectivity, Euler and Hamilton  (`cs.dm.graph.basic`)
- Figures 2 (frame sequences 0) · worked examples 22 · check questions 5
  (older block-style topic: no section list)

### 18. Colouring, matching and planarity  (`cs.dm.graph.colour`)
- Figures 2 (frame sequences 0) · worked examples 8 · check questions 5
  (older block-style topic: no section list)

### 19. Trees and spanning trees  (`cs.dm.graph.trees`)
- Figures 2 (frame sequences 0) · worked examples 3 · check questions 5
  (older block-style topic: no section list)

### 20. Planarity and Euler's formula  (`cs.dm.graph.planar`)
- Figures 2 (frame sequences 0) · worked examples 3 · check questions 5
  (older block-style topic: no section list)

### 21. Matching and Hall's theorem  (`cs.dm.graph.hall`)
- Figures 2 (frame sequences 0) · worked examples 3 · check questions 5
  (older block-style topic: no section list)

### 22. Graph isomorphism  (`cs.dm.graph.iso`)
- Figures 2 (frame sequences 0) · worked examples 3 · check questions 5
  (older block-style topic: no section list)

### 23. Permutations, combinations and the pigeonhole principle  (`cs.dm.count.basic`)
- Figures 2 (frame sequences 0) · worked examples 10 · check questions 5
  (older block-style topic: no section list)

### 24. Inclusion–exclusion and derangements  (`cs.dm.count.ie`)
- Figures 2 (frame sequences 0) · worked examples 6 · check questions 5
  (older block-style topic: no section list)

### 25. The pigeonhole principle in depth  (`cs.dm.count.pigeon`)
- Figures 2 (frame sequences 0) · worked examples 3 · check questions 5
  (older block-style topic: no section list)

### 26. Binomial coefficients and identities  (`cs.dm.count.binom`)
- Figures 2 (frame sequences 0) · worked examples 3 · check questions 5
  (older block-style topic: no section list)

### 27. Linear recurrence relations  (`cs.dm.recur.linear`)
- Figures 2 (frame sequences 0) · worked examples 6 · check questions 5
  (older block-style topic: no section list)

### 28. Generating functions  (`cs.dm.recur.gf`)
- Figures 2 (frame sequences 0) · worked examples 6 · check questions 5
  (older block-style topic: no section list)

### 29. Divide-and-conquer recurrences and the master theorem  (`cs.dm.recur.dc`)
- Figures 2 (frame sequences 0) · worked examples 3 · check questions 5
  (older block-style topic: no section list)

**Totals: 30 chapters, 60 figures, 165 worked examples.**
