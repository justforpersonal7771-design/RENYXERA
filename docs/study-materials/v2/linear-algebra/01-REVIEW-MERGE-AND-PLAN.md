# Linear Algebra: review merge and plan v1

Source: Gemini only (`gemini.md`). Everything marked "verified" was recomputed on 28 Nov 2026.

## 1. How good was it
Good, and its statistics are correct: 30 questions, 45 marks (3.0% of 1500), **7 Easy / 19 Medium / 4 Hard (87%)**, types 15 MCQ / 6 MSQ / 9 NAT, 1 figure placeholder; eigenvalues are 20 of 45 marks (44%), matrices plus linear systems 21 (47%), together 91%; LU decomposition 4 marks (9%). It is right that vectors, independence and null spaces are used by the questions but absent from the book plan.

## 2. Data defects (verified)
| Question | Problem | Status |
|---|---|---|
| 2022_FN_Q45 | The stem asks for "L32, U32, x1" and option B prints U32. U is upper triangular so U32 = 0; it must be **U33**. Doolittle LU gives L32 = −1/2, U33 = −1/2 and the solution (x1, x2, x3) = (0, 2, −1): option D | **Confirmed typo**: print U33 |
| 2025_AN_Q44 | Q is printed as 3 × 3; the equations LY = Q, UX = Y hold either way | Fix to a vector if that was the original |
| 2023_FN_Q18 | "Let and A = …" | Fix the sentence |
| 2023_FN_Q30 | The picture exists in the app: a 4-cycle 2-3-5-4 with a pendant vertex 1 and a self-loop at 3 and at 4. The trace is 2 (a loop counted once) or 4 (a loop counted twice): both keys accepted | **Verified**; keep both keys |
| Numbers re-solved | 2026_AN_Q31 = 24 (a = ±4, b = ±6), 2026_AN_Q62 = 48, 2021_AN_Q61 = 4, 2021_FN_Q15 = 3, 2019_FN_Q45 = 12 (Vandermonde), 2018_FN_Q27 = 3, 2017_AN_Q29 = 2 (numpy), 2017_AN_Q51 = 5 (a = −11, roots 2, 5, −3) | All keys correct |
| Other MCQ and MSQ keys | Gemini says CORRECT for all; not re-solved | Keep |

## 3. Syllabus check
Official line: *Matrices, determinants, system of linear equations, eigenvalues and eigenvectors, LU decomposition.* The five chapters match. Orthogonality, angle bisectors and vector spaces appear in questions but are not named: Chapter 0 is a Foundation bridge and its extras are [LEGACY-ASKED].

## 4. The plan
**0 · Vectors, independence, subspaces** [Foundation, about 65 minutes]. **1 · Matrices, determinants, rank, nullity** [Very High]. **2 · Linear systems, Rouché–Capelli** [High]. **3 · Eigenvalues, eigenvectors, diagonalisation** [Very High, the best marks per hour]. **4 · LU decomposition and factorisations** [Low, one lesson]. **5 · Previous-year practice**.

## 5. Next steps
Fix 2022_FN_Q45 (U33) and the two small typos; restore the 2023_FN_Q30 graph (owner); tag the 30 PYQs; build a matrix and eigenvalue step-by-step figure.


## 6. Second full pass (3 Dec 2026)
The single review (Gemini) was re-read line by line. No Linear Algebra book text exists yet in `content/study/`, so the pass compares the review with the official line, the 30 PYQs and the bank text, and re-solves the keys that the first pass left on trust.

### 6.1 Reviewer statements checked
| Statement | Verdict |
|---|---|
| 2022_FN_Q45 prints `U32` | **Fixed in the bank**: the stem now asks for L32, U33 and x1 and option D (L32 = -1/2, U33 = -1/2, x1 = 0) is the key. Section 2 above still said "confirmed typo"; treat as closed. |
| 2025_AN_Q44 prints Q as 3 by 3 | Still printed so. Both LY = Q and UX = Y hold for a matrix right-hand side, so no key depends on it; leave unless the paper image shows a vector. |
| 2023_FN_Q18 "Let and A" | Reads correctly now ("Let A = ... and B = ..."). Closed. |
| 2023_FN_Q30 missing image | The image exists; both accepted values (2 and 4) stay. |
| "Eigenvalues are 20 of 45 marks" | Bank fact, verified earlier. |
| "Chapter 0 vectors and subspaces is missing" | True for the plan; it is in section 4 as the Foundation bridge. |
| "LU is a full chapter with 2 questions" | Agreed: one lesson. |

