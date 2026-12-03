# Digital Logic: review merge and plan v1

Source: Gemini only (`gemini.txt`; no ChatGPT review was received for this subject). Everything marked "verified" was recomputed by a program on 28 Nov 2026.

## 1. How good was it
Strong. Its main structural finding is right: number representation sits at Chapter 5 in our book although K-maps, adders and counters need it first. It also found four broken bank entries; all four are real (below). Its counts match the bank: 69 questions, 103 marks (6.9% of 1500), **13 Easy / 47 Medium / 9 Hard (60 of 69 = 87% Easy or Medium)**, types 36 MCQ / 16 MSQ / 17 NAT, and number representation plus Boolean algebra and K-maps are 66 of 103 marks (64%).
**Figures:** 25 questions carry an image tag.

## 2. Data defects (verified)
| Question | Problem | Status |
|---|---|---|
| 2026_FN_Q21 | Printed F = (P + Q) ⊕ (P̄Q) equals **P**, so none of the options (A: P⊕Q complement, C: P ⊕ Q̄) match. With (P̄ + Q) ⊕ (P̄Q) the truth table gives the XNOR, which equals options A and C | **Confirmed and fixed**: the bank now prints (P' + Q) XOR (P'Q); options A and C are the true ones |
| 2025_AN_Q43 | Option A lists three of the four minterms of x̄z̄; without w̄x̄ȳz̄ it differs from D at 0000. Adding that term makes A equal D, as the key (A and D) needs | **Confirmed and fixed**: option A now carries the 0000 term |
| 2025_AN_Q50 | Printed option D, (A + B̄ + D̄)(C + D)(Ā + C + D)(A + B + D̄) = ĀD + CD̄, fails at all 8 points where D = 1, yet the key says D is correct. B and C (consensus and the product form) are identities, verified. Printed A is false, as the key says | Printed D is a **transcription defect**; the original paper is needed for the true text. **Resolved 3 Dec 2026** (migration 0072): the left side is true exactly where AD + CD' is, so the right side was repaired to AD + CD'. A second valid repair exists (Gemini's: put the outer complement back, giving A'D + C'D'); both are identities, so key B, C, D holds either way. Option A is false under both readings. |
| 2021_AN_Q17 | "Smallest normalised positive number": normalised needs exponent ≥ 1, so the correct option is **A** (exponent 00000001, mantissa 0). The bank marks C (exponent 0, mantissa 0 = +0.0, not normalised) | **Key letter wrong**; corrected to A (bank migration 0067; JSON fixed in 3 Dec commit). Resolved |
| 2026_FN_Q37, 2023_FN_Q21, 2022_FN_Q40, 2017_AN_Q45 | Gemini solves these from the text although the figure is missing | Accept as text-solvable (not independently re-solved) |
| Other numbers re-solved | 2026_AN_Q34 = −60.25, 2025_AN_Q34 = 250 kHz, 2023_FN_Q32 = 110, 2021_AN_Q36 = 3, 2021_FN_Q65 = −7.75, 2021_AN_Q49 = 6 literals (minimum cover by program), 2020_FN_Q25 = 5, 2020_FN_Q26 = 1034, 2019_FN_Q49 = 3 NOR gates, 2018_FN_Q59 = 3 essential prime implicants, 2017_AN_Q25 = 8 | All keys correct |
| Figure questions (29 Nov update) | **The pictures exist in the app; checked against the keys: all correct except two text defects.** Verified: 2026_AN_Q59 = 6, 2025_AN_Q31 = A, B, C, 2025_AN_Q43 = A, D (K-map is x'z' + xz), 2025_FN_Q59 = 5 states, 2025_FN_Q60 = 8 states (Johnson counter), 2024_AN_Q23 = option C by position (exponent 11111110 is the largest finite number; exponent 11111111 is NaN), 2024_FN_Q17 = A, C, 2024_AN_Q46 = C, D, 2024_FN_Q49 = 4, 2023_FN_Q43 = A ((0,0,1) is never reached), 2022_FN_Q41 = B, 2021_AN_Q56 = A, 2021_FN_Q55 = A, 2020_FN_Q54 = B, 2019_FN_Q22 = A, 2019_FN_Q56 = A, 2018_FN_Q32 = 2, 2017_FN_Q26 = 1, 2017_FN_Q59 = B. **Defects:** (1) 2023_FN_Q44: the function is printed A + A'C' + AB'C; the paper has A' + A'C' + AB'C (first A complemented), which equals A' + B'C and is realised by option C, the key. As printed no option realises it under any wiring. Text fixed (migration 0068). (2) 2022_FN_Q41: the picture prints R_B = 0xC42100000 (nine digits); with R_B = 0x42100000 (+36) option B (C = A + B) is the only false one, the key; with the stray C read as a sign bit (−36) two statements would be false. Picture cannot be edited here. |

