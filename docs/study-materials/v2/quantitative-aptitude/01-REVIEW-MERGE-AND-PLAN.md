# Quantitative Aptitude: review merge and plan v1 (3 Dec 2026)

Source: Gemini (`gemini.md`). Part of [BOOK-BASE-SPEC.md](../BOOK-BASE-SPEC.md).

## 1. How good was it
Strong on structure and weights; its prioritisation is the useful part. Bank facts it gives: 53 questions, 86 marks (5.7%), 11 Easy, 41 Medium, 1 Hard (98% Easy or Medium): the best return per hour in the exam. The 17 stub chapters are too many and two of them (Time-Speed-Distance, Time-and-Work) have **zero** CS PYQs. Weakness: it quotes "14 missing figures" from the review text; the images exist in the app, so the real task is reading the keys from them.

## 2. Data defects
| Question | Problem | Action |
|---|---|---|
| 2017_FN_Q01 | key 0.7^k assumes a leading zero is allowed. For true k-digit integers the probability is 7^k / (9 × 10^(k−1)) = (10/9) × 0.7^k | keep key; lesson states the convention |
| 2020_FN_Q3 | stem omits that P, Q, R, S, T form a geometric progression | add the note to the stem |
| several | typos (`macoutrients`, `unpainted are`, `that that`) | clean the text |

## 3. Chapters (the book): 17 stubs become 7 modules, old ids kept as sections
| Module | Old chapters | Content | Marks in bank |
|---|---|---|---|
| 1 Number system, powers, logs, algebra | 01, 08 | divisibility, unit digit cycles, remainders, trailing zeros, prime powers for squares and cubes, digit count by scientific notation, exponent and log laws, AM-GM, t + 1/t, depressing quartics, exponential against polynomial, roots by curve intersection | 15 |
| 2 Percent, ratio, average, mixture, profit | 02 to 05 | fraction-percent card, base switching, successive percent, two-base pools, ratio with fixed total, count against value, constant-difference trap, CP/MP/SP ladder, alligation | 16 |
| 3 Counting, series, probability, statistics at GA level | 09 to 12 | knockout n−1, stars and bars, PIE, AP/GP/letter series, two-dice sum pyramid, binomial, urns with replacement, median | 22 (link Discrete Mathematics and Probability, do not duplicate) |
| 4 Mensuration and geometry | 13, 14 | areas and volumes, scaling k² and k³, paper rolling (long against short edge), annulus, square in circle, cube diagonal, similarity, shared triangle, convex and concave, cyclic quadrilateral | 17 |
| 5 Data interpretation, maps, plots | 15 to 17 | tables, bars, pies and combined tables, hockey-stick H_K(S), step areas, compass maps, contour plots (spacing = steepness), estimation | 16 |
| 6 [LATER] Time-speed-distance and Time-and-work | 06, 07 | one short chapter with the LCM-units method | 0 |
| 7 Estimation toolbox | 17 | three-second estimates, bounding, order of magnitude | within 5 |

## 4. Diagrams (≥ 3 per module)
prime-power grid; unit-digit cycle clock; scientific-notation digit ruler; two percentage bars with different bases; ratio bars with the same constant added; average seesaw and alligation cross; price ladder CP→MP→SP; curve intersections (y = 4t against 0.01t², eˣ against 2 − 0.5x²); knockout tree; stars and bars; PIE circles; GP strip; dice-sum pyramid; urn tree; sorted-sample ruler with mean and median; rolled sheets (long and short edge); annulus; cube diagonal triangle; trapezium by similarity; hockey-stick plot; compass rose; contour map beside a hill profile.

## 5. Twisted themes (8)
percent + ratio over two groups; log laws + exponential growth; counting + probability with a restriction; mensuration + similarity + percent change; DI table + weighted average; contour + gradient + path choice; series + divisibility; sheet folding + area change.

## 6. Weights
Very high: modules 1, 2, 3, 4, 5. Low: average and mixture alone (1 question), module 6 (0 questions, LATER). A 100-day student gets 4 to 5 of the average 5.7 marks from modules 1 to 5.

## 7. Open
Restore and read the keys of every figure question from the images (about 14 of the 53); all chapters unwritten.


## 6. Second full pass (3 Dec 2026)
The Gemini review was re-read line by line. Section 7 above left "restore and read the keys of every figure question (about 14 of the 53)" open. This pass closes it: **all 53 keys were re-solved, and the 14 figure questions were read from the pictures in the app.** No Quantitative book exists yet in `content/study/`.

