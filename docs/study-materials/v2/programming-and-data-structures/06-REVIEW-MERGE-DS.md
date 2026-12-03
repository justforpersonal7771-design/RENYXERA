# 06 · Review merge for Data Structures (plan v1 → v2)

Two replies: `gemini-ds.md` (G) and `chatgpt-GATE_C_AND_DATA_STRUCTURES_MASTER_REVIEW.md` (C, which also reviews the C plan and the production rules). The improved plan is `04-DATA-STRUCTURES.md` (**v2**).

## 1. How good were they?

| Reply | Verdict |
|---|---|
| **G (Gemini)** | Excellent again: 52 gaps with exact places, 43 diagrams, and a cross-document audit. Caught real factual errors in my plan. |
| **C (ChatGPT master review)** | Much better than its earlier replies: it actually read the five files, separates syllabus-core from extensions, and corrects over-broad statements (including some in the earlier ChatGPT review and in my own C plan). It also says clearly what was *not* checkable (the PYQ bank, the diagram engine). Its "do not claim frequencies" rule is adopted. |

## 2. Errors in plan v1 that they exposed

1. **Hashing formulas were mixed.** I listed `1/(1−α)` and `(1/α) ln 1/(1−α)` next to chaining. Those are **open addressing** only; chaining is `1 + α` and `1 + α/2`. Fixed in D12.
2. **"A tail pointer makes the end fast" was incomplete.** It makes *insert* at the end O(1); *delete* at the end of a singly list is still O(n). Fixed in D3.
3. **No maths was taught** (Big-O, logs, sums, recurrences, expected value) although the C book never taught it and D0 used it. New chapter D1.
4. **Order errors:** recursive list reversal before recursion (moved to D6); stack using queues before queues (moved to D5); priority queue via heaps before heaps (idea in D5, heap in D10); amortised doubling in the first arrays lesson (now taught after D1, with a picture).
5. **Missing GATE traps**, now added: the `Node *head` vs `Node **head` trap; `p && p->next`; delete-by-pointer fails on the last node; prefix evaluation operand order and associativity flip; the `c … a … b` forbidden stack pattern; the three circular-queue conventions and the count formula; k-ary tree leaf formula; edge-based vs node-based height; traversal-equality conditions, `2^k` pre+post trees, labelled vs unlabelled trees; successor vs predecessor deletion; valid search paths and permutation counting for a BST; AVL base cases and insert-vs-delete rotation counts; B-tree "order" meanings and B+ block-size sums; heap positions (2nd and 3rd smallest), heap counting, repeated-insert vs build-heap arrays; quadratic probing failure and the double-hashing rules; tombstone trace; hashing probability questions; in-degree cost in a list; the four DFS edge types and three-state cycle detection; union-find array form.
6. **Stubs.** D10, D13, D14, D15 were two-line placeholders and most chapters had lost "beginner must see", "traces" and "code". All filled.
7. **D8 was too dense** (AVL, red-black, 2-3, B, B+, splay in one). Split: D9 AVL; D11 multi-way trees.
8. **Counting contradiction** (31 per sub-topic): same fix as C: 20 per lesson, defined units.

## 3. Scope decisions from the ChatGPT review (accepted)

| Item | Decision | Reason |
|---|---|---|
| AVL | [SHOULD], labelled as beyond the named syllabus line | Not named in Section 4; frequency unknown. |
| B and B+ | [LATER]; a short bridge here, full teaching in DBMS | The official syllabus lists indexing under databases. |
| Red-black, splay, 2-3 | One paragraph, [BEYOND] | Not named. |
| Tries, Fenwick, segment, k-d trees | Tries only, [LATER]; the rest dropped | Not named; scares a 100-day student. |
| Hashing | Taught fully here, one owner; Algorithms links | Named under Algorithms; avoid two chapters with different formulas. |
| Union-find | [LATER], cross-linked to graph algorithms | Not named in Section 4. |
| Frequencies | Always "not sure" until the tagged PYQ bank is counted | No audited data exists yet. |

