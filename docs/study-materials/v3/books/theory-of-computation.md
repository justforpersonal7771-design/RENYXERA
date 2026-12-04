# Theory of Computation: v3 contents and upgrade list

Deep pass of 4 Dec 2026. Inputs: the v2 merge and plan (`v2/theory-of-computation/01-REVIEW-MERGE-AND-PLAN.md`, which already holds two reviews, 11 verified gaps and a bank-defect list), the GFG TOC short notes (19 pp, text read in full), the Unacademy TOC notes (243 pp, chapter and section headings and question stems read; page bodies not read), PYQ Volume 2 (279 questions, 20 topics), and our 19 chapters as built.

**Not used yet:** the TOC textbook in `NOTES/Textbooks` (535 pp) is a scan with no text layer, so textbook-depth items are marked "textbook pass pending (OCR)". Everything below comes from the syllabus, the notes and the PYQs.

## 1. Where we stand
- 19 chapters, 39 figures, **0 step-by-step frame sequences**, all in the older block format (no section list), 5 check questions per chapter averaging 59 characters. The standard asks for many frame sequences and GATE-length exercises (spec section 3).
- Missing named items from the v2 pass: dovetailing, Mealy and Moore machines, regular (right and left linear) grammars to FA, universal TM and machine encoding, table-filling minimisation, computable functions, the foundations chapter (pigeonhole, equivalence relations, induction).
- Bank defects fixed already (2026 FN Q52, 2023 FN Q19, 2021 AN Q18 option D). **Open:** 2020 FN Q22 is Marks To All and needs an explicit marker in the bank (owner decision).

## 2. What the notes do, and what to take from them

### Unacademy (observed from headings and question stems only)
- Six chapters: 2 Finite automata (2.1 acceptors, 2.2 DFA vs NFA, 2.3 ε-NFA, 2.4 **finite transducers**), 3 Regular expressions, 3.2 RE to FA by state elimination, 3.3 regular grammar, 3.4 regular languages with a **list of "regular or not" examples** (a^m b^n with m<n and similar), 4 CFG, ambiguity, PDA, closure, 4.3 CSL, 5 Turing machines, recursive and RE, countability, 6 decidability and reductions.
- It teaches by exhaustive worked sets: dozens of "design the DFA for ..." families (begins with, ends with 00, divisible by k) on pages 21 to 58, then many pages of NFA conversions. **Move to copy:** classify every DFA design by one rule (what the state remembers), then drill the family.
- A "regular or not" catalogue (a^m b^n with each condition) gives the shortcut GATE rewards; we take the catalogue as a table with the reason for each row.
- Finite transducers appear here (Mealy and Moore), so that gap is real: GATE can ask output-length and equivalence questions.

### GFG short notes (read in full)
- Compact, useful as the summary and facts box: closure properties, decidability table, minimum pumping length with its properties (p12), Rice's theorem and the non-monotonic property (p17), the UTM encoding (p16), a decidable "TM has at least 481 states / takes more than 481 steps" example list (p15).
- We use it for T10 (summary box) and to check we did not miss a fact.

### What both leave thin
- Constructions are shown as the result, not as frames: subset construction row by row, state elimination one state at a time, table-filling round by round, CYK table cell by cell, a TM tape move by move, the diagonal table. Our books must show every one (gate T2 and T3).

## 3. Volume 2 topics mapped to v3 chapters (279 PYQs)

| v3 chapter | Volume topics and counts | PYQs |
|---|---|---|
| F0 Foundations | strings, languages, proofs, countable sets (countable and uncountable set 3 counted in ch 7) | 0 |
| 1 DFA and NFA | finite automata 41, non-determinism 6 | 47 |
| 2 Minimisation and transducers | minimal state automata 25 | 25 |
| 3 Regular expressions and grammars | regular expression 27, regular grammar 3 | 30 |
| 4 Regular languages: closure, pumping | regular language 32, closure property 8, pumping lemma 2 | 42 |
| 5 Grammars and PDA | context free grammar 1, ambiguous grammar 1, grammar 2, pushdown automata 15 | 19 |
| 6 Context-free languages and the class question | context free language 31, **identify class of language 30** (flagged "not found" in the taxonomy) | 61 |
| 7 Turing machines and language classes | Turing machine 4, recursive and RE 13, countable/uncountable 3 | 20 |
| 8 Decidability and reductions | decidability 28, reduction 2 | 30 |
| 9 (link only) P and NP | P, NP, NPC, NPH 5 | 5 |

Counts add to 279. The heaviest areas are "identify the class of this language" (30, plus context free language 31 which mixes closure, pumping and classes), finite automata (41) and regular language (32).

**The 30 "identify class" questions need their own chapter section** (taxonomy status NOT FOUND): given a language, decide regular, DCFL, CFL, recursive, RE or none; the method is a decision tree (can a finite memory do it? can one stack do it? two comparisons need a tape). It is the highest-value new section in this book.

### 3.1 Tagging done (4 Dec 2026)
All 279 questions are extracted from the volume's own text and tagged to one chapter each in `theory-of-computation-pyq-index.md`. First-pass counts by rule (topic name, then keywords): ch1 38, ch2 31, ch3 37, ch4 30, ch5 33, ch6 50, ch7 25, ch8 30, ch9 5 (total 279). They differ from the topic-level estimate above because the mixed topics (finite automata, regular language, closure, context free language) were split by what each question asks. The tags are reviewed when each chapter's exercise is written.

## 4. The v3 chapter list
Keep the 19 existing chapters' content as raw material, but regroup them into the sequence below and rebuild each to the standard in `00-BOOKS-V3-SPEC-AND-BUILD-PLAN.md`. Writing per T15: plain words first, then the step trace.

