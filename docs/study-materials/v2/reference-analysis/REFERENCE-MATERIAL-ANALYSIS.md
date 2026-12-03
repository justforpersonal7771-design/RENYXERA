# Reference material: what is in the folder, how the Unacademy notes teach, and what our books still lack

Folder analysed: `D:\0-UI\r2ma-stable\reference material` (3 Dec 2026). 2.6 GB, 299 PDFs plus 3 spreadsheets/JSON/Python helpers. Two parts: `NOTES` (64 files) and `PYQs` (246 files).

## 0. How deep this analysis went (read this first)

- **Unacademy notes (12 PDFs, about 2,500 pages): all text extracted.** I built a heading outline of every PDF (saved in `unacademy-outlines/`), counted worked examples, solutions, notes, PYQ tags and figures per subject, looked at 12 rendered pages (one per subject) and read about 15 passages in full. I did **not** read all 2,500 pages line by line. Anything below about "how a concept is explained" comes from those pages and the structure counts, not from a full read.
- **Gap findings come from a keyword probe** of our chapter files for about 200 distinctive terms taken from the outlines. A term with 0 hits is a real gap; a term with 1 or 2 hits is thin. Terms that can be spelled two ways were re-checked in both spellings.
- **Not readable by text extraction (scans, 0 characters per page):** the 13 AIR 1 short notes (except C and Probability; DBMS and TOC give a few characters per page), the Made Easy workbooks (11 files, including English and Reasoning), and the textbooks for Computer Organization, Digital Logic, TOC, Quantitative Aptitude and C. I have not read their content. They need OCR or page-by-page viewing.
- **PYQs: inventoried only** (names, pages, formats). I did not extract questions in this round.

## 1. Inventory

### NOTES (64 files)
| Set | Files | Nature | Readable as text |
|---|---|---|---|
| Unacademy Notes | 12 (Algo, COA, Compiler, CN, DBMS, DL, DM, Eng Maths, OS, Programming and DS, TOC, Aptitude) | full course notes, 78 to 397 pages each | yes |
| GFG Short Notes | 12 (Algo, CD, CN, COA, DS, DBMS, DL, DM, EM, Aptitude, OS, TOC) | 17 to 58 pages each, summary style, with bookmarks | yes |
| 2024 GATE AIR 1 Short Notes | 13 | 5 to 30 pages each, handwritten-style scans | mostly no |
| Made Easy Workbook 2023 | 11 | question workbooks, 30 to 62 pages | no (scans) |
| Textbooks | 13 | CLRS (Algorithms, 1,313 pp), Kernighan and Ritchie (C), Tanenbaum (Networks), Reema Thareja (Data Structures using C), Rosen 7th ed. (Discrete Maths), an OS book (1,278 pp), a Compiler book (1,035 pp), a DBMS book (916 pp) (the last three titles not checked), Engineering Mathematics, and scanned Computer Organization, Digital Logic, TOC, Quantitative Aptitude | about half |
| GATE-O-Pedia (CS and IT) | 1 (541 pp) | an all-subject handbook, Engineering Mathematics first | yes |
| Others | 2 | CS 2026 syllabus (2 pp), EduRev number-system formulas (24 pp) | yes |

### PYQs (246 files)
| Set | Files | Content |
|---|---|---|
| GATE PYQ YEAR WISE | 19 PDFs (2007 to 2023, with two sets for 2017 and 2021) | the papers |
| PYQs folder root | 30yearsPyqsCse (44 MB), 2025 FN and AN papers, solved sets for 2018 to 2025, and two spreadsheets | the spreadsheets tag each of 910 questions (2017 to 2026) with subject, topic, difficulty, type and a framing note, plus topic counts per year, subject weightage, top 50 priority topics, recent trends and dormant topics |
| Made Easy PYQs | 35 | 2017 to 2026 papers with solutions (16 PDFs), official key PDFs, `AllYearsAnswerKeys.json` mapping coaching option letters to official letters, a combined text report, and the Python scripts that built them |
| PW Topic Wise PYQs | 11 | topic-wise books: Algorithms, COA, Networks, Compiler, Database, DM, Programming and DS, TOC, Mathematics and Aptitude (644 pp), and the full CS book (606 pp) |
| Topic wise PYQs Volumes | 3 | Volume 1 to 3, 337 to 422 pp each |
| ACE PYQS | 10 | 6 to 96 pp each; Discrete Maths (79 pp) and Numerical Ability (96 pp) are the large ones |
| CS Subject DPPs | 10 | daily practice sets; Operating Systems 139 pp, TOC 86, Programming 81, DBMS 79 |
| RBR DPP | 145 | per-subject DPP question and solution PDFs (Calculus 21, CN 40 practice questions, DBMS 10, DL 10, OS 12 plus notes, PDS 34, TOC 5) and RBR Sir's 2021 handwritten notes (10) |

