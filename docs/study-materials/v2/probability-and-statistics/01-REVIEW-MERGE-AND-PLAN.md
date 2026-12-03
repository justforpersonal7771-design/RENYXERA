# Probability and Statistics: review merge and plan v1

Source: Gemini only (`gemini.md`). Everything marked "verified" was recomputed on 28 Nov 2026.

## 1. How good was it
Good plan and a correct chapter order (mean, median, mode and standard deviation moved before the distributions). **One factual error:** it says 13 of 31 questions (42%) are Hard and 18 Easy or Medium. The bank has **4 Easy / 18 Medium / 9 Hard**, so 9 are Hard (29%) and 22 are Easy or Medium. Its other numbers are right: 31 questions, 51 marks (3.4% of 1500), 19 NAT / 10 MCQ / 2 MSQ, one figure placeholder; random variables 11 q / 19 marks (37%), conditional probability and Bayes 11 / 18 (35%), distributions 9 / 14.

## 2. Data defects and checks (verified)
| Question | Problem | Status |
|---|---|---|
| 2026_AN_Q14 | Stem prints "random variable .. ?" for "random variable X?" | Fix |
| 2021_FN_Q57 | The picture exists in the app (H→H 0.3, H→L 0.7, L→H 0.8, L→L 0.2). P(R = H) = 0.1 × 0.3 + 0.9 × 0.8 = 0.75; P(S = H given R = H) = 0.03 / 0.75 = **0.04**, the key | **Verified** |
| 17 of the 19 NAT questions | Re-solved (2021_FN_Q57 needs its figure; 2018_FN_Q54 was not re-solved): 2026_FN_Q58 = 4.25, 2026_AN_Q63 = 1/2 (enumeration of 64 outcomes), 2025_FN_Q32 = 0.50, 2025_FN_Q56 = 0.951, 2025_FN_Q58 = 19/63 = 0.3016, 2025_AN_Q64 = 0.5 (four square-invariant polynomials, two with equal roots), 2025_AN_Q65 = 0.74, 2024_FN_Q46 = 0.375, 2021_FN_Q32 = 0.368, 2021_AN_Q15 = 15.49, 2020_FN_Q50 = 0.5, 2019_FN_Q16 = 85/169 = 0.503, 2019_FN_Q53 = 4.25, 2019_FN_Q55 = 0.8, 2018_FN_Q25 = 0.0231, 2017_FN_Q14 = 0, 2017_AN_Q52 = 54 | All correct |
| MCQ and MSQ keys | Gemini says CORRECT for all; not re-solved | Keep |

## 3. Syllabus check
Official line: *Random variables. Uniform, normal, exponential, Poisson and binomial distributions. Mean, median, mode and standard deviation. Conditional probability and Bayes theorem.* The geometric distribution, covariance, Cauchy–Schwarz and generating functions in Gemini's plan are not named: tag [LEGACY-ASKED] where a PYQ asks them, otherwise [BEYOND]. Chapter 0 (counting, set algebra, density calculus) is a Foundation bridge.

## 4. The plan
**0 · Counting, set algebra, calculus warm-up** [Foundation]. **1 · Probability, conditional probability, Bayes** [Very High, 0 Easy]. **2 · Random variables, expectation, variance** [Very High, 6 Hard]. **3 · Mean, median, mode, standard deviation** [short, before the distributions]. **4 · Standard distributions: uniform, normal, exponential, Poisson, binomial** [High, fastest marks]. **5 · Previous-year practice**.

## 5. Next steps
Fix the 2026_AN_Q14 stem; restore the 2021_FN_Q57 graph (owner); do not reuse Gemini's Hard count; tag the 31 PYQs to lessons.


## 6. Second full pass (3 Dec 2026)
The Gemini review was re-read line by line. No Probability book exists yet in `content/study/`, so the pass compares the review with the official line, the 31 PYQs and the bank text, and re-solves every key the first pass left on trust (all 12 MCQ/MSQ, and the NAT items it had not done).