## 4. Points about the C plan from the same reviews (applied to `03` v2.1 and `01`)

- **Machine assumptions**: v2 said "assume 32-bit unless stated". Now: use only what the question gives; otherwise separate what ISO C guarantees from what a common machine does; label addresses as illustrative. Applied in `03` and the master prompt.
- **Facts narrowed:** a C byte is `CHAR_BIT` bits; two's complement is the teaching model, not a guarantee; "stack / heap / .bss" is an implementation picture; indeterminate values for unassigned locals; `^` is XOR. Applied in `03`.
- **Conversion ladder** replaced by a two-step decision flow (promotions first, then the usual arithmetic conversions).
- **Other C facts to state precisely** (noted in the lesson briefs): pointer subtraction gives `ptrdiff_t` and is valid only in one array; relational vs equality pointer comparison have different rules; `sizeof` gives `size_t`; `calloc` gives all-bits-zero (not a promise about null pointers or float zero); union reading is nuanced (never claim "always undefined" or "always fine"); macro replacement is more than text pasting (teach the approximation, then the rules); `gets` removed in C11.
- **Master prompt:** practice ladder 20 per lesson with MCQ / MSQ / NAT tags; study-time and weight tags in the brief; machine-assumption rule replaced.

## 5. Rejected or deferred

- **One lesson = 3 to 6 sub-topics, about 35 to 40 topics per book** (G): accepted in spirit; my lesson count (about 75 for C, 55 for DS) is higher because the book is for a zero-level reader. I will merge lessons if the pilot shows they are too thin.
- **Diagram kinds** `BITS`, `HEAP`, `HASHTABLE`, `QUEUE_RING` (G): accepted (listed in `04` §2); added to the engine to-do list.
- **ChatGPT's 18 per lesson** (6+6+4+2): I chose 20; the difference is small. Say if you want 18.
- **Hard claims about GATE frequency**: none made.

## 6. Second full pass (3 Dec 2026): every line of both reviews, checked against the written book and the 42 DS PYQs

Read in full: Gemini DS (Parts 1, 3 with its 7 gap blocks, Part 4 with 43 diagrams, fact-doubt rows 13, 28, 30, 37, 39, 45) and the ChatGPT master review (3.4 audit table of 45 rows, scope table, diagram table 4.2, fact-doubt rows 102 to 168). Method: each claim grepped in `content/study/CS/pds-d*.ts`, `pds-ds.ts`, `pds-e.ts` (600 KB); every one of the 42 DS PYQs matched to a chapter.

### 6.1 PYQ coverage (42 questions, 2017 to 2026)
Heap index of the maximum and height of a heap of n keys; height of a full binary tree; BST built from a sequence, complete BST from 1 to 15, traversal conversions (pre to post, in plus post), leaf property of a BST; linked-list code reading (count nodes, join, remove common nodes, reverse, sorted insert); circular queue with two pointers; queue and stack operation sequences (including capacity-limited, two-stack and two-queue puzzles); stack augmented to return a maximum; meld cost of P/Q/R structures; AVL insertion of n squared keys; range reporting in a balanced BST; counting min-heaps; max-heap validity; priority-queue Extract-Max. **All matched to chapters. None uncovered.**

### 6.2 Reviewer claims already satisfied in the written book
Valid BST search-path interval rule, tombstone deletion, `Node **head` trap, tail pointer cost note, edge-based versus node-based height (118 mentions), "other books call it" naming warning, b-tree order definitions (35 mentions), open versus chaining probe formulas, Catalan counts, amortised doubling, dynamic-array resize, circular-queue conventions, build-heap versus repeated insert, heap counting recurrence, DFS edge types, union-find with path compression, AVL N(h) base cases and rotation counts, two stacks as a queue, sparse triplets, level order, BST deletion with successor and predecessor.

