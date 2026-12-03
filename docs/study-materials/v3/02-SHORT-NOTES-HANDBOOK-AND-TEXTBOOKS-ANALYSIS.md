# GFG short notes, GATE-O-Pedia and the textbooks: what they hold and what they tell us to build

Written 3 Dec 2026. Companion to `v2/reference-analysis/REFERENCE-MATERIAL-ANALYSIS.md` (Unacademy) and `01-PYQ-VOLUMES-TAXONOMY.md`.

## 0. Depth of this pass, and a rule about these sources

- **GFG Short Notes (12 PDFs, 346 pages): all text extracted, a heading outline built for each, five pages viewed.** I read the structure of every subject; I did not read every sentence.
- **GATE-O-Pedia (541 pages): all text extracted and a heading outline built.** The text layer loses special characters (powers, integrals and Greek letters turn into "?"), so formulas cannot be compared from the text; the headings are reliable.
- **Textbooks (13 PDFs): editions identified, tables of contents checked. Not read.** Details in section 3.
- **These three are other publishers' copyrighted material** (the GATE-O-Pedia front page says so in terms; GFG and Unacademy notes are also published works). We use them to decide what to cover and how to teach it. **Every sentence, figure and example in our books must be our own writing**, built from the textbook-level facts and checked by recomputation. Nothing here should be copied or paraphrased line by line.

## 1. GFG Short Notes ("GATE Pharre" series)

### What they are
A condensed revision series, 17 to 58 pages per subject, two-column pages with a banner at the top, heavy on tables and one-line rules. They are written to be read the night before, not to teach. Seen on the rendered pages:

- **Cross-cutting relationship tables** that a textbook spreads over chapters: the TOC decidability table (rows are questions such as "is w in L(G)", "L(G) = ∅", "L(G1) ∩ L(G2) = ∅", columns are REG, DCFL, CFL, CSL, REC, RE, with a tick or cross in each cell) and the table of mutual-exclusion algorithms against mutual exclusion, progress and bounded waiting (OS p18).
- **Inequality chains and "if this then that" results:** κ(G) ≤ λ(G) ≤ δ(G) ≤ 2e/n ≤ Δ(G) ≤ n − 1 (Discrete Maths p6); δ(G) ≥ n/2 gives Hamiltonian; sum of the minimum colouring number and the largest independent set (p6).
- **Lists of worked classifications** such as 26 decidable/undecidable problem statements, each with its verdict (TOC p15), and the Rice's theorem forms (L(M) has at least 10 strings, at most 10 strings, even number of states, a subset of Σ*).
- **Formula boxes with the conditions stated beside them** (K-ary tree, B-tree, address-bit splits, delay formulas), and "short tricks" boxes in Aptitude.
- A small number of **"Exam Focus"** notes (Compiler p7).

### Per subject: scope, and what the book adds to our plan

