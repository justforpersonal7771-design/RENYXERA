# Algorithms: v3 contents and upgrade list

Deep pass of 4 Dec 2026. Inputs: the v2 merge and plan (`v2/algorithms/01-REVIEW-MERGE-AND-PLAN.md`, 11 chapters), the Unacademy Algorithms outline (92 pp; analysis in `REFERENCE-MATERIAL-ANALYSIS.md`; bodies not read), PYQ Volume 2 (308 questions, tagged in `algorithms-pyq-index.md`), our chapters as built.

**Not used yet:** an algorithms textbook pass (no OCR text); marked "textbook pass pending".

## 1. Where we stand
- 11 chapters, 0 frame sequences (Data Structures already has some). Sorting, graphs and dynamic programming need traces.
- Verified gaps (0 hits): **optimal binary search tree, multistage graph, randomised quicksort (spelled "randomised" only twice), amortised analysis, travelling salesman**. Job sequencing and subset sum are thin. **No NP-completeness** in our book or the notes.

## 2. What the Unacademy notes do, and what to take
- Strong: the four asymptotic cases and amortised analysis (p1), substitution, recursion tree and master theorem with all three cases (p4 to 9), maximum subarray and Strassen (p12 to 14), quicksort with the pivot discussion and the randomised version (p18 to 22), heapsort with traces (p23 to 27), Huffman, fractional knapsack, job sequencing (p35 to 39), Kruskal with Kirchhoff's theorem (p41 to 43), Prim, Dijkstra, Bellman-Ford, BFS and DFS with edge types and topological sort (p56 to 61), matrix chain, LCS, multistage graph (p72 to 74), TSP, 0/1 knapsack, subset sum, Floyd-Warshall, optimal BST (p81 to 83).
- **Thin (we supply):** the DP table filled cell by cell, a recursion tree drawn level by level, NP-completeness with a reduction chain.

## 3. Volume 2 topics mapped to v3 chapters (308 PYQs)

| v3 chapter | PYQs |
|---|---|
| 1 Asymptotics, recurrences and what a function computes | 126 |
| 2 Searching and sorting | 51 |
| 3 Hashing | 7 |
| 4 Design techniques: divide and conquer, greedy, dynamic programming | 39 |
| 5 Graph algorithms and spanning trees | 85 |

Chapter 1 is heavy because "identify the function" and recurrence questions are many; it will probably split into two chapters in the build (asymptotics and recurrences; what the code computes). Tags are by volume topic and are reviewed with each exercise.

## 4. The v3 chapter list
### 1 Asymptotics, recurrences and what a function computes
Big O, Omega, Theta, little o, amortised analysis (new), **master theorem with all three cases and the gaps**, substitution, **recursion tree drawn level by level**, loops and nested-loop counting, recursion tracing, space complexity, "what does this function return" with a trace on small input. 126 PYQs, the largest group.

### 2 Searching and sorting
Binary search with the invariant, insertion, selection, merge, quick (pivot choice, **randomised quicksort new**), heap (reuse the heap frames), counting and radix, lower bound for comparison sorts, inversions, selection in linear time, stability table. Frames: partition step, merge step, heapify.

### 3 Hashing
Open addressing, chaining and **insert-by-insert tables**, load factor, expected probes, uniform hashing. 7 PYQs; links to Data Structures.

### 4 Design techniques
Divide and conquer (maximum subarray, Strassen), greedy (Huffman, fractional knapsack, **job sequencing with a Gantt**, activity selection), dynamic programming (**table filled cell by cell** for matrix chain, LCS, 0/1 knapsack, subset sum, Floyd-Warshall, optimal BST, **multistage graph**, TSP), and when greedy fails.

### 5 Graph algorithms and spanning trees
BFS and DFS with **edge types and discovery and finish times as a table**, topological sort, strongly connected components, MST (Kruskal and Prim step by step, Kirchhoff count), shortest paths (Dijkstra frames, Bellman-Ford rounds, negative cycles), network flow link (also in Networks). 85 PYQs.

### 6 NP-completeness (new, short)
P, NP, NP-complete, NP-hard, the reduction chain (SAT, 3-SAT, clique, vertex cover, independent set, Hamiltonian cycle), what a polynomial reduction means. Link to Theory of Computation chapter 9.

## 5. Build order
1. Chapter 1 (126 PYQs). 2. Chapter 5 (85). 3. Chapter 2 (51). 4. Chapter 4 DP tables, 3, then the NP chapter. Frame sequences needed: about 30.

## 6. Open items
- Textbook pass pending; Unacademy bodies not read.
- Decide whether chapter 1 splits in two. Review first-pass tags; tag our own bank questions; verify every trace and DP table by a script.