### 6.3 Verified gaps (zero or one hit): to add
| # | Gap | Source | Where to add | Tag |
|---|---|---|---|---|
| 1 | Traversal-equality theorems (Pre = In, Pre = Post, In = Post, Pre = reverse Post) and the count of trees sharing one pre plus post pair (2 to the k) | Gemini Part 3 item 2 | D6 | [GATE+] |
| 2 | Hashing probability: collision probability 1/m, expected collisions n(n-1)/2m, expected empty buckets, birthday product | Gemini Part 3 item 5 | D12 | [GATE+] |
| 3 | Double hashing validity (second hash never 0, coprime to table size) | Gemini Part 3 item 5; ChatGPT row 147 | D12 | [CORE] |
| 4 | Directed cycle detection with the three DFS states named (unvisited, on stack, done), and why undirected needs only the parent check | Gemini Part 3 item 6, diagram 41 | D13 | [CORE] |
| 5 | Prefix evaluation: first popped item is the **left** operand; reversing the input for infix to prefix flips associativity | Gemini Part 3 item 7, diagram 15 | D4 | [CORE] |
| 6 | Short-circuit guard `p && p->next` in list loops | Gemini Part 3 item 7 | D3 | [CORE] |
| 7 | Toeplitz matrix storage (index formula; only 2n-1 distinct values are stored) next to triangular and tridiagonal | Gemini Part 3 item 4 | D2 | [GATE+] |
| 8 | Stack built from queues (one line plus a picture), the only direction missing | Gemini diagram order fix 3 | D5 | [SHOULD] |
| 9 | Planar graph facts (v - e + f = 2, e <= 3v - 6) and bipartite maximum edges: owner is Discrete Mathematics; D13 should link to it, not repeat | Gemini Part 3 item 6 | cross-link | [BEYOND] here |
| 10 | Splay, Fenwick and segment trees: absent on purpose ([BEYOND], scope decision in section 3). Keep absent. | ChatGPT scope table | none | [BEYOND] |

### 6.4 Reviewer claims narrowed or rejected on this pass
- "Gap: D1 asymptotic prerequisite module": exists (the maths chapter before arrays); no change.
- "AVL only as an extension": AVL stays in as [SHOULD] because a GATE 2020 question asks the insertion cost of n squared keys into an AVL tree.
- B and B+ remain a bridge here, with full teaching in Databases.
- ChatGPT's frequency policy: counts may be stated only for our 42 DS PYQs.

## 9. Complete contents of the book as built (3 Dec 2026)

Generated from the live chapter files, not from memory: every chapter, then its sections in reading order, with the number of figures (of which step-by-step frame sequences), worked examples and check questions. Compare this list with the gap lists above: anything a review asked for that is not here is still to be written.

### 0. What a data structure is  (`cs.pds.ds.what0`)
- Figures 6 (frame sequences 2) · worked examples 3 · check questions 8
  1. Why we organise data
  2. The abstract data type: the buttons
  3. The data structure: the wiring
  4. Two ways to place data in memory
  5. Fixed size and growing
  6. Linear and non-linear structures
  7. The five operations
  8. Time and space
  9. How GATE asks it — What these questions are really testing; Where students lose marks
  10. Chapter summary

### 1. Counting and growth: the maths toolkit  (`cs.pds.ds.growth1`)
- Figures 8 (frame sequences 0) · worked examples 6 · check questions 8
  1. Counting steps
  2. Growth rates and Big-O
  3. Logarithms: halving until one
  4. Sums GATE needs
  5. Reading a recurrence from a call tree
  6. Amortised cost: the piggy bank
  7. Just enough probability
  8. Space, and auxiliary space
  9. How GATE asks it — What these questions are really testing; Where students lose marks
  10. Chapter summary

