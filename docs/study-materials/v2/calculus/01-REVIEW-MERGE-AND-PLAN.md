# Calculus: review merge and plan v1 (3 Dec 2026)

Source: Gemini (`gemini.txt`). Part of [BOOK-BASE-SPEC.md](../BOOK-BASE-SPEC.md).

## 1. How good was it
Good and specific. Counts match the bank: 18 questions, 21 marks (1.4%), 0 Easy, 14 Medium, 4 Hard: every question has a trap. Its best find was the lost prime in `2026_FN_Q46` (now fixed). Weakness: it counts triple integrals and Taylor series as topics but the bank tags them loosely; the MVT share inside "MVT and definite integration" (7 questions) is estimated, not measured. Rerun `audit-pyq-coverage.ts` before fixing the chapter weights.

## 2. Data defects
| Question | Problem | Status |
|---|---|---|
| 2026_FN_Q46 | options C and D lost the prime on f′ | fixed in JSON; the lesson must teach f smooth, f′ continuous with a corner |
| 2020_FN_Q35 | option C text | fixed in JSON |

## 3. Chapters (the book)
| Ch | Title | Content | Weight |
|---|---|---|---|
| 00 | Pre-calculus toolkit | the six graphs (|x|, x and x³, eˣ, ln x, sin, cos), unpacking |g(x)|, max and min envelopes, powers of fractions on (0,1) and (−1,0), even and odd functions, radians and the "calculator in RAD" warning, wavy-curve sign charts | foundation (60 min) |
| 01 | Limits, continuity, differentiability | one-sided limits, seven indeterminate forms, factorise / rationalise / substitute, L'Hôpital and when it fails, standard limits, 1^∞ shortcut, x → −∞ with √(x²) = −x, squeeze; continuity and the discontinuity types, counting jumps (the decimal-digit function), IVT; differentiability (continuity first, LHD = RHD), corners of |g| and max, piecewise parameters, f against f′ smoothness, inverse derivative | very high: 9 questions, 12 of 21 marks |
| 02 | Maxima, minima, monotonicity | f′ ≥ 0 with isolated zeros and the early-dip trap, critical points where f′ does not exist, first and second derivative tests, inflection, local against global on [a,b] and on ℝ | low-medium: 2 questions |
| 03 | Mean value theorems and Taylor | Rolle and root counting, Lagrange and its two-sided bound (f′ ≤ 2 gives f(3) ≤ 19), Cauchy, Maclaurin of eˣ, sin, cos, ln(1+x), 1/(1−x) for fast limits and calculator-free values | low-medium; one pure MVT PYQ, but high utility |
| 04 | Integration | FTC and Leibniz rule, substitution, parts (ILATE), partial fractions, even and odd on [−a,a], King's property, improper integrals, double and triple integrals with symmetry and order swap, a scope note (CS syllabus against EC and ME) | high: all 1-markers, and it unlocks Probability PDFs |

Syllabus scope: limits, continuity and differentiability; mean value theorems; maxima and minima; integration. Triple integrals are in the bank (`2023_FN_Q31`) and so in scope.

## 4. Diagrams (≥ 3 per chapter)
- 00: the six graphs; x against x³ crossing at −1, 0, 1; a wavy-curve sign line; |x| unpacked into two pieces.
- 01: limit bridge with the four discontinuity types; the `max(x, x³)` corners; f smooth above f′ bent (the Q46 picture); a decimal-digit step function on [0, 0.1) showing adjacent digits merging; a corner of |x|.
- 02: cubic with slope arrows; x² − sin x dipping after 0; an inflection of x³.
- 03: secant and parallel tangent; |x| failing MVT at 0; the speed-limit cone for `2021_AN_Q63`; Taylor polynomials hugging sin x near 0.
- 04: King's reflection; odd cancellation; the order-swap triangle; a symmetric region for the triple integral.

Figure kind needed: a function plot with shaded areas and marked points (to be built).

## 5. Twisted themes (8)
limit + Taylor (series to kill an indeterminate form); piecewise + differentiability + parameters; |x| inside an integral + symmetry; King's property + trig; MVT bound + monotonicity; continuity count over a digit function; double integral over a triangle with swapped order; max/min of f and the sign of f′.

## 6. Priority for a 100-day student
Ch 00 → 01 → 04 → 02 and 03 (3 to 4 focused days). Mark which parts are MUST and which are LATER inside each chapter.

## 7. Open
All four chapters unwritten; keys of the 18 questions to be recomputed at check 5 (none flagged doubtful except the two fixed).
