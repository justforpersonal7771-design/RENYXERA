# Compiler Design: review merge and plan v1

Source: Gemini only (`gemini.txt`; ChatGPT not available for this subject, by the owner's decision of 28 Nov 2026). Everything marked "verified" was recomputed by a program on 28 Nov 2026.

## 1. How good was it
Good and specific. It finds the two serious bank defects (both verified below), points out that there is no chapter on compiler phases and the symbol table (seven PYQs test the pipeline), and ties every diagram to a PYQ. Its weight tables match the bank. One loose figure: it says parsing plus SDT give "65 to 70%" of the marks; the bank gives 43 + 18 = 61 of 85 = **72%** (parsing alone is 51%).
**Bank numbers (verified):** 55 questions, 85 marks (5.7% of 1500), difficulty 13 Easy / 30 Medium / 12 Hard, types 35 MCQ / 8 MSQ / 12 NAT, 11 figure placeholders.

## 2. Data defects (verified)
| Question | Problem | Status |
|---|---|---|
| 2025_AN_Q40 | Printed grammar `S → Aa | bac | dc | bda, A → d`. An LR parser generator (SLR, LALR, canonical LR) written for this check shows the **printed** grammar is conflict-free in SLR(1) and LALR(1), so the correct option would be D, not the key C. With `bAc` (capital A) SLR(1) has 2 shift-reduce conflicts and LALR(1) has none: "LALR(1), not SLR(1)" = key C | **Confirmed**: change `bac` to `bAc` |
| 2026_AN_Q41 | `A → αA | ε` prints a Greek α. Treating it as the terminal a, the LR(0) table has **5** shift-reduce conflicts = key D | **Confirmed**: print `a` |
| 2026_AN_Q35 | Token definition prints `[A - Za - z]` with spaces; the string yields **13** tokens (x1, 23, mm, 78, y, 7, z, zz5, 14, A, 8, H, AaYcD) | Key correct; fix the spacing |
| 2020_FN_Q35 | Options A and C are both "I only" | Key D unaffected; fix option C |
| Other numbers re-solved | 2024_AN_Q64 = 9 items, 2022_FN_Q29 = 5, 2021_AN_Q46 = 8, 2019_FN_Q36 = 5, 2021_FN_Q11 = 6 DAG nodes, 2020_FN_Q21 = 7 reductions, 2025_FN_Q52 = 6 basic blocks, 2017_FN_Q54 = 2 registers | All keys correct |
| Figures (29 Nov update) | **The pictures exist in the app; all 11 keys checked against them.** 2026_FN_Q42 = D (g*k is available at B4, nothing is at B5), 2026_AN_Q45 = A (live variables by program), 2026_FN_Q53 = A, B, D, 2024_FN_Q38 = 45, 2024_AN_Q51 = A, 2024_AN_Q48 = A, 2021_FN_Q36 = A, 2019_FN_Q13 = 31 (FOLLOW(B) = {a, d}, indices 3 and 1), 2019_FN_Q57 = A, 2018_FN_Q48 = A. **One defect found:** 2023_FN_Q37 option D prints B2: {a, i, j}; recomputed and confirmed on published solutions it is B2: {a, j} (i is redefined in B4 before any use). The key D stands; the option text is fixed (migration 0068). Original list: 2026_FN_Q42, 2026_AN_Q45, 2026_FN_Q53, 2024_FN_Q38, 2024_AN_Q51, 2024_AN_Q48, 2023_FN_Q37, 2021_FN_Q36, 2019_FN_Q13, 2019_FN_Q57, 2018_FN_Q48 | **Done** |
| Other keys (MCQ, MSQ) | Gemini says CORRECT for every text-complete one; we did not re-solve them | Keep |

## 3. Syllabus check
Official line: *Lexical analysis, parsing, syntax-directed translation. Runtime environments. Intermediate code generation. Local optimisation, data flow analyses: constant propagation, liveness analysis, common sub expression elimination.* Gemini's eight chapters map to these lines. Chapter 0 (phases, symbol table, errors) is a Foundation bridge. SSA, backpatching and triples are asked but not named: [LEGACY-ASKED].

## 4. The plan
**0 · Compiler architecture, symbol table, errors** [Foundation]. **1 · Lexical analysis** [Low-Medium, maximal munch]. **2 · Top-down parsing, LL(1)** [Very High]. **3 · Bottom-up parsing: LR(0), SLR, LALR, CLR** [Very High, the main 2-mark source]. **4 · Syntax-directed translation** [High]. **5 · Runtime environments** [Low, activation records]. **6 · Intermediate code** [Medium]. **7 · Local optimisation: basic blocks, DAG, Ershov numbering** [Medium-High]. **8 · Data-flow analysis** [Medium, rising in 2026]. **9 · Previous-year practice**.
Weights (bank): lexical + parsing 30 q / 43 marks, SDT + runtime 11 / 18, intermediate code + local optimisation 9 / 15, data flow 5 / 9.

## 5. Next steps
Correct 2025_AN_Q40 and 2026_AN_Q41 now; tag the 55 PYQs to lessons; build the LR item-set generator used here as the figure engine for parsing tables.


## 6. Second full pass (3 Dec 2026)
The Gemini review was re-read line by line. The first pass settled the two serious defects and every figure key by program. This pass re-solved **every text-complete MCQ, MSQ and NAT key by hand** (the first pass had kept them on trust) and counted which official-syllabus items the PYQs touch at all. No Compiler book exists yet in `content/study/`.

### 6.1 Reviewer statements checked
| Statement | Verdict |
|---|---|
| "2025_AN_Q40 prints `bac`, making key C false" | Confirmed earlier; the bank now prints `bAc`. SLR(1) then has shift-reduce conflicts and LALR(1) does not: key C correct. Closed. |
| "2026_AN_Q41 prints Greek alpha" | Now prints `a` in the bank. Closed. |
| "11 PYQs are missing figures" | The pictures exist in the app (first pass). Closed. |
| "Lexical + parsing = 30 questions, 43 marks, 51%" | Matches the bank. |
| "Dominators and Chapter 0 are [SHOULD]/Foundation" | Agreed. No PYQ names dominators. |
| "2026_AN_Q35 token definition spacing" | **Still prints `[A - Za - z]` with spaces**; key 13 correct; text fix goes in the next bank-correction migration (0073), not yet written. |
| "Input buffering, garbage collection are [LATER]" | Agreed: neither is in any PYQ; garbage collection is not in the official line either. |

### 6.2 Keys re-solved in this pass
All of the following were done by hand and agree with the bank.
- **Phases, errors, symbol table:** 2026_FN_Q27 (unterminated string is lexical, `int *` from a string literal is semantic) key C; 2025_FN_Q12 key C; 2024_AN_Q17 key B; 2023_FN_Q11 key B; 2021_AN_Q38 key C; 2021_AN_Q22 key D; 2020_FN_Q35 key D; 2018_FN_Q18 key B; 2017_AN_Q30 key C.
- **Parsing theory:** 2026_FN_Q28 key C only (LL(1) needs no left recursion and no common prefix); 2025_FN_Q46 keys A, D; 2025_AN_Q51 keys C, D (G2 is still ambiguous: the string `if b then if b then c else if b then c else c` has two parses, because `else` is followed by S, not M); 2024_FN_Q32 keys A, D; 2022_FN_Q13 key D; 2021_FN_Q56 key C; 2019_FN_Q19 key D; 2017_AN_Q35 key A; 2017_AN_Q46 key C.
- **FIRST and FOLLOW:** 2024_FN_Q61 key A (S -> Rf gives FIRST {c, f}; R -> cTR keeps FOLLOW(T) = {c, f, $}); 2017_FN_Q13 key C (FOLLOW(Q) = FIRST(R) minus epsilon plus FIRST(S) = {w, y}).
- **Lexer:** 2018_FN_Q47: T3 matches `bbaac` (5), then `abc` (3): T3 T3, key D.
- **SDT:** 2025_AN_Q22 key C; 2024_AN_Q27 keys B, D (both statements are the false ones: L-attributed always evaluates depth-first; LR(1) alone does not guarantee bottom-up L-attributed evaluation); 2020_FN_Q49 key B; 2021_FN_Q16 key B (ID always typed int, so bool cannot be checked); 2022_FN_Q65 = 20 x 2 x 2 = 80; 2023_FN_Q60 = 2 + 0.375 = 2.375.
- **Intermediate code and optimisation:** 2017_FN_Q16 key B; 2025_AN_Q21 key C; 2025_FN_Q13 key B; 2021_AN_Q33 key A; 2021_AN_Q43 = 303 additions and 2 dereferences, key D (3 for z, plus 100 x 3 in the loop); 2024_FN_Q51 = leaders at L1, L3, L4, L10, L11, L13, L15 gives 7 blocks, largest L4 to L9 = 6, key D; 2025_FN_Q52 = 6; 2017_FN_Q54 = 2 (Ershov).
Together with the program checks of 28 and 29 Nov, all 55 Compiler keys now hold. No new key defects.

### 6.3 Syllabus items the PYQs barely touch (by text search over the 55 questions)
| Official-line item | Hits | Consequence |
|---|---|---|
| Constant propagation (named) | 0 in text | Lesson must be written from the syllabus alone: lattice UNDEF < c < NAC, meet rule, worked CFG |
| Reaching definitions | 0 | Not named by the official line; keep as one worked example next to liveness and available expressions (all three are the same framework) |
| Available expressions / CSE (named) | 1 figure question (2026_FN_Q42), 1 CSE count (2021_AN_Q43) | Include the OUT = universal-set initialisation trap |
| Runtime environments (named) | 0 on activation records; 2 statements (heap or stack) | Short chapter, but it is a named line: activation record, control link against access link, static and dynamic scope, parameter passing |
| Peephole, strength reduction, loop-invariant code motion, dead code | 1 passing mention | Local optimisation is named: one lesson with each transformation shown on a four-line example |
| Handle, viable prefix | 0 in text | Needed for 2019_FN_Q19, 2020_FN_Q21: define both |

### 6.4 Verified gaps for the plan
| # | Gap | Tag | Anchor |
|---|---|---|---|
| 1 | Handle, viable prefix, and the shift-reduce stack trace | CORE | 2019_FN_Q19, 2020_FN_Q21 |
| 2 | Ambiguity test by finding two parses; why G2 of 2025_AN_Q51 stays ambiguous | CORE | 2025_AN_Q51 |
| 3 | The LL(1) conditions stated as three checks, and the "left-factored and not left-recursive" wording | CORE | 2026_FN_Q28, 2024_AN_Q51 |
| 4 | Nullable cascade in FIRST and FOLLOW, written as a fixed-point table | CORE | 2017_FN_Q13, 2024_FN_Q61, 2019_FN_Q13 |
| 5 | Parser-power ladder with the exact claims (LALR never adds shift-reduce conflicts; LR(0), SLR and LALR share the state count) | CORE | 2022_FN_Q13, 2017_AN_Q35, 2025_AN_Q40 |
| 6 | Precedence and associativity read off a grammar's shape (deeper is higher; left recursion is left-associative) | CORE | 2018_FN_Q48, 2022_FN_Q65, 2017_AN_Q46 |
| 7 | L-attributed rule checker (parent, left sibling only) and bottom-up evaluation with marker nonterminals | CORE | 2020_FN_Q49, 2025_AN_Q22, 2024_AN_Q27 |
| 8 | Type-check SDT: what a rule that always sets type int can and cannot check | GATE+ | 2021_FN_Q16 |
| 9 | Activation record, access link against control link, static against dynamic scope, parameter passing | CORE (named line) | none in bank; syllabus |
| 10 | Constant propagation lattice and meet; worked CFG | CORE (named line) | none in bank; syllabus |
| 11 | Liveness, available expressions, reaching definitions as one framework (direction, meet, initial value) | CORE | 2026_FN_Q42, 2026_AN_Q45, 2023_FN_Q37 |
| 12 | Leaders rule with the three cases and the "line after a conditional" trap; block count and largest block | CORE | 2025_FN_Q52, 2024_FN_Q51 |
| 13 | Expression DAG and CSE operation counting inside loops | GATE+ | 2021_FN_Q11, 2021_AN_Q43 |
| 14 | Ershov numbering rules and when a spill is forced | GATE+ | 2017_FN_Q54 |
| 15 | Quadruples, triples, indirect triples; SSA and the phi function; backpatching lists | LEGACY-ASKED | 2024_AN_Q48, 2017_FN_Q16, 2025_AN_Q21 |
| 16 | Lexer: maximal munch and rule order; counting tokens in a string | CORE | 2026_AN_Q35, 2018_FN_Q47 |
| 17 | Operator-precedence parsing, CYK, dominators, register allocation by graph colouring, input buffering | BEYOND | one-line awareness (CYK is in 2021_FN_Q56 only as a bound) |

### 6.5 PYQ coverage
All 55 PYQs map to a lesson in section 4. The five named syllabus lines with the thinnest PYQ support (runtime environments, constant propagation, peephole optimisation, reaching definitions, loop optimisation) need lessons written from the syllabus and the Dragon book, with practice items written in the same style and marked as practice, never as PYQ.

### 6.6 Rejected
Full attribute-grammar theory, LR parser generators beyond the LR(0), SLR, LALR and CLR comparison, and code generation for real instruction sets: beyond the official line.