### 6.2 Keys re-solved in this pass (the first pass trusted Gemini for all MCQ and MSQ)
| Question | Check | Result |
|---|---|---|
| 2025_FN_Q41 | A squared is 2I, so the eigenvalues of A^13 are plus or minus 2^6.5 = 64 root 2 | key D correct |
| 2025_AN_Q11 | A squared is 5I, so A^8 = 5^4 I = 625 I | key C correct |
| 2025_AN_Q14 | L^3 = I, so M = L^8 = L^2 = N and det(M - N) = 0 | key A correct |
| 2024_FN_Q13 | the matrix is singular, so the product of eigenvalues is 0 | key B correct |
| 2022_FN_Q20, 2019_FN_Q23 | trace cyclic property; invertible if and only if determinant non-zero | keys C and D correct |
| 2018_FN_Q36 | one eigenvector line only: not diagonalisable, so a repeated eigenvalue; invertibility is not forced | key D correct |
| 2017_FN_Q44 | sum of squared eigenvalues is 50 with two non-zero eigenvalues: the smaller magnitude is at most 5 (I true); the largest is at least 5, equality possible (II false) | key B correct |
| 2017_FN_Q62 | u/(2 norm v) + v/(norm v) is proportional to u + 2v | key A (2) correct |
| 2020_FN_Q58 | I false, II true, III true, IV false | key C correct |
| 2026_FN_Q13, 2026_FN_Q20 | identity gives multiplicity n; e2 in the null space forces column 2 to be zero, so det 0 and at least two non-zero null vectors | keys correct |
| 2025_FN_Q23 | det = 1 - k^2: k = 1 gives no solution, k = -1 gives infinitely many, all other k unique | keys A and D correct |
| 2022_FN_Q53 | by numpy: M(-1,1,0,1) = 1 times itself; M(-1,0,2,2) = 3 times itself; M(0,1,-3,0) = 3 times itself; (1,0,-1,0) is not an eigenvector | keys A, C, D correct |
| 2021_AN_Q44 | at most n pairwise orthogonal non-zero vectors in R^n | key B (10) correct |
| 2024_FN_Q52 | nullity at least m - n; a counterexample [I | 0] kills option D (n = 2, m = 3 leaves one non-zero variable); [1 1] kills C | key A correct |
| 2024_AN_Q57 | a row swap negates the determinant and keeps invertibility; it breaks symmetry and can change the trace | keys A and B correct |
All checked keys agree with the bank. Not re-solved here: 2026_AN_Q31, 2026_AN_Q62, 2021_AN_Q61, 2021_FN_Q15, 2019_FN_Q45, 2018_FN_Q27, 2017_AN_Q29, 2017_AN_Q51 (already by program on 28 Nov), 2022_FN_Q45 (by hand, 28 Nov).

### 6.3 Verified gaps for the plan
| # | Gap | Tag | Action |
|---|---|---|---|
| 1 | Rank inequalities (sum, product, Sylvester) and rank of A+B | GATE+ | 2020_FN_Q58 uses rank(A+B) <= rank(A)+rank(B); list all four inequalities with one example each |
| 2 | Determinant of A+B and why it is not additive | GATE+ | State the false statement and a 2 by 2 counterexample |
| 3 | The singularity equivalence circle (six facts) | CORE | One figure; 2024_FN_Q13, 2026_FN_Q20 use it |
| 4 | Eigenvalues under polynomial maps and Cayley-Hamilton | CORE | f(A) has eigenvalues f(lambda); 2025_FN_Q41, 2025_AN_Q11, 2025_AN_Q14 |
| 5 | Real symmetric matrices: orthogonal eigenvectors, rank equals the number of non-zero eigenvalues, Frobenius norm and the sum of squared eigenvalues | CORE | 2017_FN_Q44 |
| 6 | Algebraic against geometric multiplicity, defective matrices | CORE | 2018_FN_Q36, 2026_FN_Q13; include the [[2,1],[0,2]] example |
| 7 | Fast eigenvector verification by checking Mv row by row | GATE+ | 2022_FN_Q53 |
| 8 | Constant row-sum eigenvalue, rank-one matrices u v^T, adjacency trace | GATE+ | 2021_FN_Q15, 2018_FN_Q27, 2023_FN_Q30 |
| 9 | Vandermonde determinant | GATE+ | 2019_FN_Q45 |
| 10 | LU: multiplier sign (+m), PA = LU, forward and backward substitution | CORE | 2022_FN_Q45, 2025_AN_Q44 |
| 11 | Doolittle against Crout against Cholesky | SHOULD | one short table; no PYQ names Crout or Cholesky |
| 12 | Cramer's rule and Gaussian elimination operation counts | SHOULD | cheap, appears in numerical-method style questions |
| 13 | Gram-Schmidt, orthogonal projection, least squares | BEYOND | not in the official line; one paragraph on projection (needed for 2017_FN_Q62) |
| 14 | Jordan form, SVD, positive definiteness | BEYOND | not in the official line; one-line awareness note |

### 6.4 PYQ coverage
All 30 LA PYQs map to a lesson in section 4 (Chapter 0 for 2017_FN_Q18, 2017_FN_Q62, 2021_AN_Q44, 2026_FN_Q20, 2024_FN_Q52; Chapter 1 for the determinant and rank items; Chapter 2 for 2026_AN_Q31, 2025_FN_Q23; Chapter 3 for the eigenvalue items; Chapter 4 for LU). No key defects found.

### 6.5 Rejected
A full vector-space chapter with bases of abstract spaces, inner product spaces and linear maps: beyond the official line.
