# Week one: answers checked by recomputation (4 Dec 2026)
Computed with small scripts, then compared with the bank's keys where it has one.

| Reel | Question | Answer | Key check |
|---|---|---|---|
| DFA | 2026 FN Q26 (NFA, 6 states) | 65 and 128 cannot be minimal DFA sizes (max 2^6 = 64) | matches |
| DFA | 2025 FN Q28 | "every DFA has > 2^n states" is false | matches |
| DFA | 2025 AN Q60 (product mod 7 = 2) | 6 states (residues 1..6 all reachable, all distinct) | no key in bank |
| Parsing | 2026 FN Q27 | S1 lexical, S3 semantic (option C) | matches |
| Parsing | 2025 AN Q40 | LALR(1) but not SLR(1): FOLLOW(A)={a,c} clashes in state {A->d., S->bd.a} | matches |
| Parsing | 2026 AN Q41 | 5 shift-reduce conflicts (11 LR(0) states, built by script) | matches |
| IEEE | 2026 FN Q36 | 0x35E80000 | matches |
| IEEE | 2025 AN Q49 | X=-9, Y=6, Z=12: A, B, C true, D false | matches |
| IEEE | 2026 AN Q34 | -60.25 | no key in bank |
| Heap | 2025 FN Q35 | height 5 (32 keys, edges) | no key in bank |
| Heap | 2024 FN Q42 | 131, 111, 90 | matches |
| Heap | 2025 AN Q38 | P Θ(1), Q Θ(n), R Θ(n) | matches |
| Paging | 2026 AN Q54 | 1536 bytes (256 entries x 48 bits) | no key in bank |
| Paging | 2024 FN Q50 | 6596 (page 1 -> frame 3, offset 452) | no key in bank |
| Paging | 2025 FN Q54 | not settled (tie rule unclear): do not use yet | - |
| Scheduling | 2024 AN Q54 | SRTF 6, NP-SJF 7.5 | matches |
| Scheduling | 2026 FN Q64 | 9.5 s | no key in bank |
| Scheduling | 2025 FN Q38 | not recomputed; bank key 9.00 | - |

Reels 6 and 7 use two worked questions each until the unsettled ones are checked.
