# Concept inventory: Data Structures (for review)

Scope rule: only what GATE asks, or what a GATE-asked topic needs first. Each line shows the chapter that covers it ("ok") or the gap. Checked against the written chapters D0 to D16 on 2 Dec 2026.

| Area | Concepts GATE uses | State |
|---|---|---|
| Foundations (D0, D1) | what a structure is, abstract type versus implementation, counting steps, growth rates | ok |
| Arrays (D2) | row-major and column-major addresses, index formulae for triangular and sparse storage, insertion and deletion cost | ok |
| Linked lists (D3) | singly, doubly, circular, reversal, middle, cycle detection, merge, pointer tracing | ok; **gap: XOR (memory-efficient) doubly linked list** |
| Stacks (D4) | push and pop, balanced brackets, infix to postfix, postfix evaluation, stack permutations, two stacks in one array | ok |
| Queues (D5) | circular array queue (full and empty tests), deque, queue by two stacks, stack by two queues, priority queue idea | ok |
| Recursion on structures (D6) | recursive list and tree routines, call tree, output order, cost of the recursion | ok |
| Trees (D7) | terms, full, complete and perfect, node-count and height formulae, the four traversals, rebuilding a tree from two traversals, counting trees (Catalan), threaded trees, expression trees | ok; **gap: Euler-tour view of traversals, tree isomorphism not asked so skipped** |
| BST (D8) | search, insert, delete (three cases), successor and predecessor, traversals of BSTs, constructing from sequences, worst case | ok |
| AVL (D9) | rotations (LL, RR, LR, RL), insert and delete sequences, minimum nodes for a height, height bound | ok; red-black trees only named, **gap: red-black rules and the black-height bound (GATE has asked the height bound)** |
| Heaps (D10) | array layout, heapify, build-heap in linear time, insert, delete-min, heap sort, k-th largest, priority queue by heap | ok |
| B and B+ trees (D11) | order, minimum and maximum keys, height bound, insert and split, search cost | ok |
| Hashing (D12) | chaining, linear probing, double hashing, load factor, expected probes, deletion markers | ok; **gap: quadratic probing and its clustering, a short universal-hashing note** |
| Graphs (D13) | adjacency matrix and list, space and time costs, degree, BFS and DFS orders, connected components | ok |
| Disjoint sets and tries (D14) | union, find, path compression, union by rank, trie storage | ok; **gap: union by rank written out with its figure (only path compression is shown)** |
| Choosing a structure (D15) | cost table, the right structure for a stated workload | ok |
| Patterns and practice (D16) | 26 real questions grouped | ok |

## Proposed additions (small; each one is something GATE has asked or could)

1. **Red-black trees** in chapter 9: the five rules, black height, the bound height <= 2 log2(n+1), why it stays balanced, one insert with recolouring, and a comparison table with AVL. One figure, one worked example.
2. **Quadratic probing and clustering** in chapter 12: the probe sequence, primary versus secondary clustering, when it cannot find a free slot. A table figure.
3. **Union by rank** in chapter 14: the rule, the tree-height bound, how it combines with path compression (the inverse-Ackermann result in one sentence). Two-step figure.
4. **XOR linked list** in chapter 3: the one-pointer trick, traversal from either end, why it needs extra care. A bit-level figure.
5. **Euler-tour view** in chapter 7: one walk around the tree that gives pre-order, in-order and post-order by when each node is visited. A figure with the walk drawn on the tree.
6. **Twisted multi-concept questions**: for each chapter, three questions that join two or more ideas (for example a heap built from BST in-order keys, a hash table whose chain is a sorted list, an AVL tree built from a heap array). Added at the end of each chapter with full solutions.
7. **Diagram check**: count diagram and table figures per lesson and list the lessons with fewer than two real diagrams, then add the step-by-step figures. A small script for this is already in place in `scripts/gen-track.ts` (the Diagrams column).
8. **Cross-links** from each chapter to the C chapters it relies on (pointers, structures, recursion) and the Algorithms chapters that reuse it (heap sort, BFS and DFS, Dijkstra with a heap, MST with disjoint sets).

Say "add" or "skip" for any line. Lines 1 to 5 are small enough to add in one pass each; lines 6 to 8 are the larger deepening work.

## Review of 3 Dec 2026: all gaps closed

- Red-black trees (D9), quadratic probing (D12), union by rank (D14), XOR linked list (D3): written, with figures, earlier this stretch.
- Euler-tour view (D7): added with a three-numbers-per-node diagram.
- Twisted multi-concept questions: four worked examples in D16 (BST with heap, chaining with search cost, AVL with traversal, Kruskal with disjoint sets), each traced by hand.
- Diagrams: every chapter row now has 3 or more diagrams (D1, D2, D6, D11, D15, D16 raised in this pass).
- Cross-links: every chapter D0 to D16 carries a links block (prerequisites, later chapters, other subjects).
- Keys: 99 of 99 tagged DS and C questions re-derived by hand or read from the figure; the six figure-dependent ones were read from their pictures on 3 Dec 2026.