## 2. The Unacademy notes: structure and numbers

All 12 share a template: a coloured side bar naming the chapter, an orange rule at the top of each page, short bulleted theory, then coloured question boxes. Nine use that template; Discrete Maths, Engineering Maths and Aptitude are in a different two-column layout with "Solved Examples" sections.

| Subject | Pages | Chapters | Worked examples (Example/Sol) | "Note" boxes | PYQ tags | Figure captions | Layout |
|---|---|---|---|---|---|---|---|
| Algorithms | 92 | Asymptotics and recurrences; Divide and Conquer; Greedy; Graph algorithms; Dynamic Programming | 35 / 72 | 23 | 0 (PYQ boxes, untagged) | 7 | CLRS-style pseudocode and traces |
| COA | 247 | Basics of design; Instructions and CPU performance; ALU, datapath and control; Pipelining; Memory and cache; I/O, DMA and disks | 33 / 153 | 35 | 23 | 176 | numbered Q and Sol after each topic |
| Compiler Design | 128 | Introduction; Lexical analysis; Parsing; Syntax directed translation; Intermediate code; Run-time environment | 6 / 54 | 10 | 0 | 49 | flow diagrams, "Solved Examples" |
| Computer Networks | 193 | Basics; Physical; Data link; Network; Transport; Application | 13 / 87 | 83 | 18 | 62 | many "Rack Your Brain" and "Can you guess" prompts |
| DBMS | 231 | Introduction and ER; Normalization; SQL and algebra; Transactions and concurrency; File organization and indexing | 115 / 113 | 104 | 17 | 72 | "Grey Matter Alert", "Hey learners" |
| Digital Logic | 199 | Boolean algebra; Combinational; Sequential; Number systems | 39 / 92 | 46 | 9 | 148 | circuit figure on nearly every page |
| Discrete Maths | 78 | Logic and predicates; Set theory (relations, posets, lattices, functions); Graph theory | 52 / 117 | 65 | 0 | 44 | two columns, 10+ solved examples per topic |
| Engineering Maths | 178 | Linear Algebra; Calculus; Differential Equations; Complex Variables; Probability and Statistics; Numerical Methods; Transform Theory | 436 / 495 | 75 | 0 | 70 | two columns, worked example after nearly every formula |
| Operating Systems | 258 | OS basics; Process management; IPC and synchronization; Deadlock; Memory; File system and disk | 35 / 98 | 41 | 13 | 123 | traces with Gantt charts, 64-page memory section |
| Programming and DS | 275 | C language; Arrays; Stacks and queues; Linked lists; Trees; Hashing | 94 / 83 | 46 | 37 | 120 | code with traced output |
| TOC | 243 | Finite automata; Regular expressions and grammars; CFL and PDA; Turing machines; Decidability | 59 / 186 | 77 | 32 | 35 | automata diagrams, each solved example redrawn |
| Aptitude | 397 | Verbal (idioms to sentence rearrangement), Analytical, Quantitative | 137 / 94 | 9 | 0 | 19 | each answer carries an "Explanation" |

Full chapter-to-subheading outlines with page numbers are in `unacademy-outlines/`.

## 3. How the Unacademy notes teach (what to copy, in order of value)

These come from the rendered pages and the passages I read. Each has a page to look at.

