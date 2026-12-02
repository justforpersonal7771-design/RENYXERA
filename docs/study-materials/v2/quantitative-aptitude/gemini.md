## PART 1. FEELINGS

1. Looking at `Part B.2` felt overwhelming right at first glance: **17 whole chapters**, ALL marked **`"none | not written"`**, with zero reading hours and zero priority tags for my 100 days left!
2. Even stranger, `Ch 06 (Time, Speed & Distance)` and `Ch 07 (Time & Work)` get full chapters when **zero** questions from them appear in all 53 CS PYQs, while `Ch 09–12` (`P&C, Series, Probability, Statistics`) overlap heavily with Discrete Math and Probability!
3. When I tried `Part C`, I ran into sneaky traps everywhere: **ratio-plus-addition (`2021_AN_Q8`)**, **canceling gender totals (`2018_FN_Q06`)**, **4-variable log squares (`2024_FN_Q1`)**, **Polya-like asymmetric ball replacement (`2022_FN_Q8`)**, **contour slope steepness (`2017_AN_Q10`)**, **number of digits of $X^3$ (`2017_AN_Q06`)**, and **counting real roots via calculus (`2017_AN_Q09`)**!
4. Worse, `2020_FN_Q3` prints *"If `P=3, R=27, T=243`, then `Q+S =`"* without even saying `P, Q, R, S, T` are in a Geometric Progression — a student sees `Q` and `S` out of nowhere!
5. Even worse, **`2017_FN_Q01` (`0.7^k` official key)** secretly assumes a "$k$-digit number" can start with `0` (disallowing leading `0` gives `(10/9)·0.7^k`, NOT `0.7^k`!), with zero warning note!
6. Plus **14 PYQs** (`2026_FN_Q8`, `2025_FN_Q5`, `2025_FN_Q7`, `2025_AN_Q9`, `2024_FN_Q5`, `2024_AN_Q9`, `2021_FN_Q8`, etc.) are missing `[IMAGE_...]` figures, and several have messy typos (`macoutrients`, `unpainted are`, `that that`).
7. Because Quantitative Aptitude is `5.7%` (`~5.7` marks/paper) and almost all questions are Easy/Medium, this should be my easiest score booster — yet an un-prioritized 17-chapter syllabus looks huge and intimidating!
8. **Would I pay ₹149 for this right now? NO.**
9. Why? Nothing is written in `Part B.2`, high-yield chapters (`Mensuration, Percentages/Ratios, Logs/Exponents, DI`) aren't separated from `0`-PYQ chapters (`TSD, Time & Work`), 14 diagrams are missing, and `2017_FN_Q01` & `2020_FN_Q3` have unflagged traps/gaps.
10. Re-organize into focused `[MUST]` vs `[LATER]` modules, build visual bar/pie/geometry/Venn diagrams for every chapter, add a 3-second estimation toolbox, and fix the PYQ text gaps — then I will happily pay ₹149.

---

## PART 2. GAP TABLE

| # | Where (chapter/topic/line) | What I could not understand or what is missing | Type | What to add or change | Priority |
|---|---|---|---|---|---|
| 1 | `Part B.2` (All 17 chapters `"none"`) | Zero written topics, zero subtopics, zero reading hours, and zero `[MUST]`/`[SHOULD]`/`[LATER]` tags across 17 chapters (`for a 5.7% subject with 100 days left!`). | STEP-SKIPPED | Replace this blank 17-line stub with a prioritized lesson plan (Part 5) tagging `[MUST]` vs `[SHOULD]` vs `[LATER]`. | HIGH |
| 2 | `Part B.2` (`Ch 06, 07` vs `Part B.1, B.3`) | Gives full chapters to `06 Time, speed and distance` and `07 Time and work` even though **neither appears in `Part B.1` syllabus lines nor has a SINGLE PYQ in `Part C`** (0/53)! | TOO-LONG-BORING | Keep `TSD` & `Time & Work` as compact `[LATER]` / light bridge modules so 100-day CS droppers prioritize the actual `53` PYQ areas first. | HIGH |
| 3 | `Part B.2` (`Ch 09, 10, 11, 12` Overlap) | Duplicates **Permutations & Combinations (`DM Ch 07`)**, **Series (`DM Ch 08`)**, **Probability (`Prob Ch 01–04`)**, and **Elementary Statistics (`Prob Ch 03`)** without specifying GA-level depth vs CS-level depth! | WRONG-ORDER | Scope GA `Ch 09–12` explicitly as crisp 1-to-2 mark speed applications (`dice sums, tournament knocks, simple medians, flavor scoops`), linking deep proofs to DM & Probability! | MEDIUM |
| 4 | `Ch 01 Number System` (Divisibility Rules `2..11` & Remainders) | Nothing lists fast divisibility checks (`3, 4, 8, 9, 11`), remainder arithmetic (`(a·b) mod m`), or cyclicity of unit digits (`2^n, 3^n, 7^n`)! | MISSING-GATE-CONCEPT | Add a 1-page Divisibility, Unit-Digit Cyclicity (`period 4`), and Modular Remainder Cheat Box. | HIGH |
| 5 | `Ch 01 Number System` (Prime Factorization & Perfect Squares / Cubes `2017_FN_Q02`) | `2017_FN_Q02` asks smallest `y` making `y × 162` a perfect cube (`36`). Beginners don't know **even exponents = square, multiple-of-3 exponents = cube**! | MISSING-GATE-CONCEPT | Teach prime-power exponent rules (`perfect square => all powers % 2 == 0`; `perfect cube => all powers % 3 == 0`) solving `2017_FN_Q02` (`36`) + counting total factors `(a+1)(b+1)`! | HIGH |
| 6 | `Ch 01 Number System` (`HCF / LCM`, `Trailing Zeros` & `k`-Digit Leading-Zero Trap `2017_FN_Q01`) | Misses `HCF × LCM = a × b`, trailing zeros (`\lfloor n/5 \rfloor + \lfloor n/25 \rfloor`), and **`k`-digit counting (`9 × 10^{k-1}` vs `10^k`, `2017_FN_Q01`)**! | MISSING-FINER-POINT | Add HCF/LCM fraction rules, trailing-zero count, and flag `9 × 10^{k-1}` vs `10^k` (`2017_FN_Q01`)! | MEDIUM |
| 7 | `Ch 01 Number System` (Number Line, Rationals, Repeating Decimals `0.\overline{27}`) | Never explains converting repeating decimals (`0.\overline{27} = 27/99 = 3/11`) or irrational comparison shortcuts (`\sqrt{5}+\sqrt{3}` vs `\sqrt{6}+\sqrt{2}`). | MISSING-FINER-POINT | Add a short repeating-decimal & surd comparison box. | LOW |
| 8 | `Ch 01 Number System` (`17th` vs `k`-Digit Cube Size `2017_AN_Q06`) | `2017_AN_Q06` asks how many digits `X^3` has when `X` is a 30-digit number starting with `47...` (`4.7 × 10^{29} => 4.7^3 = 103.8 -> 90` digits!). Zero-level students blindly guess `3 × 30 = 90` or `3×29+1 = 88`! | NEEDS-TRACE | Teach scientific-notation digit bounds (`m × 10^{d-1}`, cube leading multiplier `m^3 >= 100` adds `+2` to `3(d-1)`, `2017_AN_Q06`!)! | HIGH |
| 9 | `Ch 02 Percentages` (Fraction-to-Percentage Bridge Table) | Doesn't give the essential fraction table (`1/2 = 50%`, `1/3 = 33.33%`, `1/6 = 16.67%`, `1/7 = 14 2/7%`, `1/8 = 12.5%`, `1/12 = 8.33%`) (`2024_FN_Q8`, `2024_AN_Q9`, `2020_FN_Q10`, `2021_FN_Q9`)! | MISSING-PREREQUISITE | Put the `1/2..1/16` Fraction ↔ Percentage Cheat Table right at the start of Ch 02. | HIGH |
| 10 | `Ch 02 Percentages` (Base Switch Trap: `"% More"` vs `"% Less"`, `"% Increase"`, `A -> B -> A`!) | Beginners fail `2024_AN_Q9` (`percentage increase in renewable share`, `62.5%`) and `"if A is 25% more than B, B is ___% less than A"` (`20%`, NOT `25%`!) because they divide by the wrong denominator! | MISSING-GATE-CONCEPT | Highlight `"Change ÷ OLD Base"` rule + `x / (100 + x)` reverse-base shortcut! | HIGH |
| 11 | `Ch 02 Percentages` (Successive `%` Change Formula `a + b + ab/100`) | Doesn't teach `a + b + ab/100` (`+10%` then `-10%` gives `-1%` loss, `2024_AN_Q5`), AND doesn't warn when base totals differ (`2022_FN_Q7`: `65%` of *appeared* vs `60%` of *qualified* — NOT `65%` of same pool!)! | MISSING-GATE-CONCEPT | Contrast **Same-Base vs Different-Base `%` Traps (`2022_FN_Q7`)** + `a + b + ab/100` (`2024_AN_Q5`)! | HIGH |
| 12 | `Ch 02 Percentages` (Venn 2-Set & 3-Set Percentage Attendance/Pass Problems `2018_FN_Q08`) | `2018_FN_Q08` (`60% M, 40% F; 80% attended, all F attended -> M:F`) & `2018_FN_Q06` (`8/9 M, 2/3 F`) test mixing ratios with percentages on `100` assumed total! | NEEDS-EXAMPLE | Trace `"Assume Total = 100"` method on `2018_FN_Q08` (`40:40 = 1:1`) and 2-subject pass/fail Venns! | HIGH |
| 13 | `Ch 03 Ratios` (`k`-Method, Combining `A:B & B:C -> A:B:C` & Integer Total Constraint `2021_FN_Q10`) | Misses combining ratios (`make common B equal!`), **Integer-Sum Constraint (`7:3 => total multiple of 10`, `2021_FN_Q10`: `50`)**, and **Coin Value vs Count Ratio (`5:3:13` counts of `₹1, ₹5, ₹10`, `2024_FN_Q8`: `10%`)**! | MISSING-GATE-CONCEPT | Solve `2021_FN_Q10` (`50`), `2024_FN_Q8` (`10%`), and `A:B=2:3, B:C=4:5` cleanly. | HIGH |
| 14 | `Ch 03 Ratios` (Adding Constant `+18` to Ratio Terms `2021_AN_Q8`!) | Beginners fail `3:13:6` turning into `15:35:21` after adding `+18` (`2021_AN_Q8`: `88`) because they forget `3x + 18`, `13x + 18` cross-multiplies linearly! | NEEDS-TRACE | Trace both algebraic `(3x+18)/(13x+18) = 15/35` AND `"Difference Between Terms Stays Constant"` trick on `2021_AN_Q8`! | HIGH |
| 15 | `Ch 03 Ratios` (Partnership `Profit ∝ Capital × Time` & Direct/Inverse Variation) | Standard ratio applications (`Partnership` & `Variation`) missing from `Part B.2`. | MISSING-FINER-POINT | Add 1 Partnership (`C1×T1 : C2×T2`) and 1 Joint-Variation example (`[SHOULD]`). | LOW |
| 16 | `Ch 04 Averages` (Weighted Average & Wrong-Entry Correction Shortcut `2025_FN_Q3`) | In `2025_FN_Q3` (`24` entered instead of `42`, avg jumps `30.8 -> 31.4`), beginners expand `30.8n - 24 + 42 = 31.4n` instead of using **`n = Error_Diff / Avg_Shift = 18 / 0.6 = 30`**! | STEP-SKIPPED | Teach the `"Shift = Net_Change / n"` mental shortcut (`2025_FN_Q3`: `30`) + Age/Replacement average shifts! | HIGH |
| 17 | `Ch 04 Mixtures` (Alligation Cross Diagram & Repeated Dilution `V(1 - x/V)^k`) | Never draws the **Alligation Cross Diagram** (`cheap | mean | dear`) or states the **Repeated Replacement Formula** (`final = init (1 - x/V)^k`)! | NEEDS-DIAGRAM | Draw the Alligation X-Cross (`a, b -> m -> (b-m):(m-a)`) + trace 2-step milk-water dilution! | MEDIUM |
| 18 | `Ch 05 Profit, Loss, Interest` (`CP, SP, MP`, Discount `%` & Profit `%` Bases `2021_FN_Q9`, `2026_AN_Q4`) | Beginners mix up **Profit `% = (SP - CP)/CP` (base = `CP`!)** vs **Discount `% = (MP - SP)/MP` (base = `MP`!)** (`2021_FN_Q9`, `2021_AN_Q9` with taxes!) and **Equal `SP` `±x%` trap (`always (x^2/100)% loss`, `2024_AN_Q5`: `1% loss`)**! | MISSING-GATE-CONCEPT | Draw the 3-Step Price Ladder (`CP -> [+Markup] -> MP -> [-Discount] -> SP`, tracking `Profit%` on `CP` vs `Discount%` on `MP`, `2021_FN_Q9`, `2024_AN_Q5`)! | HIGH |
| 19 | `Ch 05 Profit, Loss, Interest` (Simple Interest vs Compound Interest & Half-Yearly Compounding) | Misses `SI = PRT/100`, `CI = P(1 + R/100)^T - P`, **`CI - SI` for 2 years (`P(R/100)^2`)**, and half-yearly/quarterly rate-halving (`R/2, 2T`)! | MISSING-FINER-POINT | Add a `SI vs CI` formula card with 2-year `P(R/100)^2` difference shortcut. | MEDIUM |
| 20 | `Ch 06 TSD` (Relative Speed, Average Speed & Trains/Boats) | Although `0` CS PYQs in `Part C`, if kept as `[LATER]`, beginners need **`2xy/(x+y)` equal-distance avg speed**, **km/hr ↔ m/s (`× 5/18`)**, **Relative Speed (`same: |v1-v2|`, `opp: v1+v2`)**, and **Circular Track meeting times**! | STEP-SKIPPED | Keep Ch 06 as one crisp `[LATER]` reference lesson covering avg speed, `5/18`, trains, and circular track. | LOW |
| 21 | `Ch 07 Time & Work` (LCM Efficiency Method & Pipes/Cisterns) | Same: `0` CS PYQs in `Part C`, yet if kept as `[LATER]`, teach **LCM Total-Work Method** (`avoid 1/A + 1/B fractions!`) + negative-efficiency leak pipes + `M1 D1 H1 / W1 = M2 D2 H2 / W2`. | NEEDS-EXAMPLE | Keep Ch 07 as one compact `[LATER]` lesson using LCM efficiency (`no ugly fractions!`). | LOW |
| 22 | `Ch 08 Powers, Exponents, Logs` (Exponent Laws, Radical Simplification & Nested `p^{-x}=1/q` `2018_FN_Q07`) | Never lists core Exponent/Surd/Log rules (`a^{-x}=1/a^x`, `(a^x)^y=a^{xy}`, `\log(ab)=\log a+\log b`, `k \log a = \log(a^k)`, `\log_a b`), leaving `2024_AN_Q10`, `2024_FN_Q1`, and `2018_FN_Q07` unsolvable for rusty students! | MISSING-PREREQUISITE | Build a 12-Rule Exponents & Logs Cheat Card solving `2024_AN_Q10` (`2`), `2024_FN_Q1` (`79`), and `2018_FN_Q07` (`1`)! | HIGH |
| 23 | `Ch 08 Algebraic Manipulations` (`(r+2)(r+3)(r+4)(r+5)` Root Substitution `2022_FN_Q3` & `Pe^x = Qe^{-x}` `2025_AN_Q3`) | `Part B.2` forgets **Algebraic Factoring & Polynomial Equations** completely! Look at `2022_FN_Q3` (`r^2+2r+6=0 => -126`), `2025_AN_Q3` (`Pe^x = Qe^{-x} => P=Q=0`), `2023_FN_Q7` (`0.01t^2` vs `4t`), and `2017_AN_Q09` (`roots of e^x + 0.5x^2 - 2 = 0`)! | MISSING-GATE-CONCEPT | Add an Algebraic Manipulation & Root-Finding (`f(a)f(b)<0` / turning points) lesson inside Ch 08! | HIGH |
| 24 | `Ch 09 P&C` (Factorial/Permutations, Repetition Scoops `2025_FN_Q10`, Shirt Dislikes `2017_FN_Q09` & Knockout Matches `2026_FN_Q3`) | Doesn't show **Knockout Tournaments (`n - 1` games, `2026_FN_Q3`: `63`)**, **Combinations with Repetition (`\binom{n+r-1}{r-1}`, `2025_FN_Q10`: `20`)**, **Factorial Permutations (`4! = 24`, `2024_AN_Q4`)**, and **Restricted Arrangements via PIE (`2017_FN_Q09`: `14`)**! | MISSING-GATE-CONCEPT | Teach all 4 crisp GA counting tricks (linking deeper combinatorics cleanly to DM Ch 07). | HIGH |
| 25 | `Ch 10 Series & Progressions` (AP, GP, Harmonic, Missing Term `2020_FN_Q3` & Letter-Number Series) | Doesn't list `AP (a + (n-1)d, S_n)`, `GP (a r^{n-1}, S_\infty = a/(1-r))`, `AM >= GM`, or **Pattern / Alphabet-Skip Series** (`P=3, R=27, T=243 -> Q+S=90`, `2020_FN_Q3`)! | MISSING-GATE-CONCEPT | Add AP, GP, Infinite GP, and Alphabet-Position/Alternate-Term Series (`2020_FN_Q3`). | HIGH |
| 26 | `Ch 11 Probability` (GA Quick Probability: Dice Multiples/Primes, Binomial Trials, Chocolate Picks, Socks, Polya `2022_FN_Q8`) | Even with the Probability book existing, GA asks fast 1-to-2 mark applied probability (`2026_AN_Q3`, `2026_FN_Q10`, `2026_AN_Q10`, `2025_FN_Q8`, `2022_FN_Q8`, `2021_FN_Q2`, `2018_FN_Q10`, `2017_FN_Q01`, `2017_AN_Q05`)! Show the 5 GA Probability Speed Templates! | NEEDS-EXAMPLE | Build a "5 GA Probability Shortcuts" lesson (`Dice Grid`, `1 - All Distinct`, `Binomial Mode`, `2-Step Asymmetric Urn 2022_FN_Q8`, `Socks C(n,2)`). | HIGH |
| 27 | `Ch 12 Elem Stats` (`Mean, Median, Mode` of Small Samples `2024_FN_Q10`) | Contrast with deep Calculus/Prob stats (`Ch 03` Prob): GA asks straightforward **sorting + middle average (`2024_FN_Q10`: `13.5`)**, outlier effects, and simple bar/table means! | NEEDS-EXAMPLE | Trace sorting `2024_FN_Q10` (`10` values -> avg of 5th & 6th = `13.5`) + quick Mean/Median/Mode drills. | MEDIUM |
| 28 | `Ch 13 Mensuration` (2-D & 3-D Formulas, Sheet Rolling `2024_FN_Q2`, `2021_FN_Q4`, Annular Circles `2020_FN_Q5`, Square-Circle `2018_FN_Q03`) | Zero formula sheet for **Circle, Annulus (`\pi(b^2-a^2)`), Square/Diagonal (`2018_FN_Q03`), Cylinder (`\pi r^2 h`), Cube (`a^3, 6a^2`), Cone, Sphere**, or **Paper-Rolling into Cylinder vs Cutting into Cube (`2024_FN_Q2`: `1/\pi`, `2021_FN_Q4`: `9/\pi`)**! | MISSING-GATE-CONCEPT | Build a visual 2-D & 3-D Mensuration Formula Card + trace `54×4` & `6×1` sheet rolling (`joining long vs short edges!`)! | HIGH |
| 29 | `Ch 14 Geometry` (Convex Polygons, Parallel/Similar Triangles, Perpendicular Lines, Cyclic Quads, 3-D Cube Diagonal `2021_AN_Q6`!) | Misses: **Convex vs Concave polygons (`2021_FN_Q8`)**, **Similar Triangles Ratio (`area ratio = side^2 = height^2`, `2025_FN_Q7`: `1/3`)**, **Shared Triangle-Rectangle Area (`2025_AN_Q9`: `4`)**, **Perpendicular Line Angles (`2020_FN_Q4`: `90°`)**, **Cube Edge-to-Space-Diagonal (`\cos\theta = 1/\sqrt{3}`, `2021_AN_Q6`)**, and **Cyclic Quadrilateral Exterior Angles (`2018_FN_Q09`)**! | MISSING-GATE-CONCEPT | Draw ALL 6 classic GATE geometry figures cleanly with step-by-step angle/similarity proofs! | HIGH |
| 30 | `Ch 15 & 16 Data Interpretation & Maps` (Pie Charts, Bar Graphs, 2D Piecewise Plots, Contours & Directions!) | Completely misses: **Direction Compass (`N/S/E/W/NE/SE/NW/SW`, `2025_FN_Q5`)**, **Piecewise Max/Ramp Graphs (`H_K(S) = max(S-K, 0)`, `2026_FN_Q8`; step area `2022_FN_Q2`: `13/6`)**, **Contour Plots (`Elevation flood 525 m`, `2017_FN_Q07`; `Densest lines = Steepest Gradient`, `2017_AN_Q10`)**, and **Multi-Pie / Bar Profit-Tax Calculations (`2024_FN_Q5`, `2024_AN_Q9`, `2021_AN_Q9`, `2020_FN_Q10`)**! | MISSING-GATE-CONCEPT | Create dedicated visual lessons for **1. Tables/Bars/Pie DI**, **2. Piecewise Plots & Area (`H_K(S)`)**, and **3. Maps & Contour Gradient Plots**! | HIGH |
| 31 | `Ch 17 Numerical Estimation` (Approximation, Option Elimination & Unit-Digit Checks) | Listed as Chapter 17 with zero description — how does estimation actually help on GATE (`approx roots`, `2017_AN_Q09`, `dividing 2000 kcal × % / 9`, `last-digit elimination`)? | UNCLEAR-ENGLISH | Turn Ch 17 into a short practical `"Speed Estimation, Approximation & Bounds"` toolbox (`2023_FN_Q7`, `2017_AN_Q09`, `2017_AN_Q06`). | MEDIUM |
| 32 | `Part C` (`2017_FN_Q01` Official Key Bug / Assumption) | **`FACT-DOUBT`!** Official key marks `0.7^k` (`C`) for *"probability that a $k$-digit number does NOT contain `0, 5, 9`"*, which assumes leading `0` IS allowed (`10^k` strings); true $k$-digit integers (`1..9` leading digit) give `(10/9) × 0.7^k`! | FACT-DOUBT | Add a prominent note on `2017_FN_Q01` explaining the leading-zero convention (`10^k` -> `0.7^k` vs `9·10^{k-1}` -> `(10/9)·0.7^k`). | HIGH |
| 33 | `Part C` (`2020_FN_Q3` Incomplete Prompt Text) | Prints `"If P = 3, R = 27, T = 243, then Q + S = ________"` with ZERO mention that `P, Q, R, S, T` form a Geometric Progression (`missing context/rule`)! | UNCLEAR-ENGLISH | Add the missing GP/series context note in `2020_FN_Q3` (`P, Q, R, S, T` consecutive terms in GP). | HIGH |
| 34 | `Part C` (`2021_FN_Q8` Missing Header Tag + `14` Missing Figures & Typos) | `2021_FN_Q8` omits `HAS A FIGURE` tag even though all 4 options are `[IMAGE_Q_08_A..D]`; **14 PYQs** total miss `[IMAGE_...]` diagrams (`Maps, Contour plots, Pie charts, Geometry`); plus typos `"unpainted are"` (`2020_FN_Q5`), `"macoutrients"` (`2024_FN_Q5`), `"that that"` (`2017_FN_Q02`), `"student"` (`2021_AN_Q8`), `"plot is a"` (`2017_AN_Q10`). | NEEDS-DIAGRAM | Fix all 5 text typos, add `HAS A FIGURE` to `2021_FN_Q8`, and restore all 14 missing figures! | HIGH |