| Subject (pages) | Scope seen in the outline | New for our plan |
|---|---|---|
| Algorithms (21) | Four modules: analysis (asymptotic notations, nine loop-analysis patterns, master theorem and the subtract-and-conquer form, space against auxiliary space); divide and conquer (min/max, power, binary search, merge, quick, Strassen, long-integer multiplication with Karatsuba and Toom-Cook, and the "combine is optional" point); greedy (job sequencing, optimal merge pattern, fractional knapsack, MST, Dijkstra, Bellman-Ford); DP (LCS, 0/1 knapsack, TSP, matrix chain, subset sum, Floyd-Warshall, optimal BST, multistage graph); graphs and topological sort | loop-analysis patterns as a table; the subtract-and-conquer master theorem (0 hits in our books); Toom-Cook (0 hits); optimal merge pattern (0 hits) |
| Compiler Design (21) | Introduction; lexical analysis with how to count tokens; syntax analysis: left recursion elimination, left factoring, FIRST and FOLLOW, LL(1) table construction and checking, LR(0), SLR(1), CLR(1), LALR(1) with their conflicts, parser comparison and the set relationship between the grammar classes; SDT, S- and L-attributed SDD; intermediate code (postfix, 3AC with triples, quadruples, indirect triples, SSA, syntax tree, DAG); basic blocks, leaders and the control-flow graph | fills the parsing hole that the Unacademy Compiler notes leave; left factoring, leaders and indirect triples all have 0 hits in our books |
| Computer Networks (42) | Classful and classless addressing, VLSM, CIDR, supernetting rules, private addresses; error control (block coding, Hamming distance, parity, 2-D parity, CRC with polynomial notation and remainder steps, checksum, Hamming code); flow control with the four delays, link utilisation, throughput, stop-and-wait, sliding window, Go-Back-N and selective repeat with a comparison table; IPv4 header field by field with options; TCP and UDP headers | VLSM (0 hits); the Go-Back-N against selective-repeat comparison table; the field-by-field IPv4 header as a reference |
| Computer Organization (30) | Components and registers; endianness; instruction cycle; instruction formats and the four address types; the ten addressing modes; CISC against RISC; datapath (one, two, three bus); hardwired against microprogrammed control; horizontal and vertical microprogramming; Booth's algorithm (best and worst case, registers, example); cache (mapping, hardware, the three miss types, replacement, write policies, write allocate or not); memory organisation | none beyond the verified gaps (vertical microprogramming, thin) |
| Data Structures (17) | Arrays with sparse, lower and upper triangular and tridiagonal matrices; stack and queue (circular, deque, priority); trees (full, complete, perfect, balanced, K-ary), BST with the three delete cases, AVL balance factor and the minimum-nodes recurrence, traversals, heaps (min, max, applications); graphs (matrix, list, BFS, DFS); hashing (linear, quadratic, chaining, double) | a one-page tree-type table; separate chaining by that name |
| Databases (22) | Module 1 design: Armstrong's axioms (reflexivity, augmentation, transitivity, decomposition, union, pseudotransitivity), membership, equality of FD sets, F covers G, canonical cover procedure, decomposition properties, 1NF to BCNF; Module 2 ER to relational mapping with the participation cases; Module 3 relational algebra (division through the subtraction rewrite), SQL execution flow, nested and correlated queries; Module 4 indexing (primary, clustered, secondary, multilevel, B and B+ formulas, spanned and unspanned); Module 5 transactions (recovery, checkpoints, durability) | canonical cover and F-covers-G (0 hits for "canonical cover"); the algebra rewrite of division |
| Digital Logic (58) | Number systems and complements; every gate with its truth table and alternate symbol; Boolean laws including consensus and duality; adders and subtractors with K-map derivations; parallel and carry-look-ahead adders with worst-case delay; comparator; (later pages) multiplexers, flip-flops, counters | the large size (58 pages) says Digital Logic needs the most revision material of any subject |
| Discrete Maths (24) | Graph theory first (types, degree rules, special graphs, Euler and Hamiltonian, colouring with independent and dominating sets, planarity, Kuratowski, covering, matching), then propositional and predicate logic (five types of inference problem, quantifier negation, the box method), set theory, relations (the count of each relation type), posets, lattices (diamond and pentagon rule), functions, groups, combinatorics | line graph, dominating set and domination number (0 hits each), self-complementary graphs (0 hits); the five-types classification of logic problems |
| Engineering Maths (23) | Linear algebra (matrix types, determinants, adjoint and inverse, linear independence, rank, systems, LU decomposition, eigen values, diagonalisability, the four fundamental subspaces), probability and statistics in the GATE DA style (counting, axioms, conditional and Bayes, measures of dispersion, random variables, distributions), and calculus basics | LU decomposition, null space, row space and column space (all 0 hits), Bayes (0 hits) |
| General Aptitude (23) | Profit and loss, interest, ratio, speed-time-distance with short tricks, mensuration formulas for 2-D and 3-D shapes, probability, permutation and combination, mirroring, paper folding, assembling, blood relations, direction, inequalities, parts of speech | a formula-and-trick format for Quantitative |
| Operating Systems (46) | Threads and models, process states and counts per state, schedulers, the six scheduling times and eight algorithms including LRTF, HRRN and multilevel queue, synchronization with the three requirements and the four solution families (software, hardware, OS, language), semaphores (counting, binary, down and up), memory management, virtual memory, file systems, disk scheduling | the table of mutual-exclusion attempts against the three requirements; "number of processes in each state" counting |
| TOC (19) | Basics and Chomsky hierarchy; DFA, NFA, minimisation, conversion, Moore and Mealy, regex, reversal and complement, Arden, pumping lemma, Myhill-Nerode; CFL, ambiguity, normal forms, CFG to CNF, the membership algorithm (CYK), PDA with acceptance criteria, pumping lemma for CFL; Turing machines, CSL, RE and REC, variations, Church-Turing thesis, decidability and closure tables, countable and uncountable sets, UTM, Rice's theorem and its advanced form | the decidability and closure tables; "twisted examples" of regular and context-sensitive languages; advanced Rice's theorem |

## 2. GATE-O-Pedia (Physics Wallah, "GATE Wallah" handbook)

541 pages, twelve subjects: Engineering Mathematics 40 pages, Discrete Maths 40, Digital Logic 75, Computer Organization 56, Programming and Data Structures 41, Algorithms 34, TOC 39, Compiler Design 23, Operating System 44, Databases 46, Networks 37, General Aptitude 25. It is a theory handbook, not a question bank: numbered sections and subsections with short statements, tables and figures.

What its structure shows (from the heading outline):
- **Fine-grained numbering.** Discrete Maths has theorem headings (Theorem 1 to 7 in graph theory) and a separate numbered subsection for each of 20 or so poset and lattice notions (maximal, greatest, minimal, least, upper bound, lub, glb, join and meet semilattice, sublattice, types of lattices). Our books handle many of these inside one paragraph.
- **Topics the other sources skip or thin out:** Jacobian and change of variables (Calculus, 0 hits in ours); multisets and operations on them; homomorphism and the order of an element (Groups); extended binomial coefficients; the whole pipeline hazards ladder (data hazards, operand forwarding, handling hazards in software, instruction hazards, delayed branch, static and dynamic branch prediction, condition codes); memory organisation of a C program (code, initialised and uninitialised data, stack, heap, static); static against dynamic scoping; memory leakage.
- **Probability and Statistics at GATE DA depth** (Poisson and other distributions, joint probability, expectation and variance properties), the same slant as the GFG EM notes.
- **Limits:** text extraction garbles formulas, so for anything numerical use the printed pages or a textbook, not the extracted text.

