# Theory of Computation: review merge and plan v1

Reviews merged: ChatGPT (`reviews-received/chatgpt-review-theory-of-computation.md`) and Gemini (`reviews-received/gemini.md`). Both wrote a plan of one foundation chapter plus six, with very similar lessons, so the merge was easy where they agree and careful where they differ.

## 1. How good were they
Both are strong and specific. ChatGPT separated what is official from what is its own enrichment and refused to invent GATE frequencies. Gemini mapped missing topics to the exact PYQs that test them. Both found real defects in our question bank (below). Neither was taken as final: items only one of them listed were checked against the syllabus and our PYQs.

## 2. Critical decision: do not shrink the subject to the PYQs
The bank has 77 TOC questions in four coarse labels. A book built only from what the bank tags would drop things GATE can ask (and that a student needs to understand the tagged ones). Rule used: **every item either reviewer listed that belongs to the official four syllabus lines is kept**, tagged by priority, and each item records whether a PYQ in our bank tests it. Items outside the four official lines (complexity classes, deep context-sensitive theory, Chomsky-hierarchy depth) are **kept as short [BEYOND] notes**, not removed and not made full chapters.

## 3. Defects found in our question bank
| Question | Problem | Status |
|---|---|---|
| 2026_FN_Q52 | Grammar printed `S → abaaBAbba`; the official page says `S → abaABAbba` | **Fixed** (checked on the official page text) |
| 2023_FN_Q19 | Range printed `[A – Za – a]`; official is `[A–Za–z]` | **Fixed** (checked on the official page text) |
| 2020_FN_Q22 | All four options carry "official" in the bank | **Resolved by evidence (24 Nov):** a program tested all four printed expressions against "odd number of 1s" for every string up to length 8: **none is correct** (A and C and D wrongly reject `01`; B wrongly rejects `10`). Two reviewers and several third-party sources (GeeksforGeeks, Testbook, a GATE question bank) give the official result as **marks to all (MTA)**. The official IIT Delhi key PDF itself could not be fetched as text (the copy found is the question paper in another set order), so the MTA status rests on that evidence. **Action for the owner:** the grading key for this question must be MTA, not four correct options (the key is server-side, outside the repo). The lesson must show why each option fails. |
| 2021_AN_Q18 option D | Printed `{w x x w^R w^R}` is not context-free, yet it is marked correct; Gemini says the paper has `{w x x^R w^R}` (which is context-free, and consistent with the key) | **Fixed** (migration 0070 and the bank JSON: option D now reads `{w x x^R w^R}`, context-free, consistent with the key). Status checked again 3 Dec 2026 |
| All records | No official paper link, page or key status stored beside each question | Add a `source` field in the bank schema (planned) |
| Forge | 24 Forge TOC questions are counted but were not in the review file | Include them in the next review round |

## 4. The plan (chapters, lessons, tags)
Tags: [MUST] GATE-weighted or a prerequisite; [SHOULD] standard theory that supports questions; [LATER] enrichment. Hours are estimates. "Bank" = PYQs in our bank tagged to that family (coarse; chapter splits are by lesson tagging still to do).

**F0 · Symbols, strings, languages, proof language** [MUST] ~4 h. Alphabet, string, ε, length, concatenation, powers, reversal, Σ*, Σ+, language as a set; ε vs ∅ vs {ε}; quantifiers and who chooses what; direct proof, contradiction, induction, counterexample; countable vs uncountable (needed by 2019 style questions).

