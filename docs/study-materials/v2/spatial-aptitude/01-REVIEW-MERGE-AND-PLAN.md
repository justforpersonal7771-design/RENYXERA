# Spatial Aptitude: review merge and plan v1 (3 Dec 2026)

Sources: Gemini (`gemini.txt`) and Gemini 2 (`gemini 2.txt`). Part of [BOOK-BASE-SPEC.md](../BOOK-BASE-SPEC.md).

## 1. How good were they, and where they disagree
Gemini 2 is clearly better: it finds the real lesson in `2024_FN_Q4` and groups the subject into four modules with 12 diagram specifications. Gemini 1 lists the same chapter topics but **wrongly doubts the key of `2024_FN_Q4`** (it halves the 20 cm edge three times and gets 21 cm). Check: 20 × 8 → 10 × 8 → 5 × 8; now the longer edge is 8, so the third fold halves 8: 5 × 4, perimeter 18 cm. The key A is right. Both agree on the bank: 15 questions, 24 marks (1.6%), 4 Easy, 11 Medium, 0 Hard. The subject entered GATE in 2021, so only 6 papers carry it (every paper, one or two questions). Counts of figure questions differ (10, 11, 12): the app has every image; use the manifest.

## 2. Notes on questions
| Question | Note |
|---|---|
| 2024_FN_Q4 | key 18 is right; the dynamic long-edge rule is the lesson |
| 2023_FN_Q5 | smooth surface convex in some places and concave in others: teach curvature in plain words, no differential geometry |
| 2023_FN_Q10 | chirality: a rotation keeps the sense of a loop, a reflection reverses it |
| figure questions | read each key from the figure (about 11 of 15) |

## 3. Modules (old 8 chapters kept as sections)
| Module | Old chapters | Content | Weight |
|---|---|---|---|
| 1 Transformations, symmetry, mirroring | 01, 02 | translation, scaling (area k²), rotation by 90, 180, 270 with coordinate rules (x, y) → (y, −x), chirality, mirror and water images, reflection across x, y and y = x, minimum cells to make an axis symmetric | medium |
| 2 Paper folding, cutting, punching | 03, 04 | the dynamic long edge, perimeter and area after k folds, 2^k layers, transparent-sheet overlay, reverse unfolding by reflecting across each fold in reverse order, edge against corner against centre holes | high (4 questions, 6 marks) |
| 3 Assembly, tiling, grouping | 05 | complementary piece matching, tetromino and pentomino tiling with area and checkerboard parity, periodic patterns, dissection into similar parts | high (about 4 questions, 7 marks) |
| 4 Cubes, projections, surfaces | 06 to 08 | cutting a cube (pieces = product of (cuts + 1)), painted cube counts (3, 2, 1, 0 faces), the 11 nets and the skip-one-square opposite-face rule, orthographic views (front, top, side) against isometric solids, curvature | very high |

## 4. Diagrams
chirality pair (rotate against reflect); diagonal mirror grid; the four-step 20 × 8 fold; circular fold with quadrant punch and two-step unfold; transparent overlay; tetromino tiling with the parity colouring; negative-space piece; cube sliced by three planes; the 11 nets with opposite faces coloured; cross net with the skip-one-square rule; front and top views against four isometric solids; sphere, cylinder and saddle.

Figure kinds to build: paper-fold sequence, cube net with fold animation (frames), orthographic views, a grid with shaded cells.

## 5. Twisted themes (4)
fold + punch + count of holes; cube cut + paint counts; net + rotation + opposite faces; tiling + parity + area.

## 6. Plan
Total study time 2 to 3 hours of drill. Because the questions are visual, this book is figure-first: each worked question shows its steps as a frames figure.

## 7. Open
All unwritten; figure keys; the five figure kinds above.


## 6. Second full pass (3 Dec 2026)
Both Gemini reviews were re-read line by line. Section 7 above left "figure keys (about 11 of 15)" open, and the base spec had listed 11 of these as "trusted to the published key". This pass opened every picture. Nine of the 15 keys were re-derived independently; five shape-matching items could not be derived from the schematic pictures and stay on the published key; **one key (2021_FN_Q3) disagrees with a measurement of its picture and is open.** No Spatial book exists yet in `content/study/`.

### 6.1 Reviewer statements checked
| Statement | Verdict |
|---|---|
| "15 questions" | Matches the bank. |
| "Gemini 1 doubts 2024_FN_Q4 (gets 21)" | Wrong, as the merge doc says: 20 x 8 gives 10 x 8 gives 5 x 8, then the long edge is 8, so the third fold halves it to 5 x 4: perimeter 18, key A. |
| "Gemini 2 has the real lesson in 2024_FN_Q4" | Agreed: the long edge changes after each fold. |
| "No differential geometry for 2023_FN_Q5" | Agreed: a smooth closed surface can be convex in some places and concave in others (a torus, a dent), edges and corners are separate. Key C. |

