# Compiler Design: v3 contents (new book)

Deep pass of 4 Dec 2026. We have **no Compiler book yet**. Inputs: the v2 merge and plan (`v2/compiler-design/01-REVIEW-MERGE-AND-PLAN.md`: 55 bank questions, 17 verified gaps), the Unacademy Compiler notes (analysis in `REFERENCE-MATERIAL-ANALYSIS.md`), PYQ Volume 2 (210 questions, tagged in `compiler-design-pyq-index.md`).

**Not used yet:** the 1,035-page Compiler textbook (scan, needs OCR), GFG CD short notes, Made Easy workbook, PW PYQs. The Unacademy notes **have no FIRST/FOLLOW or LL(1) and no code-optimisation chapter**, so those need a second source.

## 1. Volume 2 topics mapped to v3 chapters (210 PYQs)

| v3 chapter | PYQs |
|---|---|
| 1 Phases, lexical analysis, assemblers, linkers and macros | 33 |
| 2 Grammars and parsing (LL, LR, operator precedence) | 95 |
| 3 Syntax-directed translation and intermediate code | 29 |
| 4 Run-time environment, scope and parameter passing | 36 |
| 5 Code optimisation and code generation | 17 |

Parsing and grammar alone are 86 of 210 (41%). The topic "Grammar" (45) is mostly FIRST, FOLLOW, LL(1) and ambiguity.

## 2. Chapter plan
Per T15: plain words, then the trace. Frames are one per step.

### 1 Phases, lexical analysis, assemblers, linkers and macros
The pipeline and the symbol table, passes, bootstrapping (Unacademy p7), **maximal munch and rule order with a token count worked on a string** (gap 16), input buffering, transition diagrams for identifiers and relational operators, two-pass assembler, linker and loader, macros. Frames: a string split into tokens, a transition diagram run.

### 2 Grammars and parsing
Ambiguity by finding two parses (gap 2), **FIRST and FOLLOW as a fixed-point table with the nullable cascade** (gap 4), **LL(1) as three checks** (gap 3), left recursion and left factoring, recursive descent, **handle, viable prefix and the shift-reduce stack trace** (gap 1), LR(0) item sets built state by state, SLR, LALR and CLR with the **power ladder and exact claims** (gap 5), operator-precedence parsing (awareness), precedence and associativity read from the grammar's shape (gap 6). Frames: item-set construction, a shift-reduce run, a table fill. The chapter with 95 PYQs; write first.

### 3 Syntax-directed translation and intermediate code
Synthesised against inherited attributes, **L-attributed checker** and bottom-up evaluation with marker nonterminals (gap 7), the type-check SDT (gap 8), dependency graphs, three-address code, **quadruples, triples and indirect triples, SSA with phi, backpatching** (gap 15), expression DAG and common-subexpression counting (gap 13).

### 4 Run-time environment, scope and parameter passing
**Activation record, access link against control link, static against dynamic scope** (gap 9), activation tree, stack and heap allocation, call by value, reference, copy-restore and name with the same code run four ways, symbol-table implementations. 36 PYQs; each trace is a frame sequence.

### 5 Code optimisation and code generation
Basic blocks by **the leaders rule and its "line after a conditional" trap** (gap 12), control-flow graph, peephole, **liveness, available expressions and reaching definitions as one data-flow framework** (direction, meet, initial value; gap 11), **constant propagation lattice** (gap 10), loop optimisation, register allocation by graph colouring, **Ershov numbering** (gap 14), target code generation. Frames: a data-flow iteration table per round.

## 3. Build order
1. Chapter 2 (95). 2. Chapter 4 (36). 3. Chapter 1 (33). 4. Chapter 3 (29). 5. Chapter 5 (17, needs a second source). Frame sequences needed: about 26. Links: Theory of Computation chapters 3, 5 (regular and context-free grammars).

## 4. Open items
- Textbook OCR, GFG and workbook sources pending (needed for chapters 2 and 5).
- Review first-pass tags (the Volume "Grammar" topic mixes grammar classes and FIRST and FOLLOW).
- Five syllabus lines have little PYQ support (run-time environments, constant propagation, peephole, reaching definitions, loop optimisation); practice for them is written and marked as practice.
- Verify every table by a script run.