**1 · Regular expressions and finite automata** [MUST, High: bank 26 q, 40 marks] ~11 h
1.1 What a regular language is; 1.2 DFA from zero (tuple, extended δ, completeness, sink state); 1.3 NFA and ε-NFA (path acceptance, ε-closure); 1.4 NFA→DFA (subset construction, 2^n bound); 1.5 Regular expressions (precedence, identities, notation warning: union `+` vs positive closure), RE↔FA (Thompson, state elimination, Arden's lemma); 1.6 DFA minimisation (table filling, partition refinement); 1.7 Counting accepted strings by length (transition matrices); 1.8 Regular grammars (left/right linear), Mealy and Moore machines [SHOULD]. Diagrams: state diagrams as frames, subset-construction table, minimisation partition frames.

**2 · Regular languages: closure, decisions, pumping** [MUST, High; bank shares 25 q / 40 marks with chapter 4] ~8 h
2.1 Closure (union, intersection, complement, difference, concatenation, star, reversal, homomorphism); product construction; 2.2 Decision properties (membership, emptiness, finiteness, universality, equivalence, inclusion); 2.3 Pumping lemma with the **quantifier order printed in full** and the warning "necessary, not sufficient"; 2.4 Myhill–Nerode and state lower bounds [SHOULD]; pumping length need not be minimal.

**3 · Context-free grammars and pushdown automata** [MUST, Medium–High: bank 14 q, 22 marks] ~10 h
3.1 CFG tuple, derivations, sentential forms, leftmost/rightmost; 3.2 Parse trees and ambiguity (inherent ambiguity); 3.3 Reading a grammar as a language, count invariants (like 2026 Q52); 3.4 Simplification (ε, unit, useless) and CNF (a derivation of a w-length string takes 2n−1 steps), GNF [SHOULD], CYK [SHOULD]; 3.5 PDA (stack, ε moves, bottom marker, final-state vs empty-stack); 3.6 CFG↔PDA, DPDA vs NPDA, DCFL. LL(k) bridge to Compiler Design [LATER].

**4 · Context-free languages: closure, pumping, classes** [MUST, High; shared bucket with chapter 2] ~7 h
4.1 Closure (union, concatenation, star, reversal; **intersection with a regular language is CFL, intersection of two CFLs need not be**; complement and difference not closed; `aⁿbⁿcⁿ` as the counterexample); 4.2 CFL pumping lemma (five pieces, simultaneous pumping, how to defeat all splits); 4.3 Classifying regular / DCFL / CFL / recursive / RE with examples; 4.4 CFL decision facts (membership, emptiness, finiteness decidable; universality and equivalence undecidable). Chomsky hierarchy, context-sensitive languages and LBAs: short [BEYOND] note.

**5 · Turing machines and language classes** [MUST, Medium; bank shares 12 q / 19 marks with chapter 6] ~7 h
5.1 TM from zero, configurations, a move; 5.2 Accept / reject / loop, recogniser vs decider, recursive and RE; L and its complement both RE ⇔ L recursive; closure of recursive and RE classes; 5.3 Computable functions, graph languages, TM variants (multitape, nondeterministic) and enumerators [SHOULD]; co-RE and "neither" [SHOULD].

**6 · Decidability and undecidability** [MUST, Medium–High] ~8 h
6.1 Decidable problems for automata and grammars; 6.2 Halting problem and the diagonal argument; mapping reductions and **reduction direction**; 6.3 Rice's theorem (semantic vs syntactic properties) and its traps; bounded-step simulation is decidable; 6.4 Countability of machines vs uncountability of languages; PCP [SHOULD]; the decision map; 6.5 Mixed PYQ workshop.

**7 · Previous-year practice** [MUST] ~6 h. Every PYQ again, by pattern, MCQ / MSQ / NAT.

Out of the official lines, kept only as notes: P, NP, NP-completeness (belongs to Algorithms), Chomsky hierarchy depth, context-sensitive theory.

## 5. Other review points adopted
- Pumping lemma and Myhill–Nerode need their own proof templates, not one paragraph each.
- Every machine and grammar example is verified by a program run (automata simulators), like the C code.
- Do not assign the bank's combined bucket marks to single chapters until each of the 77 PYQs is tagged to a lesson (planned, same method as P&DS).
- Figure-dependent PYQs (14) keep their figure; the book states the key as a structured field (including "marks to all"), never as a tick beside an option.
- Statuses: "4 topics ready" in the app means a legacy draft exists, to be rewritten; it must not read as finished.

## 6. Next steps for this subject
1. Tag each of the 77 PYQs to a lesson (one chapter per question), as for P&DS.
2. Confirm 2021 AN Q18 (page image) and 2020 Q22 (official key), then fix the bank.
3. Build the automata labs (DFA/NFA, PDA, TM simulators) on the new figure engine.
4. Write the pilot lesson (1.2 DFA from zero) for you to read.


## 7. Second full pass (3 Dec 2026)
Both reviews were re-read line by line, the book (`toc-a` to `toc-f`, `toc-pyq-a` to `d`) was searched with about 50 loose patterns, and the 77 TOC PYQs were listed from the bank.

### 7.1 Reviewer statements checked
| Statement | Verdict |
|---|---|
| Both: 2026_FN_Q52 grammar has `abaaBAbba` | Fixed earlier (official CS1 paper agrees). |
| Both: 2023_FN_Q19 `[A – Za – a]` | Fixed earlier. |
| Gemini: 2021_AN_Q18 option D should be `wxx^Rw^R` | **Fixed** (migration 0070). The merge doc still said "open"; corrected in section 3. |
| Both: 2020_FN_Q22 is Marks To All | Settled in section 3. The grading key is server-side and owner-run; the lesson shows why each option fails. Both reviewers and the program agree. |
| ChatGPT: store the key as a structured field, not a tick beside an option | Valid; the bank already has `is_correct` flags, so MTA needs an explicit field (see 7.3 row 11). |
| ChatGPT: declare the regex notation, because `+` is union in one book and positive closure in another | Valid and cheap: 5 hits for the notation note; make it a boxed rule at the top of the regex lesson. |
| ChatGPT: separate "closed under intersection" from "closed under intersection with a regular language" | Already in the plan (section 4, chapter 4.1); confirmed. |
| ChatGPT and Gemini: P, NP stay out | Agreed. Algorithms owns them. |
| Gemini: "Mealy and Moore are missing" | True (0 hits). Not in the official four lines and not in the 77 PYQs. [SHOULD], short. |
| Gemini: "Ogden's lemma" | 0 hits. [BEYOND]; one paragraph at most. |
| Both: 14 PYQs lack figures | Stale; the images exist. |
| ChatGPT: 24 Forge questions missing from the input | Review-input artefact. |

### 7.2 Coverage confirmed (hits across `toc*.ts`)
Myhill-Nerode and distinguishability 30, Thompson 9, state elimination and Arden 7, countability and diagonal 31, prefix and suffix operations 27, homomorphism 9, inverse homomorphism 3, pumping 78, CYK 32, GNF 9, CNF 35, simplification 14, DPDA and DCFL 24, Chomsky hierarchy, CSL and LBA 31, enumerators 5, multitape and nondeterministic 11, Rice 33, reductions 29, PCP 11, co-RE 31, halting 30, bounded simulation 38, CFL decision properties 36, ambiguity 45, minimal DFA 38, modular DFAs 43. All present.

### 7.3 Verified gaps
| # | Gap | Evidence | Tag | Action |
|---|---|---|---|---|
| 1 | Dovetailing (parallel simulation) as a named idea | 0 hits; RE closure under union and the theorem "L and its complement RE implies recursive" both need it (2022_FN_Q23) | CORE | Add a short figure of alternating steps of M1 and M2 and say why running one to completion fails |
| 2 | Regular grammars: right-linear and left-linear, conversion to FA | 1 hit | GATE+ | Add a short lesson; the mixed-linearity trap (a grammar with both is not regular) |
| 3 | Mealy and Moore machines | 0 hits | SHOULD | One lesson with the n against n+1 output length rule and Moore-to-Mealy conversion; the official lines do not name it, but it sits under finite automata in every textbook |
| 4 | Foundations: pigeonhole, equivalence relations, induction, order of a language | 2, 1, 2, 1 hits | SHOULD | Fold into the F0 chapter as boxed rules with one example each; order of a language is a quick NAT pattern |
| 5 | Left recursion and left factoring (the parsing bridge) | 2 hits | SHOULD | One paragraph here, full treatment stays in Compiler Design |
| 6 | Computable functions and graph languages | 3 hits (2017_FN_Q52) | GATE+ | Add the "f computable iff its graph language is recursive" statement with a total-function caveat |
| 7 | Universal TM and encoding of machines | 3 hits | GATE+ | Add a boxed encoding example; needed before the diagonal argument |
| 8 | Ogden's lemma | 0 hits | BEYOND | One-paragraph note |
| 9 | Parikh's theorem | 1 hit | BEYOND | Keep as a note |
| 10 | Table-filling minimisation as a named procedure | 2 hits (partition refinement is covered by 38 minimal-DFA hits) | GATE+ | Add the triangular grid figure next to partition refinement |
| 11 | MTA as a structured key | 2020_FN_Q22 shows four `is_correct` flags | CORE | Owner decision: the bank needs an `mta` marker so the grader awards marks to all; until then keep the lesson banner |

### 7.4 PYQ coverage
All 77 TOC PYQs map to lessons. The open items are now 2020_FN_Q22 (grader side) and the MTA field only. 2021_AN_Q18 is closed.

### 7.5 Rejected
Full complexity classes stay out. A full Chomsky-hierarchy chapter stays at its present depth (31 hits).

## 9. Complete contents of the book as built (3 Dec 2026)

Generated from the live chapter files, not from memory: every chapter, then its sections in reading order, with the number of figures (of which step-by-step frame sequences), worked examples and check questions. Compare this list with the gap lists above: anything a review asked for that is not here is still to be written.

### 0. The Turing machine: definition, configurations and design  (`cs.toc.tm`)
- Figures 2 (frame sequences 0) · worked examples 4 · check questions 5
  (older block-style topic: no section list)

### 1. Variants of Turing machines and the Church–Turing thesis  (`cs.toc.tmvariants`)
- Figures 2 (frame sequences 0) · worked examples 3 · check questions 5
  (older block-style topic: no section list)

### 2. Decidable, recognisable and the classes of languages  (`cs.toc.recre`)
- Figures 2 (frame sequences 0) · worked examples 4 · check questions 5
  (older block-style topic: no section list)

### 3. The halting problem and diagonalisation  (`cs.toc.halting`)
- Figures 2 (frame sequences 0) · worked examples 6 · check questions 5
  (older block-style topic: no section list)

### 4. Reductions, Rice's theorem and other undecidable problems  (`cs.toc.reductions`)
- Figures 2 (frame sequences 0) · worked examples 6 · check questions 5
  (older block-style topic: no section list)

### 5. The decidability toolkit: automata and grammars  (`cs.toc.decsummary`)
- Figures 2 (frame sequences 0) · worked examples 7 · check questions 5
  (older block-style topic: no section list)

### 6. Closure properties and decision problems for context-free languages  (`cs.toc.cflclosure`)
- Figures 2 (frame sequences 0) · worked examples 6 · check questions 5
  (older block-style topic: no section list)

### 7. The pumping lemma for context-free languages  (`cs.toc.cfpump`)
- Figures 2 (frame sequences 0) · worked examples 7 · check questions 5
  (older block-style topic: no section list)

### 8. Which class is it? Regular, context-free or neither  (`cs.toc.cfclass`)
- Figures 2 (frame sequences 0) · worked examples 4 · check questions 5
  (older block-style topic: no section list)

### 9. Context-free grammars, derivations and ambiguity  (`cs.toc.cfg`)
- Figures 2 (frame sequences 0) · worked examples 13 · check questions 5
  (older block-style topic: no section list)

### 10. Simplifying grammars, normal forms and the CYK algorithm  (`cs.toc.cnf`)
- Figures 2 (frame sequences 0) · worked examples 4 · check questions 5
  (older block-style topic: no section list)

### 11. Pushdown automata and their equivalence with grammars  (`cs.toc.pda`)
- Figures 2 (frame sequences 0) · worked examples 6 · check questions 5
  (older block-style topic: no section list)

### 12. Closure properties and decision problems for regular languages  (`cs.toc.closure`)
- Figures 2 (frame sequences 0) · worked examples 13 · check questions 5
  (older block-style topic: no section list)

### 13. The pumping lemma for regular languages  (`cs.toc.pump`)
- Figures 2 (frame sequences 0) · worked examples 8 · check questions 5
  (older block-style topic: no section list)

### 14. Deciding whether a language is regular: a toolkit  (`cs.toc.classify`)
- Figures 2 (frame sequences 0) · worked examples 5 · check questions 5
  (older block-style topic: no section list)

### 15. Strings, languages and the deterministic finite automaton  (`cs.toc.dfa`)
- Figures 3 (frame sequences 0) · worked examples 10 · check questions 5
  (older block-style topic: no section list)

### 16. Non-determinism, ε-moves and the subset construction  (`cs.toc.nfa`)
- Figures 2 (frame sequences 0) · worked examples 9 · check questions 5
  (older block-style topic: no section list)

### 17. Regular expressions and Kleene's theorem  (`cs.toc.regex`)
- Figures 2 (frame sequences 0) · worked examples 10 · check questions 5
  (older block-style topic: no section list)

### 18. DFA minimisation and the Myhill–Nerode theorem  (`cs.toc.min`)
- Figures 2 (frame sequences 0) · worked examples 10 · check questions 5
  (older block-style topic: no section list)

**Totals: 19 chapters, 39 figures, 135 worked examples.**