### 6.1 Reviewer statements checked
| Statement | Verdict |
|---|---|
| "53 questions, 86 marks, 11 Easy / 41 Medium / 1 Hard" | Matches the bank. |
| "17 stub chapters are too many; Time-Speed-Distance and Time-and-Work have zero CS PYQs" | Confirmed by a re-scan: no question in the 53 uses speed, distance, pipes or work rates. Keep both as one [LATER] module. |
| "14 figures are missing" | The pictures exist in the app. Every one was opened and its key re-derived (6.3). |
| "2017_FN_Q01 key 0.7^k" | Agreed with the merge doc: it treats a leading zero as allowed; for true k-digit integers the value is (10/9) x 0.7^k. Keep key, teach the convention. |
| "2020_FN_Q3 omits the geometric progression" | **Still unfixed in the bank**: the stem prints only "If P = 3, R = 27, T = 243, then Q + S". Key 90 (ratio 3, Q = 9, S = 81) is right; the stem needs the sentence "P, Q, R, S, T are in geometric progression". Goes into migration 0073. |
| Typos | **Still present**: "macoutrients" (2024_FN_Q5), "unpainted are" (2020_FN_Q5), "that that" (2017_FN_Q02). Also in 0073. |

### 6.2 Keys re-solved by hand (all agree with the bank)
- **Number, powers, logs, algebra:** 2025_AN_Q3 (P e^{2x} = Q for all x forces P = Q = 0) key A; 2024_FN_Q1 (p^2 + q^2 = 9pq gives 81 - 2 = 79) key A; 2024_AN_Q10 (AM = GM forces x = y, so 2) key C; 2022_FN_Q3 (r^2 = -2r - 6 gives (5r + 4)(5r + 6) = -126) key D; 2018_FN_Q07 (xyz = 1) key C; 2017_FN_Q02 (162 = 2 x 3^4, so y = 2^2 x 3^2 = 36) key D; 2017_AN_Q06 (4.7^3 = 103.8, so 1.038 x 10^89 has 90 digits) key A; 2017_AN_Q09 (f(0) = -1 and f is positive at both ends: 2 roots) key C; 2023_FN_Q07 (g > f for t < 400, f > g for t > 400) key C; 2020_FN_Q3 = 90.
- **Percent, ratio, average, profit:** 2025_FN_Q3 (extra 18 over n = 0.6 gives n = 30) key C; 2024_FN_Q8 (5 : 15 : 130, so 10%) key C; 2024_AN_Q5 (same price, +10% and -10%: 1% loss) key C; 2022_FN_Q7 (65 : 35 boys and girls, 40 : 60 qualified) key D; 2021_FN_Q10 (multiples of 10) key C; 2021_AN_Q8 (k = 4, total 88) key C; 2018_FN_Q06 (666.67 x 300 = 2,00,000) key B; 2018_FN_Q08 (40 : 40) key B; 2026_AN_Q4 (profit 0) key A.
- **Counting and probability:** 2026_FN_Q3 (63 games) key C; 2026_FN_Q10 (14/36 = 7/18) key C; 2026_AN_Q3 (4/16 = 1/4) key A; 2026_AN_Q10 (1 + 2 + 4 + 6 + 2 = 15 of 36) key C; 2025_FN_Q8 (3 x 25/216 = 75/216) key A; 2025_FN_Q10 (C(6, 3) = 20) key B; 2024_AN_Q4 (4! = 24) key A; 2022_FN_Q8 (3/5 x 1/2 + 2/5 x 2/5 = 23/50) key D; 2021_FN_Q2 (1 - 30240/100000 = 0.6976) key C; 2018_FN_Q10 (weights 560, 672, 448: five green) key C; 2017_FN_Q09 (24 - 6 - 6 + 2 = 14) key D; 2017_AN_Q05 (12/45 = 4/15) key D.
- **Statistics, area, solids:** 2024_FN_Q10 (median 13.5) key A; 2022_FN_Q2 (2/3 + 5/4 + 1/4 = 13/6) key C; 2024_FN_Q2 (tube circumference 4, height 54: volume 216/pi; cube volume 216) key A; 2021_FN_Q4 (cylinder 9/pi, cube 1) key C; 2021_AN_Q6 (1/root 3) key B; 2018_FN_Q03 (pi d / 2) key D; 2020_FN_Q4 (90 degrees) key B; 2020_FN_Q5 (n circles of radius (b - a)/2) key A.