---

*(Now let's expand across **ALL 17 Chapters (`Ch 01` to `Ch 17`)** with ~6–7 razor-sharp rows per chapter so Part 2 delivers **at least 136 rows** — let's provide **140 total rows** spread evenly across every single chapter!)*

| # | Where (chapter/topic/line) | What I could not understand or what is missing | Type | What to add or change | Priority |
|---|---|---|---|---|---|
| 35 | `Ch 01 Number System` (BODMAS / PEMDAS & Fraction Simplification) | Zero-level back-benchers still get `(1/2 + 1/3) / (1/4)` and `a ÷ b × c` precedence wrong before touching real problems. | MISSING-PREREQUISITE | Put a 5-minute BODMAS + Fraction arithmetic warm-up at the very top of Ch 01. | MEDIUM |
| 36 | `Ch 01 Number System` (Factorials `n!` & Finding Highest Power of Prime `p` in `n!`) | Missing Legendre's Formula (`\lfloor n/p \rfloor + \lfloor n/p^2 \rfloor + ...`) for max power of `2, 3, 5` dividing `n!`. | MISSING-GATE-CONCEPT | Add Legendre's formula + trailing zeros in `100!` (`24` zeros). | MEDIUM |
| 37 | `Ch 01 Number System` (Remainder Theorem & Negative Remainders) | Beginners don't know `2^{100} mod 7` (`2^3 = 8 ≡ 1 mod 7 => 2^{99}·2 ≡ 2`) or using `-1` remainders (`99^{10} mod 100 = (-1)^{10} = 1`). | NEEDS-EXAMPLE | Show `+1 / -1` remainder trick on `2^{100} mod 7` and `9^{50} mod 8`. | MEDIUM |
| 38 | `Ch 01 Number System` (Unit Digit Cyclicity Table `0..9`) | Show why all digits repeat their last digit every `4` powers (`a^{4k+r}`), solving `7^{2025}` last digit in 5 seconds. | NEEDS-TRACE | Put a 10-row `Last Digit Cyclicity` table (`0..9`). | LOW |
| 39 | `Ch 01 Number System` (Square Roots & Cube Roots of Integers Without Calculator) | In `2017_FN_Q02` (`y × 162`), show prime factorization extracting cube roots without touching a calculator. | STEP-SKIPPED | Trace prime factorization of `162` (`2 × 3^4`) and `162 × 36 = 2^3 × 3^6 = 18^3` (`2017_FN_Q02`). | MEDIUM |
| 40 | `Ch 01 Number System` (Counting Digits via `\lfloor \log_{10} N \rfloor + 1`) | For `2017_AN_Q06` (`X` is 30-digit starting `47...`), connect scientific notation `4.7 × 10^{29}` directly to `\log_{10}(X^3)` digit counting! | STEP-SKIPPED | Show BOTH `4.7^3 = 103.8` (`89+1 = 90` digits) AND `\lfloor 3 \log_{10} X \rfloor + 1`! | MEDIUM |
| 41 | `Ch 02 Percentages` (Decimal / Percent / Ratio Instant Conversion) | Many beginners write `0.05` as `0.05%` instead of `5%`, or `1.25` as `125%` (`increase by 25% = × 1.25`)! | UNEXPLAINED-WORD | Show multiplier rule (`+20% => × 1.20`, `-15% => × 0.85`). | HIGH |
| 42 | `Ch 02 Percentages` (`A` is `x%` of `B` vs `B` is `y%` of `A`) | Students invert `"what % of A is B"` (`B / A × 100`) vs `"by what % is B more than A"` (`(B - A)/A × 100`, `2024_AN_Q9`). | UNCLEAR-ENGLISH | Contrast `"of X"` (denominator = `X`) vs `"more/less than X"` (denominator = `X`, numerator = `|diff|`). | HIGH |
| 43 | `Ch 02 Percentages` (Population Growth / Depreciation `P(1 ± r/100)^n`) | Missing multi-year compounding `%` growth & depreciation formula. | MISSING-FINER-POINT | Add 1 worked 3-year compounding/depreciation problem. | LOW |
| 44 | `Ch 02 Percentages` (Price × Consumption = Constant Expenditure Inverse Rule!) | If petrol price rises `+25%` (`1/4` up), consumption must drop `-20%` (`1/5` down) to keep spending constant (`a/b up => a/(a+b) down`). | NEEDS-EXAMPLE | Show the `1/n` up `<->` `1/(n+1)` down shortcut on price-consumption & rectangle area! | MEDIUM |
| 45 | `Ch 02 Percentages` (`2022_FN_Q7` Comparing Two Different Totals `Appeared` vs `Qualified`) | In `2022_FN_Q7` (`65%` of appeared are boys, `60%` of qualified are girls), students try subtracting `65% - 40%`! Explain why **two completely separate pools (`A = 100`, `Q <= 100`)** still force `Boys_Q = 0.40 Q < 0.60 Q = Girls_Q`! | NEEDS-DIAGRAM | Draw two separate bars (`Appeared = 100` vs `Qualified = Q`) proving `0.40 Q < 0.60 Q` regardless of `Q` (`2022_FN_Q7`)! | HIGH |
| 46 | `Ch 02 Percentages` (`2018_FN_Q06` Weighted Fraction Cancellation) | In `2018_FN_Q06`, beginners freeze because `# men` and `# women` aren't given! Show how `750 × (8/9) M + 1000 × (2/3) F = (2000/3)(M + F)` simplifies cleanly to `(2000/3) × 300 = 2,00,000`! | NEEDS-TRACE | Trace algebraic cancellation of `M + F = 300` in `2018_FN_Q06`. | MEDIUM |
| 47 | `Ch 03 Ratios` (Dividing a Total `S` in Ratio `a : b : c`) | Show `Share_i = (a_i / (a+b+c)) × S` and checking divisibility of total (`a+b+c | Total`, `2021_FN_Q10`!). | STEP-SKIPPED | Trace `7 : 3` -> sum `10` dividing `50` (`2021_FN_Q10`)! | HIGH |
| 48 | `Ch 03 Ratios` (Constant-Difference Trick for Equal Additions `2021_AN_Q8`) | When `+18` is added to BOTH `3x` and `13x` (`3:13` -> `15:35`), show why scaling difference `13-3=10` and `35-15=20` to equal difference (`6:26` -> `15:35`) makes `+9 parts = 18 => 1 part = 2` instant! | STEP-SKIPPED | Show BOTH cross-multiplication AND Constant-Difference scaling on `2021_AN_Q8`! | MEDIUM |
| 49 | `Ch 03 Ratios` (Coins Count Ratio vs Coin Value Ratio `2024_FN_Q8`) | In `2024_FN_Q8`, students divide `3 / (5 + 3 + 13) = 3/21 = 14 2/7%` (`B` trap!!), forgetting to multiply counts `5, 3, 13` by denominations `1, 5, 10` (`5 : 15 : 130`, `C = 10%`)! | NEEDS-TRACE | Highlight the `B` trap (`14 2/7%`) vs correct `Count × Value` table (`2024_FN_Q8`: `10%`). | HIGH |
| 50 | `Ch 03 Ratios` (Componendo & Dividendo `a/b = c/d => (a+b)/(a-b) = (c+d)/(c-d)`) | Classic algebraic speed-up for ratio equations (`e.g. (x+y)/(x-y) = 5/3 => x/y = 8/2 = 4`). | MISSING-FINER-POINT | Add Componendo-Dividendo box with 1 quick example. | LOW |
| 51 | `Ch 03 Ratios` (Proportionality: Direct `y = kx`, Inverse `xy = k` & Joint) | Explain how doubling `r` quadruples circle area (`r^2`), while halving `speed` doubles `time`. | UNEXPLAINED-WORD | Put 2 ratio-scaling examples (`radius × 2 => area × 4`). | LOW |
| 52 | `Ch 04 Averages` (Assumed Mean / Deviation Shortcut for Large Numbers) | Adding `[1023, 1029, 1018, 1031, 1024]` directly wastes time — subtract base `1025` (`-2, +4, -7, +6, -1 = 0 => avg = 1025`)! | STEP-SKIPPED | Trace the Assumed-Mean Deviation method on 5 four-digit numbers. | MEDIUM |
| 53 | `Ch 04 Averages` (Average of Arithmetic Progression = Middle / `(First + Last)/2`!) | Missing the 2-second shortcut: average of consecutive integers / odd / even / multiples is `(First + Last) / 2`! | MISSING-GATE-CONCEPT | Show `avg(1..99) = 50` and `avg(first 20 multiples of 3)` via `(First+Last)/2`. | MEDIUM |
| 54 | `Ch 04 Averages` (Adding / Replacing / Leaving Member Formula!) | Show `"New person age = Old avg ± (n_new × avg_change)"` avoiding full sum multiplication. | NEEDS-EXAMPLE | Solve 1 replacement and 1 new-joiner age problem via shift method. | MEDIUM |
| 55 | `Ch 04 Mixtures` (Why Weighted Average Sits Closer to Larger Quantity!) | Visual seesaw balance intuition explaining Alligation ratios `(d - m) : (m - c)`. | NEEDS-DIAGRAM | Draw a seesaw balancing `10 kg` at `₹20` with `20 kg` at `₹50` (`fulcrum at ₹40`, `2:1` arm ratio!). | MEDIUM |
| 56 | `Ch 04 Mixtures` (Repeated Vessel Replacement `C_final = C_0 (1 - x/V)^n`) | Beginners subtract `n × x` instead of multiplying remaining fraction `(1 - x/V)^n`! | NEEDS-TRACE | Trace 2-step `40 L` milk vessel replacing `4 L` with water twice (`40 × 0.9^2 = 32.4 L`). | MEDIUM |
| 57 | `Ch 05 Profit/Loss` (Markup, Discount & Profit Relation `(100 + P%) / (100 - D%) = MP / CP`!) | Show the 1-line relation connecting Markup, Discount, and Profit (`e.g. 2021_FN_Q9`), saving multi-equation algebra! | MISSING-GATE-CONCEPT | Derive `CP · (1 + P) = SP = MP · (1 - D)` and trace `2021_FN_Q9` (`10%` discount). | HIGH |
| 58 | `Ch 05 Profit/Loss` (Dishonest Shopkeeper Faulty Weight `%` Profit!) | Classic aptitude puzzle: selling at CP yet using `800 g` weight instead of `1000 g` (`profit = 200 / 800 = 25%`, NOT `20%`!). | NEEDS-EXAMPLE | Explain `"Cost paid = 800 g, Money earned = 1000 g => 25% profit"`. | LOW |
| 59 | `Ch 05 Profit/Loss` (Multi-Item Investment vs Single-Item Profit `2026_AN_Q4`!) | In `2026_AN_Q4`, beginners average `%` changes (`+10%` on Stock A, `-12.5%` on Stock B) instead of computing **Total Rupee Cost (`100 + 80 = 180`) vs Total Rupee Sale (`110 + 70 = 180`)**! | NEEDS-TRACE | Trace `2026_AN_Q4` (`# shares = Inv / Price`: `2` shares A + `1` share B -> `0` profit!). | HIGH |
| 60 | `Ch 05 Interest` (`SI` Doubling `T` Years vs `CI` Doubling `T` Years!) | Contrast `SI` (`linear`: doubles in `t` yrs -> triples in `2t` yrs) vs `CI` (`exponential`: doubles in `t` yrs -> `4x` in `2t` yrs, `8x` in `3t` yrs!). | COMPARE | Put `SI` vs `CI` doubling timelines side by side (`linear` vs `power of 2`). | MEDIUM |
| 61 | `Ch 05 Interest` (Installments / Equal Annual Payments — Light Awareness) | Briefly note present-value discounting for equal CI installments (`[LATER]`). | MISSING-FINER-POINT | Add 1 simple 2-year CI installment equation example. | LOW |
| 62 | `Ch 06 TSD` (Why Average Speed Is Harmonic Mean `2uv/(u+v)`, NOT `(u+v)/2`!) | Explain with a `60 km` round trip (`30 km/h` out = 2 hr, `60 km/h` back = 1 hr -> `120 / 3 = 40`, NOT `45`!). | NEEDS-EXAMPLE | Trace the `60 km` trip showing why spending more time at the slower speed pulls average down to `40 km/h`. | MEDIUM |
| 63 | `Ch 06 TSD` (Trains Crossing Poles vs Platforms & Boats Upstream/Downstream) | Distance covered = `L_train` (pole) vs `L_train + L_platform` (platform); Boats `u ± v`. | NEEDS-DIAGRAM | Draw train front-to-back crossing a platform of length `L_p`. | LOW |
| 64 | `Ch 06 TSD` (Circular Track: First Meeting vs First Meeting at Start `LCM`!) | Show distinct meeting points (`v_1 ± v_2` relative speed) vs meeting at start (`LCM(T_1, T_2)`). | MISSING-FINER-POINT | Compare `"anywhere on track"` vs `"back at start line"`. | LOW |
| 65 | `Ch 06 TSD` (Races: `"Beats by 20 m or 5 sec"` & Dead Heat!) | Explain what `"A beats B by 20 m"` means (`when A finishes 100 m, B is at 80 m -> ratio 100:80`). | UNEXPLAINED-WORD | Draw 100 m track positions when `A` crosses the finish line. | LOW |
| 66 | `Ch 07 Time & Work` (LCM Total-Work Method vs `1/A + 1/B` Fractions!) | Show `A = 10 days, B = 15 days` -> take `Total Work = LCM(10, 15) = 30 units` -> `A = 3 u/day, B = 2 u/day -> together = 30/5 = 6 days`! | NEEDS-TRACE | Trace `A+B`, alternate-day work, and leaving-before-completion via LCM units! | MEDIUM |
| 67 | `Ch 07 Time & Work` (Negative Work: Leak Pipe Emptying Full Tank!) | Show filling `+3` vs leak `-2` = net `+1 u/hr` (and **last-step fill trap** if alternating open/close!). | NEEDS-EXAMPLE | Trace 1 filling + leak pipe problem. | LOW |
| 68 | `Ch 07 Time & Work` (Wages Split Proportional to Total Work Done, Not Daily Speed!) | If `A` works 2 days (`6 units`) and `B` works 5 days (`10 units`), split `₹1600` as `6 : 10`, NOT by speed `3 : 2`! | MISSING-FINER-POINT | Add a 2-line Wages rule (`Money ∝ Work Done`). | LOW |
| 69 | `Ch 08 Powers & Logs` (Log Base Change `\log_a b = \ln b / \ln a` & Domain `x > 0, a != 1`!) | Beginners evaluate `\log(-5)` or forget base-change (`\log_2 8` vs `\log_8 2 = 1/3`) and `\log(x + y) != \log x + \log y` (`2024_AN_Q10`, `2024_FN_Q1`)! | MISSING-PREREQUISITE | Put `log(a+b) != log a + log b` in giant red letters beside `log(ab) = log a + log b`! | HIGH |
| 70 | `Ch 08 Powers & Logs` (Comparing Exponential vs Quadratic Polynomial Growth `2023_FN_Q7`!) | In `2023_FN_Q7` (`0.01 t^2` vs `4t`) and `2017_AN_Q09` (`e^x + 0.5x^2 - 2 = 0`), plot both curves crossing so students SEE `4t` winning early (`0 < t < 400`) and `0.01 t^2` winning for `t > 400`! | NEEDS-DIAGRAM | Draw `4t` line and `0.01 t^2` parabola crossing at `t = 400` (`2023_FN_Q7`), and `e^x` vs `2 - 0.5x^2` crossing TWICE (`2017_AN_Q09`)! | HIGH |
| 71 | `Ch 08 Powers & Logs` (Symmetric Quadratic Trick `a + 1/a = k => a^2 + 1/a^2 = k^2 - 2` `2024_FN_Q1`) | In `2024_FN_Q1`, `p/q + q/p = 9 => (p/q)^2 + (q/p)^2 = 9^2 - 2 = 79`! Teach this `t + 1/t` squaring/cubing shortcut (`t^2 + 1/t^2 = k^2 - 2`, `t^3 + 1/t^3 = k^3 - 3k`)! | STEP-SKIPPED | Derive `t^2 + 1/t^2 = k^2 - 2` and solve `2024_FN_Q1` (`81 - 2 = 79`). | HIGH |
| 72 | `Ch 08 Powers & Logs` (AM-GM Inequality `(x + y)/2 >= \sqrt{xy}` Equality Condition `2024_AN_Q10`!) | Notice `2024_AN_Q10` literally tests **equality in AM = GM (`(x+y)/2 = \sqrt{xy} <=> x = y`)**! Teach `AM >= GM` and its equality condition (`x = y => x/y + y/x = 2`)! | MISSING-GATE-CONCEPT | Highlight `AM >= GM` with `equality <=> all terms equal` (`2024_AN_Q10`)! | HIGH |
| 73 | `Ch 08 Powers & Logs` (Nested Root / Power Equations `p^x = q, q^y = r, r^z = p` `2018_FN_Q07`) | Show BOTH log-taking (`x = \log q / \log p`, multiply all 3!) AND chained substitution (`((p^x)^y)^z = p => xyz = 1`) for `2018_FN_Q07`! | NEEDS-TRACE | Solve `2018_FN_Q07` using both log-ratios and power-substitution (`xyz = 1`). | MEDIUM |
| 74 | `Ch 08 Algebra` (Depressing / Grouping Quartic Roots `(r+2)(r+3)(r+4)(r+5)` `2022_FN_Q3`!) | In `2022_FN_Q3`, show why shifting `u = r + 1` (`completing the square r^2+2r+1 = -5 => u^2 = -5`) turns `(u+1)(u+2)(u+3)(u+4)` into symmetric pairs `(5u - 1)(5u + 1) = 25u^2 - 1 = -126`! | NEEDS-TRACE | Trace the `u = r + 1` completion-of-square trick step by step (`2022_FN_Q3`: `-126`)! | HIGH |
| 75 | `Ch 09 P&C` (Fundamental Counting Principle: When to Multiply vs Add!) | Beginners add choices along consecutive steps or multiply disjoint cases! Connect directly to `A` vs `B` wizards (`2024_AN_Q4`: `4! = 24`, NOT `4×4` or `48`!). | MISSING-PREREQUISITE | Draw `Slot 1 × Slot 2 × Slot 3 × Slot 4` (`4 × 3 × 2 × 1 = 24`) vs disjoint `Case 1 + Case 2`. | HIGH |
| 76 | `Ch 09 P&C` (Permutations With Repetition `n! / (p! q!)` & Circular Permutations `(n - 1)!`) | Missing arranging words like `MISSISSIPPI` and seating `n` people around a round table (`(n-1)!`, vs necklace `(n-1)!/2`). | MISSING-FINER-POINT | Add 1 word-permutation and 1 circular-table example. | MEDIUM |
| 77 | `Ch 09 P&C` (Combinations With Unlimited Repetition `Stars & Bars`: `2025_FN_Q10`) | In `2025_FN_Q10` (`4` flavors, `3` scoops, order doesn't matter), students guess `4^3 = 64` or `\binom{4}{3} = 4` (`A` trap!) instead of `\binom{n + r - 1}{r} = \binom{6}{3} = 20`! | NEEDS-DIAGRAM | Draw 3 scoops (`* * *`) separated by 3 flavor walls (`| | |`) (`2025_FN_Q10`: `6! / (3! 3!) = 20`)! | HIGH |
| 78 | `Ch 09 P&C` (Inclusion-Exclusion on Restricted Permutations `2017_FN_Q09`) | In `2017_FN_Q09` (`Arun != Red, Shweta != White`), students try multiplying `3 × 3 × 2 × 1 = 18` (`B` trap!! — depends whether Arun picked White!). Show BOTH **PIE (`24 - 6 - 6 + 2 = 14`)** AND **Case Split (`Arun=White` vs `Arun=P/B`)**! | NEEDS-TRACE | Expose why naive `3 × 3 × 2 × 1 = 18` fails, then solve `2017_FN_Q09` via PIE (`14`) & Case-Split (`6 + 4 + 4 = 14`)! | HIGH |
| 79 | `Ch 09 P&C` (Tournament Match Counting `Knockout = n - 1` vs `Round-Robin = n(n-1)/2` `2026_FN_Q3`) | Contrast **Knockout** (`64 - 1 = 63`, `2026_FN_Q3`) with **Single Round-Robin** (`n(n-1)/2`) and **Double Round-Robin** (`n(n-1)`). | COMPARE | Put all 3 tournament formulas side by side (`63` vs `2016` vs `4032` for `64` teams). | MEDIUM |
| 80 | `Ch 10 Series` (AP `n`-th Term, Sum `S_n` & Middle-Term Symmetry!) | Teach `T_n = a + (n-1)d`, `S_n = n(a + l)/2`, and how choosing 3 AP terms as `a-d, a, a+d` makes sums instant. | MISSING-GATE-CONCEPT | Solve 2 AP sum & middle-term problems. | MEDIUM |
| 81 | `Ch 10 Series` (GP `n`-th Term, Finite Sum & Infinite `|r| < 1` Sum!) | Teach `T_n = a r^{n-1}`, `S_n = a(r^n - 1)/(r - 1)`, `S_\infty = a/(1 - r)` (`bounce height` ball problems!), and `2020_FN_Q3` (`3, 9, 27, 81, 243`). | MISSING-GATE-CONCEPT | Trace 1 bouncing-ball infinite GP (`H + 2Hr + 2Hr^2...`) + `2020_FN_Q3` (`9 + 81 = 90`). | MEDIUM |
| 82 | `Ch 10 Series` (Number / Letter / Alternating Series Recognition!) | Teach the 4-step pattern test (`1st differences`, `2nd differences`, `ratios ×k`, `alternating interleaved chains` like `P, R, T` vs `Q, S`). | FLOW/NEEDS-EXAMPLE | Trace 4 common aptitude number/letter series patterns. | MEDIUM |
| 83 | `Ch 11 Probability` (Two-Dice Sum Pyramid `2..12` `2026_AN_Q10`!) | In `2026_AN_Q10` (`sum is prime`), memorizing the **`1-2-3-4-5-6-5-4-3-2-1`** triangular count table for sums `2..12` solves ANY 2-dice sum question in 5 seconds (`1+2+4+6+2 = 15/36`)! | NEEDS-DIAGRAM | Draw the symmetric `2..12` sum frequency bar chart (`1,2,3,4,5,6,5,4,3,2,1`) solving `2026_AN_Q10` (`15/36`)! | HIGH |
| 84 | `Ch 11 Probability` (Listing Multiples on Two Dice `2026_FN_Q10`) | In `2026_FN_Q10` (`2nd roll multiple of 1st`), teach enumerating systematically row-by-row (`1->6, 2->3, 3->2, 4->1, 5->1, 6->1` = `14/36 = 7/18`)! | NEEDS-TRACE | Highlight the `14` valid squares inside the `6×6` grid (`2026_FN_Q10`). | MEDIUM |
| 85 | `Ch 11 Probability` (Binomial Mode / Most Likely Outcome `2018_FN_Q10`!) | In `2018_FN_Q10` (`p = 2/3, n = 7` -> `5G, 2R`), students try computing all 8 binomial probabilities instead of using **Binomial Mode `floor((n + 1)p)` (`floor(8 × 2/3) = 5`!)**! | MISSING-GATE-CONCEPT | Teach the 1-line Binomial Mode formula `floor((n+1)p)` (`2018_FN_Q10`: `5G, 2R`)! | HIGH |
| 86 | `Ch 11 Probability` (Asymmetric Replacement Urn Tree `2022_FN_Q8`!) | In `2022_FN_Q8` (`G not replaced`, `O replaced with O`), draw the 2-branch tree showing why denominators differ (`4` on G-branch, `5` on O-branch -> `3/10 + 4/25 = 23/50`)! | NEEDS-DIAGRAM | Draw the asymmetric 2-step tree for `2022_FN_Q8` (`23/50`). | HIGH |
| 87 | `Ch 11 Probability` (Birthday Paradox `"At Least Two Identical"` `1 - P(all distinct)` `2021_FN_Q2`!) | Solve `2021_FN_Q2` (`5` bags, `10` distinct chocolates -> `1 - P(5, 10)/10^5 = 1 - 0.3024 = 0.6976`), explicitly showing Option A (`0.3024`) is the complement trap! | NEEDS-EXAMPLE | Highlight `0.3024` (`Option A` trap = all distinct!) vs `1 - 0.3024 = 0.6976` (`2021_FN_Q2`). | HIGH |
| 88 | `Ch 11 Probability` (Choosing `2` Same-Color Items Without Replacement `2017_AN_Q05`!) | In `2017_AN_Q05` (`3R, 4G, 3B`), show `\frac{\binom{3}{2} + \binom{4}{2} + \binom{3}{2}}{\binom{10}{2}} = \frac{12}{45} = \frac{4}{15}` (and check sequential method matches!). | NEEDS-TRACE | Trace both Combinatorial `\binom{n}{2}` and Sequential Tree for `2017_AN_Q05`. | MEDIUM |
| 89 | `Ch 12 Elem Stats` (Sorting Before Taking Median + Outlier Sensitivity `2024_FN_Q10`!) | In `2024_FN_Q10`, beginners take the middle of the UNSORTED list (`(15+17)/2 = 16`) or pick `14` instead of `(13+14)/2 = 13.5` (`and notice outlier 69 pulls Mean to 18.7 while Median stays 13.5`!). | NEEDS-EXAMPLE | Show `69` outlier pulling Mean (`18.7`) vs Median (`13.5`) in `2024_FN_Q10`. | HIGH |
| 90 | `Ch 12 Elem Stats` (Range, Variance, Standard Deviation & Interquartile Range) | Summarize `Range = Max - Min`, `Mean`, `Median`, `Mode`, and `SD` on quick small datasets (`1`-mark GA). | MISSING-FINER-POINT | Put a 5-Metric Summary Card on `[10, 12, 12, 14, 22]`. | LOW |
| 91 | `Ch 13 Mensuration` (2-D Cheat Sheet: Triangle, Equilateral `\frac{\sqrt{3}}{4}a^2`, Trapezium, Circle, Sector, Annulus!) | `2020_FN_Q5` uses Annulus `\pi(b^2 - a^2)` & circle diameter `(b-a)`; `2025_FN_Q7` uses Trapezium; `2018_FN_Q03` uses Square diagonal! Put ALL 2-D formulas on 1 picture! | CHEATPIC/NEEDS-DIAGRAM | Build a complete 2-D Area/Perimeter Visual Card (`Square, Rect, Triangle, Equilateral, Trapezium, Circle, Sector, Annulus`). | HIGH |
| 92 | `Ch 13 Mensuration` (3-D Cheat Sheet: Cube, Cuboid, Cylinder, Cone, Sphere, Hemisphere, Frustum!) | Include Curved Surface Area (`CSA`), Total Surface Area (`TSA`), Volume, and longest diagonal (`a\sqrt{3}` for Cube, `\sqrt{l^2+b^2+h^2}` for Cuboid) (`2024_FN_Q2`, `2021_FN_Q6`, `2021_FN_Q4`)! | CHEATPIC/NEEDS-DIAGRAM | Build a complete 3-D Volume/CSA/TSA Visual Card. | HIGH |
| 93 | `Ch 13 Mensuration` (Paper Rolling Trap: Joining Long Edges vs Joining Short Edges `2024_FN_Q2` vs `2021_FN_Q4`!) | **CRITICAL TRAP!** Compare `2024_FN_Q2` (`54×4` joining **longer** `54 cm` edges -> `h = 54, 2\pi r = 4`) vs `2021_FN_Q4` (`6×1` joining **shorter** `1 cm` edges -> `h = 1, 2\pi r = 6`)! Beginners swap `h` and `2\pi r` every time! | NEEDS-DIAGRAM | Draw a physical rectangular sheet bending TWO ways (tall skinny straw `h=54` vs flat wide tuna-can `h=1`)! | HIGH |
| 94 | `Ch 13 Mensuration` (Cutting Sheet into Closed Cube vs Open Box `2021_FN_Q4`!) | In `2021_FN_Q4` (`6 × 1` sheet cut into 6 equal squares of `1 × 1` -> closed cube `a = 1`), explain why a closed cube has **6 equal square faces** (`TSA = 6a^2`, `2024_FN_Q2` too!). | STEP-SKIPPED | Draw `6` unfolded `1×1` square patches folding into a `1×1×1` closed cube (`2021_FN_Q4`). | MEDIUM |
| 95 | `Ch 13 Mensuration` (Expressing Circle Area Directly From Square Diagonal `2018_FN_Q03`!) | In `2018_FN_Q03`, show `A_{\text{sq}} = s^2 = d \implies \text{diag}^2 = 2s^2 = 2d \implies A_{\text{circle}} = \pi (\text{diag}/2)^2 = \pi (2d)/4 = \frac{1}{2}\pi d`! | NEEDS-DIAGRAM | Draw a square of area `d` inscribed inside a circle of diameter `= diagonal` (`2018_FN_Q03`). | MEDIUM |
| 96 | `Ch 14 Geometry` (Lines, Angles, Triangles, Similarity Ratio `k` -> Area `k^2` `2025_FN_Q7`!) | In `2025_FN_Q7` (`QR || ST`), beginners confuse ratio of areas (`1:4`, hence triangle-to-trapezium `1:3`) with ratio of heights (`1:2`)! | NEEDS-DIAGRAM | Draw `\Delta PST` inside `\Delta PQR` (`height 1 : 2 => area 1 : 4 => trapezium = 3 => ratio 1:3`, `2025_FN_Q7`)! | HIGH |
| 97 | `Ch 14 Geometry` (Shared-Base Triangle Inside Rectangle Area Theorem `2025_AN_Q9`!) | In `2025_AN_Q9` (`PQRS` square side `2`, rectangle `PLMN` with `L` on `QR` and `S` on `MN`), teach the **2-Triangle Area Bridge (`Area(\Delta PLS) = 1/2 Area(PQRS) = 1/2 Area(PLMN)`)**! | NEEDS-DIAGRAM | Draw overlapping Square `PQRS` + tilted Rectangle `PLMN` with shared shaded `\Delta PLS` (`area = 2 => rect = 4`, `2025_AN_Q9`)! | HIGH |
| 98 | `Ch 14 Geometry` (Convex vs Concave Polygons & Sum of Interior Angles `(n-2)·180°`) | In `2021_FN_Q8`, draw convex vs concave (dent pointing inward -> segment `PQ` escapes outside polygon!) + interior angle sum `(n-2)180°` and diagonals `n(n-3)/2`. | NEEDS-DIAGRAM | Draw a regular pentagon (convex) vs star/boomerang polygon (concave with line `PQ` exiting!). | MEDIUM |
| 99 | `Ch 14 Geometry` (Coordinate Geometry: Slope `m`, Perpendicular `m_1 m_2 = -1`, Distance & `2020_FN_Q4`) | Teach distance formula, midpoint, slope `m = \tan \theta`, perpendicular `m_1 m_2 = -1`, and acute angle triangle `\alpha + \beta = 90°` (`2020_FN_Q4`)! | NEEDS-DIAGRAM | Draw two perpendicular lines in X-Y plane forming a right triangle with the X-axis (`\alpha + \beta = 90°`, `2020_FN_Q4`). | HIGH |
| 100 | `Ch 14 Geometry` (3-D Cube Face Diagonal `a\sqrt{2}` vs Space Diagonal `a\sqrt{3}` `2021_AN_Q6`!) | In `2021_AN_Q6`, draw the right triangle formed by `[edge a | face diagonal a\sqrt{2} | space diagonal a\sqrt{3}]` showing `\cos\theta = a / (a\sqrt{3}) = 1/\sqrt{3}` visually! | NEEDS-DIAGRAM | Draw a 3-D cube highlighting edge, base face diagonal `a\sqrt{2}`, and longest space diagonal `a\sqrt{3}` (`2021_AN_Q6`). | HIGH |
| 101 | `Ch 14 Geometry` (Circle Theorems & Cyclic Quadrilateral Angles `2018_FN_Q09`!) | Cover inscribed angle = `1/2` central angle, cyclic quadrilateral opposite angles sum to `180°`, and intersecting secant/exterior angle (`\angle DEC + \angle BFC`, `2018_FN_Q09`)! | MISSING-GATE-CONCEPT | Draw a cyclic quadrilateral extended on both pairs of opposite sides proving `\angle E + \angle F = \angle C - \angle A` (`2018_FN_Q09`)! | HIGH |
| 102 | `Ch 15 DI Tables & Bars` (Reading Grouped Tables, Missing Cells & Aggregate vs Annual `%` `2020_FN_Q10`!) | In `2020_FN_Q10`, teach **Aggregate Profit `%` = `(Total Revenue - Total Exp) / Total Exp × 100`** (warn: do NOT average annual `%`s if expenditures differ!). | NEEDS-TRACE | Trace summing 5 bar heights minus `5 × 500 = 2500` expenditure (`2020_FN_Q10`: `20%` profit). | HIGH |
| 103 | `Ch 15 DI Bars` (Double-Bar / Stacked-Bar Extraction & Profit-Tax Accounting `2021_AN_Q9`) | In `2021_AN_Q9` (`Net Profit = SP - Cost - Tax% · SP`), teach writing **`SP (1 - tax%) = Net_Profit + Cost`** cleanly before plugging bar chart numbers! | STEP-SKIPPED | Derive `SP = (Net_Profit + Cost) / (1 - t)` (`2021_AN_Q9`) before reading bars. | HIGH |
| 104 | `Ch 15 DI Tables` (Fast Ratio & Percentage Approximation on Large Table Data) | Teach `10%`, `5%`, `1%` mental anchoring (`e.g. 245 / 1380 ≈ 17.7%`) to skip slow 4-digit long division in DI MCQs! | STEP-SKIPPED | Show 3 rapid DI division benchmarks (`±2%` bounding). | MEDIUM |
| 105 | `Ch 16 DI Pie Charts` (Degrees ↔ Percentage `360° = 100%` & Dual-Pie Ratio Trap `2024_AN_Q9`!) | Teach `1% = 3.6°`, `10% = 36°`, AND **comparing two pie charts (`2007` vs `2023`, `2024_AN_Q9`)**: when total pie size stays constant, `%` change in share = `(new% - old%) / old% × 100`! (Warn: if totals DIFFER, multiply by total first!). | MISSING-GATE-CONCEPT | Contrast **Equal-Total Dual Pies (`2024_AN_Q9`)** vs **Different-Total Dual Pies** + `2024_FN_Q5` (`kcal -> grams` table+pie)! | HIGH |
| 106 | `Ch 16 DI 2D Plots` (Reading Piecewise `max(S-K, 0)` Payoff Hockey-Stick Graphs `2026_FN_Q8`!) | In `2026_FN_Q8`, draw `H_K(S) = max(S-K, 0)` (flat `0` below `K`, `+1` slope above `K`) and show subtracting `H_{10}(S) - H_{20}(S)` flattens slope `+1 - 1 = 0` at `S >= 20`! | NEEDS-DIAGRAM | Draw `H_{10}(S)` (`ramp at 10`) minus `H_{20}(S)` (`ramp at 20`) producing the flat-topped plateau `N(S)` (`2026_FN_Q8`)! | HIGH |
| 107 | `Ch 16 DI 2D Plots` (Step-Function Area Under Curve `2022_FN_Q2`!) | In `2022_FN_Q2`, draw the 3 horizontal step rectangles (`width × height`) so computing `2(1/3) + 3(5/12) + 1(1/4)` needs ZERO calculus! | NEEDS-DIAGRAM | Draw 3 shaded rectangles of widths `1/3, 5/12, 1/4` and heights `2, 3, 1` (`2022_FN_Q2`: `13/6`). | MEDIUM |
| 108 | `Ch 16 DI Maps & Contours` (8-Direction Compass & Grid Coordinates `2025_FN_Q5`!) | In `2025_FN_Q5`, draw the 8-point Compass Rose (`N, NE, E, SE, S, SW, W, NW`) and remind students `"X is to the SE of Y"` means stand at **`Y`** and look toward **`X`**! | NEEDS-DIAGRAM | Draw `"Stand at Y, Look at X"` compass overlay (`2025_FN_Q5` Physics Lab -> SE -> Chemistry Lab)! | HIGH |
| 109 | `Ch 16 DI Maps & Contours` (Reading 2-D Contour Plots: Elevation Bands & Gradient Steepness `2017_FN_Q07`, `2017_AN_Q10`!) | Never explains **what a Contour Line means** (`constant elevation/pressure loop`)! Teach two golden rules: (1) **Inside lower contour loop = flooded below `525 m` (`2017_FN_Q07`)**, and (2) **Closely-packed contour lines = steepest slope / fastest change (`2017_AN_Q10`)**! | MISSING-GATE-CONCEPT | Draw a 3-D hill next to its 2-D concentric contour rings showing packed lines (`cliff -> thunderstorm`, `2017_AN_Q10`) vs wide lines (`gentle slope`) and water-level flood `525 m` (`2017_FN_Q07`)! | HIGH |
| 110 | `Ch 17 Numerical Estimation` (Order-of-Magnitude & Unit-Digit / Last-2-Digit Checks) | Teach eliminating wrong MCQ options using unit-digit check, parity check, and `10%` bracketing without full multiplication. | STEP-SKIPPED | Show 3 estimation speed drills (`2024_FN_Q5`, `2017_AN_Q06`, `2017_AN_Q09`). | MEDIUM |
| 111 | `Ch 17 Numerical Estimation` (Virtual Scientific Calculator Tips vs Mental Shortcuts) | Remind which questions need NO calculator (`2024_FN_Q10`, `2021_FN_Q10`) vs where to use calculator (`0.99^5`, `\sqrt{240}`). | MISSING-FINER-POINT | Add a `"Mental Math vs Calculator"` split tip box in Ch 17. | LOW |
| 112 | `Ch 01 Number System` (Rationalizing & Algebraic Surds `\sqrt{a} ± \sqrt{b}`) | Show `1 / (\sqrt{5} - 2) = \sqrt{5} + 2` and squaring surd sums. | STEP-SKIPPED | Work 2 surd-rationalization drills. | LOW |
| 113 | `Ch 02 Percentages` (Mark-Up, Rebate & Successive Discounts `D_1%, D_2%`) | Show why two successive discounts `20%` and `10%` equal `28%` (`NOT 30%`: `20 + 10 - 200/100`)! | NEEDS-EXAMPLE | Solve 1 two-discount shopping price problem. | MEDIUM |
| 114 | `Ch 03 Ratios` (Ages Word Problems: `"5 years ago ratio was..."`) | Classic GA ratio pattern: set `x` today -> subtract 5 -> cross-multiply! | NEEDS-EXAMPLE | Work 1 father-son age ratio problem. | LOW |
| 115 | `Ch 04 Averages` (Weighted Mean of Two Sections / Sub-Groups) | Connect `Combined Mean = (n_1 \mu_1 + n_2 \mu_2)/(n_1 + n_2)` directly to `2022_FN_Q7` & `2025_FN_Q3`. | NEEDS-EXAMPLE | Trace finding class average from 30 boys (`avg 60`) and 20 girls (`avg 70`) = `64`. | MEDIUM |
| 116 | `Ch 05 Profit/Loss` (Cost/Selling Ratio When `CP of 12 items = SP of 10 items`) | Standard shortcut: `CP/SP = 10/12 => Profit = 2/10 = 20%`! | NEEDS-EXAMPLE | Trace `12 CP = 10 SP` in 2 lines. | LOW |
| 117 | `Ch 08 Powers/Logs` (Comparing Large Powers Like `2^{300}` vs `3^{200}` vs `5^{100}`) | Teach taking GCD of exponents (`(2^3)^{100} = 8^{100}`, `(3^2)^{100} = 9^{100}`, `5^{100}`)! | MISSING-GATE-CONCEPT | Compare `2^{300}, 3^{200}, 5^{100}` in 5 seconds via GCD exponent scaling. | MEDIUM |
| 118 | `Ch 08 Algebra` (Quadratic Roots Sum `-b/a`, Product `c/a`, Discriminant `\Delta`!) | Used in `2022_FN_Q3`, `2017_AN_Q09`, and Prob `2019_FN_Q55` — summarize `b^2 - 4ac` sign rules (`>0` two real, `=0` equal, `<0` complex)! | MISSING-PREREQUISITE | Put a Quadratic Roots & Discriminant Mini-Card inside Ch 08. | HIGH |
| 119 | `Ch 09 P&C` (Grid Paths from `(0,0)` to `(m,n)` = `\binom{m+n}{m}`) | Standard GATE/aptitude counting path puzzle (`m` Rights + `n` Ups = `(m+n)!/(m! n!)`). | MISSING-GATE-CONCEPT | Draw a `3 × 4` city street grid counting shortest routes (`\binom{7}{3} = 35`). | MEDIUM |
| 120 | `Ch 09 P&C` (`n` Handshakes / Diagonals in Polygon `n(n-3)/2`) | Connect `2026_FN_Q3` knockout vs round-robin handshakes `\binom{n}{2}` and polygon diagonals `\binom{n}{2} - n`. | MISSING-FINER-POINT | Show 5-sided pentagon diagonals `5(2)/2 = 5`. | LOW |
| 121 | `Ch 10 Series` (`\sum n`, `\sum n^2`, `\sum n^3` Formulas) | Quick sum formulas `n(n+1)/2`, `n(n+1)(2n+1)/6`, `[n(n+1)/2]^2`. | MISSING-PREREQUISITE | Put all 3 finite power-sum formulas in Ch 10. | MEDIUM |
| 122 | `Ch 11 Probability` (Conditional Urn / Card Basics: `52` Cards Anatomy!) | Surprisingly many back-benchers don't know a standard deck has **`4` suits (`13` each, `26` red/`26` black), `12` face cards (`J, Q, K`)**! | MISSING-PREREQUISITE | Put a tiny `52-Card Deck Breakdown` box inside Ch 11 (`4 suits × 13 ranks`, `3 face cards/suit`). | MEDIUM |
| 123 | `Ch 11 Probability` (Dice `1` to `3` Rolls Complement `1 - (5/6)^3` vs Exact `2025_FN_Q8`) | Contrast `"at least one 6"` (`1 - (5/6)^3 = 91/216`) vs `"exact one 6"` (`75/216`, `2025_FN_Q8`)! | NEEDS-EXAMPLE | Compare both on 3 dice rolls (`2025_FN_Q8`). | MEDIUM |
| 124 | `Ch 12 Elem Stats` (Weighted Average & Missing Frequency in Mean Table) | Find missing frequency `f` when mean of a small table is given. | NEEDS-EXAMPLE | Solve 1 missing-frequency table mean example. | LOW |
| 125 | `Ch 13 Mensuration` (Scaling Area `k^2` & Volume `k^3` on `%` Dimension Change!) | If radius increases by `10%`, surface area increases by `21%` (`1.1^2`), and volume increases by `33.1%` (`1.1^3`)! | MISSING-GATE-CONCEPT | Add a `"Dimension × k => Area × k^2, Volume × k^3"` shortcut card! | HIGH |
| 126 | `Ch 13 Mensuration` (Melting & Recasting Shapes: Total Volume Conserved!) | Melting a sphere of radius `R` into `n` small spheres of radius `r`: `4/3 \pi R^3 = n (4/3 \pi r^3) => n = (R/r)^3`! | NEEDS-EXAMPLE | Solve 1 sphere-to-cones recasting volume conservation problem. | MEDIUM |
| 127 | `Ch 14 Geometry` (Angle Bisector, Altitude, Median & Pythagoras Triples `(3,4,5), (5,12,13), (8,15,17)`) | Memorizing the top 5 Pythagorean triples saves huge time in geometry & coordinate distance questions! | MISSING-PREREQUISITE | List `(3,4,5), (5,12,13), (7,24,25), (8,15,17)` + `30-60-90` (`1:\sqrt{3}:2`) & `45-45-90` (`1:1:\sqrt{2}`) triangles! | HIGH |
| 128 | `Ch 14 Geometry` (Clock Hands Angle & Mirror Reflection Basics) | Occasionally tested in GATE Aptitude (`|30H - 5.5M|` angle between hour & minute hands). | MISSING-FINER-POINT | Add 1 clock-angle formula example (`[LATER]`). | LOW |
| 129 | `Ch 15 DI Tables` (Converting Raw Table Numbers to Ratios & Shares) | Practice reading multi-year rows vs columns without misreading headers/units (`millions vs thousands`, `2020_FN_Q10`). | NEEDS-TRACE | Highlight checking table axis units (`in crores / millions / %`) FIRST in Ch 15! | MEDIUM |
| 130 | `Ch 16 DI Pie` (`2024_FN_Q5` Converting `% of 2000 kcal` Using `kcal/g` Energy Density!) | Notice `2024_FN_Q5` combines a Pie Chart (`% kcal` of total `2000`) with a Table (`kcal per gram` -> e.g. Fat `9 kcal/g`): must compute `Fat kcal ÷ 9 = grams` (`900 / 9 = 100 g`)! | NEEDS-TRACE | Trace the 2-step `Pie % -> kcal -> ÷ density -> grams` pipeline (`2024_FN_Q5`)! | HIGH |
| 131 | `Ch 16 DI 3-D Plots` (Reading 3-D Bar / Surface / Scatter Plots!) | `Part B.1` mentions `"2- and 3-dimensional plots"`; show how to project `(x, y, z)` shadows cleanly onto the `x-y` floor grid so students don't misread 3-D perspective bars! | NEEDS-DIAGRAM | Draw one 3-D bar/surface plot with dashed floor projection guide lines. | MEDIUM |
| 132 | `Ch 16 DI Line Graphs` (Slope = Rate of Change, Peak vs Steepest Growth!) | Contrast **"Highest Value"** (tallest point) vs **"Fastest Percentage Growth"** (steepest jump relative to previous base) on a line graph! | NEEDS-EXAMPLE | Show 1 line graph where highest absolute jump differs from highest `%` growth! | MEDIUM |
| 133 | `Ch 17 Estimation` (Bounding Roots Visually Using `e^x` & `x^2` Intersections `2017_AN_Q09`) | In `2017_AN_Q09` (`e^x + 0.5x^2 - 2 = 0` on `[-5, 5]`), show sketching `e^x` vs `2 - 0.5x^2` (upside-down parabola peaking at `(0, 2)` vs rising `e^x` starting near `0` at `-5` and `1` at `0` -> intersects TWICE!)! | NEEDS-DIAGRAM | Plot `y = e^x` and `y = 2 - 0.5x^2` on `[-5, 5]` visibly intersecting at `x ≈ -1.8` and `x ≈ +0.5` (`2` roots, `2017_AN_Q09`)! | HIGH |
| 134 | `Ch 17 Estimation` (Comparing `f(t)` vs `g(t)` Across `0 < t < \infty` `2023_FN_Q7`) | Check small `t = 1` AND large `t -> \infty` (`or cross-over t = 400`) cleanly for quantifier statements `"for some t > 0"` vs `"for all t > T"`! | NEEDS-EXAMPLE | Trace testing `t = 1` (`4 > 0.01`) and `t = 1000` (`10000 > 4000`) in `2023_FN_Q7`. | MEDIUM |
| 135 | `Ch 01 Number System` (Divisors: Sum, Product & Odd/Even Count!) | Show why ONLY **perfect squares** have an **odd** number of divisors (classic `bulb toggle / locker` puzzle)! | MISSING-GATE-CONCEPT | Add `"100 Lockers Problem"` illustrating why perfect squares (`1, 4, 9, ...`) have odd factor counts! | MEDIUM |
| 136 | `Ch 02 Percentages` (Reversing `%` Error in Calculations) | If a student multiplies by `3/5` instead of `5/3`, compute `%` error = `(5/3 - 3/5) / (5/3) × 100 = 64%`! | NEEDS-EXAMPLE | Work 1 wrong-multiplier `%` error drill. | LOW |
| 137 | `Ch 08 Powers` (Solving Exponential Equations by Equating Same Bases) | Show solving `2^{3x-1} = 8^{x+2}` or `3^{x} + 3^{x+1} = 36` (`factor out 3^x!`). | STEP-SKIPPED | Trace factoring out smallest power `3^x (1 + 3) = 36 => 3^x = 9 => x = 2`. | MEDIUM |
| 138 | `Ch 13 Mensuration` (3-D Diagonal vs Paint/Carpet Cost Word Problems) | Connect TSA/LSA directly to painting 4 walls + ceiling (`2(l+b)h + lb`) or fitting the longest rod inside a room (`\sqrt{l^2+b^2+h^2}`). | NEEDS-EXAMPLE | Work 1 "longest rod in a room" and 1 "4 walls painting" drill. | LOW |
| 139 | `Ch 14 Geometry` (Triangle Inequality `a + b > c` & Acute/Right/Obtuse Check `c^2 vs a^2 + b^2`) | Show checking whether sides `(4, 7, 10)` form an obtuse, right, or acute triangle (`10^2 > 4^2 + 7^2 => obtuse`)! | MISSING-FINER-POINT | Put the `c^2 < / = / > a^2 + b^2` Triangle Type Box in Ch 14. | MEDIUM |
| 140 | `Part B` (Missing Chapter Cross-Links to Discrete Math, Calculus & Probability!) | Notice `2023_FN_Q7` & `2017_AN_Q09` use Calculus curves; `2025_FN_Q10` & `2017_FN_Q09` use DM P&C; `2026_AN_Q3`–`2017_AN_Q05` use Probability! Without explicit cross-references, students think these are separate universes! | UNCLEAR-ENGLISH | Add a Cross-Link Map showing how GA Chapters `08–12` serve as fast 15-second shortcuts for the deeper DM/Calc/Prob books. | MEDIUM |

---

## PART 3. WHAT A COMPLETE SUBJECT MUST HAVE

Because `Part B.2` lists **"none | not written"** for ALL 17 chapters, here is what a complete GATE CS Quantitative Aptitude book must cover against the GATE CS syllabus (`Part B.1`), `Part C` (53 PYQs), Arun Sharma / RS Aggarwal (adapted strictly to GATE level — NO CAT bloat!), Made Easy, and GateWallah GA:

1. **Number System & Algebraic Operations (`Ch 01` & `Ch 08` — `15` marks in bank!):**
   - **Sub-topics:** BODMAS/fractions, Divisibility (`2..11`), Unit-digit cyclicity, Remainders (`±1`), Legendre's factor power & trailing zeros, Prime powers for squares/cubes (`2017_FN_Q02`), Odd divisor count (lockers), **Scientific-notation cube/power digit counts (`2017_AN_Q06`)**; **Exponent laws (`2018_FN_Q07`), Logarithm rules (`2024_AN_Q10`, `2024_FN_Q1`)**, `AM = GM` equality, Symmetric `t + 1/t` squaring (`2024_FN_Q1`), Completing-the-square quartics (`2022_FN_Q3`), Exponential vs Polynomial dominance (`2025_AN_Q3`, `2023_FN_Q7`), and Root-counting via curve intersection (`2017_AN_Q09`).
   - **Syllabus line:** `Numerical computation and estimation: ratios, percentages, powers, exponents and logarithms...`
   - **How often GATE asks it:** Very frequently (`Part B.3` Math Ops = `10` Qs / `15` marks across 7/10 years; exact future rate: not sure).
   - **Typical question type:** MCQ1/MCQ2 (algebraic value, `y` for cube, digit count, root count, true/false dominance).
   - **Zero-level prerequisite:** Basic arithmetic & quadratic equations.

2. **Percentages, Ratios, Averages, Mixtures & Profit/Loss (`Ch 02`–`05`, plus light `[LATER]` `Ch 06–07` — `16` marks in bank!):**
   - **Sub-topics:** Fraction-to-`%` table, `Change / Old Base` rule (`2024_AN_Q9`), Successive `%` `a + b + ab/100` (`2024_AN_Q5`), Different-base `%` pools (`2022_FN_Q7`), `Total=100` ratio+`%` (`2018_FN_Q06`, `2018_FN_Q08`); Ratio integer sums (`2021_FN_Q10`), Coin value vs count (`2024_FN_Q8`), Constant-difference `+18` (`2021_AN_Q8`), Profit on `CP` vs Discount on `MP` (`2021_FN_Q9`), Multi-stock rupee sum (`2026_AN_Q4`), Wrong-entry average shift (`2025_FN_Q3`), Alligation & Dilution; `[LATER]` TSD & Time-Work (`0` PYQs in CS bank).
   - **Syllabus line:** `Numerical computation and estimation: ratios, percentages...`
   - **How often GATE asks it:** Very frequently (`Part B.3`: `9 + 1 = 10` Qs / `16` marks; exact future rate: not sure).
   - **Typical question type:** MCQ1/MCQ2 (word problems on coins, students, profit/discount, logical `%` inference, averages).
   - **Zero-level prerequisite:** Arithmetic fractions & basic linear equations.

3. **GA Combinatorics, Series, Probability & Statistics (`Ch 09`–`12` — `22` marks in bank!):**
   - **Sub-topics:** Knockout (`n-1`, `2026_FN_Q3`) vs Round-Robin, Permutations (`4!`, `2024_AN_Q4`), Scoop repetition (`2025_FN_Q10`), PIE disliked items (`2017_FN_Q09`), Grid paths; AP, GP, `S_\infty`, Alphabet/Missing-term Series (`2020_FN_Q3`); 2-Dice sum pyramid (`2026_AN_Q10`) & multiples (`2026_FN_Q10`), 3-dice binomial (`2025_FN_Q8`), Binomial mode (`2018_FN_Q10`), Independent days (`2026_AN_Q3`), Chocolate `1 - distinct` (`2021_FN_Q2`), Asymmetric replacement urn (`2022_FN_Q8`), Socks `C(n,2)` (`2017_AN_Q05`), `k`-digit `0.7^k` leading-zero note (`2017_FN_Q01`); Sorted sample median (`2024_FN_Q10`).
   - **Syllabus line:** `...permutations and combinations, and series` & `Elementary statistics and probability`.
   - **How often GATE asks it:** Very frequently (`Part B.3`: `10 + 4 = 14` Qs / `22` marks across 7+ years; exact future rate: not sure).
   - **Typical question type:** MCQ1/MCQ2 (dice, urns, shirts, scoops, median, missing series term).
   - **Zero-level prerequisite:** Ch 01–03 (fractions & counting basics).

4. **Mensuration & Geometry (`Ch 13` & `Ch 14` — `17` marks in bank!):**
   - **Sub-topics:** 2-D areas (`Square diagonal -> circle 2018_FN_Q03`, `Annulus 2020_FN_Q5`, `Trapezium similarity 2025_FN_Q7`, `Shared triangle in square/rect 2025_AN_Q9`), 3-D volumes/surfaces (`Paper rolling long vs short edge 2024_FN_Q2, 2021_FN_Q4`, `Cube space diagonal 1/\sqrt{3} 2021_AN_Q6`), Dimension scaling (`k^2, k^3`), Melting/recasting; Convex vs Concave polygons (`2021_FN_Q8`), Perpendicular lines `\alpha + \beta = 90°` (`2020_FN_Q4`), Cyclic quadrilaterals (`2018_FN_Q09`), Pythagoras triples & triangle inequality.
   - **Syllabus line:** `Mensuration and geometry`.
   - **How often GATE asks it:** Highest single-bucket mark share in GA! (`Part B.3`: `10` Qs / `17` marks across 5/10 years; exact future rate: not sure).
   - **Typical question type:** MCQ2 (`7` of `10` are 2-markers!) on area/volume ratios, folded sheets, and diagram angles.
   - **Zero-level prerequisite:** Basic school geometry & Pythagoras theorem.

5. **Data Interpretation, Maps, Plots & Estimation (`Ch 15`, `Ch 16`, `Ch 17` — `16` marks in bank!):**
   - **Sub-topics:** Tables & Bar Graphs (`Aggregate % 2020_FN_Q10`, `Profit-Tax equation 2021_AN_Q9`), Dual Pie Charts & Energy-Density Table combos (`2024_FN_Q5`, `2024_AN_Q9`), **Piecewise Hockey-Stick Graphs `H_K(S) = max(S-K, 0)` (`2026_FN_Q8`)** & Step-Function Areas (`2022_FN_Q2`), **8-Point Compass Map Directions (`2025_FN_Q5`)**, **2-D Contour Plots (`Flood Elevation 2017_FN_Q07`, `Gradient Steepness 2017_AN_Q10`)**, 3-D projection reading, and Approximation/Order-of-Magnitude Estimation (`Ch 17`).
   - **Syllabus line:** `Data interpretation: data graphs, 2- and 3-dimensional plots, maps, and tables` & `Numerical computation and estimation`.
   - **How often GATE asks it:** Very frequently (`Part B.3`: `5 + 4 = 9` Qs / `16` marks across 4–7 years — almost all 2-markers!; exact future rate: not sure).
   - **Typical question type:** MCQ2 (`7` of `9` are 2-markers!) reading pies, bars, piecewise ramps, maps, and contour plots.
   - **Zero-level prerequisite:** Ch 02 (Percentages), Ch 03 (Ratios), Ch 14 (Coordinate axes).

---

`CONTINUE FROM PART 4`
## PART 4. THE DIAGRAMS I NEED

*(Organized to match our focused, prioritized 17-chapter structure!)*

### Ch 01 · Number System
1. **Prime-Power Exponent Grid (`2017_FN_Q02`), Unit-Digit Cyclicity Clock & Scientific Digit Ruler (`2017_AN_Q06`)**
   - *What to draw:* Left: Prime factorization bar `162 = 2^1 · 3^4` with missing orange blocks filling up to multiples of 3 (`2^2 · 3^2 = 36`, `2017_FN_Q02`). Middle: 4-spoke unit-digit cycle clock (`2, 4, 8, 6`). Right: `X = 4.7 × 10^{29}` cubed (`103.8 × 10^{87} = 1.038 × 10^{89}`) showing why `89 + 1 = 90` digits (`2017_AN_Q06`).
   - *What to notice:* Cube roots need exponents divisible by `3`, and `m^3 >= 100` shifts the scientific-notation power by `+2`!
   - *Format:* **Single picture**

### Ch 02 · Percentages
2. **Same-Base vs Different-Base Pools (`2022_FN_Q7`), Price-Consumption Seesaw & Fraction-`%` Card**
   - *What to draw:* Two side-by-side percentage bars (`Appeared = 100 [65 Boys, 35 Girls]` vs `Qualified = Q [40% Boys, 60% Girls]`, `2022_FN_Q7`), beside the `1/2..1/16` Fraction-to-`%` table and `100 -> 110 -> 99` (`+10%, -10% => -1%`, `2024_AN_Q5`).
   - *What to notice:* Never subtract percentages taken from *two different totals*, and `+x%, -x%` ALWAYS loses `x^2 / 100%`!
   - *Format:* **Single picture**

### Ch 03 & Ch 04 · Ratios, Averages & Mixtures
3. **Count × Denomination Table (`2024_FN_Q8`), Constant-Difference Ratio Bar (`2021_AN_Q8`), Average Seesaw & Alligation Cross (`2025_FN_Q3`)**
   - *What to draw:* Top: 3-column coin table (`5:3:13` × `₹1, ₹5, ₹10` -> `₹5:₹15:₹130 = ₹150`, `2024_FN_Q8`) and bar comparison (`3:13` diff 10 -> `6:26` diff 20 -> `+9 parts = 18`, `2021_AN_Q8`). Bottom: Seesaw fulcrum shifting `+0.6` under `+18` (`n = 30`, `2025_FN_Q3`) beside the X-Alligation mixture cross!
   - *What to notice:* Never confuse *count* ratios with *value* ratios, and adding the *same* constant keeps differences between parts unchanged!
   - *Format:* **Single picture**

### Ch 05, Ch 06 & Ch 07 · Profit/Loss, TSD & Time/Work
4. **Price Ladder (`CP -> MP -> SP`, `2021_FN_Q9`), Round-Trip Speed Seesaw & LCM Work Units**
   - *What to draw:* Left: `CP --(+Markup)--> MP --(-Discount)--> SP` ladder showing Profit% measured on `CP` vs Discount% measured on `MP` (`2021_FN_Q9`). Right: `100 m` train/platform length diagram + `LCM = 30` unit work buckets (`A=3 u/day, B=2 u/day`).
   - *What to notice:* Discount and Profit live on DIFFERENT bases (`MP` vs `CP`), and LCM turns ugly fraction work into integer units!
   - *Format:* **Single picture**

### Ch 08 · Powers, Exponents, Logs & Algebra
5. **Log/Exponent Rule Map, Curve Intersections (`2023_FN_Q7`, `2017_AN_Q09`) & `u = r + 1` Pairings (`2022_FN_Q3`)**
   - *What to draw:* Left: `y = 4t` vs `y = 0.01 t^2` crossing at `t = 400` (`2023_FN_Q7`), and `y = e^x` vs `y = 2 - 0.5x^2` crossing TWICE inside `[-5, 5]` (`2017_AN_Q09`). Right: `12`-Rule Log/Exponent Cheat Box (`log(a+b) != log a + log b` red warning!).
   - *What to notice:* Sketching two simple curves immediately tells you how many roots exist or where one function overtakes the other!
   - *Format:* **Single picture**

### Ch 09 & Ch 10 · P&C and Series
6. **Knockout Tree (`63` losers), Scoop Stars-and-Bars (`2025_FN_Q10`), Shirt PIE (`2017_FN_Q09`) & GP Grid (`2020_FN_Q3`)**
   - *What to draw:* Bracket tree for `64` players (`63` matches, `2026_FN_Q3`), 3 scoops `***` divided by 3 bars `|||` (`\binom{6}{3} = 20`, `2025_FN_Q10`), 2-circle PIE (`A=Red`, `S=White`, `24 - 6 - 6 + 2 = 14`, `2017_FN_Q09`), and alternating `P, Q, R, S, T` GP strip (`3, 9, 27, 81, 243`, `2020_FN_Q3`).
   - *What to notice:* Every knockout match eliminates exact `1` player, and order-independent scoops with repeats = Stars & Bars!
   - *Format:* **Single picture**

### Ch 11 & Ch 12 · GA Probability & Elementary Statistics
7. **2-Dice `2..12` Sum Pyramid (`2026_AN_Q10`), Multiples Grid (`2026_FN_Q10`), Asymmetric Urn Tree (`2022_FN_Q8`) & Sorted Median Ruler (`2024_FN_Q10`)**
   - *What to draw:* Left: Symmetric `1-2-3-4-5-6-5-4-3-2-1` dice-sum bars (`primes = 15/36`, `2026_AN_Q10`) + `6×6` multiple highlights (`14/36`, `2026_FN_Q10`). Middle: 2-step tree for `3G, 2O` (`G` removed vs `O` replaced -> `23/50`, `2022_FN_Q8`). Right: Sorted 10-number ruler showing outlier `69` pulling Mean to `18.7` while Median stays `(13+14)/2 = 13.5` (`2024_FN_Q10`).
   - *What to notice:* Notice how asymmetric replacement (`2022_FN_Q8`) changes denominators between branches (`4` vs `5`)!
   - *Format:* **Single picture** + **Step-by-step series of pictures**

### Ch 13 & Ch 14 · Mensuration and Geometry
8. **Sheet-Rolling Cylinder (`2024_FN_Q2` vs `2021_FN_Q4`), Annular Circles (`2020_FN_Q5`), Square-in-Circle (`2018_FN_Q03`) & Cube Diagonal (`2021_AN_Q6`)**
   - *What to draw:* Left: Rectangle folded joining **long** edges (`54×4` -> `h=54, C=4`) vs **short** edges (`6×1` -> `h=1, C=6`) vs `6` unfolded `1×1` cube faces (`2024_FN_Q2`, `2021_FN_Q4`). Right: Annular ring `(b-a)` diameter circles (`2020_FN_Q5`), Square inside Circle (`2018_FN_Q03`), and 3-D Cube right-triangle `[a | a\sqrt{2} | a\sqrt{3}]` (`2021_AN_Q6`).
   - *What to notice:* Joining `L`-length edges makes `h = L` and `2\pi r = W` — visualize physically so you NEVER swap `r` and `h`!
   - *Format:* **Step-by-step series of pictures** + **Single picture**
9. **Similarity `1:4` Trapezium (`2025_FN_Q7`), Shared Triangle `PLMN` (`2025_AN_Q9`), Convex/Concave (`2021_FN_Q8`) & Cyclic Quad (`2018_FN_Q09`)**
   - *What to draw:* `\Delta PST` inside `\Delta PQR` (`1:2` height -> `1:4` area -> `1:3` vs trapezium, `2025_FN_Q7`), Square `PQRS` + tilted Rectangle `PLMN` sharing `\Delta PLS` (`2025_AN_Q9`), Convex vs Concave line segment test (`2021_FN_Q8`), and Cyclic Quadrilateral extended secant angles (`2018_FN_Q09`).
   - *What to notice:* Two polygons sharing base `PL` and vertex `S` on parallel line `MN` force `Area(PLMN) = 2·Area(\Delta PLS) = Area(PQRS)` (`4`)!
   - *Format:* **Single picture**

### Ch 15, Ch 16 & Ch 17 · Data Interpretation, Maps, Plots & Estimation
10. **Hockey-Stick `H_K(S)` Ramp (`2026_FN_Q8`), Step Area (`2022_FN_Q2`), Dual-Pie/Table (`2024_FN_Q5`, `2024_AN_Q9`), Compass & Contour Gradient (`2025_FN_Q5`, `2017_FN_Q07`, `2017_AN_Q10`)**
    - *What to draw:* (1) `H_{10}(S)` ramp minus `H_{20}(S)` ramp forming flat plateau (`2026_FN_Q8`) + 3 step rectangles (`2022_FN_Q2`); (2) Pie `%` -> kcal -> `÷ density` -> grams (`2024_FN_Q5`); (3) 8-point Compass Rose `"stand at Y, look at X"` (`2025_FN_Q5`); (4) 3-D hill mapped to 2-D contour rings (`flooded inside <= 525 m`, `packed contours = steepest thunderstorm`, `2017_FN_Q07`, `2017_AN_Q10`).
    - *What to notice:* Tighter contour spacing = steeper rate of change, and subtracting `H_{20}(S)` cancels slope `+1` above `S = 20`!
    - *Format:* **Single picture** + **Step-by-step series of pictures**

---

## PART 5. THE FULL PLAN, CHAPTER BY CHAPTER

*(Starting with Chapters 01 to 08 below; continuing from Chapter 09 on next turn so every single chapter of the 17 gets full, equal depth!)*

### Chapter 01 · Number System

#### Lesson 01.1 · Divisibility, Remainders, Unit-Digit Cyclicity, Prime Powers & Digit Counting
- **Tag:** `[MUST]` — Foundation for numerical speed (`2017_FN_Q02`, `2017_AN_Q06`, `2017_FN_Q01` note).
- **Estimated reading time:** 65 minutes.
- **Prerequisites:** Basic arithmetic (`BODMAS`, fractions).
- **Beginner must-see:** Every whole number breaks down into ONE unique DNA recipe of prime blocks (**Prime Factorization**)! Want a **Perfect Square**? Every prime exponent must be even! Want a **Perfect Cube** (`2017_FN_Q02`)? Every prime exponent must be a multiple of 3! And want to know how many digits `X^3` has for a 30-digit number starting with `47...` (`2017_AN_Q06`)? Write `4.7 × 10^{29}` and cube `4.7^3 = 103.8`!
- **Finer points:**
  - `BODMAS` & fraction arithmetic; Divisibility rules (`2, 3, 4, 5, 8, 9, 11`).
  - **Prime-Power Rules (`2017_FN_Q02`):** Total factors `(a+1)(b+1)...`, odd factor count $\iff$ perfect square, smallest multiplier for cube (`162 = 2^1 · 3^4 => × 2^2 · 3^2 = 36`).
  - **Unit-Digit Cyclicity (`period 4`)** & **`±1` Remainder Theorem (`2^{100} mod 7`)**.
  - **Legendre's Prime Power in `n!` & Trailing Zeros.**
  - **Scientific-Notation Digit Counting (`2017_AN_Q06`: `4.7^3 × 10^{87} = 1.038 × 10^{89} => 90` digits)** + `$k$-digit` leading-zero note (`2017_FN_Q01`).
- **GATE-level items:** Smallest multiplier for perfect cube (`2017_FN_Q02`: `36`) and digits of `X^3` (`2017_AN_Q06`: `90`).
- **Diagrams needed:** `ARRAY` (Prime-power cube blocks for `162 × 36`, `2017_FN_Q02`; Scientific-notation `10^{89}` ruler, `2017_AN_Q06`); `GRAPHPIC` (Unit-digit cyclicity clock).
- **Hand traces:** Factoring `162` (`2017_FN_Q02`), estimating `4.7^3` (`2017_AN_Q06`), and counting trailing zeros of `125!`.
- **Common mistakes:** Multiplying `3 × 30` blindly without checking `4.7^3` carry digits (`what if X started with 12... -> 1.2^3 = 1.728 => 88` digits, NOT `90`!, `2017_AN_Q06`); forgetting `0` isn't allowed in 1st digit of true $k$-digit integers (`2017_FN_Q01`).

---

### Chapter 02 · Percentages

#### Lesson 02.1 · Fractions ↔ Percentages, Base-Switch Traps, Successive `%` & Venn/Pool Comparison
- **Tag:** `[MUST]` — Core of `15`-mark Computation bucket & DI (`2024_AN_Q5`, `2024_AN_Q9`, `2022_FN_Q7`, `2018_FN_Q06`, `2018_FN_Q08`).
- **Estimated reading time:** 65 minutes.
- **Prerequisites:** Lesson 01.1 (fractions).
- **Beginner must-see:** Percentages aren't magic — `25%` is literally `1/4` and `12.5%` is `1/8`! Two traps catch 90% of students: (1) Always divide `"% increase"` by the **OLD** value (`2024_AN_Q9`), and (2) NEVER compare `65%` of Group A directly against `60%` of Group B unless you check their base sizes (`2022_FN_Q7`)!
- **Finer points:**
  - **`1/2..1/16` Fraction Table** & Decimal multipliers (`+25% => × 1.25`).
  - **Base-Switch Rule (`% Increase = (New - Old)/Old × 100`, `2024_AN_Q9`)** & `1/n up <-> 1/(n+1) down` inverse rule.
  - **Successive `%` Change (`a + b + ab/100`, `2024_AN_Q5`: `+10, -10 -> -1%` loss).**
  - **Separate-Base Pool Inference (`2022_FN_Q7`):** `65%` of Appeared vs `60%` of Qualified -> `Boys_Q = 0.40 Q < 0.60 Q = Girls_Q`!
  - **Ratio + `%` `"Assume 100"` & Cancellation (`2018_FN_Q08`, `2018_FN_Q06`).**
- **GATE-level items:** Two-pool percentage logic (`2022_FN_Q7`), equal `±10%` loss (`2024_AN_Q5`), attended ratio (`2018_FN_Q08`: `1:1`), and total-cost cancellation (`2018_FN_Q06`: `2,00,000`).
- **Diagrams needed:** `COMPARE` (Fraction-to-`%` Card + Separate-Base Bars for `2022_FN_Q7`); `FLOW` (`100 -> 110 -> 99` successive `%`, `2024_AN_Q5`).
- **Hand traces:** Tracing `2022_FN_Q7`, `2018_FN_Q08` (`100` guests -> `80` attended, `40 F, 40 M`), and `2018_FN_Q06` (`(2000/3)(300)`).
- **Common mistakes:** Subtracting percentages from two different bases (`2022_FN_Q7`); saying `+10%` and `-10%` gives `0%` net change (`2024_AN_Q5`); dividing `% change` by `New` instead of `Old`.

---

### Chapter 03 · Ratio and Proportion

#### Lesson 03.1 · Ratios, Integer Totals, Count vs Value Ratios & Equal-Addition Scaling
- **Tag:** `[MUST]` — High-ROI Easy/Medium wins (`2024_FN_Q8`, `2021_FN_Q10`, `2021_AN_Q8`).
- **Estimated reading time:** 50 minutes.
- **Prerequisites:** Lesson 02.1.
- **Beginner must-see:** A ratio `7 : 3` means every complete group has `7 + 3 = 10` items — so the whole class total MUST divide cleanly by `10` (`2021_FN_Q10`: `50`)! And if someone tells you `₹1, ₹5, ₹10` coin *counts* are in ratio `5 : 3 : 13`, you MUST multiply each count by its rupee value before computing money `%` (`2024_FN_Q8`: `10%`)!
- **Finer points:**
  - Combining `A:B` and `B:C`; Divisibility of ratio sum (`2021_FN_Q10`: `7+3=10 | 50`).
  - **Count Ratio vs Value Ratio (`2024_FN_Q8`):** Multiply `(5, 3, 13)` by `(1, 5, 10)` -> `(5, 15, 130)`, total `150` (`15/150 = 10%`).
  - **Equal Constant Addition (`2021_AN_Q8`):** Cross-multiplication `(3x+18)/(13x+18) = 15/35` OR Constant-Difference shortcut (`6:26 -> 15:35`, `+9 parts = 18 => 22×4 = 88`)!
  - Partnership (`Capital × Time`) & Componendo-Dividendo (`[SHOULD]`).
- **GATE-level items:** Integer total check (`2021_FN_Q10`: `50`), coin value `%` (`2024_FN_Q8`: `10%`), and ratio after adding `18` (`2021_AN_Q8`: `88`).
- **Diagrams needed:** `MATRIX` (`Count × Denomination` coin table `2024_FN_Q8`); `ARRAY` (Constant-difference scaling bars for `2021_AN_Q8`).
- **Hand traces:** Tracing `2024_FN_Q8` (`10%`), `2021_AN_Q8` (`88`), and checking `2021_FN_Q10` (`50`).
- **Common mistakes:** Computing `3 / (5+3+13) = 14 2/7%` (`B` trap in `2024_FN_Q8`!); adding `18` directly to ratio parts (`3 + 18`) instead of `3x + 18` (`2021_AN_Q8`).

---

### Chapter 04 · Averages and Mixtures

#### Lesson 04.1 · Averages (`Error-Shift` Shortcut), Weighted Means, Alligation & Dilution
- **Tag:** `[SHOULD]` — Light standalone bank count (`1` PYQ: `2025_FN_Q3`), useful for DI/weighted totals.
- **Estimated reading time:** 50 minutes.
- **Prerequisites:** Lesson 03.1.
- **Beginner must-see:** Fixing ONE typo in a 30-student gradebook (`24 -> 42`, adding `+18` marks) shares that `+18` evenly across all `n` students, raising the average by `18 / n` (`0.6 => n = 30`, `2025_FN_Q3`)! No long algebra needed!
- **Finer points:**
  - **Error/Replacement Shortcut (`n = Net_Change / Avg_Shift`, `2025_FN_Q3`: `18 / 0.6 = 30`).**
  - Assumed-Mean Deviation method; AP average `(First + Last)/2`; Weighted Average (`Combined Mean`).
  - **Alligation Cross & Repeated Replacement (`V(1 - x/V)^k`).**
- **GATE-level items:** Class size from corrected entry (`2025_FN_Q3`: `30`), weighted section averages, and mixture alligation.
- **Diagrams needed:** `GRAPHPIC` (Seesaw fulcrum & X-Alligation cross); `FRAMES` (2-step dilution).
- **Hand traces:** Solving `2025_FN_Q3` (`30`), 1 age-replacement shift, and 1 milk-water alligation.
- **Common mistakes:** Dividing `18` by `31.4 - 30.8` wrong direction or flipping sign of error `(24 - 42)`.

---

### Chapter 05 · Profit, Loss and Interest

#### Lesson 05.1 · `CP/MP/SP` Ladder, Discounts, Equal-`SP` Loss & Simple/Compound Interest
- **Tag:** `[MUST]` — Steady 1–2 mark word problems (`2026_AN_Q4`, `2024_AN_Q5`, `2021_FN_Q9`, `2021_AN_Q9`).
- **Estimated reading time:** 55 minutes.
- **Prerequisites:** Lesson 02.1, Lesson 03.1.
- **Beginner must-see:** Always keep the **3 Prices** separate: **Cost Price (`CP`)** is what the shop paid, **Marked Price (`MP`)** is the price tag sticker, and **Selling Price (`SP`)** is the cash paid at checkout! **Profit `%` ALWAYS divides by `CP`**, while **Discount `%` ALWAYS divides by `MP`** (`2021_FN_Q9`)!
- **Finer points:**
  - `CP · (1 + P) = SP = MP · (1 - D)` (`2021_FN_Q9`: `10%`, `2021_AN_Q9` with taxes `SP(1 - t) = Cost + Profit`).
  - **Equal `SP` `±x%` Rule (`2024_AN_Q5`):** Always `(x^2 / 100)%` LOSS (`1%` loss).
  - **Multi-Item Rupee Accounting (`2026_AN_Q4`):** Compute total `CP` vs total `SP` (`100+80` vs `110+70` = `0`).
  - **Simple vs Compound Interest (`[SHOULD]`):** `SI`, `CI`, 2-year `CI - SI = P(R/100)^2`, doubling time (`linear` vs `exponential`).
- **GATE-level items:** Stock portfolio profit (`2026_AN_Q4`: `0`), equal-SP `±10%` (`2024_AN_Q5`: `1%` loss), discount `%` on MP (`2021_FN_Q9`: `10%`), and net profit after taxes (`2021_AN_Q9`: `4:3`).
- **Diagrams needed:** `FLOW` (`CP -> MP -> SP` Price Ladder); `COMPARE` (`SI` vs `CI` doubling timelines).
- **Hand traces:** Tracing `2026_AN_Q4` (`0` profit), `2024_AN_Q5` (`CP1 = 100/1.1, CP2 = 100/0.9 -> 1% loss`), and `2021_FN_Q9`.
- **Common mistakes:** Saying `+10%` profit and `-10%` loss at same `SP` breaks even (`2024_AN_Q5(A)` — breaking even happens ONLY at same **`CP`**, NOT same `SP`!); computing Discount `%` on `CP` instead of `MP` (`2021_FN_Q9`).

---

### Chapter 06 · Time, Speed and Distance *(Light `[LATER]` Module — 0 PYQs in CS Bank)*

#### Lesson 06.1 · Harmonic Average Speed, Relative Speed, Trains, Boats & Circular Tracks
- **Tag:** `[LATER]` — **0 PYQs** in the 2017–2026 GATE CS bank and absent from `Part B.1`; keep to one crisp 45-min safety lesson!
- **Estimated reading time:** 45 minutes.
- **Prerequisites:** Lesson 03.1.
- **Beginner must-see:** Going uphill at `30 km/h` and back at `60 km/h` does NOT average `45 km/h` (`you spent twice as long driving slowly!`). Equal-distance average speed is always **`2uv / (u + v)`** (`40 km/h`)!
- **Finer points:** `km/h <-> m/s` (`× 5/18`), harmonic avg speed, relative speed (`|v1 - v2|` same, `v1 + v2` opposite), train-platform length `L_t + L_p`, boats `u ± v`, circular track first meet vs start meet (`LCM`), races (`beats by d meters`).
- **GATE-level items:** Multi-leg average speed, relative train crossing time, circular track meeting count.
- **Diagrams needed:** `TIMELINE` (Round trip showing unequal time spent + train crossing platform).
- **Hand traces:** Computing `2(30)(60)/90 = 40 km/h` and two trains crossing in opposite directions (`L_1 + L_2`).
- **Common mistakes:** Taking `(u + v)/2` for equal-distance round trips; forgetting `× 5/18` unit conversion.

---

### Chapter 07 · Time and Work *(Light `[LATER]` Module — 0 PYQs in CS Bank)*

#### Lesson 07.1 · LCM Total-Work Units, Alternate Days, Negative Leak Pipes & Wages
- **Tag:** `[LATER]` — **0 PYQs** in the 2017–2026 GATE CS bank and absent from `Part B.1`; keep to one crisp 45-min safety lesson!
- **Estimated reading time:** 45 minutes.
- **Prerequisites:** Lesson 01.1 (LCM).
- **Beginner must-see:** Stop adding ugly fractions `1/10 + 1/15`! Pick `Total Work = LCM(10, 15) = 30 bricks`, so `A` lays `3 bricks/day` and `B` lays `2 bricks/day` — together they lay `5 bricks/day` and finish in `30 / 5 = 6 days`!
- **Finer points:** LCM unit rates, leaving `k` days before end, negative-rate leak pipes, `M1 D1 H1 / W1 = M2 D2 H2 / W2`, wages proportional to total work done.
- **GATE-level items:** Alternate-day work with remainder, leak pipe fill time, men-days scaling.
- **Diagrams needed:** `ARRAY` (`30`-brick LCM progress bar for `A` + `B`).
- **Hand traces:** Tracing `A (10d)` & `B (15d)` alternating days (`3 + 2 = 5` per 2-day cycle -> `12` days) and leak tank (`+3 - 2 = +1`).
- **Common mistakes:** Splitting wages by daily speed instead of total units completed; overlooking last-hour overflow in alternating pipe problems.

---

### Chapter 08 · Powers, Exponents, Logarithms and Algebraic Tricks

#### Lesson 08.1 · Exponent/Log Rules, `AM = GM`, Symmetric Quadratics & Function Curves
- **Tag:** `[MUST]` — High-yield `15`-mark Computation bucket (`2025_AN_Q3`, `2024_AN_Q10`, `2024_FN_Q1`, `2023_FN_Q7`, `2022_FN_Q3`, `2018_FN_Q07`, `2017_AN_Q09`).
- **Estimated reading time:** 75 minutes.
- **Prerequisites:** Lesson 01.1, Calculus Ch 00 (Curves `e^x, x^2`).
- **Beginner must-see:** Logs are just **Exponents in disguise (`log_b(N) = k <=> b^k = N`)**! Never expand messy fractions or quartics blindly — check for symmetric pairs (`p/q + q/p = 9 => 81 - 2 = 79`, `2024_FN_Q1`; `u = r + 1`, `2022_FN_Q3`) or `AM = GM` (`x = y`, `2024_AN_Q10`), and sketch `e^x` vs `x^2` to count roots visually (`2017_AN_Q09`)!
- **Finer points:**
  - **12 Exponent & Log Rules (`2018_FN_Q07`, `2024_AN_Q10`, `2024_FN_Q1`):** `log(xy) = log x + log y`, `k log x = log(x^k)`, base-change, comparing `a^b` via GCD exponent scaling.
  - **`AM >= GM` Equality (`(x+y)/2 = \sqrt{xy} <=> x = y`, `2024_AN_Q10`: `2`).**
  - **Symmetric Algebra Tricks:** `t + 1/t = k => t^2 + 1/t^2 = k^2 - 2` (`2024_FN_Q1`: `79`); depressing/pairing `(r+2)(r+3)(r+4)(r+5)` (`2022_FN_Q3`: `-126`).
  - **Curve Crossing & Quantifier Checks (`2025_AN_Q3`, `2023_FN_Q7`, `2017_AN_Q09`):** `P e^x = Q e^{-x} \forall x => P=Q=0`; `0.01t^2` vs `4t`; `e^x = 2 - 0.5x^2` (`2` roots).
- **GATE-level items:** Log `AM=GM` (`2024_AN_Q10`: `2`), log symmetric square (`2024_FN_Q1`: `79`), quartic root substitution (`2022_FN_Q3`: `-126`), `p^{-x} = 1/q` (`2018_FN_Q07`: `1`), `Pe^x = Qe^{-x}` (`2025_AN_Q3`: `0`), `0.01t^2 vs 4t` (`2023_FN_Q7`), and `e^x + 0.5x^2 - 2 = 0` (`2017_AN_Q09`: `2`).
- **Diagrams needed:** `CHEATPIC` (12 Log/Exponent Rules + Red `log(a+b)` Warning); `GRAPHPIC` (`4t` vs `0.01t^2` crossing at `400`, `2023_FN_Q7`, and `e^x` vs `2 - 0.5x^2` 2-root intersection, `2017_AN_Q09`).
- **Hand traces:** Tracing `2024_FN_Q1` (`79`), `2024_AN_Q10` (`2`), `2022_FN_Q3` (`-126`), `2018_FN_Q07` (`1`), and checking `f(-5), f(0), f(5)` for `2017_AN_Q09` (`2` roots).
- **Common mistakes:** Splitting `\ln(x + y)` into `\ln x + \ln y`; stopping at `9^2 = 81` instead of subtracting `2` in `2024_FN_Q1`; guessing `1` root for `e^x + 0.5x^2 - 2 = 0` by forgetting negative `x` (`2017_AN_Q09`!).

---

`CONTINUE FROM CHAPTER 09`
## PART 5 (Continued) · Chapters 09 to 17

### Chapter 09 · Permutations and Combinations *(GA Focused — Links to DM Ch 07)*

#### Lesson 09.1 · Permutations, Combinations With Repetition (`Stars & Bars`), Restrictions (`PIE`) & Tournaments
- **Tag:** `[MUST]` — Core GA counting (`2026_FN_Q3`, `2025_FN_Q10`, `2024_AN_Q4`, `2017_FN_Q09`).
- **Estimated reading time:** 65 minutes.
- **Prerequisites:** Lesson 01.1 (`n!`).
- **Beginner must-see:** Ask two simple questions before writing any formula: **1. Does order matter?** (`Yes -> P / Factorial`; `No -> C`). **2. Are repeats allowed?** (`Yes -> Stars & Bars \binom{n+r-1}{r}`, `2025_FN_Q10`: `20` ice-cream combos!). And in any single-elimination **Knockout Tournament** (`64` players, `2026_FN_Q3`), EVERY match eliminates 1 player, so `63` matches are always needed!
- **Finer points:**
  - `4!` Permutations (`2024_AN_Q4`: `24`), word repetitions `n!/(p! q!)`, Circular `(n - 1)!`.
  - **Unlimited Repetition Selection (`2025_FN_Q10`: `\binom{3+4-1}{3} = 20`)** & Grid paths `\binom{m+n}{m}`.
  - **Restricted Arrangements via PIE & Case-Split (`2017_FN_Q09`: `24 - 6 - 6 + 2 = 14` — why naive `3×3×2×1 = 18` fails!)**.
  - **Tournaments (`2026_FN_Q3`: Knockout `n - 1 = 63` vs Round-Robin `n(n-1)/2`).**
- **GATE-level items:** Knockout matches (`2026_FN_Q3`: `63`), scoop repetition (`2025_FN_Q10`: `20`), spell orderings (`2024_AN_Q4`: `24`), and restricted shirt assignment (`2017_FN_Q09`: `14`).
- **Diagrams needed:** `TREE` (`64 -> 32 -> ... -> 1` knockout bracket, `2026_FN_Q3`); `ARRAY` (`*** |||` Stars & Bars `2025_FN_Q10`); `GRAPHPIC` (2-circle PIE `A=Red, S=White`, `2017_FN_Q09`).
- **Hand traces:** Tracing `2025_FN_Q10` (`20`), `2017_FN_Q09` (`14` via PIE AND `6+4+4`), and `2026_FN_Q3` (`63`).
- **Common mistakes:** Multiplying `3 × 3 × 2 × 1 = 18` when restrictions depend on earlier choices (`2017_FN_Q09(B)`!); picking `\binom{4}{3} = 4` (`A` trap in `2025_FN_Q10`) when repeats are allowed!

---

### Chapter 10 · Series and Progressions *(GA Focused — Links to DM Ch 08)*

#### Lesson 10.1 · Arithmetic/Geometric Progressions, Infinite Sums & Missing-Term Letter/Number Patterns
- **Tag:** `[MUST]` — Covers `2020_FN_Q3` & standard aptitude series.
- **Estimated reading time:** 50 minutes.
- **Prerequisites:** Lesson 08.1 (Powers).
- **Beginner must-see:** If consecutive numbers add the same jump `+d` (**AP**), multiply by the same factor `× r` (**GP**, like `3, 9, 27, 81, 243`, `2020_FN_Q3`), or alternate across odd/even letter positions, spotting differences & ratios solves the missing term in 10 seconds!
- **Finer points:** `AP (T_n, S_n)`, `GP (T_n, S_n, S_\infty = a/(1-r) for |r| < 1)`, `\sum n, \sum n^2, \sum n^3`, and **Alphabet-Position / Interleaved Series (`2020_FN_Q3`: `P=3, Q=9, R=27, S=81, T=243 => Q+S = 90`)**.
- **GATE-level items:** Missing GP terms (`2020_FN_Q3`: `90`), infinite bouncing-ball GP, and alternating letter/number puzzles.
- **Diagrams needed:** `FLOW` (4-Step Series Pattern Test); `ARRAY` (`P, Q, R, S, T` GP ladder `× 3`, `2020_FN_Q3`).
- **Hand traces:** Tracing `2020_FN_Q3` (`90`) and 1 infinite GP ball-bounce distance sum.
- **Common mistakes:** Confusing AP (`+d`) with GP (`× r`); using `S_\infty` when `|r| >= 1`.

---

### Chapter 11 · Probability *(GA Speed Templates — Links to Probability Book Ch 01–04)*

#### Lesson 11.1 · GA Probability Shortcuts: Dice Grids, Mode, Birthday Complement & Asymmetric Urns
- **Tag:** `[MUST]` — High-frequency 2-mark GA points (`2026_AN_Q3`, `2026_FN_Q10`, `2026_AN_Q10`, `2025_FN_Q8`, `2022_FN_Q8`, `2021_FN_Q2`, `2018_FN_Q10`, `2017_FN_Q01`, `2017_AN_Q05`).
- **Estimated reading time:** 75 minutes.
- **Prerequisites:** Lesson 09.1.
- **Beginner must-see:** GA Probability asks crisp, repeatable real-world games: **2 Dice (`36` pairs + `1..6..1` Sum Pyramid)**, **Binomial Days/Rolls (`2026_AN_Q3`, `2025_FN_Q8`)**, **Binomial Mode (`floor((n+1)p)`, `2018_FN_Q10`)**, **"At Least Two Identical" (`1 - all distinct`, `2021_FN_Q2`)**, and **Urn/Sock Draws (`2022_FN_Q8`, `2017_AN_Q05`)**!
- **Finer points:**
  - **2-Dice Grid (`2026_FN_Q10`: `7/18`) & Sum Pyramid (`2026_AN_Q10`: `15/36`)**.
  - **Binomial Trials (`2026_AN_Q3`: `1/4`, `2025_FN_Q8`: `75/216`) & Binomial Mode (`floor((n+1)p)` -> `5G, 2R`, `2018_FN_Q10`)**.
  - **Asymmetric Replacement Tree (`2022_FN_Q8`: `23/50`) & Same-Color Pairs (`2017_AN_Q05`: `4/15`)**.
  - **Complement Distinctness (`2021_FN_Q2`: `1 - 0.3024 = 0.6976`) & `k`-digit `0.7^k` Leading-Zero Warning (`2017_FN_Q01`)**.
  - Standard `52`-Card Deck anatomy.
- **GATE-level items:** All 9 GA Probability PYQs listed above.
- **Diagrams needed:** `MATRIX` (`6×6` multiples grid `2026_FN_Q10` + `1..6..1` sum bars `2026_AN_Q10` + 52-card chart); `TREE` (Asymmetric urn `2022_FN_Q8`).
- **Hand traces:** Tracing `2026_FN_Q10` (`14/36`), `2026_AN_Q10` (`15/36`), `2022_FN_Q8` (`23/50`), `2021_FN_Q2` (`0.6976`), and `2018_FN_Q10` (`5G, 2R`).
- **Common mistakes:** Forgetting `\binom{3}{1}` multiplier in `2025_FN_Q8` (`25/216` trap instead of `75/216`!); picking `0.3024` instead of `1 - 0.3024` (`2021_FN_Q2(A)`!); omitting `(2/5)(2/5)` on orange replacement in `2022_FN_Q8`.

---

### Chapter 12 · Elementary Statistics *(GA Focused — Links to Probability Book Ch 03)*

#### Lesson 12.1 · Sample Mean, Median (Sorting + Outliers), Mode & Spread
- **Tag:** `[SHOULD]` — Fast 30-min recap (`2024_FN_Q10` + basic table stats).
- **Estimated reading time:** 35 minutes.
- **Prerequisites:** Lesson 04.1.
- **Beginner must-see:** Never compute a Median without **sorting the numbers first**! If `n` is odd, pick the exact middle; if `n` is even (`10` items in `2024_FN_Q10`), average the middle two (`(13 + 14)/2 = 13.5`) — and notice how one extreme outlier (`69`) wrecks the Mean (`18.7`) while leaving Median untouched!
- **Finer points:** Sorting before Median (`2024_FN_Q10`), Mode, Outlier sensitivity, Range & SD quick recap (cross-linked to Prob Ch 03).
- **GATE-level items:** Sample median with outlier (`2024_FN_Q10`: `13.5`) and missing frequency mean.
- **Diagrams needed:** `ARRAY` (Sorted 10-element ruler highlighting `13, 14` middle & `69` outlier, `2024_FN_Q10`).
- **Hand traces:** Sorting and finding Mean, Median (`13.5`), and Mode (`11`) of `2024_FN_Q10`.
- **Common mistakes:** Taking median of the unsorted list (`16`, `2024_FN_Q10`) or picking `14` instead of `(13+14)/2 = 13.5` (`B` trap!).

---

### Chapter 13 · Mensuration *(High 2-Mark Weight!)*

#### Lesson 13.1 · 2-D Areas, 3-D Volumes/Surface Areas, Sheet Rolling & Dimension Scaling
- **Tag:** `[MUST]` — Part of `#1` GA bucket (`2024_FN_Q2`, `2021_FN_Q4`, `2020_FN_Q5`, `2018_FN_Q03`).
- **Estimated reading time:** 75 minutes.
- **Prerequisites:** Lesson 03.1.
- **Beginner must-see:** Rolling a `54 × 4` paper sheet into a cylinder changes its volume drastically depending on **which edge you glue**: glue the `54 cm` edges together (`2024_FN_Q2`) and height is `54` (`circumference = 4`); glue the `1 cm` edges of a `6 × 1` sheet (`2021_FN_Q4`) and height is `1` (`circumference = 6`)!
- **Finer points:**
  - **2-D Cheat Sheet:** Circle, **Annulus (`\pi(b^2 - a^2)`, `2020_FN_Q5`)**, Square (`diagonal = s\sqrt{2}`, `2018_FN_Q03`), Trapezium, Triangle, Equilateral (`\frac{\sqrt{3}}{4}a^2`).
  - **3-D Cheat Sheet:** Cube (`a^3, 6a^2`), Cuboid, Cylinder (`\pi r^2 h, 2\pi rh`), Cone, Sphere.
  - **Sheet Rolling (`2024_FN_Q2`: `1/\pi`; `2021_FN_Q4`: `9/\pi`)**, **Melting/Recasting (`V_total` conserved)**, and **Scaling (`k -> k^2 Area, k^3 Volume`)**.
- **GATE-level items:** Long-edge vs short-edge cylinder-to-cube volume ratios (`2024_FN_Q2`, `2021_FN_Q4`), annular unpainted area (`2020_FN_Q5`), and square-diagonal circle area (`2018_FN_Q03`: `\frac{1}{2}\pi d`).
- **Diagrams needed:** `FRAMES` (Sheet bending into Cylinder + Cube patches, `2024_FN_Q2`, `2021_FN_Q4`); `CHEATPIC` (2-D & 3-D Mensuration Cards + Annulus `2020_FN_Q5` + Square-in-Circle `2018_FN_Q03`).
- **Hand traces:** Tracing `2024_FN_Q2` (`1/\pi`), `2021_FN_Q4` (`9/\pi`), `2020_FN_Q5`, and `2018_FN_Q03` (`\frac{1}{2}\pi d`).
- **Common mistakes:** Swapping height `h` and circumference `2\pi r` when rolling rectangular sheets (`2024_FN_Q2`, `2021_FN_Q4`!); forgetting `radius = diameter / 2` in `2020_FN_Q5` (`n(b-a)^2` trap `B`!) & `2018_FN_Q03` (`B` trap!).

---

### Chapter 14 · Geometry *(High 2-Mark Weight!)*

#### Lesson 14.1 · Polygons, Similarity, Shared Triangles, Lines, Cyclic Quads & 3-D Cube Angles
- **Tag:** `[MUST]` — Core of `17`-mark Geometry/Mensuration bucket (`2025_FN_Q7`, `2025_AN_Q9`, `2021_FN_Q8`, `2021_AN_Q6`, `2020_FN_Q4`, `2018_FN_Q09`).
- **Estimated reading time:** 75 minutes.
- **Prerequisites:** Lesson 13.1.
- **Beginner must-see:** Two geometric ideas unlock most GATE CS geometry puzzles without heavy trig: (1) **Similar Triangles scale length by `k` yet scale AREA by `k^2`** (`height 1:2 => area 1:4 => trapezium = 3`, `2025_FN_Q7`), and (2) **Any triangle sharing base & parallel ceiling with a rectangle has exact HALF its area (`2025_AN_Q9`: `Area = 4`)**!
- **Finer points:**
  - **Convex vs Concave Polygons (`2021_FN_Q8`)**, Interior sum `(n-2)180°`, Triangle inequality & `c^2 vs a^2+b^2`.
  - **Similarity (`k -> k^2` Area, `2025_FN_Q7`: `1/3`)** & **Shared Triangle-Rectangle Bridge (`2025_AN_Q9`: `4`)**.
  - **Coordinate Lines & Perpendicular Angles (`\alpha + \beta = 90°`, `2020_FN_Q4`)**.
  - **3-D Cube Diagonal Angle (`\cos\theta = 1/\sqrt{3}`, `2021_AN_Q6`)**, Pythagoras triples `(3,4,5), (5,12,13), (8,15,17)`, `30-60-90` / `45-45-90`.
  - **Circle & Cyclic Quadrilateral Exterior Angles (`2018_FN_Q09`: `\angle BCD - \angle BAD`)**.
- **GATE-level items:** Similar triangle-to-trapezium ratio (`2025_FN_Q7`: `1/3`), tilted rectangle area (`2025_AN_Q9`: `4`), convex polygon test (`2021_FN_Q8`), cube diagonal cosine (`2021_AN_Q6`: `1/\sqrt{3}`), perpendicular line angles (`2020_FN_Q4`: `90°`), and cyclic quad secants (`2018_FN_Q09`).
- **Diagrams needed:** `GRAPHPIC` (All 6 PYQ figures drawn cleanly with auxiliary triangles & angle chases highlighted!).
- **Hand traces:** Tracing `2025_FN_Q7` (`1:3`), `2025_AN_Q9` (`2 × 2 = 4`), `2021_AN_Q6` (`1/\sqrt{3}`), and `2018_FN_Q09` exterior-angle proof.
- **Common mistakes:** Answering `1/2` (`D` trap in `2025_FN_Q7`) instead of squaring height ratio (`1/4`, minus `1` = `1/3`!); using `1/\sqrt{2}` (`face diagonal`) instead of `1/\sqrt{3}` (`space diagonal`) in `2021_AN_Q6`!

---

### Chapter 15 · Data Interpretation: Tables and Bar Graphs

#### Lesson 15.1 · Reading Tables, Bar Graphs, Aggregate `%` & Tax-Adjusted Selling Prices
- **Tag:** `[MUST]` — Pure 2-mark DI section (`2021_AN_Q9`, `2020_FN_Q10`).
- **Estimated reading time:** 50 minutes.
- **Prerequisites:** Lesson 02.1, Lesson 05.1.
- **Beginner must-see:** Bar & table questions NEVER need hard math — they test **careful reading of axis units and definitions**! Always sum raw totals BEFORE computing aggregate percentage (`2020_FN_Q10`), and write down the exact algebra for definitions like `Net Profit = SP - Cost - Tax% · SP` (`2021_AN_Q9`)!
- **Finer points:**
  - Checking table/axis units & scales; Aggregate Profit `%` (`(Sum Rev - Sum Exp)/Sum Exp`, `2020_FN_Q10`: `20%`).
  - Profit-Tax-Cost bar accounting (`SP = (Net_Profit + Cost)/(1 - t)`, `2021_AN_Q9`: `4:3`).
  - Fast `10% / 5% / 1%` DI approximation benchmarks.
- **GATE-level items:** 5-year bar aggregate profit `%` (`2020_FN_Q10`: `20%`) and 3-year tax/cost/profit SP ratio (`2021_AN_Q9`: `4:3`).
- **Diagrams needed:** `TRACE` (Table extraction + `SP(1-t) = Cost + Profit` worksheet for `2021_AN_Q9` & `2020_FN_Q10`).
- **Hand traces:** Tracing `2020_FN_Q10` (`2500` exp vs `3000` rev -> `20%`) and `2021_AN_Q9` (`4:3`).
- **Common mistakes:** Averaging 5 annual `%` values instead of dividing total profit by total expenditure (`2020_FN_Q10`); applying tax `%` to Cost instead of Selling Price (`2021_AN_Q9`!).

---

### Chapter 16 · Data Interpretation: Pie Charts, 2-D/3-D Plots and Maps

#### Lesson 16.1 · Pie Charts, Piecewise `H_K(S)` / Step Plots, 3-D Projections, Maps & Contours
- **Tag:** `[MUST]` — High-yield 2-mark visual questions (`2026_FN_Q8`, `2025_FN_Q5`, `2024_FN_Q5`, `2024_AN_Q9`, `2022_FN_Q2`, `2017_FN_Q07`, `2017_AN_Q10`).
- **Estimated reading time:** 75 minutes.
- **Prerequisites:** Lesson 02.1, Lesson 14.1.
- **Beginner must-see:** GATE loves testing whether you can **read a visual picture directly**: `H_K(S) = max(S-K, 0)` bends upward at `K` (`2026_FN_Q8`), step functions add simple rectangle areas (`2022_FN_Q2`), `"SE of Y"` means stand at `Y` and point SE (`2025_FN_Q5`), and **packed Contour lines** mean steep change (`thunderstorm!`, `2017_AN_Q10`)!
- **Finer points:**
  - **Pie Charts (`360° = 100%`):** Combining Pie `%` + Density Table (`kcal -> grams`, `2024_FN_Q5`: `100 g`), Equal-Total Dual Pies (`2024_AN_Q9`: `62.5%`) vs Unequal-Total Dual Pies!
  - **Piecewise 2-D Plots (`2026_FN_Q8`: `H_{10}(S) - H_{20}(S)`, `2022_FN_Q2`: step area `13/6`) & 3-D floor projections.**
  - **8-Direction Compass Maps (`2025_FN_Q5`) & Contour Plots (`Flood elevation <= 525 m`, `2017_FN_Q07`; `Steepest gradient = densest lines`, `2017_AN_Q10`).**
- **GATE-level items:** All 7 Pie/Plot/Map/Contour PYQs listed above.
- **Diagrams needed:** `GRAPHPIC` (`H_{10}(S) - H_{20}(S)` ramp cancellation `2026_FN_Q8`, 3 step rectangles `2022_FN_Q2`, 8-point Compass Rose `2025_FN_Q5`, 3-D-to-2-D Contour flood & steepness map `2017_FN_Q07`/`2017_AN_Q10`).
- **Hand traces:** Computing `2022_FN_Q2` (`13/6`), testing `H_{10}(S) - H_{20}(S)` at `S = 5, 15, 25` (`2026_FN_Q8`), and converting `2024_FN_Q5` kcal -> grams.
- **Common mistakes:** Confusing `"A is SE of B"` (`stand at B!`) with `"B is SE of A"` (`2025_FN_Q5`); thinking widely spaced contour lines mean fast pressure change (`2017_AN_Q10`: widely spaced = flat/calm, tightly packed = steep/storm!); forgetting to divide by `kcal/g` in `2024_FN_Q5`.

---

### Chapter 17 · Numerical Estimation

#### Lesson 17.1 · Approximation, Option Elimination, Bracketing & Calculator vs Mental Strategy
- **Tag:** `[SHOULD]` — Practical speed multiplier across all numeric/DI problems (`2023_FN_Q7`, `2017_AN_Q09`, `2017_AN_Q06`).
- **Estimated reading time:** 40 minutes.
- **Prerequisites:** Lesson 01.1, Lesson 08.1.
- **Beginner must-see:** Never multiply `4.739 × 9.18` on paper when options are `21, 43, 68, 95` — `5 × 9 = 45` immediately picks `43`! Knowing **when to approximate (`10%` bounds, unit digits, curve crossing checks)** and **when to compute exact (`NATs`)** saves 10+ minutes in the exam!
- **Finer points:** Last-digit & parity elimination, `10%` bracketing, `log_2 / log_{10}` mental anchors (`2^{10} ≈ 10^3`), checking endpoints/midpoints (`2017_AN_Q09`), and smart use of the GATE virtual calculator.
- **GATE-level items:** Fast estimation inside DI, cube-digit bounds (`2017_AN_Q06`), and curve-root bracketing (`2017_AN_Q09`).
- **Diagrams needed:** `FLOW` (`Exact NAT vs Fast MCQ Elimination` Decision Flowchart).
- **Hand traces:** Estimating `2024_FN_Q5`, `2017_AN_Q06`, and `2017_AN_Q09` mentally in 15 seconds each.
- **Common mistakes:** Over-rounding on close NAT tolerances (keep exact fractions until final step!).

---

`CONTINUE FROM PART 6`
## PART 6. EVERY PYQ LISTED BELOW (Batch 1: Questions #1 to #26)

*(Re-solved and checked one by one. Missing figures, `2017_FN_Q01` leading-zero note, and `2020_FN_Q3` missing GP context are explicitly flagged.)*

| # | PYQ ID | (a) Ch / Lesson | (b) Exact Concept Tested | (c) Trap / Finer Point | (d) Official Key Check & Working | (e) Transcription Check |
|---|---|---|---|---|---|---|
| 1 | `2026_FN_Q3` | Ch 09 / L09.1 | Total matches in 64-player single-elimination **knockout** tournament. | Every match eliminates 1 loser -> need `64 - 1 = 63` losers (`C`), NOT `64` or `127`! | **CORRECT (C: 63).** | Clean. |
| 2 | `2026_AN_Q3` | Ch 11 / L11.1 | Binomial probability (`n = 4, p = 0.5, k = 3`). | `\binom{4}{3} (0.5)^4 = 4 / 16 = 1/4` (`A`). | **CORRECT (A: `1/4`).** | Clean. |
| 3 | `2026_AN_Q4` | Ch 05 / L05.1 | Computing net rupee profit across unequal investments (`Rs 100` in A at `50`, `Rs 80` in B at `80`). | Bought `2` shares of A (`+5×2 = +10`) and `1` share of B (`-10×1 = -10`) -> net profit = `0` (`A`)! (Trap: don't add `+5 - 10 = -5` ignoring share counts!). | **CORRECT (A: 0).** | Clean. |
| 4 | `2026_FN_Q8` | Ch 16 / L16.1 | Reading piecewise hockey-stick difference `N(S) = H_{10}(S) - H_{20}(S)` from plot. | Need graph `[IMAGE_Q_08_1]` to confirm plateau height `10` for `S >= 20` (where `+1` slope at `10` cancels with `-1` slope at `20`). | **CANNOT VERIFY** (Key: A). Graph `[IMAGE_Q_08_1]` is missing. | **MISSING FIGURE** (`[IMAGE_Q_08_1]`). |
| 5 | `2026_FN_Q10` | Ch 11 / L11.1 | Probability 2nd die roll is an integer multiple of 1st die roll. | Count per `1st` roll (`1:6, 2:3, 3:2, 4:1, 5:1, 6:1`) -> `14 / 36 = 7 / 18` (`C`). | **CORRECT (C: `7/18`).** | Clean. |
| 6 | `2026_AN_Q10` | Ch 11 / L11.1 | Probability sum of two fair dice is **prime** (`2, 3, 5, 7, 11`). | Watch `2` IS prime (`1` way) and `1` is NOT prime! Sum counts: `1 + 2 + 4 + 6 + 2 = 15 / 36` (`C`). | **CORRECT (C: `15/36`).** | Clean. |
| 7 | `2025_FN_Q3` | Ch 04 / L04.1 | Class size `n` from corrected average shift (`24 -> 42` shifts avg `30.8 -> 31.4`). | Total sum rises by `42 - 24 = +18`; avg rises by `+0.6` -> `n = 18 / 0.6 = 30` (`C`). | **CORRECT (C: 30).** | Clean. |
| 8 | `2025_AN_Q3` | Ch 08 / L08.1 | Exponential identity `P e^x = Q e^{-x}` holding for ALL real `x`. | Divide by `e^{-x}`: `P e^{2x} = Q` constant for all `x` ONLY when `P = Q = 0` (`A`)! | **CORRECT (A: `P = Q = 0`).** | Clean. |
| 9 | `2025_FN_Q5` | Ch 16 / L16.1 | Reading 8-compass directions on a campus map diagram. | Need map `[IMAGE_Q_05_1]`. Remember `"A is SE of B"` means stand at `B`, look SE toward `A`! | **CANNOT VERIFY** (Key: C). Map `[IMAGE_Q_05_1]` is missing. | **MISSING FIGURE** (`[IMAGE_Q_05_1]`). |
| 10 | `2025_FN_Q7` | Ch 14 / L14.1 | Ratio `Area(\Delta PST) : Area(SQRT)` when `QR || ST` (`dist(QR,ST) = 0.5 · dist(P,QR)`). | `ST` bisects height -> `\Delta PST` height `1/2` of `\Delta PQR` -> area `1/4` of `\Delta PQR` -> trapezium `SQRT` = `3/4` -> ratio `1 : 3` (`A`)! (Need `[IMAGE_Q_07_1]` to confirm `ST` lies between `P` and `QR`). | **CORRECT (A: `1/3`)** under standard diagram (`[IMAGE_Q_07_1]` missing). | **MISSING FIGURE** (`[IMAGE_Q_07_1]`). |
| 11 | `2025_FN_Q8` | Ch 11 / L11.1 | Binomial exact-once `'6'` in 3 fair die rolls. | Don't forget `\binom{3}{1} = 3` (`25/216` is `D` trap!): `3 × (1/6) × (5/6)^2 = 75/216` (`A`). | **CORRECT (A: `75/216`).** | Clean. |
| 12 | `2025_AN_Q9` | Ch 14 / L14.1 | Area of tilted rectangle `PLMN` sharing `L` on `QR` and `S` on `MN` with `2×2` square `PQRS`. | Triangle `PLS` has base `PS = 2` and height `2` (`Area = 2`). Since `PLMN` has base `PL` and `S` on opposite side `MN`, `Area(PLMN) = 2 × Area(\Delta PLS) = 4` (`D`)! Solvable geometrically even without `[IMAGE_Q_09_1]`! | **CORRECT (D: 4).** | **MISSING FIGURE** (`[IMAGE_Q_09_1]`, solvable from geometry text). |
| 13 | `2025_FN_Q10` | Ch 09 / L09.1 | Unordered selection of `3` scoops from `4` flavors with unlimited repetition. | Stars & Bars: `\binom{3 + 4 - 1}{3} = \binom{6}{3} = 20` (`B`). | **CORRECT (B: 20).** | Clean. |
| 14 | `2024_AN_Q4` | Ch 09 / L09.1 | Independent permutation attempts by each wizard over `4` elements. | Question asks `"how many attempts does EACH wizard make independently"` (`4! = 24`, NOT `48`!). | **CORRECT (A: 24).** | Clean. |
| 15 | `2024_FN_Q10` | Ch 12 / L12.1 | Sample median of 10 unsorted numbers (`with outlier 69`). | Sort first: `9, 10, 11, 11, 13, 14, 15, 17, 18, 69` -> `(13 + 14)/2 = 13.5` (`A`). | **CORRECT (A: 13.5).** | Clean. |
| 16 | `2024_FN_Q8` | Ch 03 / L03.1 | Share of total *rupee value* in `₹5` coins (`count ratio 5:3:13` of `₹1, ₹5, ₹10`). | Multiply count × value: `5×1 + 3×5 + 13×10 = 5 + 15 + 130 = 150`. `₹5` share = `15/150 = 10%` (`C`, NOT `3/21 = 14 2/7%`!). | **CORRECT (C: 10%).** | Clean. |
| 17 | `2024_AN_Q10` | Ch 08 / L08.1 | Log `AM = GM` identity (`\ln((x+y)/2) = 0.5(\ln x + \ln y)`). | `(x+y)/2 = \sqrt{xy} => (\sqrt{x}-\sqrt{y})^2 = 0 => x = y => x/y + y/x = 2` (`C`). | **CORRECT (C: 2).** | Clean. |
| 18 | `2024_FN_Q1` | Ch 08 / L08.1 | Log symmetric square (`\log(p^2+q^2) = \log p + \log q + 2\log 3`). | `p^2+q^2 = 9pq => p/q + q/p = 9 => p^2/q^2 + q^2/p^2 = 9^2 - 2 = 79` (`A`). | **CORRECT (A: 79).** | Clean. |
| 19 | `2024_FN_Q2` | Ch 13 / L13.1 | Volume ratio of cylinder (`54×4` sheet joining `54` edges) to cube (`equal surface area 216`). | Cylinder: `h = 54, 2\pi r = 4 => r = 2/\pi => V_{cyl} = \pi(4/\pi^2)(54) = 216/\pi`. Cube: `6a^2 = 216 => a=6 => V_{cube} = 216`. Ratio = `1/\pi` (`A`). | **CORRECT (A: `1/\pi`).** | Clean. |
| 20 | `2024_AN_Q5` | Ch 02, 05 / L02.1, L05.1 | Equal selling price (`SP`), `+10%` profit on one and `-10%` loss on the other. | Always `(x^2 / 100)%` loss = `10^2 / 100 = 1%` loss (`C`). | **CORRECT (C: 1% loss).** | Clean. |
| 21 | `2024_FN_Q5` | Ch 16 / L16.1 | Computing grams of fat from Pie Chart (`%` of `2000 kcal`) + Table (`kcal/g`). | Need pie chart `[IMAGE_Q_05_1]` & table `[IMAGE_Q_05_2]`. | **CANNOT VERIFY** (Key: C: 100). Both figures missing. | **MISSING FIGURES** + typo `"macoutrients"`. |
| 22 | `2024_AN_Q9` | Ch 02, 16 / L02.1, L16.1 | Percentage increase in renewable share across 2007 vs 2023 Pie Charts. | Need both pie charts `[IMAGE_Q_09_1..2]`. | **CANNOT VERIFY** (Key: D: 62.5%). Both figures missing. | **MISSING FIGURES** (`[IMAGE_Q_09_1..2]`). |
| 23 | `2023_FN_Q7` | Ch 08, 17 / L08.1, L17.1 | Comparing `f(t) = 0.01 t^2` vs `g(t) = 4t` on `(0, \infty)`. | At `t=1`: `4 > 0.01` (`(i)` true); for `t > 400`: `0.01 t^2 > 4t` (`(ii)` true) -> Both (`C`). | **CORRECT (C).** | Clean. |
| 24 | `2022_FN_Q2` | Ch 16 / L16.1 | Area under 3-piece step curve `y(x)` on `[0, 1]`. | `2(1/3) + 3(3/4 - 1/3) + 1(1 - 3/4) = 2/3 + 5/4 + 1/4 = 2/3 + 3/2 = 13/6` (`C`). | **CORRECT (C: `13/6`).** | Clean. |
| 25 | `2022_FN_Q3` | Ch 08 / L08.1 | Evaluating `(r+2)(r+3)(r+4)(r+5)` when `r^2 + 2r + 6 = 0`. | Substitute `u = r + 1` (`u^2 = -5`): `(u+1)(u+4)·(u+2)(u+3) = (5u-1)(5u+1) = 25(-5) - 1 = -126` (`D`). | **CORRECT (D: -126).** | Clean. |
| 26 | `2022_FN_Q7` | Ch 02 / L02.1 | Logical inference comparing two different `%` pools (`65%` appeared boys, `60%` qualified girls). | Boys qualified = `40%` of Q < Girls qualified = `60%` of Q (`D` ALWAYS holds regardless of how many qualified!). | **CORRECT (D).** | Clean. |

---

`CONTINUE FROM PART 6 (PYQ #27)`
## PART 6 (Continued) · Batch 2: Questions #27 to #53

| # | PYQ ID | (a) Ch / Lesson | (b) Exact Concept Tested | (c) Trap / Finer Point | (d) Official Key Check & Working | (e) Transcription Check |
|---|---|---|---|---|---|---|
| 27 | `2022_FN_Q8` | Ch 11 / L11.1 | Asymmetric urn (`3G, 2O`): `G` removed, `O` replaced -> `P(2nd is Orange)`. | Total prob across 1st draw: `(3/5)(2/4) + (2/5)(2/5) = 3/10 + 4/25 = 23/50` (`D`). | **CORRECT (D: `23/50`).** | Clean. |
| 28 | `2021_FN_Q10` | Ch 03 / L03.1 | Integer divisibility constraint for ratio `7 : 3` (`total = 10k`). | Only `50` among `{21, 37, 50, 73}` is a multiple of `7 + 3 = 10` (`C`). | **CORRECT (C: 50).** | Clean. |
| 29 | `2021_FN_Q8` | Ch 14 / L14.1 | Identifying non-convex polygon from 4 option shapes. | Need polygon figures `[IMAGE_Q_08_A..D]`. | **CANNOT VERIFY** (Key: A). Missing all 4 option figures. | **MISSING FIGURES** + missing `HAS A FIGURE` header tag! |
| 30 | `2021_AN_Q6` | Ch 14 / L14.1 | `\cos \theta` between edge (`a`) and longest space diagonal (`a\sqrt{3}`) of a cube. | Right triangle `[a, a\sqrt{2}, a\sqrt{3}]` gives `\cos\theta = a / (a\sqrt{3}) = 1/\sqrt{3}` (`B`, NOT `1/\sqrt{2}`!). | **CORRECT (B: `1/\sqrt{3}`).** | Clean. |
| 31 | `2021_FN_Q4` | Ch 13 / L13.1 | Volume ratio of cylinder (`6×1` joining **short** `1 cm` edges!) to closed cube (`6` patches of `1×1`). | Cylinder: `h = 1, 2\pi r = 6 => r = 3/\pi => V_M = \pi(9/\pi^2)(1) = 9/\pi`. Cube: `6` faces of `1×1 => a = 1 => V_N = 1`. Ratio = `9/\pi` (`C`). | **CORRECT (C: `9/\pi`).** | Clean. |
| 32 | `2021_FN_Q9` | Ch 03, 05 / L03.1, L05.1 | Computing discount `%` on Marked Price of item Q (`CP_P:CP_Q = 3:4`). | Need price table `[IMAGE_Q_09_1]`. | **CANNOT VERIFY** (Key: C: 10). Table `[IMAGE_Q_09_1]` is missing. | **MISSING FIGURE** (`[IMAGE_Q_09_1]`). |
| 33 | `2021_FN_Q2` | Ch 11 / L11.1 | Birthday-style `"at least two identical"` across `5` picks from `10` chocolates. | `1 - (10×9×8×7×6)/10^5 = 1 - 0.3024 = 0.6976` (`C`, watch `0.3024` trap `A`!). | **CORRECT (C: 0.6976).** | Clean. |
| 34 | `2021_AN_Q8` | Ch 03 / L03.1 | Finding initial total students (`3:13:6` becoming `15:35:21` after `+18` each). | `(3x+18)/(13x+18) = 15/35 = 3/7 => x = 4 => total = (3+13+6)×4 = 88` (`C`). | **CORRECT (C: 88).** | Minor typo `"The number of student"` -> `"students"`. |
| 35 | `2021_AN_Q9` | Ch 05, 15 / L05.1, L15.1 | Ratio of Selling Price in Year 2 to Year 3 from Bar Graph + Taxes (`Net = SP - Cost - Tax%·SP`). | Need bar chart `[IMAGE_Q_09_1]`. | **CANNOT VERIFY** (Key: A: `4:3`). Figure `[IMAGE_Q_09_1]` is missing. | **MISSING FIGURE** (`[IMAGE_Q_09_1]`). |
| 36 | `2020_FN_Q3` | Ch 10 / L10.1 | Finding `Q + S` in Geometric Progression `P, Q, R, S, T` (`3, Q, 27, S, 243`). | Missing statement that `P..T` form consecutive GP terms (`× 3`: `Q = 9, S = 81 => 90`, `C`). | **CORRECT (C: 90)** assuming standard GP context. | **UNCLEAR-ENGLISH / MISSING CONTEXT:** Add `"P, Q, R, S, T are consecutive terms of a GP"`. |
| 37 | `2020_FN_Q5` | Ch 13 / L13.1 | Unpainted area of annular ring (`a, b`) containing `n` circles touching both edges. | Circle diameter = `b - a` -> radius `(b-a)/2` -> area `\pi(b^2-a^2) - n\pi\frac{(b-a)^2}{4}` (`A`). Solvable from text! | **CORRECT (A).** | **MISSING FIGURE** (`[IMAGE_Q_05]`, solvable from text) + typo `"unpainted are"` -> `"unpainted area"`. |
| 38 | `2020_FN_Q4` | Ch 14 / L14.1 | Sum of acute angles `\alpha + \beta` made by two perpendicular lines with the X-axis. | Two perpendicular lines + X-axis form a right triangle (`90° + \alpha + \beta = 180° => \alpha + \beta = 90°`, `B`). | **CORRECT (B: 90°).** | Clean. |
| 39 | `2020_FN_Q10` | Ch 15 / L15.1 | Aggregate profit `%` (`2014–2018`, `500M` exp/yr) from Revenue Bar Graph. | Need bar chart `[IMAGE_Q_10]`. | **CANNOT VERIFY** (Key: C: 20% profit). Figure `[IMAGE_Q_10]` is missing. | **MISSING FIGURE** (`[IMAGE_Q_10]`). |
| 40 | `2018_FN_Q03` | Ch 13 / L13.1 | Area of circle whose diameter = diagonal of square of area `d`. | Side = `\sqrt{d}`, diagonal = `\sqrt{2d}`, radius = `\sqrt{2d}/2` -> `\pi (\sqrt{2d}/2)^2 = \frac{1}{2}\pi d` (`D`). | **CORRECT (D: `\frac{1}{2}\pi d`).** | Clean. |
| 41 | `2018_FN_Q06` | Ch 02 / L02.1 | Total gift payout (`750 × 8/9 M + 1000 × 2/3 F`, `M + F = 300`). | Both coefficients simplify cleanly to `(2000/3)`! Total = `(2000/3)(M + F) = (2000/3)(300) = 2,00,000` (`B`)! | **CORRECT (B: 2,00,000).** | Clean. |
| 42 | `2018_FN_Q07` | Ch 08 / L08.1 | Product `xyz` given `p^{-x} = 1/q, q^{-y} = 1/r, r^{-z} = 1/p`. | `p^x = q, q^y = r, r^z = p => p^{xyz} = p^1 => xyz = 1` (`C`). | **CORRECT (C: 1).** | Clean. |
| 43 | `2018_FN_Q08` | Ch 02, 03 / L02.1, L03.1 | Ratio of attended males to females (`60% M, 40% F` invited; `80%` total attended; all F attended). | Out of `100`: `80` attended, `40` are F -> `40` are M -> `40 : 40 = 1 : 1` (`B`). | **CORRECT (B: 1:1).** | Clean. |
| 44 | `2018_FN_Q09` | Ch 14 / L14.1 | Angle sum `\angle DEC + \angle BFC` on cyclic quadrilateral diagram. | Need figure `[IMAGE_Q_09]`. | **CANNOT VERIFY** (Key: A). Figure `[IMAGE_Q_09]` is missing. | **MISSING FIGURE** (`[IMAGE_Q_09]`). |
| 45 | `2018_FN_Q10` | Ch 11 / L11.1 | Most likely outcome (Binomial Mode) in `7` rolls (`4` Green `2/3`, `2` Red `1/3`). | Mode = `\lfloor (7 + 1)(2/3) \rfloor = \lfloor 16/3 \rfloor = 5` Green, `2` Red (`C`)! | **CORRECT (C).** | Clean. |
| 46 | `2017_FN_Q02` | Ch 01 / L01.1 | Smallest `y` making `y × 162` a perfect cube. | `162 = 2^1 × 3^4`; need `2^3 × 3^6 => y = 2^2 × 3^2 = 36` (`D`). | **CORRECT (D: 36).** | Minor typo `"that that"`. |
| 47 | `2017_FN_Q01` | Ch 01, 11 / L01.1, L11.1 | Probability a `k`-digit number avoids `0, 5, 9`. | Assumes `k`-digit code allows leading `0` (`0.7^k`, `C`). If leading `0` disallowed (`1..9` first digit), true probability is `(10/9)·0.7^k`! | **FACT-DOUBT (Leading-Zero Assumption)!** Official `C (0.7^k)` holds ONLY if leading `0` is allowed (`10^k` strings); true $k$-digit integers give `(10/9) × 0.7^k`! | Ambiguous `"k-digit number"` (code vs integer). |
| 48 | `2017_AN_Q05` | Ch 11 / L11.1 | Choosing `2` same-color socks from `3R, 4G, 3B`. | `(\binom{3}{2} + \binom{4}{2} + \binom{3}{2}) / \binom{10}{2} = (3 + 6 + 3)/45 = 12/45 = 4/15` (`D`). | **CORRECT (D: `4/15`).** | Clean. |
| 49 | `2017_AN_Q06` | Ch 01 / L01.1 | Number of digits in `X^3` when `X` is 30-digit starting `47...`. | `4.7×10^{29} <= X < 4.8×10^{29}` -> `4.7^3 = 103.823`, `4.8^3 = 110.592` -> `1.038×10^{89} <= X^3 < 1.106×10^{89}` -> `90` digits (`A`). | **CORRECT (A: 90).** | Clean. |
| 50 | `2017_FN_Q09` | Ch 09 / L09.1 | Bijective shirt assignments (`A!=R, S!=W`) across `4` people & `4` shirts. | PIE: `4! - 3! - 3! + 2! = 24 - 6 - 6 + 2 = 14` (`D`, NOT naive `3×3×2×1 = 18`!). | **CORRECT (D: 14).** | Clean. |
| 51 | `2017_AN_Q09` | Ch 08, 17 / L08.1, L17.1 | Number of real roots of `e^x + 0.5x^2 - 2 = 0` in `[-5, 5]`. | Intersect `e^x` and `2 - 0.5x^2`: `f(-5) > 0, f(0) = -1 < 0, f(5) > 0`, and `f''(x) = e^x + 1 > 0` (strictly convex!) -> exact `2` roots (`C`)! | **CORRECT (C: 2).** | Clean. |
| 52 | `2017_FN_Q07` | Ch 16 / L16.1 | Reading contour plot villages submerged below `525 m`. | Need contour plot `[IMAGE_Q_07]`. | **CANNOT VERIFY** (Key: C). Contour plot `[IMAGE_Q_07]` is missing. | **MISSING FIGURE** (`[IMAGE_Q_07]`). |
| 53 | `2017_AN_Q10` | Ch 16 / L16.1 | Identifying steepest air-pressure gradient region (thunderstorm) on contour plot. | Need contour plot `[IMAGE_Q_10]` (densest packed contours = steepest rise/drop!). | **CANNOT VERIFY** (Key: C). Contour plot `[IMAGE_Q_10]` is missing. | **MISSING FIGURE** (`[IMAGE_Q_10]`). |

---

## PART 7. MORE QUESTIONS NEEDED (3 New Ideas Per Lesson)

### Chapter 01 · Number System
- **Lesson 01.1 (`Divisibility, Unit Digits, Prime Powers & Digits`):**
  1. Find the smallest positive integer $k$ such that $252 \times k$ is a perfect square (`MCQ`).
  2. Find the unit digit of $7^{2027} + 3^{2027}$ (`MCQ`).
  3. Determine the exact number of digits in $2^{50} \times 5^{46}$ (`NAT`).

### Chapter 02 · Percentages
- **Lesson 02.1 (`Fractions-%, Base Switch, Successive % & Pools`):**
  1. If the length of a rectangle increases by `20%` and its breadth decreases by `15%`, find net `%` change in area (`MCQ`).
  2. Price of sugar rises by `25%`: by what `%` must a household cut consumption to keep budget unchanged (`MCQ`)?
  3. In a school, `70%` of students passed Math, `60%` passed CS, and `10%` failed both: what `%` passed both (`NAT`)?

### Chapter 03 · Ratio and Proportion
- **Lesson 03.1 (`Ratios, Totals, Coins & Constant Difference`):**
  1. Given `A : B = 3 : 4` and `B : C = 6 : 7`, find `A : B : C` (`MCQ`).
  2. Two numbers are in ratio `5 : 8`; subtracting `12` from each changes the ratio to `1 : 2` — find their original sum (`NAT`).
  3. A bag has `₹2, ₹5, ₹10` coins in count ratio `4 : 3 : 2` totaling `₹430`: how many `₹5` coins are inside (`NAT`)?

### Chapter 04 · Averages and Mixtures
- **Lesson 04.1 (`Error-Shift Averages, Alligation & Dilution`):**
  1. The average age of 15 students is `18`; when 1 teacher joins, average increases to `19` — find the teacher's age (`NAT`).
  2. In what ratio must rice at `₹40/kg` be mixed with rice at `₹64/kg` to produce a mixture worth `₹48/kg` (`MCQ`)?
  3. From a `50 L` pure milk drum, `5 L` is drawn and replaced with water twice: find remaining milk in liters (`NAT`).

### Chapter 05 · Profit, Loss and Interest
- **Lesson 05.1 (`CP/MP/SP Ladder, Equal SP & SI/CI`):**
  1. A shopkeeper marks goods `40%` above CP and gives a `20%` discount: find net profit `%` (`MCQ`).
  2. The difference between Compound Interest and Simple Interest on `₹10,000` at `8%` p.a. for `2` years is how many rupees (`NAT`)?
  3. Two bikes sell for `₹60,000` each (one at `20%` gain, one at `20%` loss): find net profit or loss `%` (`MCQ`).

### Chapter 06 · Time, Speed and Distance `[LATER]`
- **Lesson 06.1 (`Avg Speed, Relative Speed, Trains & Circular`):**
  1. A car travels equal distances at `40 km/h`, `60 km/h`, and `120 km/h`: find overall average speed (`NAT`).
  2. A `150 m` train running at `72 km/h` crosses a `250 m` bridge in how many seconds (`NAT`)?
  3. Two runners run opposite directions around a `600 m` circle at `4 m/s` and `6 m/s`: when do they meet for the first time (`NAT`)?

### Chapter 07 · Time and Work `[LATER]`
- **Lesson 07.1 (`LCM Units, Alternate Days & Pipes`):**
  1. `A` finishes a job in `12` days and `B` in `18` days; they work together for `4` days before `A` leaves — how many more days does `B` need (`NAT`)?
  2. Pipe `P` fills a tank in `8` hrs while leak `Q` empties it in `12` hrs: how long to fill the empty tank with both open (`NAT`)?
  3. If `12` workers build `30` tables in `5` days, how many workers build `45` tables in `6` days (`NAT`)?

### Chapter 08 · Powers, Exponents, Logs and Algebra
- **Lesson 08.1 (`Logs, Exponents, AM=GM, Symmetric Quadratics & Curves`):**
  1. Compare $2^{120}$, $3^{90}$, and $5^{60}$ in ascending order (`MCQ`).
  2. If $\log_2 x + \log_4 x + \log_{16} x = 7$, find $x$ (`NAT`).
  3. Find the number of real solutions of $|x - 2| = e^{-x}$ by sketching both curves (`NAT`).

### Chapter 09 · Permutations and Combinations
- **Lesson 09.1 (`Permutations, Stars & Bars, PIE & Tournaments`):**
  1. How many distinct arrangements of the letters of `GATEWAY` keep both `A`s together (`NAT`)?
  2. How many shortest paths exist on a `4 × 5` grid from bottom-left `(0,0)` to top-right `(4,5)` (`NAT`)?
  3. In a single round-robin league where every team plays every other team once, `45` games are played total: how many teams entered (`NAT`)?

### Chapter 10 · Series and Progressions
- **Lesson 10.1 (`AP, GP, Infinite Sums & Missing-Term Series`):**
  1. A ball drops from `16 m` and bounces back to `3/4` of its previous height each time: find total distance traveled before stopping (`NAT`).
  2. Find the missing term in the series `2, 6, 12, 20, 30, __, 56` (`NAT`).
  3. The sum of 3 numbers in AP is `27` and their product is `504`: find the largest of the three (`NAT`).

### Chapter 11 · Probability
- **Lesson 11.1 (`GA Probability Shortcuts`):**
  1. Two fair dice are rolled: find the probability that their product is an odd number (`MCQ`).
  2. A card is drawn randomly from a 52-card deck: find the probability it is a Red Face Card (`MCQ`).
  3. A fair coin is tossed `6` times: what is the probability of getting strictly more Heads than Tails (`MCQ`)?

### Chapter 12 · Elementary Statistics
- **Lesson 12.1 (`Sample Mean, Median, Mode & Spread`):**
  1. The median of sorted observations `4, 7, x, x+2, 18, 21` is `13`: find `x` (`NAT`).
  2. The mean of 5 numbers is `20`; if one number `12` is removed, find the new mean (`NAT`).
  3. If `Mean = 24` and `Median = 22` in a moderately skewed dataset, estimate the Mode (`NAT`).

### Chapter 13 · Mensuration
- **Lesson 13.1 (`2-D/3-D Formulas, Sheet Rolling & Scaling`):**
  1. A solid metal sphere of radius `6 cm` is melted and recast into small spheres of radius `2 cm`: how many small spheres form (`NAT`)?
  2. If the radius of a cylinder increases by `20%` and its height decreases by `25%`, find net `%` change in volume (`MCQ`).
  3. Find the length of the longest pole that fits inside a `12 m × 4 m × 3 m` room (`NAT`).

### Chapter 14 · Geometry
- **Lesson 14.1 (`Polygons, Similarity, Lines, Cyclic Quads & 3-D Cubes`):**
  1. Line $L_1$ passes through `(1, 2)` and `(4, 8)`; line $L_2$ is perpendicular to $L_1$ and passes through `(0, 5)` — find $L_2$'s x-intercept (`NAT`).
  2. In an equilateral triangle of side `6 cm`, find the ratio of Circumradius `R` to Inradius `r` (`MCQ`).
  3. Each interior angle of a regular polygon is `144°`: how many diagonals does it have (`NAT`)?

### Chapter 15 · Data Interpretation: Tables and Bar Graphs
- **Lesson 15.1 (`Tables, Bar Graphs, Aggregate % & Tax Accounting`):**
  1. Given a 4-quarter sales table for 3 products, find which product had the highest percentage growth from Q1 to Q4 (`MCQ`).
  2. A bar graph shows Revenue vs Cost for 5 years (`Cost varies each year`): explain why highest absolute profit year needn't equal highest `%` profit margin (`MCQ`).
  3. From a stacked bar chart showing `Direct Tax + Indirect Tax`, compute indirect tax's share of total tax revenue (`NAT`).

### Chapter 16 · Data Interpretation: Pie Charts, 2-D/3-D Plots and Maps
- **Lesson 16.1 (`Pies, Piecewise Plots, Maps & Contours`):**
  1. A Pie chart allocates `72°` to Housing and `108°` to Food out of a `₹60,000` monthly budget: how much more is spent on Food than Housing (`NAT`)?
  2. Sketch `f(x) = H_0(x) - 2 H_5(x) + H_{10}(x)` (`where H_K(x) = max(x-K, 0)`) and find its peak height at `x = 5` and value at `x = 12` (`MCQ`).
  3. On a topographic map with `50 m` contour spacing (`center = 400 m`, outer = `200 m`), identify which path from North vs East climbs steeper (`MCQ`).

### Chapter 17 · Numerical Estimation
- **Lesson 17.1 (`Approximation, Option Elimination & Mental Anchors`):**
  1. Estimate $\sqrt[3]{26.8} \times \frac{198.4}{9.92}$ to the nearest integer without a calculator (`MCQ`).
  2. Use unit-digit and magnitude estimation to eliminate 3 of 4 options for $23^3 + 47^2$ (`MCQ`).
  3. Determine the integer part of $\log_2(1000) + \log_3(90)$ (`NAT`).

---

## PART 8. WHAT IS MISSING FROM THE SUBJECT

Because `Part B.2` lists **"none | not written"** for ALL 17 chapters (while having `0` CS PYQs in `Ch 06` and `Ch 07`), here is everything missing from `Part B.2` against the GATE CS syllabus (`Part B.1`), `Part C` (53 PYQs), and standard GATE GA books:

1. **Prioritization & De-duplication:** Separating high-yield GA pillars (`Mensuration/Geometry`, `Percentages/Ratios`, `Logs/Exponents`, `DI/Maps/Plots`, `GA Probability`) from `0`-PYQ fillers (`TSD`, `Time & Work`) and clearly scoping `Ch 09–12` vs the dedicated `Discrete Math` and `Probability` books.
2. **Number System & Algebraic Operations (`15` marks in bank!):** Prime-power cube/square rules (`2017_FN_Q02`), scientific-notation digit counting (`2017_AN_Q06`), unit-digit cyclicity & remainders, **Exponent/Log laws (`2024_AN_Q10`, `2024_FN_Q1`, `2018_FN_Q07`)**, `AM = GM`, symmetric `t + 1/t` squaring, depressing quartics (`2022_FN_Q3`), `Pe^x = Qe^{-x}` (`2025_AN_Q3`), polynomial vs exponential crossover (`2023_FN_Q7`), and root-counting via curve intersection (`2017_AN_Q09`).
3. **Percentages, Ratios, Averages & Profit/Loss (`16` marks in bank!):** Fraction-`%` table, base-switch `Old` denominator (`2024_AN_Q9`), successive `%` (`2024_AN_Q5`), separate-base `%` pools (`2022_FN_Q7`), `Total = 100` ratio+`%` (`2018_FN_Q06`, `2018_FN_Q08`), integer ratio sums (`2021_FN_Q10`), count × denomination coin ratios (`2024_FN_Q8`), equal-addition constant difference (`2021_AN_Q8`), `n = Net_Change / Avg_Shift` (`2025_FN_Q3`), `CP/MP/SP` ladder (`2021_FN_Q9`, `2026_AN_Q4`), and `SI/CI`.
4. **GA P&C, Series, Probability & Stats (`22` marks in bank!):** Knockout `n - 1` (`2026_FN_Q3`), Stars & Bars (`2025_FN_Q10`), PIE shirt restrictions (`2017_FN_Q09`), AP/GP/Letter Series (`2020_FN_Q3` — fix missing GP context!), 2-Dice `1..6..1` sum pyramid (`2026_AN_Q10`) & multiples (`2026_FN_Q10`), Binomial mode `floor((n+1)p)` (`2018_FN_Q10`), asymmetric replacement urn (`2022_FN_Q8`), `1 - distinct` (`2021_FN_Q2`), sorted median (`2024_FN_Q10`), and **`2017_FN_Q01` (`0.7^k` leading-zero convention note!)**.
5. **Mensuration & Geometry (`17` marks in bank!):** 2-D & 3-D formula cards, **long-edge vs short-edge paper rolling (`2024_FN_Q2`, `2021_FN_Q4`)**, annular circle gap (`2020_FN_Q5`), square-diagonal circle (`2018_FN_Q03`), similarity `k^2` area (`2025_FN_Q7`), shared triangle-rectangle area (`2025_AN_Q9`), convex vs concave (`2021_FN_Q8`), perpendicular angle `\alpha+\beta=90°` (`2020_FN_Q4`), cube diagonal `1/\sqrt{3}` (`2021_AN_Q6`), and cyclic quad secants (`2018_FN_Q09`).
6. **Data Interpretation, Piecewise Plots, Maps & Contours (`16` marks in bank!):** Aggregate `%` (`2020_FN_Q10`), profit-tax `SP(1-t)` (`2021_AN_Q9`), dual pie/density conversion (`2024_FN_Q5`, `2024_AN_Q9`), **piecewise `H_K(S)` ramp plots (`2026_FN_Q8`)**, step areas (`2022_FN_Q2`), 8-point compass maps (`2025_FN_Q5`), **contour elevation flood & gradient steepness (`2017_FN_Q07`, `2017_AN_Q10`)**, 3-D plot reading, and restoring the **14 missing `[IMAGE_...]` figures**!

---

## PART 9. WEIGHTS

### Chapter Weight Tags & Comparison with the Bank (`Part B.3`)

| Chapter(s) | Proposed Weight Tag | Bank Stats (2017–2026, 15 CS Papers) | Does the Bank Weight Look Fair? |
|---|---|---|---|
| **Ch 01 + Ch 08 · Number System, Powers, Logs & Algebra** | **Very High** | `Math Ops`: `10` Qs / `15` marks (`1.00%`; asked **7/10 yrs** — `2` Easy, `8` Med, `0` Hard!) | **Fair — 0 Hard questions!** Clean rules (`log`, `cube powers`, `AM=GM`, `t+1/t`) guarantee steady 1–2 mark points. |
| **Ch 02 + Ch 03 + Ch 05 · Percentages, Ratios & Profit/Loss** | **Very High** | `Numerical Comp`: `9` Qs / `15` marks (`1.00%`; `1` Easy, `8` Med, `0` Hard!) | **Fair — zero Hard questions!** Pure everyday arithmetic (`coin ratio`, `discount`, `±10%`, `two-pool %`). |
| **Ch 04 · Averages & Mixtures** | **Low** (Quick 50-min study) | `1` Q / `1` mark (`0.07%`; asked in 1/10 yrs) | **Fair (light weight in CS, high utility for weighted averages).** |
| **Ch 06 + Ch 07 · TSD & Time & Work** | **Low (`[LATER]`)** | **`0` Qs / `0` marks** in all 15 CS papers (2017–2026)! | **Bank proves `Part B.2` over-allocated 2 full chapters here!** Keep ultra-light `[LATER]` so 100-day students focus on Mensuration, Logs, Ratios, and DI! |
| **Ch 09 + Ch 10 · P&C and Series** | **Medium** (Shares content with DM) | `4` Qs / `6` marks (`0.40%`; asked 4/10 yrs — `0` Hard) | **Fair (note `P&C` & `Series` overlap DM Ch 07–08).** |
| **Ch 11 + Ch 12 · GA Probability & Elementary Statistics** | **Very High** (Shares content with Prob book) | `10` Qs / `16` marks (`1.07%`; asked **7/10 yrs** — `0` Hard!) | **Fair — huge `0`-Hard ROI!** Dice sums, Binomial rolls, asymmetric urns, and sorted median deliver 16 marks with zero calculus! |
| **Ch 13 + Ch 14 · Mensuration and Geometry** | **Very High** (#1 Mark Bucket in GA!) | `10` Qs / `17` marks (`1.13%`; asked 5/10 yrs — `7` MCQ2s!) | **Fair — highest mark share (`20%` of GA!)** Sheet rolling, similar triangles, cube diagonal, and circle/square areas carry high 2-mark value. |
| **Ch 15 + Ch 16 + Ch 17 · DI (Tables/Bars/Pies/Plots/Maps) & Estimation** | **Very High** | `5 + 4 = 9` Qs / `16` marks (`1.07%` combined — **`7` of `9` are MCQ2s!**) | **Fair — 2-mark goldmine once 14 missing figures are restored!** Piecewise `H_K(S)`, Pies, Bar tax/profit, Compass maps, and Contour plots repeat cleanly. |

### Overall Assessment of Bank Distribution (`5.7%` = ~5.7 marks/paper)
- Look at the difficulty profile across ALL 53 GA Quant PYQs in `Part B.3`: **`11` Easy, `41` Medium, and ONLY `1` Hard question (`52/53 = 98%` Easy or Medium!!)** — making Quantitative Aptitude **the single highest return-on-time subject** in the entire GATE CS exam for a 100-day dropper!
- Splitting `Part B.2`'s 17 bloated chapters into **`[MUST]` Core (`Ch 01–05, Ch 08–16`)** vs **`[LATER]` (`Ch 06 TSD, Ch 07 Time & Work, Ch 17 light`)**, restoring the **14 missing figures**, and fixing **`2020_FN_Q3`** (GP context) + **`2017_FN_Q01`** (leading-zero note) gives a 100-day student an almost guaranteed 4–5 marks out of ~5.7! (Beyond the 2017–2026 bank provided, exact future paper weights: **not sure**.)