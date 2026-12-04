# Linear Algebra: v3 contents (new book)

Deep pass of 4 Dec 2026. Inputs: the v2 merge and plan (`v2/linear-algebra/01-REVIEW-MERGE-AND-PLAN.md`: 30 bank questions, 14 verified gaps, keys re-solved), Unacademy Engineering Maths p1 to 27 (not read in detail), PYQ Volume 1 (section 6, 80 listed, 79 extracted, tagged in `linear-algebra-pyq-index.md`; one header did not parse, to be found when the exercise is written).

**Not used yet:** the Engineering Mathematics textbook and the AIR 1 LA notes (scans or unread).

## 1. Volume 1 topics mapped to v3 chapters (79 PYQs)

| v3 chapter | PYQs |
|---|---|
| 1 Matrices, determinants and rank | 33 |
| 2 Systems of equations and vector spaces | 18 |
| 3 Eigenvalues and eigenvectors | 28 |

## 2. Chapter plan
### 0 Foundations (short)
Matrix types and operations, transpose, trace, inverse, the **singularity equivalence circle (six facts) as one figure** (gap 3).

### 1 Matrices, determinants and rank
Determinant properties and expansion, why det(A+B) is not additive with a 2 by 2 counterexample (gap 2), **Vandermonde** (gap 9), rank by row reduction **one row operation per frame**, **rank inequalities** (sum, product, Sylvester; gap 1), LU decomposition with the multiplier sign, PA = LU, forward and backward substitution (gap 10), Doolittle against Crout against Cholesky in one table (gap 11).

### 2 Systems of equations and vector spaces
Consistency by rank (unique, none, infinite), Gaussian elimination as frames, Cramer's rule and operation counts (gap 12), homogeneous systems, null space and dimension, basis and span in the depth the official line needs, one paragraph on projection (needed for a 2017 FN question; gap 13).

### 3 Eigenvalues and eigenvectors
Characteristic polynomial, trace and determinant as sum and product of eigenvalues, **f(A) has eigenvalues f(lambda) and Cayley-Hamilton** (gap 4), **real symmetric matrices** (orthogonal eigenvectors, rank equals the number of non-zero eigenvalues, Frobenius norm; gap 5), **algebraic against geometric multiplicity and defective matrices** with the [[2,1],[0,2]] example (gap 6), fast eigenvector check row by row (gap 7), constant row-sum, rank-one u v^T and adjacency trace tricks (gap 8). 28 PYQs.

## 3. Build order and size
Chapter 3 first (28 PYQs, most traps), then 1, then 2, then 0. About 10 frame sequences. Rejected as beyond the official line: abstract vector-space theory, inner-product spaces, Jordan form and SVD (one-line awareness note only).

## 4. Open items
- Source pass pending (textbook, Unacademy bodies). Review first-pass tags and find the one unparsed question.
- Verify every matrix example by a script before writing.