### 2. Recursion on data structures  (`cs.pds.ds.recursion6`)
- Figures 4 (frame sequences 0) · worked examples 4 · check questions 8
  1. The shape of a recursive function
  2. Recursion on a tree
  3. Reading a recursion from its call tree
  4. What recursion costs
  5. How GATE asks it — What these questions are really testing; Where students lose marks
  6. Chapter summary

### 3. Arrays: the block of boxes  (`cs.pds.ds.arrays2`)
- Figures 5 (frame sequences 2) · worked examples 7 · check questions 8
  1. What an array is
  2. What each operation costs
  3. Finding the address of an element
  4. Two-dimensional arrays: rows first or columns first
  5. Special matrices stored compactly
  6. Binary search: using the order
  7. Arrays that grow
  8. How GATE asks it — What these questions are really testing; Where students lose marks
  9. Chapter summary

### 4. Stacks: last in, first out  (`cs.pds.ds.stacks4`)
- Figures 8 (frame sequences 2) · worked examples 8 · check questions 8
  1. The stack and its operations
  2. Stack in an array
  3. Matching brackets
  4. Postfix expressions
  5. Which orders can a stack produce?
  6. A stack that knows its minimum
  7. The stack inside your program
  8. How GATE asks it — What these questions are really testing; Where students lose marks
  9. More real GATE questions, each explained — GATE 2021 (forenoon), Q43: a stack and a queue trace; GATE 2024 (afternoon), Q65: sorting out an output with two stacks
  10. Chapter summary

### 5. Queues: first in, first out  (`cs.pds.ds.queues5`)
- Figures 4 (frame sequences 1) · worked examples 5 · check questions 8
  1. The queue and its operations
  2. The circular queue
  3. A queue on a linked list
  4. Queues from stacks, and stacks from queues
  5. Tracing stack and queue operations together
  6. How GATE asks it — What these questions are really testing; Where students lose marks
  7. More real GATE questions, each explained — GATE 2017 (afternoon), Q20: a circular queue on a singly linked list
  8. Chapter summary

### 6. Linked lists: nodes and pointers  (`cs.pds.ds.lists3`)
- Figures 6 (frame sequences 3) · worked examples 9 · check questions 8
  1. A node, and a chain of nodes
  2. Walking and searching
  3. Inserting
  4. Deleting
  5. Reversing a list in place
  6. Doubly and circular lists
  7. Recursion on a list
  8. A doubly linked list with one pointer: the XOR link
  9. How GATE asks it — What these questions are really testing; Where students lose marks
  10. More real GATE questions, each explained — GATE 2017 (forenoon), Q35: join two lists by walking to the end of the first; GATE 2025 (forenoon), Q62: removing the nodes that also occur in another list; GATE 2020 (forenoon), Q15: keeping a linked list sorted
  11. Chapter summary

### 7. Trees and binary trees  (`cs.pds.ds.trees7`)
- Figures 6 (frame sequences 1) · worked examples 5 · check questions 8
  1. Trees and their words
  2. Binary trees and their shapes
  3. Representing a binary tree
  4. Visiting every node: traversals
  5. The Euler tour: one walk, three orders
  6. Rebuilding a tree from two traversals
  7. How GATE asks it — What these questions are really testing; Where students lose marks
  8. Chapter summary

### 8. Binary search trees  (`cs.pds.ds.bst8`)
- Figures 6 (frame sequences 2) · worked examples 13 · check questions 8
  1. The BST property
  2. Search and insert
  3. Inorder traversal gives sorted order
  4. Deleting a key
  5. Height decides the cost
  6. Building a BST from a traversal
  7. A BST stored in an array
  8. Counting binary search trees
  9. How GATE asks it — What these questions are really testing; Where students lose marks
  10. More real GATE questions, each explained — Five questions on what a BST fixes and what it does not; GATE 2020 (forenoon), Q20: post-order from a pre-order
  11. Chapter summary