### 6.1 Reviewer statements checked
| Statement | Verdict |
|---|---|
| "All 31 keys check out clean" | True; see 6.2. |
| "13 of 31 are Hard (42%)" | **False.** Bank: 4 Easy, 18 Medium, 9 Hard. Already noted in section 1; do not reuse. |
| "Geometric distribution is tested (2018_FN_Q25)" | Half true: the question is a repeated-trial waiting problem (tie 1/6, win 5/6). It uses the geometric idea but never names it. Tag [LEGACY-ASKED], one short lesson. |
| "Cauchy-Schwarz, covariance and PGF are tested" | True (2021_FN_Q12, 2017_AN_Q44). Not named in the official line: tag [LEGACY-ASKED]. |
| "Mean, median, mode and SD has no standalone bucket" | True; the only direct hit is 2017_FN_Q14 (median of max(X,0)). Keep Chapter 3 to one lesson. |
| "`[IMAGE_Q_57_1]` missing in 2021_FN_Q57" | The picture exists in the app (checked in the first pass). Closed. |
| "Skewness relation Mean - Mode = 3(Mean - Median)" | Correct as the empirical (Pearson) rule for moderately skewed data; label it empirical, never exact. No PYQ asks it. [SHOULD]. |
| "Sample variance (n-1) against population (n)" | Correct; no PYQ, [SHOULD]. |
| Reviewer's missing-diagram list | Accepted as the figure plan (section 4). |

### 6.2 Keys re-solved in this pass
| Question | Working | Result |
|---|---|---|
| 2026_FN_Q11 | start 1R 1B; R then B = 1/2 x 1/3, B then R the same; total 1/3 | key B correct |
| 2026_AN_Q14 | density has sigma^2 = 9, mean 0: normal | key B correct |
| 2024_FN_Q34 | the pairs {1,2} and {3,4} are disjoint, each ordering is 1/2 independently | key B correct |
| 2024_FN_Q14 | P(A or B) = 0.7; P(A and not B) = 0.2; P(not A and not B) = 0.3 (not 0.4); 0.15 differs from 0.1 so not independent | keys B, C correct |
| 2024_AN_Q33 | 6!/6^6 = 720/46656 = 5/324 | key B correct |
| 2024_AN_Q52 | y <= 1 gives xy <= x so E[z] <= E[x]; A, B, C each fail for some dependent pair | key D correct |
| 2023_FN_Q53 | P(A and B) = 1/4 against 1/8; B and C independent; P(B given C) = P(B) | keys C, D correct |
| 2021_FN_Q12 | S1 contradicts Cauchy-Schwarz; S2 drops the sign of the deviations | key D correct |
| 2021_AN_Q24 | A first: 0.8 x (10 + 0.5 x 20) = 16; B first: 0.5 x (20 + 0.8 x 10) = 14 | key D correct |
| 2021_AN_Q40 | Polya urn is exchangeable: every trial has probability r/(r+b) | key A correct |
| 2017_AN_Q37 | P(P and Q) = 1/12, P(Q) = 1/6, P(not P and not Q) = 2/3, divided by 5/6 = 4/5 | key A correct |
| 2017_AN_Q44 | g_Y is the binomial PGF, g'(1) = N beta | key B correct |
| 2018_FN_Q54 (previously not re-solved) | P(H_D) = 0.08 + 0.05 + 0.003 = 0.133; 0.08 / 0.133 = 0.6015 | key 0.60 to 0.62 correct |
| 2019_FN_Q16 | MSB 1 for 8 to 13 (6 numbers), MSB 0 for 1 to 7 (7): (36 + 49)/169 = 0.503 | key correct |
| 2019_FN_Q55 | discriminant 36(Y^2 - Y - 2) >= 0 gives Y >= 2, so 4/5 | key 0.8 correct |
| 2017_FN_Q14 | P(Y = 0) = 1/2, so F(0) = 0.5: the median is 0 | key correct |
| 2017_AN_Q52 | E[X^2] = 5 + 25, plus 4 x 5 plus 4 = 54 | key correct |
| 2018_FN_Q25 | (1/6)^2 x (5/6) = 5/216 = 0.0231 | key correct |
| 2019_FN_Q53 | distances from one leaf: 0, 2, 4, 4, 6, 6, 6, 6, average 34/8 = 4.25 | key correct |
Together with the 28 Nov re-solve of the other NAT items, all 31 keys now hold.