### F0 Foundations (new)
Alphabet, string, ε, length, concatenation, power, reversal, Σ*, language as a set (ε, ∅ and {ε} differ), quantifiers and who picks what, the four proof moves (direct, contradiction, induction, counterexample), pigeonhole, equivalence relations, countable and uncountable. Boxed rules with one example each, and the regex notation warning (`+` as union versus positive closure). Link: Discrete Maths (relations, proofs, countability).

### 1 DFA and NFA (rebuild from `cs.toc.dfa`, `cs.toc.nfa`)
DFA from zero (tuple, δ extended, sink state), then the **design families**: begins with, ends with, contains, divisible by k, counts mod k, each with "what the state remembers" and a drawn machine. NFA and ε-NFA, ε-closure. Subset construction as a table filled row by row, one frame per new DFA state, with the 2^n bound and a case where it is reached. Counting: number of states, number of strings of length n accepted, number of DFAs. Link: Digital Logic (state machines).
Frames needed: subset construction (a 3-state NFA to DFA, 4 frames), ε-closure expansion, a string trace on a DFA.

### 2 Minimisation and transducers (rebuild `cs.toc.min`, add Mealy and Moore)
Equivalent states, partition refinement as rounds (frame per round), **table-filling grid**, Myhill-Nerode with distinguishing strings, state lower bounds, minimal DFA count questions (25 PYQs). Add Moore and Mealy machines: the n against n+1 output length rule, Moore to Mealy conversion, equivalence. Link: Digital Logic chapter 4 (state minimisation).
Frames needed: partition refinement (3 rounds), the triangular grid filled, Moore to Mealy.

### 3 Regular expressions and regular grammars (rebuild `cs.toc.regex`)
RE precedence and identities, RE to FA by Thompson (frame per operator), FA to RE by state elimination (one state removed per frame) and Arden's rule, right-linear and left-linear grammars to FA and back, the mixed-linearity trap, "write the RE for ..." families (27 PYQs). Link: Compiler Design (lexical analysis).

### 4 Regular languages: closure, decisions, pumping (merge `cs.toc.closure`, `cs.toc.pump`, `cs.toc.classify`)
Closure with the product construction (frame per cell of the product), homomorphism and inverse homomorphism, decision properties, pumping lemma with the **quantifier order printed in full** and "necessary, not sufficient", minimum pumping length (properties from GFG p12), a catalogue table of "regular or not" with the reason per row (a^m b^n by each condition), Myhill-Nerode as the sharper test.

### 5 Grammars and PDA (merge `cs.toc.cfg`, `cs.toc.cnf`, `cs.toc.pda`)
Derivations, parse trees, ambiguity, simplification (ε, unit, useless), CNF and GNF, **CYK as a table filled cell by cell**, PDA with stack frames for a run (one frame per move: state, input left, stack), final-state against empty-stack, CFG to PDA and back, DPDA against PDA. Link: Compiler Design (parsing).

### 6 Context-free languages and the class question (merge `cs.toc.cflclosure`, `cs.toc.cfpump`, `cs.toc.cfclass`)
CFL closure with the intersection-with-regular rule and the a^n b^n c^n counterexample, CFL pumping lemma (five pieces) with how to defeat every split, then the **class decision tree** for the 30 identify-the-class PYQs: finite memory, one stack, two comparisons, a tape; the table of standard languages and their class; the "regular, DCFL, CFL, recursive, RE" ladder, CSL and LBA at the depth GATE asks. Combination items: closure and class together.

### 7 Turing machines and language classes (merge `cs.toc.tm`, `cs.toc.tmvariants`, `cs.toc.recre`)
TM from zero, configurations, **tape frames** for a run (one frame per move), design families (a^n b^n, copy, increment), variants and the Church-Turing thesis, accept, reject, loop; recogniser against decider, recursive and RE, closure of each class, **dovetailing as a figure of alternating steps**, "L and its complement RE implies recursive", computable functions and graph languages, universal TM and the encoding of machines, countability of machines against languages.

### 8 Decidability and reductions (merge `cs.toc.halting`, `cs.toc.reductions`, `cs.toc.decsummary`)
The halting problem and the **diagonal table drawn cell by cell**, reductions with the direction rule, Rice's theorem with the monotone and non-monotone checks (GFG p17), the decidability table for automata and grammars, bounded-step simulation is decidable, PCP as a short note. Link: Algorithms (reductions in NP).

### 9 P and NP (link only)
Five PYQs sit in this volume; the full treatment lives in Algorithms. A one-page bridge here with the classes and the reduction picture, and a cross link.

### 10 Practice (replace the current mixed practice)
Per the exercise standard (spec section 3.1): the 279 Volume PYQs worked, by chapter above, three levels, with combination items (closure with class decision; minimisation with product construction; reductions with Rice's theorem; DFA with counting). Every machine and grammar example is verified by a program run (see `scripts/toc-*-check.ts`).

## 5. Build order inside this book
1. Chapter 6 (class question): highest PYQ weight and the biggest gap. 2. Chapters 1 and 2 (frames and the 72 PYQs). 3. Chapters 3 and 4. 4. Chapters 5 and 7 (PDA and TM frames). 5. Chapter 8. 6. F0, then chapter 9, then practice. Counts of frame sequences needed: about 30.

## 6. Open items for this book
- Textbook pass pending (OCR); Unacademy page bodies were not read, so its worked-example counts above are not measured.
- 2020 FN Q22 needs a Marks To All marker in the bank (owner decision).
- Review the first-pass chapter tags of the 279 Volume PYQs (done by rule; some questions have math in images). Tag our own 77 bank questions the same way.