1. **Question-driven teaching, not definition-first.** Prompts such as "Can you guess what that mechanism is? Sending ACK from the receiver" (CN p47), "Why twisted wires, why not normal wires?" (CN p3), "Can you guess whose efficiency is better, and why?" (CN p31), "Do you have any idea about the incorrect summary problem?" (DBMS p147). The reader gets the problem before the solution. Our chapters tend to state the idea first.
2. **"Rack Your Brain" boxes** (a pink box with three small questions after each idea, for example BCNF, DBMS p51; a NAT address-count question, CN p102). The question is placed right after the concept, so the student tests it at once. This matches our Check questions but our checks sit at the chapter end.
3. **Derivations, not formulas.** Amdahl's law is derived from "each instruction takes 1 ns" (COA p73). Carry look-ahead depth is generalised to Θ(log_k(n + 1) × T_AND) with the level-by-level argument (DL p71). Build-max-heap in Θ(n) is derived the same way in Algorithms p24 (the sum n/4 (1C) + n/8 (2C) + ... is bounded by a constant). Our books state results more often than they derive them.
4. **Every worked solution shows its steps in the same shape**: given, formula named, substitution, units. Example: pipeline time (COA p130): clock = max stage + buffer = 65 ns, ET = (k + n − 1) × T. Efficiency to stages (COA p131).
5. **A figure for each step of a process.** TOC redraws the DFA after each minimisation round with the state-partition line beside it (TOC p48 to 50). DL shows the AND-tree of the carry term level by level. Algorithms shows build-max-heap with the array after every swap (Algo p24 to 25). This is exactly the depth the owner asked for in the heap chapter.
6. **Counting questions as a topic** ("Number of 2-state DFAs accepting φ", TOC p45 to 46: case by number of final states, 16 + 4 = 20). Our TOC chapters have no counting-DFA section.
7. **Trace tables for algorithms** with a fixed template: queue contents, visited set, output so far (Stack & queues p125 to 131, infix to postfix with an operator stack and a postfix string side by side).
8. **Short chapter summaries and "Important formulae" boxes** at the end of a chapter (OS p226 lists EMAT for multilevel paging with TLB and segmentation).
9. **PYQs inline at the exact topic**, with the year tag and the solution immediately below, not in a separate bank.
10. **Layered examples in one topic.** DM closures (p34): definition, construct, then a worked case for each of reflexive, symmetric, transitive closure, with the matrix method M_R* = M_R ∨ M_R² ∨ ... ∨ M_Rⁿ and a Rack Your Brain on the same relation.

### Weaknesses of the same notes (so we do not copy them)
- Terse. Several chapters are bullet lists with the explanation left to the lecture; Compiler Design averages 606 characters per page and Digital Logic 567.
- Figures are images with no text, so the explanation sometimes lives only in the picture.
- The Compiler notes reach LR parser classes (p41) but the outline shows no first/follow or LL(1) section; Programming and DS has heaps only as a 4-page appendix inside Trees (p222 to 224) with the cost table and no sift-up or sift-down trace.
- Unacademy Engineering Maths covers Differential Equations, Complex Variables and Transform Theory (about 100 pages), which are not in the GATE CS syllabus. They fall under the rejected topics in BOOK-BASE-SPEC. The useful parts are Linear Algebra (p1 to 27), Calculus (p28 to 78), Probability and Statistics (p113 to 141) and Numerical Methods (p142 to 155).
- Typos and extraction damage ("Triee edge", "Havell-Hakimi", "Epislon") that show it was not proof-read.

## 4. Subject by subject: what the notes add, and what our book lacks

Gap status comes from the keyword probe against `content/study`. "0 hits" means the term appears nowhere in our chapter files.

