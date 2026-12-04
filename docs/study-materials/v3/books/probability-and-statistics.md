# Probability and Statistics: v3 contents (new book)

Deep pass of 4 Dec 2026. Inputs: the v2 merge and plan (`v2/probability-and-statistics/01-REVIEW-MERGE-AND-PLAN.md`: 31 bank questions, 18 verified gaps), Unacademy Engineering Maths p113 to 141 (not read in detail), PYQ Volume 1 (section 7, 76 questions, tagged in `probability-and-statistics-pyq-index.md`).

**Not used yet:** the Engineering Mathematics textbook.

## 1. Volume 1 topics mapped to v3 chapters (76 PYQs)

| v3 chapter | PYQs |
|---|---|
| 1 Basic, conditional probability and independence | 39 (22 of them are untagged "section start" items, tagged here by default and reviewed later) |
| 2 Random variables, density and expectation | 17 |
| 3 Standard distributions | 20 |

## 2. Chapter plan
### 1 Basic, conditional probability and independence
Sample space and counting inside probability (gap 15), union and intersection from three given numbers by a Venn partition (gap 3), **mutually exclusive against independent, pairwise against mutual, with a coin table** (gap 2), **Bayes by joint table and by tree, marginal first** (gap 4), exchangeability and symmetry (Polya urn, random permutation; gap 1), waiting-time problems with the geometric idea (gap 11). Frames: a tree built branch by branch, a joint table filled.

### 2 Random variables, density and expectation
PMF, PDF and CDF, **mixed distributions: point mass plus density, CDF jump, median from F(m) = 0.5** (gap 7), a density from a uniform variable by solving an inequality (gap 8), **linearity of expectation and indicator variables, E[XY] against E[X]E[Y]** (gap 6), expectation of a decision tree (gap 5), covariance sign, Cauchy-Schwarz and "zero covariance does not mean independent" (gap 12), probability generating function (gap 13).

### 3 Standard distributions
Binomial, Poisson, uniform, normal (read mu and sigma off the exponent; gap 9), exponential with **memorylessness and P(X > mean) = 1/e** (gap 14), **moments of Poisson and binomial and E[(X+a)^2]** (gap 10), the 68-95-99.7 rule only, no table values (gap 18). Beyond the line: Chebyshev and Markov (one-line note).

## 3. Build order and size
Chapter 1 first (39 PYQs), then 3, then 2. About 8 frame sequences. Link: Calculus chapter 3 (improper integrals) and Discrete Maths chapter 6 (counting).

## 4. Open items
- Source pass pending. Review the 22 untagged items.
- Verify every probability example by a script (exact fractions) before writing.