### 6.2 Keys re-derived (agree with the bank)
| Question | Working | Result |
|---|---|---|
| 2024_FN_Q4 | see above | 18, key A |
| 2024_AN_Q6 | three planar cuts, one per axis, give 2 x 2 x 2 = 8 equal pieces | key A |
| 2023_FN_Q5 | smooth object, mixed curvature allowed | key C |
| 2023_FN_Q10 | P to Q: the long spike turns clockwise by 90 degrees; Q to R: the figure is reflected along a horizontal line (the long spike goes from pointing down-right to up-right) | key A |
| 2024_FN_Q7 | the left shape has squares at three positions (one above the line, two below, touching at corners), the right shape has three below: 5 below and 1 above; the symmetric closure has 12 squares in four rows, so 12 - 6 = 6 must be added | key A (6) |
| 2026_FN_Q2 | the two patterns are the 2 x 2 square and the 1 x 4 strip: every figure built from them has a multiple of 4 tiles; option C is 3 x 5 = 15 | key C |
| 2026_AN_Q7 | counting the black dots in each tile gives the Lo Shu magic square 8 1 6 / 3 5 ? / 4 9 ?: the missing tiles are 7 and 2; only option (i) has 7 above 2 | key A |
| 2025_AN_Q4 | cross net: the triangle is the front, the filled triangle is the face opposite it (in the same row, three squares away); the dot is the top | A is the only picture where the front triangle and the dot-top agree and no two opposite faces touch | key A |
| 2025_FN_Q9 | folded twice along diagonals: the unfolded cuts lie on both diagonals and the axes; triangle cuts on the four edge mid-points all point outward; the corner cuts are square, not diamond | only A is consistent (B has diamonds, C reverses the top and bottom triangles, D has a centre cut and no corner cuts); this is an argument by elimination, not a pixel-exact reconstruction | key A |

### 6.3 Open or not derivable
| Question | Status |
|---|---|
| **2021_FN_Q3** | **Disagreement.** The folded picture shows a notch of 95 x 33 on the vertical fold edge near the rim and a notch of 44 x 57 on the horizontal fold edge, plus the quarter of the centre hole (radius about 0.33 R of the circle, R = 303). Unfolding by mirroring across both axes gives wide horizontal bars at top and bottom (about 0.63 R x 0.11 R) and narrow vertical bars at left and right (about 0.15 R x 0.38 R). Measured from the option pictures (in units of R): option C has bars 0.79 x 0.13 and 0.14 x 0.28 (same pattern); option A has 0.26 x 0.13 and 0.11 x 0.79 (the proportions swapped); B and D have the wrong orientation. The bank (and the base spec, which says "trusted to the published key") keeps **A**. **Not changed.** Settle against the official GATE 2021 answer sheet (Q3); if the published letter is really A, the picture-to-letter assignment in the bank is crossed (B and D are crossed there already) and the options need re-lettering, not the key. |
| 2026_FN_Q7 | front and top views against four isometric solids: needs a 3D reconstruction; kept on the published key (D) |
| 2026_AN_Q2 | complement of a polyomino-like cut in a square: needs a pixel overlay; kept on the published key (C) |
| 2022_FN_Q10 | least number of ropes to cut a polygon into four similar plots (needs the exact rope rule): kept on the published key (D, 3) |
| 2021_AN_Q10 | transparent sheet folded along a vertical line: the picture marks (two short lines and two horizontal strokes) are too schematic to overlay with certainty; kept on the published key (B) |
| 2021_AN_Q5 | complete a comb-edged shape to a rectangle: a profile comparison by program was inconclusive (the shape has a hook with an overhang); kept on the published key (A) |

### 6.4 Verified gaps for the plan
| # | Gap | Tag | Anchor |
|---|---|---|---|
| 1 | The long-edge rule for repeated folds, and area and perimeter per fold | CORE | 2024_FN_Q4 |
| 2 | Reverse unfolding: mirror every hole across each fold line in reverse order; edge, corner and centre holes behave differently | CORE | 2025_FN_Q9, 2021_FN_Q3 |
| 3 | Counting tile area: the multiple-of-4 test (invariant before arrangement) | CORE | 2026_FN_Q2 |
| 4 | Dot-count patterns and magic squares | GATE+ | 2026_AN_Q7 |
| 5 | Cube nets: which squares are opposite (three apart in a row), which pictures can touch | CORE | 2025_AN_Q4 |
| 6 | Orthographic views against isometric solids (front, top, side) | CORE | 2026_FN_Q7 |
| 7 | Complement shapes: rotate, do not reflect, and match the profile of the cut edge | GATE+ | 2026_AN_Q2, 2021_AN_Q5 |
| 8 | Symmetry about a line: the minimum squares to add equals the squares in the mirror image that are missing | CORE | 2024_FN_Q7 |
| 9 | Rotation against reflection (chirality) and how to tell which operation came first | CORE | 2023_FN_Q10 |
| 10 | Cutting a cube: pieces = (a + 1)(b + 1)(c + 1) for a, b, c cuts per direction | CORE | 2024_AN_Q6 |
| 11 | Similar-plot division of a polygon on a dot grid | SHOULD | 2022_FN_Q10 |
| 12 | Transparent sheet folding and overlay | SHOULD | 2021_AN_Q10 |
| 13 | Surface curvature in words | SHOULD | 2023_FN_Q5 |
| 14 | Painted-cube counts (3, 2, 1, 0 painted faces) and the 11 nets | SHOULD | no PYQ in the bank; common GATE-style family |

### 6.5 PYQ coverage
All 15 PYQs map to a module in section 3. Module 2 (paper folding) holds 4 questions (2025_FN_Q9, 2024_FN_Q4, 2021_FN_Q3, 2021_AN_Q10) and module 4 (cubes and views) 3.

### 6.6 Rejected
Rubik-cube moves, 3D rotation by Euler angles, and projections with perspective: no PYQ and not in the official line.

### 6.8 Resolution of 2021_FN_Q3 (3 Dec 2026, later the same day)
The picture measurement (wide horizontal slots top and bottom, narrow vertical slots left and right) matches option C, and ExamSIDE's published solution also ends "the correct option is (C)". The official IIT answer sheet could not be fetched (403 and size limits), so the bank key was changed from A to C by reasoning and by that solution; migration 0073 carries the change. If the official sheet is ever seen to say otherwise, revert in one line.