### Theory of Computation (best coverage of all; closest to what the owner asked)
Strongest points: state-equivalence DFA minimisation drawn round by round (p47 to 58); NFA to DFA with transition tables (p59 to 64); epsilon-NFA conversion (p65 to 75); Moore and Mealy machines with both conversions (p76 to 86); Arden's method and state elimination (p100 to 111); 13 closure properties of regular languages (homomorphism, inverse homomorphism, right quotient, INIT, substitution, symmetric difference, p121 to 125); Myhill-Nerode (p130); CNF with CYK (p148 to 153) and GNF; DPDA against NPDA and closure of DCFL (p167 to 172); context-sensitive languages (p177 to 181); 15 Turing machine variants (p191 to 196); universal TM (p196 to 198); the Chomsky hierarchy table.
Our gaps: **0 hits** for "state equivalence" (DFA minimisation by partition rounds), "multitape" (we write "multi-tape", 12 hits, so covered), "linear bounded" (LBA), "right quotient", "dovetail", "epsilon closure" as a named step. Counting DFAs and "TM with only 3 states" style questions are not covered.

### Operating Systems
Strongest: a full section on the dispatcher and dispatch latency (p39), CPU and I/O burst prediction with SRTF worked on previous runs 8, 7, 4, 16 (p51 to 52), convoy effect (p47), copy-on-write and fork examples (p32 to 34), all software and hardware mutual-exclusion attempts in sequence, each shown failing (lock variable, strict alternation, Peterson, TSL, compare-and-swap, p83 to 92), priority inversion (p89), memory management in 64 pages (paging, TLB with cache, multilevel paging, EMAT formulas, segmentation, segmented paging against paged segmentation, p173 to 203), page replacement with Belady's anomaly and the reordering question (p213 to 220), file allocation including the UNIX inode with the 32-bit address calculation (p240 to 246), disk scheduling.
Our gaps: **0 hits**: "compare and swap", "lock variable". "dispatch latency" is thin (2). "test and set" is covered as "test-and-set" (14), inode as "inode" (64).

### Databases
Strongest: ER minimisation and "ER model into RDBMS design" (p20 to 28), specialization and generalization (p29 to 30), attribute closure with trivial and non-trivial F+ (p33 to 41), step-by-step checks for 2NF, 3NF, BCNF and 4NF (p47 to 51), lossless and dependency-preserving decomposition with worked tests (p53 to 62), SQL covered feature by feature including order of execution (p97), correlated nested queries (p88), relational calculus with the unsafe-expression discussion (p128 to 134), conflict and view serializability with test procedures, the whole recoverability ladder (irrecoverable, recoverable, cascadeless, strict, p168 to 171), 2PL variants (basic, strict, rigorous, conservative, p180 to 185), timestamp ordering with Thomas write rule (p188 to 192), graph-based protocols (p191).
Our gaps: **0 hits** for "graph-based" (protocols), "specializ" (ER specialization and generalization), "irrecoverable" (we cover "recoverable" 72 times, so only the named negative case is missing). "strict timestamp" is thin (2).

### Computer Networks
Strongest: why twisted pair twists, transmission media (p3 to 5), service against protocol (p12), a six-page comparison of OSI and TCP/IP, line coding including Manchester and differential Manchester (p25 to 26), the four delays (p46), stop-and-wait efficiency, Go-Back-N with the "why N + 1 sequence numbers" argument (p56 to 58), selective repeat window rules, Aloha throughput, CSMA variants, NAT with the private ranges table (p102), subnetting by CIDR (p91 to 97), fragmentation with MTU arithmetic (p120), TCP congestion with slow start and threshold worked per RTT (p171 to 173), socket concept.
Our gaps: **0 hits** for "manchester" (line coding), "leaky bucket" and "token bucket" (traffic shaping). "byte stuffing" is thin (2). Go-Back-N is covered (12 hits for "go-back", 14 for "gbn").

### Computer Organization
Strongest: Flynn's classification (p2), memory addressing and building a large RAM from small chips with the arrangement count (p10 to 24), big and little endian (p25 to 28), addressing modes with effective-address worked per mode (p41 to 66), expanding opcode (p67), Amdahl derivation (p73), CISC against RISC with register windows (p80 to 83), micro-programming (p93 to 103), pipelining with speed-up and efficiency (p126 to 160), cache (p162 to 211) and I/O with DMA cycle-stealing calculations (p212 to 245).
Our gaps: **0 hits** for "flynn", "expand opcode" (we may use "expanding opcode", which matched; the written form "expand-opcode" did not), "vliw", "horizontal microprogram" (the microprogram chapter covers the idea; the horizontal/vertical naming is absent).

