# Calculus: v3 contents (new book)

Deep pass of 4 Dec 2026. Inputs: the v2 merge and plan (`v2/calculus/01-REVIEW-MERGE-AND-PLAN.md`: 18 bank questions, 17 verified gaps, all keys re-solved by hand), Unacademy Engineering Maths p28 to 78 (not read in detail), PYQ Volume 1 (section 5, 47 listed, 47 extracted, tagged in `calculus-pyq-index.md`).

**Not used yet:** the Engineering Mathematics textbook and the RBR Calculus DPPs.

## 1. Volume 1 topics mapped to v3 chapters (47 PYQs)

| v3 chapter | PYQs |
|---|---|
| 1 Limits and continuity | 19 |
| 2 Differentiation, maxima and minima | 17 |
| 3 Integration | 11 |

## 2. Chapter plan
### 1 Limits and continuity
Limits by factor-and-cancel, L'Hopital and the substitution u = root x (gap 5), the derivative-definition shortcut (gap 6), Taylor and Maclaurin series for limits (gap 15), **continuity with a parameter: a divergent term forces its coefficient to 0** (gap 1), digit-function discontinuities by counting boundaries per block (gap 4). Frames: a limit worked step by step, a piecewise graph with its break.

### 2 Differentiation, maxima and minima
**Differentiability of a piecewise function: match the value, then the slope** (gap 2), **corners of max and abs** where two branches cross with different slopes (gap 3), monotonic on an interval by checking f' at the endpoints (gap 7), **local max and min of a cubic from the factored derivative** (gap 8), mean value theorem as a bound on f(b) - f(a) (gap 9), Rolle's theorem, root counting and Cauchy MVT (gap 14). Frames: sign chart of f' on a number line.

### 3 Integration
Substitution and by parts with a definite limit (gap 11), **odd-function and reflection tricks** inside definite and multiple integrals (gap 10), solving for an unknown limit of integration (gap 12), matching constants from a derivative value and an integral value (gap 13), improper integrals, partial fractions and the Leibniz rule (gap 16, since Probability needs improper integrals).

## 3. Build order and size
Chapter 1 first (19 PYQs, five of the 13 PYQ-anchored gaps), then 2, then 3. About 6 frame sequences. Rejected as beyond the CS line: Lagrange multipliers and Green's, Stokes' and Gauss's theorems.

## 4. Open items
- Source pass pending. Review first-pass tags.
- Verify every worked limit and integral by a script (sympy) before writing.
