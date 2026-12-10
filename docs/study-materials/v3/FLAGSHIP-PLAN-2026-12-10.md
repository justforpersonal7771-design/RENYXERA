# Flagship chapter plan (10 Dec 2026)

The owner's call: one highest-weight chapter per book first, at full depth, with frame sequences. Other chapters wait. After all flagships are done we go deeper, again highest weight first.

## Rule for every flagship

1. Every PYQ in the chapter (from the book's `*-pyq-index.md`) is worked and its answer checked by a script or by recomputation.
2. Every algorithm that changes state step by step gets a frame sequence (frames figure or trace).
3. Plain words first, then the deeper step (gate T15). No copied wording from other publishers.
4. Check: `npx tsc --noEmit -p .`, `npm run -s check:figures`, then a browser look at desktop and mobile, light and dark (temporary `/figtest` route).
5. One commit per chapter. No push until the owner says so.

## Flagship per book

| # | Book | Flagship chapter | PYQ weight | Frame sequences planned |
|---|---|---|---|---|
| 1 | Digital Logic | Boolean algebra, K-maps, combinational (started: 52 of 281 Volume questions done) | 281 | K-map, CLA, Johnson, Booth done |
| 2 | Operating Systems | Virtual memory and page replacement | 70 | FIFO, LRU, Optimal, Clock tables; Belady; EMAT |
| 3 | Theory of Computation | Ch 6 class question (decidability, closure) | 50 | decision-tree frames |
| 4 | Computer Networks | Ch 2 data link (CRC, Hamming, sliding window) | 36 | CRC division, window timelines |
| 5 | Computer Organisation | Ch 5 memory (cache, virtual memory) | 76 | cache mapping, address split |
| 6 | Databases | Ch 4 FDs and normal forms | 56 | closure steps, key finding |
| 7 | Algorithms | Ch 1 asymptotics and recurrences | 126 | recursion trees, master theorem |
| 8 | Discrete Maths | Ch 2 sets, relations, functions | 101 | Warshall frames |
| 9 | Compiler Design | Ch 2 grammars and parsing | 95 | FIRST/FOLLOW, LR items |
| 10 | Linear Algebra | Ch 3 eigenvalues | 28 | characteristic polynomial steps |
| 11 | Calculus | Ch 1 limits and continuity | 19 | limit tables |
| 12 | Probability and Statistics | Ch 1 basic probability, conditional, independence | | tree frames |
| 13 | Verbal | Ch 2 vocabulary | 157 | |
| 14 | Quantitative | Ch 3 algebra, numbers, series | 130 | |
| 15 | Analytical | Ch 1 logical reasoning | 60 | |
| 16 | Spatial | Ch 1 folding, mirror, rotation | 16 | |

(15 rows beyond Digital Logic are the other books; the owner's "13 other books" excluded Digital Logic and OS-style overlap in counting. Work order below follows weight.)

## Work order

OS virtual memory, Algorithms 1, Discrete Maths 2, Compiler 2, Databases 4, COA 5, Networks 2, TOC 6, Probability 1, Linear Algebra 3, Calculus 1, then the four aptitude books.

## Progress (10 Dec 2026)

| Flagship | Done | Still open |
|---|---|---|
| OS virtual memory (s6) | Frame sequences for FIFO, LRU, OPT, Clock and Belady (verified, five browser-checked: FIFO, LRU, OPT; Clock and Belady not yet). 63 Volume questions worked (page replacement 29, virtual memory 34) on top of 7 already in the chapter. | Browser check of Clock and Belady; EAT and working-set frames; six Volume questions left out on purpose (1994-1.21 and 1999-2.11 keys conflict with the analysis; 1989-2-iv, 1990-1-v blanks; 2020-53 is s6-e2; 1990-7-b kept). |
| Algorithms ch1 (a1) | Three recursion-tree frame sequences (master theorem cases). Asymptotic notations 20, recurrences 33 plus recursion 4, identify-function 40, time complexity 28 worked (all checked by script; Volume answer keys read from the key pages and compared). | Browser check of a1-f4 to a1-f6; the textbook-depth rewrite of the prose. |

Notes: the Volume PDFs DO carry answer keys on their last pages (text layer), parsed into a lookup for cross-checks. Where the printed key disagreed with recomputation the example says so (2003-78 EAT model, 2007-15 comparisons, 2008-78/79 x5, 1999-2.21 P-V, 2000-1.15 print garbled).