### Digital Logic
Strongest: propagation delay and cascaded inverters (p5 to 6), floating inputs, implication and inhibition gates (p21), consensus and transposition theorems (p24 to 25), K-map with prime implicant chart and variable-entered maps (p37 to 51), switch representation of gates (p55 to 57), carry look-ahead with generalised depth (p68 to 70), encoders and priority encoders, decoders with enable, ROM address and word expansion (p84 to 91), MUX as a universal gate and logic function generator (p96 to 99), flip-flops with characteristic and excitation tables and state diagrams (p106+).
Our gaps: **0 hits** for "race around" (race-around in JK flip-flop) and "seven segment" (BCD to 7-segment decoder).

### Compiler Design (no book of ours yet; this is the only written source we hold)
Chapters and what they cover: phases and passes; bootstrapping (p7); lexical analyser design with transition diagrams for keywords, identifiers, constants, relational operators (p15 to 16); error classification (p18); LR parser classes (p41); SDT with synthesised and inherited attributes, syntax-tree construction, S-attributed against L-attributed, dependency graphs and evaluation order (p66 to 94); intermediate code: three-address code, quads/triples, DAG, SSA, backpatching, basic blocks and control-flow graph (p95 to 111); run-time environment: activation tree, control stack, scope and binding, access link against control link, static, stack and heap allocation, symbol-table implementations (p112 to 127).
Our content has **0 hits** for: bootstrapping, backpatching, SLR/LALR/LL(1) and first/follow, dependency graph, S/L-attributed, basic block, control-flow graph, peephole, live variable, common subexpression, constant propagation. "symbol table" and "dead code" have 2 hits each. The notes have a visible hole themselves: no first/follow or LL(1) and no code optimisation chapter, so the Compiler book needs a second source for those (GFG CD short notes, the 1,035-page Compiler textbook, the Made Easy Compiler workbook, PW Compiler PYQs).

### Algorithms
Strongest: the four asymptotic cases and amortized (p1), substitution, recursion-tree and master theorem with all three cases (p4 to 9), maximum subarray, Strassen (p12 to 14), quicksort with the pivot discussion and randomised version (p18 to 22), heapsort with traces (p23 to 27), Huffman, fractional knapsack, job sequencing (p35 to 39), Kruskal with Kirchhoff's theorem for counting spanning trees (p41 to 43), Prim, Dijkstra, Bellman-Ford, BFS/DFS with tree/back/cross edges and topological sort (p56 to 61), matrix chain, LCS, multistage graph forward and backward (p72 to 74), TSP, 0/1 knapsack, subset sum, Floyd-Warshall, optimal BST (p81 to 83).
Our gaps: **0 hits** for "optimal binary search", "multistage", "randomized quicksort" (we have "randomised", 2 hits), "amortized", "travelling salesman". Job sequencing and subset sum are thin (2 each). The book has no NP-completeness; the notes do not either.

### Programming and Data Structures
C part (p1 to 94): character set, storage classes, bitwise operators with lost and filled bits (p16 to 18), type conversion rules and promotion (p27 to 29), precedence table (p30), loops, goto, switch, functions and argument passing, recursion, pointers through 3-D arrays (p65 to 77), structures including self-referential (p82 to 94). Data structures (p95 to 275): arrays with sparse and triangular matrices (p113 to 114), stack applications with infix/prefix/postfix conversion and evaluation traces (p120 to 133), Tower of Hanoi on a stack (p133), queue variants and implementation by stack and by linked list (p137 to 158), linked list variants and operations, trees, hashing (p250+).
Probe result: this is the best-covered subject in our books. Only "prefix expression" evaluation has 0 hits.