## 3. Syllabus check
Official line: *Boolean algebra and minimization: algebraic technique, Karnaugh map, tabular method. Design of combinational and sequential circuits. Number representation and arithmetic (fixed and floating point).* Gemini's six chapters match; the tabular method and universal-gate counts sit in Chapter 3. Hazards and number codes beyond the syllabus words are [LEGACY-ASKED].

## 4. The plan
**1 · Number representation and codes** (moved to the front) [Foundation / High]. **2 · Gates and Boolean algebra** [High]. **3 · Minimisation: K-maps, tabular method, NAND/NOR** [Very High]. **4 · Combinational circuits and hazards** [Medium-High, 0 Hard]. **5 · Sequential circuits, flip-flops, counters, FSMs** [High, 0 Easy]. **6 · Computer arithmetic: fixed and IEEE 754 floating point** [Very High, rising]. **7 · Previous-year practice**.
Weights: Boolean algebra and K-maps 20 q / 33 marks, number representation 26 / 33, sequential 11 / 19, combinational 12 / 18.

## 5. Next steps
Correct 2026_FN_Q21, 2025_AN_Q43, and the key letter of 2021_AN_Q17; recover the true text of 2025_AN_Q50; move number representation to Chapter 1 in the app.

## 6. Second full pass (3 Dec 2026): the Gemini review read line by line, checked against the written book and the 69 PYQs

Read in full: Parts 1, 3 (six chapter blocks), 4 (15 diagram entries), 8, 9 and the fact-doubt table with the per-question solutions. Method: each claim grepped in `content/study/CS/dl*.ts` (216 KB) and every PYQ matched to a chapter.

### 6.1 PYQ coverage
Radix conversions (including fractions and unknown base), 2's complement and sign extension, Gray and BCD, signed overflow rules, fixed point, the five IEEE 754 regions and hex-to-float, float add, multiply and divide, Boolean identities and consensus, XOR/XNOR rules, majority, dual versus complement, K-maps with don't cares and essential primes, NAND and NOR gate counts, adders, MUX and decoder realisations, chip-select decoding, hazards, latches and flip-flops, synchronous and ripple counters, ring and Johnson counters, Mealy and Moore, state minimisation. **No PYQ topic is uncovered.**

### 6.2 Reviewer claims already satisfied in the written book
Number representation moved first; all four data defects of section 2 fixed; Quine-McCluskey (9 mentions); hazards; minimum NAND/NOR counts; denormals and the 2 to the minus 126 smallest normal; float arithmetic alignment; Mealy and Moore; ripple and Johnson counters; chip-select; XOR rules; majority; sign-magnitude; don't cares and essential primes.

### 6.3 Reviewer corrections on this pass
- **2025_AN_Q50:** Gemini's repair (restore the outer complement) is a valid alternative to ours; both recorded in section 2.
- **Gemini "25 missing figures":** the pictures exist in the app and were keyed on 29 Nov and again on 3 Dec; nothing missing.
- **Gemini "nothing is written yet" (Part 1):** the review was written against the plan stub; the book now exists (7 chapters).

### 6.4 Verified gaps (zero or near-zero hits): to add
| # | Gap | Source | Where | Tag |
|---|---|---|---|---|
| 1 | Latch race-around and master-slave / edge-triggered cure; PRESET and CLEAR | Gemini Part 3 ch 5 | Ch 5 | [CORE] |
| 2 | Timing: setup, hold, clock skew, maximum clock frequency (f_max) | Gemini Part 3 ch 5, diagram 11 | Ch 5 | [CORE] |
| 3 | Unused-state lock-out and self-starting counters | Gemini Part 3 ch 5 | Ch 5 | [GATE+] |
| 4 | Counting Boolean functions (2 to the 2 to the n), self-dual count, majority case split | Gemini Part 3 ch 2 | Ch 2 | [CORE] |
| 5 | Positive versus negative logic | Gemini Part 3 ch 2 | Ch 2 | [GATE+] |
| 6 | K-map with several minimal covers (cyclic ties); Quine-McCluskey prime-implicant chart named explicitly (one mention) | Gemini Part 3 ch 3, diagram 6 | Ch 3 | [CORE] |
| 7 | BCD adder (add 6 correction), magnitude comparator, priority encoder with the valid bit (1 to 3 mentions each) | Gemini Part 3 ch 4 | Ch 4 | [GATE+] |
| 8 | ROM, PLA, PAL as combinational realisations | Gemini Part 3 ch 4 | Ch 4 | [SHOULD] |
| 9 | IEEE 754 rounding (round to nearest even, guard and sticky bits) | Gemini Part 3 ch 6 | Ch 6 | [SHOULD] |
| 10 | Sign extension: one more worked example in 4, 8, 16 bits (2 mentions) | Gemini diagram 2 | Ch 1 | [CORE] |
| 11 | State minimisation by partition refinement: add the table method (3 mentions only), with 2025_FN_Q59 | Gemini Part 3 ch 5 | Ch 5 | [CORE] |