## 3. Textbooks: editions and whether to replace them

You said I may download newer editions if the ones here are outdated. This table gives my view; I have **not downloaded anything**.

| Subject | Book in the folder | Edition | Current edition | Recommendation |
|---|---|---|---|---|
| Algorithms | Cormen, Leiserson, Rivest, Stein, *Introduction to Algorithms* | 3rd (2009) | 4th (2022) | 3rd is enough for GATE; the 4th adds material outside the syllabus |
| C | Kernighan and Ritchie, *The C Programming Language* | 2nd (1988) | still the reference | no change |
| Data Structures | Reema Thareja, *Data Structures Using C* | 2nd | 2nd | no change |
| Networks | Tanenbaum, *Computer Networks* | 4th (2003) | 5th (2010); 6th Global Edition (2021) | the 4th is old (no software-defined networking, modern Wi-Fi, cloud), but GATE tests the classical core in it (layers, DLL, IP, TCP, routing). Newer editions only add material outside the syllabus |
| Discrete Maths | Rosen, *Discrete Mathematics and Its Applications* | 7th (2012) | 8th (2018) | 7th is enough |
| Operating Systems | Silberschatz, Galvin, Gagne, *Operating System Concepts* | 10th | 10th | current |
| Compiler Design | Aho, Lam, Sethi, Ullman, *Compilers: Principles, Techniques, and Tools* | 2nd | 2nd | current |
| Databases | Silberschatz, Korth, Sudarshan, *Database System Concepts* | 4th (2001) | 7th (2019) | 4th covers every GATE topic (relational, SQL, normalisation, transactions, indexing); the newer ones add JSON and distributed databases outside the syllabus |
| Engineering Maths | a compiled Mathbook (title not verified) | not stated | n/a | fine as a problem source |
| Computer Organization, Digital Logic, TOC, Quantitative Aptitude | scans | unknown | n/a | need OCR before use; titles unverified |

My recommendation is to **work from what is in the folder**. The editions that are out of date (Networks 4th, DBMS 4th, CLRS 3rd, Rosen 7th) are out of date only in content the GATE syllabus does not include. I would not fetch newer copies from unofficial sources: these PDFs look like unofficial copies, and fetching more would add to the copyright exposure above without improving what we teach. If you want the latest editions as references, the clean routes are the publishers' sample chapters or a library or purchased copy; tell me if you want me to look for those.

## 4. What this means for the Short Notes feature (design inputs)

Not designed yet; the owner asked for analysis and strategy first, then research, then building. What the sources say a revision section must hold, so the design can start from the content:

1. **Tables that cut across chapters** are the strongest thing in GFG: decidability and closure tables (TOC), mutual-exclusion algorithms against the three requirements (OS), Go-Back-N against selective repeat (Networks), parser classes against conflicts (Compiler), CISC against RISC, B-tree against B+ tree, relation types and counts (Discrete). A "Compare" tab per subject.
2. **Formula and fact cards** with the condition stated beside each formula. A "Formulas" tab.
3. **Inequality chains and implications**, which students must remember as chains. A "Chains and rules" tab.
4. **Classified lists with the verdict:** the 26 decidability problems, the types of logic problems, the types of asymptotic loop patterns. A "Classify" tab where the student tries first and then reveals.
5. **Short tricks** (Aptitude) with the situation each applies to.
6. **A traps list** per chapter, taken from our own trap callouts, so the notes reuse what the chapters already hold.
7. **A last-day sheet** per subject: the top topics by PYQ count (from the Volumes taxonomy) with their one-line rules.
8. Entitlement: the notes ship with the book (the owner's decision); Free sees a small fixed sample plus a subscribe prompt (the "tease, don't block" rule).

## 5. Gaps found in this pass (verified by keyword probe of our chapters; 0 hits unless stated)

Algorithms: subtract-and-conquer master theorem, Toom-Cook, optimal merge pattern. Compiler: left factoring, leaders and basic blocks, indirect triples. Networks: VLSM. Databases: canonical cover, F covers G. Discrete: line graph, dominating set, self-complementary graphs. Engineering Maths: LU decomposition, null/row/column space, Bayes, Jacobian. COA: pipeline branch prediction and delayed branch have 1 and 2 hits (thin). OS: Dekker's algorithm as a name (we cover strict alternation). Data Structures: separate chaining by name (chaining is covered). These join the gap list in `00-BOOKS-V3-SPEC-AND-BUILD-PLAN.md` section 4.4.

## 6. What is still not done

- The deep Unacademy pass against the textbooks, subject by subject (the main remaining analysis task).
- Reading GFG and GATE-O-Pedia sentence by sentence; this pass is structure and sampling.
- OCR for the scanned notes and textbooks.
- Extraction of the questions in the PYQ Volumes.