### 6.3 Figure questions read from the pictures
| Question | What the picture shows | Result |
|---|---|---|
| 2026_FN_Q8 | N is 0 up to 10, rises to 10 at 20, then flat | H10 - H20: key A correct |
| 2025_FN_Q5 | map: Chemistry Lab south-east of the 5th Cross Road crossing, Physics Lab in the north-west | key C correct |
| 2025_FN_Q7 | triangle PQR with ST at half height: area ratio 1/4 to 3/4 | 1/3, key A correct |
| 2025_AN_Q9 | square with a rotated rectangle: area = 2 x triangle PLS = 4 | key D correct |
| 2024_FN_Q5 | fats 20 + 20 + 5 = 45% of 2000 = 900 kcal, at 9 kcal/g | 100 g, key C correct |
| 2024_AN_Q9 | renewables 40% (2007) and 65% (2023) | +62.5%, key D correct |
| 2021_FN_Q8 | the polygon captioned (c) inside its picture has a notch; the bank lists that picture as option A | concave: key A correct (note: picture captions and option letters are crossed, see the Analytical section 6.3) |
| 2021_FN_Q9 | P cost 5400, so Q cost 7200, +25% gives 9000 against marked 10000 | 10%, key C correct |
| 2021_AN_Q9 | units 100, 200, 300; Year 3: 0.85 SP - 300 = 210 gives 600; Year 2: 0.87 SP - 400 = 296 gives 800 | 4 : 3, key A correct |
| 2020_FN_Q10 | revenue 500, 700, 800, 600, 400 = 3000 against cost 2500 | 20% profit, key C correct |
| 2018_FN_Q09 | exterior-angle chase through D and C | angle BCD minus angle BAD, key A correct |
| 2017_FN_Q07 | at 525 m: P is the peak, Q lies inside the higher loop; R, S, T are lower | R, S, T, key C correct |
| 2017_AN_Q10 | contour lines are most tightly packed at R | key C correct |
All 14 agree with the bank. The picture of 2026_FN_Q8 and 2017_AN_Q10 prints the numbers that the key needs, so no rewrite is required.

### 6.4 Verified gaps for the plan
| # | Gap | Tag | Anchor |
|---|---|---|---|
| 1 | Same-price profit and loss: the loss is always (p/10)^2 percent | CORE | 2024_AN_Q5 |
| 2 | Averages with a corrected entry: change in total over n | CORE | 2025_FN_Q3 |
| 3 | Ratio with a constant added (solve for the multiplier) | CORE | 2021_AN_Q8 |
| 4 | Total-count constraint from a ratio (multiples of the ratio sum) | CORE | 2021_FN_Q10 |
| 5 | Value share from a count ratio | CORE | 2024_FN_Q8 |
| 6 | Reading a table cost, profit, marked price, discount | CORE | 2021_FN_Q9, 2021_AN_Q9 |
| 7 | Stock and portfolio profit from units, not rupees | GATE+ | 2026_AN_Q4 |
| 8 | Percent increase of a share against percentage points | CORE | 2024_AN_Q9 |
| 9 | Selection with repetition (stars and bars) against permutations | CORE | 2025_FN_Q10, 2024_AN_Q4 |
| 10 | Inclusion-exclusion for restricted arrangements | CORE | 2017_FN_Q09 |
| 11 | Probability: complement for "at least two identical", binomial for exact counts, without-replacement draws | CORE | 2021_FN_Q2, 2025_FN_Q8, 2018_FN_Q10, 2017_AN_Q05 |
| 12 | Mode of a binomial by ratio of adjacent terms | GATE+ | 2018_FN_Q10 |
| 13 | Prime-sum counting on two dice | CORE | 2026_AN_Q10 |
| 14 | Digit count by scientific notation | CORE | 2017_AN_Q06 |
| 15 | Smallest multiplier for a perfect square or cube (prime exponents) | CORE | 2017_FN_Q02 |
| 16 | Equation and inequality comparisons of f and g over the whole line | GATE+ | 2023_FN_Q07, 2017_AN_Q09 |
| 17 | Polynomial identity: reduce powers with the root's own equation | GATE+ | 2022_FN_Q3 |
| 18 | Surface and volume under rolling (circumference is the edge that is joined) | CORE | 2024_FN_Q2, 2021_FN_Q4 |
| 19 | Annulus packing, square in circle, cube diagonal angle | CORE | 2020_FN_Q5, 2018_FN_Q03, 2021_AN_Q6 |
| 20 | Similar triangles, parallel lines, angle chase | CORE | 2025_FN_Q7, 2018_FN_Q09, 2025_AN_Q9 |
| 21 | Convexity test: the segment between two points must stay inside | SHOULD | 2021_FN_Q8 |
| 22 | Compass maps and contour plots (spacing = steepness; closed loops are peaks or pits) | CORE | 2025_FN_Q5, 2017_FN_Q07, 2017_AN_Q10 |
| 23 | Bar-chart aggregates and profit percentage over total cost | CORE | 2020_FN_Q10, 2021_AN_Q9 |
| 24 | Function written with max (hockey stick) and step-function area | GATE+ | 2026_FN_Q8, 2022_FN_Q2 |
| 25 | Knockout counting (n - 1) | CORE | 2026_FN_Q3 |
| 26 | Time-speed-distance, time and work, pipes | LATER | no PYQ |

### 6.5 PYQ coverage
All 53 PYQs map to a module in section 3. Module marks (bank): module 1 15, module 2 16, module 3 22, module 4 17, module 5 16. Nothing falls outside the plan.

### 6.6 Rejected
Mixture and alligation as a standalone chapter (one question in the whole bank), Venn-diagram set problems, clock and calendar problems, permutations of identical objects with large cases: no PYQ asks them.
