# Discrete Mathematics: v3 contents and upgrade list

Deep pass of 4 Dec 2026. Inputs: the v2 merge and plan (`v2/discrete-mathematics/01-REVIEW-MERGE-AND-PLAN.md`, 30 chapters in older block format), the Unacademy Discrete Maths outline (78 pp: logic, sets, graph theory only; analysis in `REFERENCE-MATERIAL-ANALYSIS.md`), PYQ Volume 1 (361 questions over four volume sections, tagged in `discrete-mathematics-pyq-index.md`), our chapters as built.

**Not used yet:** a discrete maths textbook pass (no OCR text); marked "textbook pass pending".

## 1. Where we stand
- 30 chapters in the older block format, 0 frame sequences. Thirty chapters are more than the syllabus needs and should be regrouped into six.
- Verified gaps (0 hits): **Havel-Hakimi, well-ordered sets, Burnside's lemma**; Dirac and Ore are thin. The Unacademy notes themselves have **no combinatorics, counting, recurrences or group theory**, so those need another source (our own chapters, GFG, a textbook).

## 2. What the Unacademy notes do, and what to take
- Strong: propositional logic with satisfiability and inference rules (p1 to 12), quantifier negation with "why true, why false" tables (p14 to 17), relations with closures by the matrix method (p26 to 34), posets, lattices, Hasse diagrams, complemented lattices (p32 to 38), functions, and a 30-page graph chapter (handshaking, Havel-Hakimi, special graphs, Euler, Hamiltonian, Dirac and Ore, planarity, p50 on).
- **Thin (we supply):** truth-table and resolution traces, closure by Warshall frame by frame, group tables, generating-function expansion, recurrence solves.

## 3. Volume 1 topics mapped to v3 chapters (361 PYQs)

| v3 chapter | PYQs |
|---|---|
| 1 Propositional and first-order logic, proofs | 76 |
| 2 Sets, relations and functions | 101 |
| 3 Partial orders and lattices | 19 |
| 4 Algebraic structures, groups and number theory | 44 |
| 5 Graph theory | 74 |
| 6 Combinatorics and recurrences | 47 |

Counting problems sit in two volume sections (graph counting and combinatory); the map puts graph counting in chapter 5 and the rest in chapter 6. Tags are by volume topic and are reviewed with each exercise.

## 4. The v3 chapter list (six chapters from the 30)
### 1 Propositional and first-order logic, proofs
Connectives, **truth tables built column by column**, equivalences, normal forms, satisfiability, inference rules and resolution as a trace, quantifiers and **negation tables with why true and why false**, translating English, the proof moves (direct, contradiction, induction with a frame per step, counterexample), well-ordering (new). 76 PYQs.

### 2 Sets, relations and functions
Set identities and counting (inclusion-exclusion), relations and their properties, **closures by Warshall as a matrix per step**, equivalence relations and classes, counting relations, functions (injective, surjective, bijective, composition, counting), countable and uncountable, pigeonhole. 101 PYQs, the heaviest chapter.

### 3 Partial orders and lattices
Posets, **Hasse diagrams drawn from a relation**, chains, antichains, maximal and minimal, lub and glb, lattice tests, distributive and complemented lattices, Boolean algebra link to Digital Logic. 19 PYQs.

### 4 Algebraic structures, groups and number theory
Closure, associativity, identity, inverse, semigroup, monoid, group, **group tables and Cayley, subgroups and Lagrange**, cyclic groups, **Burnside (new)**, divisibility, gcd by Euclid frame by frame, modular arithmetic, inverses, Chinese remainder theorem, Fermat and Euler, polynomials. 44 PYQs.

### 5 Graph theory
Handshaking, degree sequences and **Havel-Hakimi step by step (new)**, special graphs, connectivity, Euler and Hamiltonian with **Dirac and Ore** worked, trees and counting, matching, colouring, planarity (Euler's formula, Kuratowski), isomorphism checks. 74 PYQs.

### 6 Combinatorics and recurrences
Rule of sum and product, permutations and combinations, binomial theorem, balls in bins, derangements, **generating functions expanded term by term**, pigeonhole, linear recurrences solved (characteristic roots, a frame per step), summation. 47 PYQs.

## 5. Build order
1. Chapter 2 (101 PYQs, Warshall frames). 2. Chapter 1 (76). 3. Chapter 5 (74, Havel-Hakimi). 4. Chapters 6, 4, 3. Frame sequences needed: about 24.

## 6. Open items
- Textbook pass pending; a second source is needed for chapters 4 and 6 because the Unacademy notes skip them.
- Review first-pass tags; tag our own bank questions; verify every table and count by a script before writing.