### 6.3 Data finding (no key impact)
`public/images/2018-FN/54.png` holds the producer/consumer semaphore listing (it belongs to the 2018_FN_Q50 text, which already carries the code as text), and `50.png` holds a small automaton. Neither is referenced by any question (`images_required` is empty on Q50 and Q54), so nothing is shown wrongly. Action: confirm in the 2018 paper which question owns `50.png`, then delete or rename the strays so nobody attaches them by number. Logged as part of L-075.

### 6.4 Verified gaps for the plan
| # | Gap | Tag | PYQ anchor |
|---|---|---|---|
| 1 | Exchangeability and symmetry arguments (Polya urn, random permutation, random pairs) | CORE | 2026_FN_Q11, 2021_AN_Q40, 2024_FN_Q34 |
| 2 | Mutually exclusive against independent, pairwise against mutual, with a coin table | CORE | 2023_FN_Q53, 2024_FN_Q14 |
| 3 | Probability of a union and intersection from three given numbers (Venn partition) | CORE | 2024_FN_Q14 |
| 4 | Bayes by joint table and by tree, with the marginal first | CORE | 2018_FN_Q54, 2021_FN_Q57, 2025_FN_Q32 |
| 5 | Expectation of a decision tree, order choice by expected marks | GATE+ | 2021_AN_Q24 |
| 6 | Linearity of expectation and indicator variables; E[XY] against E[X]E[Y] | CORE | 2024_AN_Q52, 2019_FN_Q53, 2020_FN_Q50 |
| 7 | Mixed distributions: point mass plus density, CDF jump, median from F(m) = 0.5 | GATE+ | 2017_FN_Q14 |
| 8 | Density from a uniform variable by solving an inequality (discriminant, quadratic in Y) | GATE+ | 2019_FN_Q55, 2025_AN_Q64 |
| 9 | Recognising a named density from its formula (read mu and sigma off the exponent) | CORE | 2026_AN_Q14 |
| 10 | Moments of Poisson and binomial, E[(X+a)^2] = Var + mean^2 + 2a mean + a^2 | CORE | 2017_AN_Q52, 2021_AN_Q15, 2025_FN_Q56 |
| 11 | Waiting-time problems (repeat until no tie), the geometric idea | LEGACY-ASKED | 2018_FN_Q25 |
| 12 | Covariance sign, Cauchy-Schwarz bound, zero covariance does not imply independence | LEGACY-ASKED | 2021_FN_Q12 |
| 13 | Probability generating function: g(1) = 1, g'(1) = mean | LEGACY-ASKED | 2017_AN_Q44 |
| 14 | Exponential memorylessness and P(X > mean) = 1/e | GATE+ | 2021_FN_Q32 |
| 15 | Counting inside probability (distinct six-dice outcomes, 4-bit binary range) | CORE | 2024_AN_Q33, 2019_FN_Q16 |
| 16 | Tree distance by symmetry (average over one leaf) | SHOULD | 2019_FN_Q53 |
| 17 | Chebyshev and Markov inequalities | BEYOND | not in the official line; one-line awareness only |
| 18 | Normal table use (Z score, 68-95-99.7) | SHOULD | no PYQ needs a table value; keep the rule only |

### 6.5 PYQ coverage
All 31 PYQs map to a lesson in section 4. Distribution (bank): Ch 1 (probability, Bayes) 11 questions, Ch 2 (random variables) 11, Ch 4 (distributions) 9. No question falls outside the plan.

### 6.6 Rejected
Joint continuous distributions with double integrals beyond the unit-square area method, Bayesian estimation and hypothesis testing: beyond the official line and unasked.