### 6.5 Rejected or narrowed
- Gemini's weight "Fair" for every chapter: unchanged; study priorities, not forecasts.
- Hazard waveforms are listed as a new figure kind (waveform) in the spec section 5; no separate change here.

## 9. Complete contents of the book as built (3 Dec 2026)

Generated from the live chapter files, not from memory: every chapter, then its sections in reading order, with the number of figures (of which step-by-step frame sequences), worked examples and check questions. Compare this list with the gap lists above: anything a review asked for that is not here is still to be written.

### 0. Number representation and codes  (`cs.dl.v2.number1`)
- Figures 2 (frame sequences 0) · worked examples 7 · check questions 8
  1. Positional notation and radix
  2. Binary, octal and hexadecimal
  3. Unsigned numbers and fixed point
  4. Signed integers: three representations
  5. Addition, subtraction and overflow
  6. Codes: BCD, Gray and parity
  7. Chapter summary

### 1. Gates and Boolean algebra  (`cs.dl.v2.boolean2`)
- Figures 2 (frame sequences 0) · worked examples 8 · check questions 8
  1. Gates and truth tables
  2. The laws of Boolean algebra
  3. XOR, XNOR and their identities
  4. Minterms, maxterms and the two canonical forms
  5. Proving equivalence and simplifying
  6. Universal gates and the majority function
  7. Chapter summary

### 2. Minimisation: K-maps, tabular method and NOR/NAND  (`cs.dl.v2.minimise3`)
- Figures 2 (frame sequences 0) · worked examples 9 · check questions 8
  1. The Karnaugh map
  2. Grouping rules, prime and essential prime implicants
  3. Don't-care terms
  4. Choosing among nearly equal answers
  5. Product of sums
  6. The tabular method
  7. Gate counts: NAND and NOR implementations
  8. Chapter summary

### 3. Combinational circuits and hazards  (`cs.dl.v2.comb4`)
- Figures 2 (frame sequences 0) · worked examples 10 · check questions 8
  1. Multiplexers
  2. Decoders, encoders and demultiplexers
  3. Reading a circuit of gates
  4. Adders
  5. Addresses and chip select
  6. Hazards: when the gates are not instant
  7. Chapter summary

### 4. Sequential circuits: flip-flops, counters and state machines  (`cs.dl.v2.seq5`)
- Figures 2 (frame sequences 0) · worked examples 10 · check questions 8
  1. Latches and flip-flops
  2. The four flip-flops
  3. Registers and shift registers
  4. Counters: ripple and synchronous
  5. Ring and Johnson counters
  6. State machines: Moore and Mealy
  7. Minimising the states of a machine
  8. Chapter summary

### 5. Computer arithmetic: IEEE 754 floating point  (`cs.dl.v2.float6`)
- Figures 2 (frame sequences 0) · worked examples 9 · check questions 8
  1. The single-precision format
  2. Converting a decimal number to IEEE 754
  3. Special values and the extremes
  4. Adding floating-point numbers
  5. Multiplication and division
  6. Checking a set of statements about floating-point words
  7. Precision, range and double precision
  8. Chapter summary

### 6. Previous-year patterns and mixed practice  (`cs.dl.v2.practice7`)
- Figures 2 (frame sequences 0) · worked examples 2 · check questions 8
  1. Where the marks are
  2. Every question, by chapter
  3. The five patterns
  4. Method for the multiple-select questions
  5. Mixed practice
  6. Habits that save marks
  7. Chapter summary

**Totals: 7 chapters, 14 figures, 55 worked examples.**
