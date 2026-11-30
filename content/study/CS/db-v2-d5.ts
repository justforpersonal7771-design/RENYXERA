import type { Topic } from "@/lib/study/schema";

/**
 * Databases chapter D5 "Functional dependencies" (30 Nov 2026). The meaning of X -> Y, trivial dependencies, Armstrong's axioms and the derived rules, the closure of an attribute set, finding candidate keys and
 * counting superkeys, equivalence of dependency sets and the minimal (irreducible) cover. Real GATE questions (texts from public/data/questions.json), each re-solved here, seven in all: 2026 FN Q30 (C, D),
 * 2026 AN Q42 (D), 2024 FN Q44 (B, C, D), 2024 AN Q39 (50), 2022 FN Q31 (8), 2021 AN Q28 (A, C, D), 2017 FN Q17 (A).
 * Program compiled and run with gcc: attribute closure, key counting, implication tests and the irreducible-cover test.
 */
export const chapterD5: Topic = {
  id: "cs.db.v2.fd5",
  title: "Functional dependencies",
  no: "D5",
  book: [
    { t: "p", text: "Why is it bad to store a student's department name next to every course the student takes? Because the department name depends on the student, not on the course, and storing it again and again invites contradictions. The tool that makes this precise is the **functional dependency** (FD). An FD says that the value of one set of attributes **determines** the value of another, and the whole theory of good table design, the normal forms of the next chapter, is built on it." },
    { t: "p", text: "This chapter teaches the machinery: what an FD means, how to derive new FDs from given ones, how to compute the **closure** of an attribute set, how to find **candidate keys**, and how to reduce a set of FDs to a **minimal cover**. Seven real GATE questions test it, and the same few procedures answer all of them. Every method is mechanical, which makes this one of the most reliable parts of the paper." },
    { t: "p", text: "By the end of this chapter you will be able to:" },
    { t: "ul", items: ["state what X → Y means and recognise trivial dependencies;", "use Armstrong's axioms and the derived rules (union, decomposition, pseudotransitivity);", "compute the closure of an attribute set and use it to test an FD;", "find all candidate keys and count the superkeys of a relation;", "decide whether two sets of FDs are equivalent;", "reduce a set of FDs to an irreducible (minimal) cover."] },

    { t: "h2", text: "What a functional dependency says" },
    { t: "p", text: "Let R be a relation and X and Y sets of its attributes. The **functional dependency X → Y** holds in R if **any two tuples that agree on X also agree on Y**. Equivalently, for each value of X there is at most one value of Y. In a student table, rollNo → name holds (a roll number has one name) but name → rollNo does not (two students can share a name)." },
    { t: "p", text: "An FD is a statement about **all possible instances** of the relation, a constraint that the designer declares because it holds in the real world, not something to be read off one instance. An instance can only **violate** an FD (two tuples that agree on X and differ on Y); it can never prove one. A **trivial** FD has the right side contained in the left, X → Y with Y ⊆ X: it holds in every relation. Others are **non-trivial**." },
    { t: "p", text: "A set of attributes X is a **superkey** exactly when X → R (X determines all attributes), and a **candidate key** when no proper subset does. So keys are a special case of FDs, and the question 'which sets are keys?' becomes 'which sets have closure equal to all attributes?'." },
    { t: "ex", id: "d5-e1" },

    { t: "h2", text: "Armstrong's axioms and the derived rules" },
    { t: "p", text: "From the given FDs, others follow. **Armstrong's axioms** are three rules from which every implied FD can be derived, and which never derive a false one (**sound** and **complete**). **Reflexivity**: if Y ⊆ X then X → Y. **Augmentation**: if X → Y then XZ → YZ for any Z. **Transitivity**: if X → Y and Y → Z then X → Z." },
    { t: "p", text: "Three useful rules follow. **Union**: X → Y and X → Z give X → YZ. **Decomposition**: X → YZ gives X → Y and X → Z. **Pseudotransitivity**: X → Y and YW → Z give XW → Z. In each case the rule can be proved from the three axioms, and the proofs are what the questions ask about." },
    { t: "p", text: "GATE 2026 asks which combination of axioms is **necessary and sufficient** to prove the union rule. Proof: from X → Y, augmenting with X gives X → XY (augmentation); from X → Z, augmenting with Y gives XY → YZ (augmentation); then X → XY and XY → YZ give X → YZ (transitivity). The proof uses **augmentation and transitivity** and no reflexivity: **option D**." },
    { t: "ex", id: "d5-e2" },
    { t: "p", text: "The same derivations settle the 'which is always true' questions. GATE 2024: (X, Y) → (Z, W) **implies** (X, Y) → Z (decomposition: **true**) but does **not** imply X → (Z, W) (dropping Y from the left side is not allowed: **false**). If (X, Y) → Z and W → Y then (X, W) → Z: augment W → Y with X to get XW → XY, then transitivity with XY → Z: **true**. And X → Y with Y → Z gives X → Z (transitivity): **true**. The correct options are **B, C and D**." },
    { t: "ex", id: "d5-e3" },
    { t: "p", text: "GATE 2026 FN (relation PQRS): 'if PQ → R and P → R then Q → R' is **not** always true (the second dependency says nothing about Q alone). 'If PQ → R then P → R or Q → R' is **not** always true (R may need both). 'If P → R and Q → S then PQ → RS' is **true** (augment both, then union). 'If P → R then PQ → R' is **true** (augmentation, then decomposition). The answer is **C and D**." },
    { t: "callout", kind: "key", text: "Reflexivity, augmentation, transitivity. Derived: union, decomposition, pseudotransitivity. You may add to the left side of an FD; you may not remove from it." },

    { t: "h2", text: "The closure of an attribute set" },
    { t: "p", text: "To test whether an FD follows from a set F, there is a much easier method than deriving it. The **closure** X⁺ of an attribute set X (with respect to F) is the set of all attributes that X determines. The algorithm: start with X⁺ = X; repeat: for every FD A → B in F with A ⊆ X⁺, add B to X⁺; stop when nothing is added. Then **X → Y follows from F exactly when Y ⊆ X⁺**." },
    { t: "fig", id: "d5-f1" },
    { t: "p", text: "Use it on GATE 2021: U(P, Q, R, S, T) with P → QR and RS → T. Which of PS → T, R → T, P → R, PS → Q follow? Compute (PS)⁺: start {P, S}; P → QR adds Q, R: {P, S, Q, R}; RS → T adds T: {P, S, Q, R, T}. So PS determines T (**A true**) and Q (**D true**). R⁺ = {R} (RS → T needs S): R → T is **false**. P⁺ = {P, Q, R}: P → R is **true** (**C**). The answer is **A, C and D**." },
    { t: "ex", id: "d5-e4" },

    { t: "h2", text: "Candidate keys and counting superkeys" },
    { t: "p", text: "To find the candidate keys: first note the attributes that appear **only on left sides** of the FDs (or on neither side): they are in every key. The attributes that appear **only on right sides** are in no key. Then try the attributes already forced, compute the closure, and if it is not everything add attributes from the rest, smallest sets first. Any set whose closure is the whole relation and that has no smaller subset doing the same is a candidate key." },
    { t: "p", text: "GATE 2022: R(A, B, C, D, E) with AB → C, BC → D, C → E. A and B appear only on left sides, so AB is in every key. (AB)⁺: AB → C gives C; BC → D gives D; C → E gives E: all five attributes. So **AB is the only candidate key** (neither A nor B alone works). Every superset of AB is a superkey: the other three attributes C, D, E are free, giving 2³ = **8 superkeys**." },
    { t: "ex", id: "d5-e5" },
    { t: "p", text: "A related count asks for the number of **possible FDs** of some kind in a relation, not the ones that hold. GATE 2024 defines a **useful** FD X → Y with X and Y both non-empty and disjoint, and asks how many exist for a relation with 4 attributes. Each attribute goes to the left side, to the right side or to neither: 3 choices, 3⁴ = 81 assignments. Remove the assignments in which the left side is empty (every attribute is right or neither: 2⁴ = 16) and the ones in which the right side is empty (also 16), and add back the one assignment where both are empty (counted twice): 81 − 16 − 16 + 1 = **50**." },
    { t: "ex", id: "d5-e6" },
    { t: "code", text: `#include <stdio.h>

/* attributes are bits of a mask; an FD is (left mask, right mask) */
static int closure(int x, const int (*fd)[2], int n) {
    int changed = 1;
    while (changed) {
        changed = 0;
        for (int i = 0; i < n; i++)
            if ((fd[i][0] & x) == fd[i][0] && (fd[i][1] & ~x)) { x |= fd[i][1]; changed = 1; }
    }
    return x;
}

static int implies(const int (*f)[2], int nf, int l, int r) { return (closure(l, f, nf) & r) == r; }

int main(void) {
    enum { A = 1, B = 2, C = 4, D = 8, E = 16 };
    int f22[3][2] = {{A | B, C}, {B | C, D}, {C, E}};                  /* GATE 2022 FN Q31 */
    int supers = 0;
    for (int s = 1; s < 32; s++) if (closure(s, f22, 3) == 31) supers++;

    enum { P = 1, Q = 2, R = 4, S = 8, T = 16 };
    int f21[2][2] = {{P, Q | R}, {R | S, T}};                          /* GATE 2021 AN Q28 */
    int tests[4][2] = {{P | S, T}, {R, T}, {P, R}, {P | S, Q}};
    for (int i = 0; i < 4; i++) if (implies(f21, 2, tests[i][0], tests[i][1])) putchar('A' + i);

    int useful = 0;                                                     /* GATE 2024 AN Q39: disjoint non-empty X and Y over 4 attributes */
    for (int x = 1; x < 16; x++) for (int y = 1; y < 16; y++) if ((x & y) == 0) useful++;
    printf(" %d %d ", supers, useful);

    enum { V = 1, W = 2, X = 4, Y = 8, Z = 16 };                       /* GATE 2017 FN Q17: which option is an irreducible equivalent? */
    int orig[4][2] = {{V, W}, {V | W, X}, {Y, V | X}, {Y, Z}};
    int opt[4][5][2] = {
        {{V, W}, {V, X}, {Y, V}, {Y, Z}, {0, 0}},
        {{V, W}, {W, X}, {Y, V}, {Y, Z}, {0, 0}},
        {{V, W}, {V, X}, {Y, V}, {Y, X}, {Y, Z}},
        {{V, W}, {W, X}, {Y, V}, {Y, X}, {Y, Z}}};
    int len[4] = {4, 4, 5, 5};
    for (int o = 0; o < 4; o++) {
        int ok = 1;
        for (int i = 0; i < len[o]; i++) if (!implies(orig, 4, opt[o][i][0], opt[o][i][1])) ok = 0;      /* every FD follows from the original */
        for (int i = 0; i < 4; i++) if (!implies(opt[o], len[o], orig[i][0], orig[i][1])) ok = 0;        /* and the original follows from the option */
        for (int i = 0; i < len[o]; i++) {                                                                  /* no FD is redundant */
            int rest[5][2], m = 0;
            for (int j = 0; j < len[o]; j++) if (j != i) { rest[m][0] = opt[o][j][0]; rest[m][1] = opt[o][j][1]; m++; }
            if (implies(rest, m, opt[o][i][0], opt[o][i][1])) ok = 0;
        }
        if (ok) putchar('A' + o);
    }
    printf("\\n");
    return 0;
}`, out: "ACD 8 50 A", file: "fd_checks.c" },
    { t: "trap", i: 0 },

    { t: "h2", text: "Equivalence and the minimal cover" },
    { t: "p", text: "Two sets of FDs F and G are **equivalent** if each implies all the FDs of the other, that is, every FD of G is in F⁺ and every FD of F is in G⁺. Check it with closures: for each FD A → B of G, compute A⁺ under F and see whether B is inside, then swap the roles. Equivalent sets have the same keys and the same normal-form status." },
    { t: "p", text: "A **minimal cover** (canonical, or **irreducible**) is an equivalent set that is as small as possible. It satisfies three conditions: every **right side is a single attribute**; no FD has an **extraneous attribute** on the left (an attribute that can be removed without changing the closure); and no FD is **redundant** (implied by the others). To find one: split the right sides, remove extraneous left attributes, then remove redundant FDs, one at a time." },
    { t: "p", text: "GATE 2017: R(V, W, X, Y, Z) with V → W, VW → X, Y → VX, Y → Z. Step 1, split: V → W, VW → X, Y → V, Y → X, Y → Z. Step 2, left sides: in VW → X, is W extraneous? V alone gives V⁺ ⊇ {V, W}, hence X: yes, so replace VW → X by V → X. Step 3, redundancy: Y → X follows from Y → V and V → X, so drop it. The result is V → W, V → X, Y → V, Y → Z: **option A**. Option C keeps the redundant Y → X; options B and D replace V → X by W → X, which is not equivalent." },
    { t: "ex", id: "d5-e7" },
    { t: "fig", id: "d5-f2" },
    { t: "p", text: "The minimal cover is not unique in general (different orders of removal can give different covers), but all minimal covers of F are equivalent and have the same number of FDs in the usual cases the paper asks. The minimal cover is also the starting point for **3NF synthesis**, which the next chapter uses to build a lossless, dependency-preserving decomposition." },

    { t: "h2", text: "Chapter summary" },
    { t: "ul", items: ["X → Y: tuples that agree on X agree on Y. Trivial when Y ⊆ X. An instance can only violate an FD, never prove one.", "Armstrong: reflexivity, augmentation, transitivity. Derived: union, decomposition, pseudotransitivity. Union needs augmentation and transitivity.", "Closure X⁺: grow with every FD whose left side is inside; X → Y iff Y ⊆ X⁺.", "Candidate keys: attributes never on a right side are in every key; test by closure; superkeys are the supersets of keys.", "Counting FDs: three choices per attribute (left, right, neither); subtract the empty sides.", "Equivalent sets imply each other. Minimal cover: single right sides, no extraneous left attributes, no redundant FDs."] },
    { t: "gate" },
  ],
  blocks: [
    { type: "figure", id: "d5-f1", caption: "The closure of {P, S} under P → QR and RS → T. Each step applies one dependency whose left side is already inside the growing set.", alt: "A table of the steps of the closure computation with the set after each step.", fig: { kind: "trace", title: "(PS)⁺ for GATE 2021 AN Q28", cols: ["step", "FD used", "set so far"], rows: [
      { cells: [0, "start", "{P, S}"] }, { cells: [1, "P → QR", "{P, S, Q, R}"], changed: [2] }, { cells: [2, "RS → T", "{P, S, Q, R, T}"], changed: [2], tone: "ok" }, { cells: [3, "no new attribute", "stop: PS → T and PS → Q hold"], tone: "ok" },
    ] } },
    { type: "figure", id: "d5-f2", caption: "The three steps of the minimal cover on GATE 2017 FN Q17. VW → X loses W (extraneous), and Y → X disappears (redundant).", alt: "A table of the set of dependencies after each step of the minimal cover computation.", fig: { kind: "trace", title: "V→W, VW→X, Y→VX, Y→Z", cols: ["step", "action", "the set becomes"], rows: [
      { cells: [1, "split right sides", "V→W, VW→X, Y→V, Y→X, Y→Z"] }, { cells: [2, "W is extraneous in VW→X (V⁺ contains W)", "V→W, V→X, Y→V, Y→X, Y→Z"], tone: "hl" }, { cells: [3, "Y→X follows from Y→V and V→X: remove it", "V→W, V→X, Y→V, Y→Z"], tone: "ok" },
    ] } },

    { type: "example", id: "d5-e1", level: "edge", title: "Reading FDs off an instance", file: "fd_instance_edge.txt", given: `R(A, B, C) holds the tuples (1, x, p), (1, x, q), (2, y, p). Which of A → B, A → C, B → C, C → A hold in this instance?`, find: "The dependencies the instance does not violate.", steps: [
      { say: "A → B: the two tuples with A = 1 agree on B (x).", result: "holds so far" },
      { say: "A → C: the tuples with A = 1 differ on C (p, q).", result: "violated" },
      { say: "B → C: the tuples with B = x differ on C.", result: "violated" },
      { say: "C → A: the tuples with C = p have A = 1 and A = 2.", result: "violated" },
    ], answer: "only A → B", check: "An instance can disprove an FD but never prove it: A → B is only consistent with this instance." },
    { type: "example", id: "d5-e2", level: "gate", title: "GATE CS 2026 (afternoon), Q42 · 2 marks · the rules needed to prove the union rule", file: "gate2026_an_q42.txt", given: `Armstrong's axioms: reflexivity, augmentation, transitivity. The union rule (X → Y and X → Z give X → YZ) follows from them. Which combination is both necessary and sufficient for the proof?
A) reflexivity, augmentation, transitivity   B) reflexivity and augmentation   C) transitivity   D) augmentation and transitivity`, find: "The rules used.", steps: [
      { say: "Augment X → Y with X: X → XY. Augment X → Z with Y: XY → YZ.", result: "augmentation twice" },
      { say: "Transitivity on X → XY and XY → YZ.", result: "X → YZ" },
    ], answer: "D", check: "No reflexivity step appears in the proof." },
    { type: "example", id: "d5-e3", level: "gate", title: "GATE CS 2024 (forenoon), Q44 and 2026 (forenoon), Q30 · which implications always hold", file: "gate2024_fn_q44.txt", given: `2024: A) (X,Y) → (Z,W) implies X → (Z,W)   B) (X,Y) → (Z,W) implies (X,Y) → Z   C) ((X,Y) → Z and W → Y) implies (X,W) → Z   D) (X → Y and Y → Z) implies X → Z. 2026: A) PQ → R and P → R imply Q → R   B) PQ → R implies P → R or Q → R   C) P → R and Q → S imply PQ → RS   D) P → R implies PQ → R.`, find: "The true statements.", steps: [
      { say: "2024: B is decomposition; C follows from augmentation and transitivity; D is transitivity; A drops Y from the left.", result: "B, C, D" },
      { say: "2026: C is augmentation and union; D is augmentation. A and B claim a single attribute carries the dependency.", result: "C, D" },
    ], answer: "B, C, D; C, D", check: "The left side of an FD can only grow, never shrink." },
    { type: "example", id: "d5-e4", level: "gate", title: "GATE CS 2021 (afternoon), Q28 · 2 marks · MSQ: which FDs follow", file: "gate2021_an_q28.txt", given: `U(P, Q, R, S, T) with P → QR and RS → T. Which can be inferred? A) PS → T   B) R → T   C) P → R   D) PS → Q`, find: "The inferred FDs.", steps: [
      { say: "(PS)⁺ = {P, S, Q, R, T}.", result: "A and D hold" },
      { say: "P⁺ = {P, Q, R}: P → R holds. R⁺ = {R}: R → T does not.", result: "C holds, B does not" },
    ], answer: "A, C, D", check: "The program in this chapter prints ACD." },
    { type: "example", id: "d5-e5", level: "gate", title: "GATE CS 2022 (forenoon), Q31 · 1 mark · the number of superkeys", file: "gate2022_fn_q31.txt", given: `R(A, B, C, D, E) with AB → C, BC → D, C → E. The number of superkeys?`, find: "The count.", steps: [
      { say: "A and B appear on no right side: both are in every key. (AB)⁺ = ABCDE.", result: "AB is the only key" },
      { say: "Superkeys are the supersets of AB: C, D, E are free.", result: "2³ = 8" },
    ], answer: "8", check: "The program prints 8." },
    { type: "example", id: "d5-e6", level: "gate", title: "GATE CS 2024 (afternoon), Q39 · 2 marks · counting 'useful' dependencies", file: "gate2024_an_q39.txt", given: `A useful FD X → Y has non-empty X, non-empty Y and X ∩ Y empty. For a relation with 4 attributes, how many useful FDs are possible?`, find: "The count.", steps: [
      { say: "Each attribute is in X, in Y or in neither: 3⁴ = 81 assignments.", result: "81" },
      { say: "Remove those with X empty (2⁴) or Y empty (2⁴); add back the one with both empty.", result: "81 − 16 − 16 + 1 = 50" },
    ], answer: "50", check: "The program counts the disjoint non-empty pairs of subsets of 4 attributes and prints 50." },
    { type: "example", id: "d5-e7", level: "gate", title: "GATE CS 2017 (forenoon), Q17 · 1 mark · the irreducible equivalent set", file: "gate2017_fn_q17.txt", given: `R(V, W, X, Y, Z): V → W, VW → X, Y → VX, Y → Z. Which is an irreducible equivalent set?
A) V→W, V→X, Y→V, Y→Z   B) V→W, W→X, Y→V, Y→Z   C) V→W, V→X, Y→V, Y→X, Y→Z   D) V→W, W→X, Y→V, Y→X, Y→Z`, find: "The minimal cover.", steps: [
      { say: "Split: V→W, VW→X, Y→V, Y→X, Y→Z. In VW → X the attribute W is extraneous: V → X.", result: "V→X" },
      { say: "Y → X follows from Y → V and V → X: redundant.", result: "removed" },
    ], answer: "A", check: "The program tests all four options for equivalence and redundancy and prints A." },

    { type: "trap", wrong: "(X, Y) → Z implies X → Z.", tempting: "If two attributes determine Z, one of them must.", whyWrong: "Dropping an attribute from the left of an FD is not an allowed rule. (Flight, Seat) determines Passenger, but neither alone does. You can add to the left (augmentation), never remove.", rule: "Left sides grow, they do not shrink.", ex: { text: "PQ → R does not give P → R or Q → R." } },

    { type: "gate", text: "Real GATE questions solved in this chapter, seven of them: 2026 FN Q30 · 2026 AN Q42 · 2024 FN Q44 · 2024 AN Q39 · 2022 FN Q31 · 2021 AN Q28 · 2017 FN Q17. Use closures instead of derivations; count keys by their supersets." },
    { type: "recall", cards: [
      { q: "What does X → Y mean?", a: "Tuples that agree on X agree on Y." },
      { q: "A trivial FD?", a: "One whose right side is inside its left side." },
      { q: "Armstrong's axioms?", a: "Reflexivity, augmentation, transitivity." },
      { q: "Which axioms prove the union rule?", a: "Augmentation and transitivity." },
      { q: "The closure algorithm?", a: "Start from X; add the right side of every FD whose left side is inside; stop when nothing is added." },
      { q: "X → Y follows from F iff?", a: "Y ⊆ X⁺." },
      { q: "Which attributes are in every key?", a: "Those that appear on no right side." },
      { q: "Superkeys when AB is the only key of R(A,B,C,D,E)?", a: "2³ = 8." },
      { q: "A minimal cover has?", a: "Single right sides, no extraneous left attributes, no redundant FDs." },
      { q: "Can an instance prove an FD?", a: "No, it can only violate it." },
    ] },
    { type: "check", questions: [
      { id: "d5c1", kind: "NAT", marks: 1, q: "R(A, B, C, D) with A → B, B → C, C → D. The number of candidate keys is", answer: "1", solution: "A⁺ = ABCD and no other attribute set without A is a key: the only key is A." },
      { id: "d5c2", kind: "NAT", marks: 2, q: "R(A, B, C, D) with AB → C and C → D. The number of superkeys is", answer: "4", solution: "AB is the key (AB⁺ = ABCD); C and D are free: 2² = 4." },
      { id: "d5c3", kind: "MSQ", marks: 2, q: "Which follow from A → B and B → C?", options: ["A → C", "AB → C", "A → BC", "C → A"], answer: "A, B, C", solution: "C → A does not follow." },
      { id: "d5c4", kind: "NAT", marks: 2, q: "How many non-trivial FDs X → A (single right attribute A not in X) are possible on a relation with 3 attributes?", answer: "9", solution: "For each A (3 choices), X is a non-empty subset of the other 2 attributes: 3 choices; 3 × 3 = 9." },
      { id: "d5c5", kind: "MCQ", marks: 1, q: "Attributes that appear on no right side of any FD", options: ["Are in every candidate key", "Are in no key", "Are non-prime", "Are extraneous"], answer: "A", solution: "Nothing can determine them, so every key contains them." },
      { id: "d5c6", kind: "NAT", marks: 2, q: "R(A, B, C, D, E) with A → B, B → C, C → D, D → E. The number of superkeys is", answer: "16", solution: "A is the only key; supersets: 2⁴ = 16." },
      { id: "d5c7", kind: "MCQ", marks: 1, q: "F = {A → B, B → C} and G = {A → B, A → C, B → C}. F and G are", options: ["Equivalent", "Not equivalent", "Both minimal", "Both trivial"], answer: "A", solution: "A → C follows from F by transitivity, and G's other FDs are in F." },
      { id: "d5c8", kind: "NAT", marks: 2, q: "How many useful FDs (non-empty disjoint sides) exist on 3 attributes?", answer: "12", solution: "3³ − 2·2³ + 1 = 27 − 16 + 1 = 12." },
    ] },
    { type: "practice", links: [{ label: "Real GATE questions on functional dependencies", sub: "Databases", href: "/topics/database-management-systems-dbms" }, { label: "Normal forms", sub: "the next chapter", href: "/study/normal-forms" }] },
    { type: "links", prereq: ["Relational model (D2)"], usedIn: ["Normal forms (D6)"], cross: ["Discrete Maths: closure operators"] },
  ],
};
