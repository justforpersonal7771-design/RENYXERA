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


## 6. Second full pass (3 Dec 2026)
The Gemini review was re-read line by line. The first merge said "keys to be recomputed at check 5"; this pass does that now for all 18, by hand, and compares the chapters with the official line (limits, continuity and differentiability; maxima and minima; mean value theorem; integration). No Calculus book exists yet in `content/study/`.

### 6.1 Reviewer statements checked
| Statement | Verdict |
|---|---|
| "Every question has a trap; 0 Easy, 14 Medium, 4 Hard" | Matches the bank counts in section 1. |
| "2026_FN_Q46 lost the prime" | Fixed in the bank (migration 0072 carries the same fix for the database). Verified below. |
| "Triple integrals and Taylor series are topics" | Triple integral: in scope (2023_FN_Q31). **Taylor series: not in the official line and no PYQ asks it**: tag [SHOULD] as a limit tool, not a chapter of its own. |
| "MVT share is estimated" | Measured now: one pure MVT question (2021_AN_Q63). The 7 "MVT and definite integration" questions are mostly definite integrals; rebalance Chapter 3 to low weight. |
| "Improper integrals" | No PYQ; [SHOULD] as one lesson (needed for Probability densities). |
| "Partial fractions, King's property, ILATE" | Useful tools, no PYQ names them; King's property is exactly the idea behind 2024_AN_Q35 (f(x) + f(2 - x) = 1), so keep it. |

### 6.2 Keys re-solved in this pass (all 18, by hand)
| Question | Working | Result |
|---|---|---|
| 2026_FN_Q32 | near 0 the term c2 ln(1/x) diverges unless c2 = 0; then c1 = 3 | 3 correct |
| 2026_FN_Q46 | f = -(x - abs(x/2))^2: -x^2/4 for x >= 0, -9x^2/4 for x < 0; maximum at 0, no minimum; f' continuous, corner at 0 | A, C, D correct |
| 2026_AN_Q27 | the odd term integrates to 0, so I = 4 for every a | A, C correct |
| 2026_AN_Q64 | f = 1 on [.d2, .d4) and [.d6, .d8) for each first digit d: 4 jumps per tenth, 40 in all | 40 correct |
| 2025_FN_Q31 | a + b = 3 and a = 5, so b = -2 | correct |
| 2025_AN_Q12 | integral = x^2 (2 ln x - 1)/4 + 1/4, zero extra when ln x = 1/2 | A (root e) correct |
| 2024_FN_Q15 | x and x^3 cross at -1, 0, 1 and the slopes differ there | D correct |
| 2024_AN_Q35 | f(x) + f(2 - x) = 1 integrates to 2I = 2 | B correct |
| 2023_FN_Q28 | f' = 3(x + 11)(x - 1): maximum at -11, minimum at 1 | B, D correct |
| 2023_FN_Q31 | z^3 is odd in z and the y term is odd in y | 0 correct |
| 2022_FN_Q34 | with u = root x, u / (1 - e^{2u}) goes to -1/2 | correct |
| 2021_FN_Q54 | derivative of root(2x + 22) at -3 is 1/4 | 0.25 correct |
| 2021_AN_Q63 | MVT: f(3) - f(-3) <= 2 x 6 = 12, so f(3) <= 19 | correct |
| 2020_FN_Q17 | e^{-x} decreases; x^2 - sin x has derivative -1 at 0; root(x^3 + 1) increases | A correct |
| 2019_FN_Q34 | (x - 3)(x + 3)(x^2 + 9) over (2x + 1)(x - 3) gives 6 x 18 / 7 | 108/7, C correct |
| 2018_FN_Q26 | (1/2) sin((pi/4)^2) = (1/2) sin(0.6162) = 0.2889 | inside 0.27 to 0.30 |
| 2017_FN_Q42 | 0/0, L'Hopital gives (7 - 10)/(3 - 6) = 1 | C correct |
| 2017_AN_Q33 | f'(1/2) gives R = 4/pi; the integral condition forces S = 0 | C correct |
All 18 agree with the bank. No new key defects.

### 6.3 Data note
2026_FN_Q46 option C and D now read f-prime (fixed). The lesson must still say clearly: f itself is differentiable everywhere (it is -(x - abs(x/2))^2), f-prime is continuous but has a corner at 0, so f-prime is not differentiable.

### 6.4 Verified gaps for the plan
| # | Gap | Tag | Anchor |
|---|---|---|---|
| 1 | Continuity with a parameter: a divergent term forces its coefficient to 0 | CORE | 2026_FN_Q32 |
| 2 | Differentiability of a piecewise function: match value, then slope | CORE | 2025_FN_Q31 |
| 3 | Corners of max and abs: where two branches cross with different slopes | CORE | 2024_FN_Q15, 2026_FN_Q46 |
| 4 | Digit-function discontinuities: count the boundaries per block | GATE+ | 2026_AN_Q64 |
| 5 | Factor-and-cancel and L'Hopital limits; the substitution u = root x | CORE | 2019_FN_Q34, 2017_FN_Q42, 2022_FN_Q34, 2021_FN_Q54 |
| 6 | Derivative-definition shortcut (limit of f(x) - f(a) over x - a is f'(a)) | GATE+ | 2021_FN_Q54 |
| 7 | Monotonic on an interval: check f' sign at the endpoints, not only the formula | CORE | 2020_FN_Q17 |
| 8 | Local max and min of a cubic from the factored derivative | CORE | 2023_FN_Q28 |
| 9 | Mean value theorem as a bound on f(b) - f(a) | CORE | 2021_AN_Q63 |
| 10 | Odd-function and reflection tricks inside definite and multiple integrals | CORE | 2026_AN_Q27, 2023_FN_Q31, 2024_AN_Q35 |
| 11 | Integration by substitution and by parts with a definite upper limit | CORE | 2018_FN_Q26, 2025_AN_Q12 |
| 12 | Solving an equation whose unknown is a limit of integration | GATE+ | 2025_AN_Q12 |
| 13 | Matching constants from a derivative value and an integral value | GATE+ | 2017_AN_Q33 |
| 14 | Rolle's theorem and root counting; Cauchy MVT | SHOULD | no PYQ; syllabus says "mean value theorems" (plural) |
| 15 | Taylor and Maclaurin series for limits | SHOULD | no PYQ |
| 16 | Improper integrals; partial fractions; Leibniz rule | SHOULD | no PYQ, but Probability uses improper integrals |
| 17 | Lagrange multipliers, Green's, Stokes', Gauss's theorems | BEYOND | not in the CS line |

### 6.5 PYQ coverage
All 18 PYQs map to a lesson in section 3 (Chapter 1 for 8 questions on limits, continuity and differentiability, Chapter 2 for 2023_FN_Q28 and 2020_FN_Q17, Chapter 3 for 2021_AN_Q63, Chapter 4 for 7 integral questions). No question falls outside the plan.

### 6.6 Rejected
Multivariable calculus beyond triple integrals over a box, Fourier series, differential equations, and Lagrange multipliers: not in the official line and never asked.