### Discrete Mathematics
Strongest: propositional logic with the satisfiability and inference rules (p1 to 12), quantifier negation with "why true / why false" tables (p14 to 17), relations with closures worked with the matrix method (p26 to 34), posets, lattices, Hasse diagrams, complemented lattices (p32 to 38), functions, and a 30-page graph theory chapter (handshaking, Havel-Hakimi, special graphs, Euler, Hamiltonian, Dirac and Ore, planarity, p50+). The notes are 78 pages only: no combinatorics, counting, recurrences or group theory.
Our gaps: **0 hits** for "havel" (Havel-Hakimi), "well ordered" and "burnside". "handshaking" matched as "handshake" (53 hits, so covered). "dirac" is thin (2).

### Engineering Mathematics (Linear Algebra, Calculus, Probability: we have no book for these)
Linear Algebra p1 to 27: matrix classes, determinants (properties p6 to 8), adjoint and inverse, rank and echelon form, linear independence, basis and nullity, solving linear systems, eigen values and the Cayley-Hamilton theorem. Calculus p28 to 78: limits and indeterminate forms, continuity, mean value theorems (Rolle, Lagrange, Cauchy), maxima and minima (single and two variable, constrained), partial and total differentiation, Euler's theorem, integration (parts, partial fractions, definite, improper), Gamma and Beta functions, double and triple integrals with change of order, vectors, gradient, divergence, curl. Probability and Statistics p113 to 141 (29 pages) and Numerical Methods p142 to 155.
Our content has **0 hits** for essentially all of it: echelon, eigen, Gamma/Beta, improper integrals, Taylor, divergence, curl, Bayes, Chebyshev, bisection, Newton, Simpson, regression, correlation, central limit, random variable. This confirms that these subjects have no book. The Unacademy Eng Maths PDF, the Eng Maths textbook (428 pp), the AIR 1 Calculus, LA and Prob short notes and RBR's 21 Calculus DPP files are the sources to start from.

### Aptitude
Verbal (idioms, synonyms, antonyms, parts of speech, pronouns, tenses, subject-verb agreement, spotting errors, sentence improvement, rearrangement, analogies), Analytical (assumptions, conclusions, arguments, syllogisms, fact/inference/judgement, blood relations, coding, directions, Venn, clocks), Quantitative (P&C, probability, mensuration, trigonometry, data interpretation, number system, percentages, averages, ratio, mixtures). 397 pages, the answer explanation always given in the same form: statement, assumptions, answer, explanation (p103 to 111).

## 5. Priority list from this analysis

Ranked by how much they would improve the books the owner is asking us to deepen.

1. **Adopt the teaching moves** from section 3 in every chapter: a question before the idea; a "try this" prompt right after each idea; derive the formula once; one figure per step of every algorithm trace.
2. **Close the verified gaps** in books that already exist: TOC (state-equivalence minimisation, counting DFAs, LBA, right quotient, dovetailing), OS (compare-and-swap, lock variable, dispatch latency), DBMS (graph-based protocols, ER specialization/generalization, irrecoverable schedules), Networks (Manchester, leaky/token bucket, byte stuffing), COA (Flynn, VLIW, horizontal/vertical microprogram), DL (race-around, 7-segment), Algorithms (OBST, multistage graph, amortized analysis, TSP), DM (Havel-Hakimi, well-ordered sets, Burnside), PDS (prefix expression).
3. **Write the missing books** using these notes plus the other sources: Compiler Design (Unacademy gives structure; add first/follow, LL(1), LR table construction, optimisation from GFG and the textbook), Linear Algebra, Calculus, Probability and Statistics (Unacademy Eng Maths pages above).
4. **Process the unreadable sources**: OCR the AIR 1 short notes, the Made Easy workbooks and the scanned textbooks, then repeat the keyword probe against them.
5. **PYQs**: the two spreadsheets (910 questions tagged with subject, topic and difficulty, plus year-by-topic counts) can replace hand-built topic weightings; `AllYearsAnswerKeys.json` maps coaching option letters to official letters and can be used as an independent check on our answer keys.

## 6. What I have not done
- Read the other note sets (GFG, GATE-O-Pedia, textbooks) in depth. Only their size, layout, readability and subject are recorded.
- Extracted any PYQ question text from the 246 PYQ files.
- Compared the Unacademy worked examples with our own examples one by one. The probe checks topics, not example quality.