### 9. AVL trees: staying balanced  (`cs.pds.ds.avl9`)
- Figures 7 (frame sequences 4) · worked examples 6 · check questions 8
  1. The balance condition
  2. How tall can an AVL tree be?
  3. Rotations
  4. Deleting from an AVL tree
  5. Cost of the operations
  6. Red-black trees: a looser balance
  7. How GATE asks it — What these questions are really testing; Where students lose marks
  8. More real GATE questions, each explained — GATE 2020 (forenoon), Q23: inserting n² elements into an AVL tree of n elements
  9. Chapter summary

### 10. Multi-way trees: B-trees and B+ trees  (`cs.pds.ds.btree11`)
- Figures 3 (frame sequences 1) · worked examples 6 · check questions 8
  1. Why many children per node
  2. The B-tree
  3. The B+ tree
  4. How big is a node: the block calculation
  5. Insertion and splitting
  6. A note on red-black trees
  7. How GATE asks it — What these questions are really testing; Where students lose marks
  8. Chapter summary

### 11. Binary heaps and priority queues  (`cs.pds.ds.heaps10`)
- Figures 8 (frame sequences 6) · worked examples 11 · check questions 8
  1. What a heap is
  2. Stored in an array
  3. Insert: sift up
  4. Delete the minimum: sift down
  5. Building a heap in Θ(n)
  6. Decrease-key, and deleting from the middle
  7. Priority queues, and counting heaps
  8. How GATE asks it — What these questions are really testing; Where students lose marks
  9. More real GATE questions, each explained — GATE 2024 (forenoon), Q42: the first three elements of a heapified array; Three questions about where the extreme elements sit; GATE 2024 (forenoon), Q54: where the maximum of a min-heap can be
  10. Chapter summary

### 12. Graphs: representation and traversal  (`cs.pds.ds.graphs13`)
- Figures 6 (frame sequences 2) · worked examples 6 · check questions 8
  1. What a graph is
  2. The adjacency matrix
  3. Adjacency lists
  4. Breadth-first search
  5. Depth-first search
  6. Components, cycles and trees
  7. How GATE asks it — What these questions are really testing; Where students lose marks
  8. Chapter summary

### 13. Extras: tries and disjoint sets  (`cs.pds.ds.extras14`)
- Figures 5 (frame sequences 3) · worked examples 4 · check questions 8
  1. The trie: a tree of letters
  2. Disjoint sets: groups that merge
  3. Where each is used
  4. Comparing with the structures you know
  5. How GATE asks it — What these questions would test; Where students lose marks
  6. Chapter summary

### 14. Hashing: a short bridge  (`cs.pds.ds.hashing12`)
- Figures 6 (frame sequences 3) · worked examples 5 · check questions 8
  1. The idea: a locker for every key
  2. Chaining
  3. Open addressing: linear probing
  4. Quadratic probing
  5. Double hashing
  6. How GATE asks it — What these questions are really testing; Where students lose marks
  7. More real GATE questions, each explained — GATE 2021 (forenoon), Q49: a dynamic hash table that splits on demand
  8. Chapter summary

### 15. Choosing the right structure  (`cs.pds.ds.choose15`)
- Figures 4 (frame sequences 0) · worked examples 4 · check questions 8
  1. One table to remember
  2. Matching a structure to a workload
  3. Melding two structures
  4. Worst case, average case, and balanced or not
  5. How GATE asks it — What these questions are really testing; Where students lose marks
  6. Chapter summary

### 16. Previous-year patterns and mixed practice  (`cs.pds.ds.patterns16`)
- Figures 4 (frame sequences 0) · worked examples 9 · check questions 8
  1. The five patterns
  2. Trace questions
  3. Count questions
  4. Cost questions
  5. Build and traverse questions
  6. Index arithmetic questions
  7. Twisted questions: two or three structures at once
  8. A method for any question
  9. How GATE asks it — What these questions are really testing; Where students lose marks
  10. Chapter summary

**Totals: 17 chapters, 96 figures, 111 worked examples.**
