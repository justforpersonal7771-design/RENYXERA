import type { Topic } from "@/lib/study/schema";

/**
 * Databases chapter D6 "Normal forms and decomposition" (30 Nov 2026). Anomalies, prime attributes, 1NF, 2NF, 3NF and BCNF with their tests, decomposition, the lossless-join test (binary test and the chase),
 * dependency preservation, BCNF decomposition and 3NF synthesis. Real GATE questions (texts from public/data/questions.json), each re-solved here, nine in all: 2026 FN Q31 (A, B, C), 2025 FN Q47 (B, C),
 * 2025 AN Q46 (C, D), 2024 FN Q25 (A, C), 2022 FN Q14 (A), 2021 FN Q40 (A), 2020 FN Q65 (A), 2019 FN Q37 (C), 2018 FN Q52 (B).
 * Program compiled and run with gcc: the strongest normal form of a schema from its FDs, and the chase test for lossless joins.
 */
export const chapterD6: Topic = {
  id: "cs.db.v2.nf6",
  title: "Normal forms and decomposition",
  no: "D6",
  book: [
    { t: "p", text: "A badly designed table lies. Suppose one table holds (student, course, instructor, instructor's phone). The phone number is repeated in every row of every student who takes that instructor's course. Change the phone in one row and the table now contradicts itself; delete the last student of a course and the instructor's phone vanishes; add an instructor with no students and there is nowhere to put the phone. These are the **update, deletion and insertion anomalies**, and they all come from storing facts of two different kinds in one table." },
    { t: "p", text: "**Normalisation** is the cure: split the table into smaller ones, each about one kind of fact, guided by functional dependencies. The levels of tidiness are the **normal forms**: 1NF, 2NF, 3NF and BCNF, each stricter than the one before. Nine real GATE questions test them: which form a schema is in, whether a decomposition loses information, and whether it keeps the dependencies. All have a mechanical method." },
    { t: "p", text: "By the end of this chapter you will be able to:" },
    { t: "ul", items: ["recognise the anomalies of a poorly designed table and name the cause;", "define prime and non-prime attributes and test a schema for 2NF, 3NF and BCNF;", "decide whether a decomposition is lossless, using the binary test or the chase;", "decide whether a decomposition preserves dependencies;", "decompose to BCNF and synthesise a 3NF schema from a minimal cover;", "judge the statements about what is always possible."] },

    { t: "h2", text: "Why normalise: the anomalies" },
    { t: "p", text: "Take R(student, course, instructor, phone) with the dependencies course → instructor and instructor → phone. The key is (student, course). The data about an instructor's phone is stored once per enrolment. **Update anomaly**: changing the phone needs every row of that instructor changed; miss one and the data is inconsistent. **Insertion anomaly**: a new instructor cannot be recorded until a student enrols, because the key needs a student. **Deletion anomaly**: removing the last student of a course erases the instructor and the phone." },
    { t: "p", text: "The cause is always the same: a dependency whose left side is **not a key**. When X → Y holds and X is not a key, the same Y value is repeated for every tuple with the same X. The normal forms rule out these dependencies, with more and more strictness. A good decomposition removes the anomalies without losing information and, if possible, without losing the ability to check the dependencies." },
    { t: "callout", kind: "key", text: "An anomaly comes from a dependency X → Y in which X is not a key. Normal forms forbid such dependencies, from the weakest (2NF) to the strictest (BCNF)." },

    { t: "h2", text: "The normal forms" },
    { t: "p", text: "A **prime attribute** is one that belongs to some candidate key; the others are **non-prime**. **1NF**: every attribute value is **atomic** (no sets, lists or repeating groups). A relation with a set-valued column such as `courses = {DB, OS}` is not in 1NF. **2NF**: the relation is in 1NF and **no non-prime attribute depends on a proper subset of a candidate key** (no partial dependency). 2NF only matters for keys of two or more attributes." },
    { t: "p", text: "**3NF**: for every non-trivial dependency X → A, **either X is a superkey or A is a prime attribute**. This forbids transitive dependencies of non-prime attributes on a key. **BCNF** (Boyce-Codd): for every non-trivial dependency X → A, **X is a superkey**. There is no escape for prime attributes. Each form implies the one before: BCNF ⊂ 3NF ⊂ 2NF ⊂ 1NF." },
    { t: "table", head: ["Form", "Condition on every non-trivial X → A", "Forbids"], rows: [
      ["1NF", "all values atomic", "sets, lists, repeating groups"], ["2NF", "no non-prime A depends on a proper subset of a key", "partial dependencies"],
      ["3NF", "X is a superkey, or A is prime", "transitive dependencies of non-prime attributes"], ["BCNF", "X is a superkey", "every dependency on a non-key"],
    ], caption: "The normal forms, from the weakest to the strictest." },
    { t: "p", text: "To find the form of a schema, work in this order. **1.** Find the candidate keys (closure method of the previous chapter) and the prime attributes. **2.** List the dependencies. **3.** For each, ask: is the left side a superkey? If every one is: BCNF. If not, is the right side prime? If that holds for every dependency that fails the first test: 3NF. If not, does a non-prime attribute depend on part of a key? If none: 2NF, else only 1NF." },
    { t: "fig", id: "d6-f1" },
    { t: "p", text: "Work GATE 2018, four schemas. **Schema I** has a set-valued column `courses`: not even 1NF. **Schema II**, Registration(rollno, courseid, email) with (rollno, courseid) → email and email → rollno: the candidate keys are (rollno, courseid) and (email, courseid), so all three attributes are prime. The dependency email → rollno has a left side that is not a superkey (BCNF fails), but rollno is prime (3NF holds): **3NF but not BCNF**. **Schema III**: key (rollno, courseid), and marks → grade with marks not a key and grade non-prime: not in 3NF. **Schema IV**: key (rollno, courseid), and courseid → credit is a partial dependency: not even in 2NF. The answer is **Schema II (B)**." },
    { t: "ex", id: "d6-e1" },
    { t: "p", text: "GATE 2025 gives R1(A, B, C, D, E) with D → E, EA → B, EB → C and R2(A, B, C, D) with A → D, A → B, C → A. For R1 the key is AD (D → E, then EA → B, then EB → C). The dependency D → E has the left side D, a proper subset of the key, and E is non-prime: a partial dependency, so R1 is not even in 2NF, **not in 3NF**. For R2 the key is C (C → A → D and B). A → D has the left side A, not a superkey, and D is non-prime: a transitive dependency, so R2 is **not in 3NF**. The true statements are **C and D**." },
    { t: "ex", id: "d6-e2" },
    { t: "p", text: "Several statements are about what is **always** true. A relation with only **two attributes** is always in BCNF: the only non-trivial dependencies are A → B and B → A, and a left side that determines the other attribute is a key (GATE 2022, **A**). If all attributes are prime, the relation is in **3NF** but need not be in BCNF (Schema II). BCNF decompositions need **not** preserve dependencies. And a relation may have **no** non-prime attribute at all (all attributes are in keys)." },
    { t: "p", text: "GATE 2020: a relation R is in 3NF but not in BCNF. There must be a non-trivial X → A with X not a superkey; 3NF allows it only if **A is prime**. So the true statement is: R has a non-trivial dependency X → A with X not a superkey and **A a prime attribute (A)**. A non-prime A would violate 3NF, whatever X is." },
    { t: "ex", id: "d6-e3" },
    { t: "p", text: "A 1NF relation can have a multi-attribute key (A true), can have a foreign key (B false), cannot have a composite attribute in the strict sense, because composite values are not atomic (C true), and can have several candidate keys (D false). GATE 2024: **A and C**." },
    { t: "ex", id: "d6-e4" },

    { t: "h2", text: "Decomposition and the lossless join" },
    { t: "p", text: "To normalise a relation R we **decompose** it into R₁, R₂, … whose attribute sets cover R, and replace R by the projections of R onto them. Two properties matter. A decomposition is **lossless** (lossless-join) if the natural join of the pieces gives back **exactly** R, no spurious tuples. It is **dependency preserving** if every dependency of R can be checked inside one piece, without joining." },
    { t: "p", text: "For a **binary** decomposition R → (R₁, R₂) the test is simple: it is lossless **if and only if** the common attributes R₁ ∩ R₂ form a key of R₁ or of R₂, that is, (R₁ ∩ R₂) → R₁ or (R₁ ∩ R₂) → R₂ holds. For **more than two pieces** use the **chase** (tableau) algorithm: build a table with a row per piece and a column per attribute, put a distinguished symbol where the piece has the attribute and a subscripted symbol otherwise, and apply the dependencies to equate symbols. The decomposition is lossless if some row becomes all distinguished." },
    { t: "p", text: "GATE 2019: X = (P, Q, R, S) with QR → S, R → P, S → Q, decomposed into Y = (P, R) and Z = (Q, R, S). The common attribute is R, and R → P makes R a key of Y: **lossless**. Dependencies: R → P is inside Y; QR → S and S → Q are inside Z: all three are **preserved**. So statement II (lossless and dependency preserving) is true. Statement I (both in BCNF) is false: in Z the dependency S → Q has the left side S, which does not determine R, so S is not a key of Z. The answer is **II only (C)**." },
    { t: "ex", id: "d6-e5" },
    { t: "p", text: "GATE 2021: R(P, Q, S, T, X, Y, Z, W) with PQ → X, P → YX, Q → Y, Y → ZW. The key is PQST (P gives X and Y, Y gives Z and W, Q gives Y; S and T are determined by nothing, so they must be in the key). **D₁** = {PQST}, {PTX}, {QY}, {YZW}. Chase: the row of PQST has P, Q, S, T; P → YX equates its X and Y with those of the row PTX (both have P), Q → Y then makes Y distinguished (the QY row has Y), and Y → ZW makes Z and W distinguished: the first row becomes all distinguished: **lossless**. **D₂** = {PQS}, {TX}, {QY}, {YZW}: no piece contains T together with the rest of the key, and no dependency ever makes the PQS row's T distinguished: **lossy**. The answer is **D₁ lossless, D₂ lossy (A)**." },
    { t: "fig", id: "d6-f2" },
    { t: "ex", id: "d6-e6" },
    { t: "code", text: `#include <stdio.h>
#include <string.h>

#define NAT 8
static int closure(int x, const int (*fd)[2], int n) {
    int changed = 1;
    while (changed) { changed = 0; for (int i = 0; i < n; i++) if ((fd[i][0] & x) == fd[i][0] && (fd[i][1] & ~x)) { x |= fd[i][1]; changed = 1; } }
    return x;
}

/* strongest normal form of a schema with attribute mask all and the given FDs (right sides single attributes or sets) */
static const char *strongest(int all, const int (*fd)[2], int n) {
    int keys[64], nk = 0, prime = 0;
    for (int s = 1; s <= all; s++) {
        if ((s & ~all) || closure(s, fd, n) != all) continue;
        int minimal = 1;
        for (int k = 0; k < nk; k++) if ((keys[k] & s) == keys[k]) minimal = 0;
        if (minimal) { keys[nk++] = s; prime |= s; }
    }
    int bcnf = 1, tnf = 1, snf = 1;
    for (int i = 0; i < n; i++) {
        int x = fd[i][0], rhs = fd[i][1] & ~x;
        for (int a = 0; a < NAT; a++) {
            int bit = 1 << a;
            if (!(rhs & bit)) continue;
            int super = closure(x, fd, n) == all, isprime = (prime & bit) != 0;
            if (!super) bcnf = 0;
            if (!super && !isprime) tnf = 0;
            if (!isprime) for (int k = 0; k < nk; k++) if ((x & keys[k]) == x && x != keys[k]) snf = 0;   /* partial dependency */
        }
    }
    return bcnf ? "BCNF" : tnf ? "3NF" : snf ? "2NF" : "1NF";
}

/* chase: rows are pieces; cell 0 is the distinguished symbol, other values are subscripted symbols */
static int lossless(int all, const int *piece, int np, const int (*fd)[2], int n) {
    int t[8][NAT], changed = 1;
    for (int r = 0; r < np; r++) for (int a = 0; a < NAT; a++) t[r][a] = (piece[r] >> a & 1) ? 0 : r + 1;
    while (changed) {
        changed = 0;
        for (int i = 0; i < n; i++) for (int r = 0; r < np; r++) for (int q = r + 1; q < np; q++) {
            int agree = 1;
            for (int a = 0; a < NAT; a++) if ((fd[i][0] >> a & 1) && t[r][a] != t[q][a]) agree = 0;
            if (!agree) continue;
            for (int a = 0; a < NAT; a++) if (fd[i][1] >> a & 1) {
                int x = t[r][a], y = t[q][a];
                if (x == y) continue;
                int keep = x < y ? x : y, drop = x < y ? y : x;           /* 0 (distinguished) wins */
                for (int z = 0; z < np; z++) if (t[z][a] == drop) t[z][a] = keep;
                changed = 1;
            }
        }
    }
    for (int r = 0; r < np; r++) { int all0 = 1; for (int a = 0; a < NAT; a++) if ((all >> a & 1) && t[r][a] != 0) all0 = 0; if (all0) return 1; }
    return 0;
}

int main(void) {
    enum { A = 1, B = 2, C = 4, D = 8, E = 16 };
    int r1[3][2] = {{D, E}, {E | A, B}, {E | B, C}};                         /* GATE 2025 AN Q46: R1 */
    int r2[3][2] = {{A, D}, {A, B}, {C, A}};                                  /* R2 */
    printf("%s ", strongest(A | B | C | D | E, r1, 3));
    printf("%s ", strongest(A | B | C | D, r2, 3));
    enum { RO = 1, CI = 2, EM = 4, MK = 8, GR = 16 };
    int s2[2][2] = {{RO | CI, EM}, {EM, RO}};                                 /* GATE 2018 FN Q52, schema II */
    int s3[3][2] = {{RO | CI, MK}, {RO | CI, GR}, {MK, GR}};                  /* schema III */
    printf("%s %s\\n", strongest(RO | CI | EM, s2, 2), strongest(RO | CI | MK | GR, s3, 3));
    enum { P = 1, Q = 2, S = 4, T = 8, X = 16, Y = 32, Z = 64, W = 128 };
    int f21[4][2] = {{P | Q, X}, {P, Y | X}, {Q, Y}, {Y, Z | W}};             /* GATE 2021 FN Q40 */
    int all = P | Q | S | T | X | Y | Z | W;
    int d1[4] = {P | Q | S | T, P | T | X, Q | Y, Y | Z | W}, d2[4] = {P | Q | S, T | X, Q | Y, Y | Z | W};
    enum { pp = 1, qq = 2, rr = 4, ss = 8 };
    int f19[3][2] = {{qq | rr, ss}, {rr, pp}, {ss, qq}};                      /* GATE 2019 FN Q37 */
    int d3[2] = {pp | rr, qq | rr | ss};
    printf("%d %d %d\\n", lossless(all, d1, 4, f21, 4), lossless(all, d2, 4, f21, 4), lossless(pp | qq | rr | ss, d3, 2, f19, 3));
    return 0;
}`, out: "1NF 2NF 3NF 2NF\n1 0 1", file: "normal_forms.c" },

    { t: "h2", text: "Dependency preservation" },
    { t: "p", text: "A decomposition **preserves dependencies** if the union of the dependencies that hold in the pieces (their projections of F) implies all of F. The practical test: for each FD X → Y of F, grow X by repeating 'add the attributes that the FDs of each piece determine from the part of X inside that piece' and check that Y is reached. If some FD cannot be checked without a join, the decomposition loses it." },
    { t: "p", text: "The classic loss: R(A, B, C) with AB → C and C → B, decomposed into (A, C) and (B, C) to remove the dependency C → B. Joining recovers R (the common attribute C is a key of (B, C)), so it is lossless, but AB → C needs A and B together, which are in different pieces: **not preserved**. This is the example that shows BCNF cannot always keep dependencies." },
    { t: "p", text: "Compare what the forms guarantee. A **BCNF** decomposition is always **lossless** but **not always dependency preserving**. A **3NF** decomposition that is both **lossless and dependency preserving** **always exists**. So 'it is always possible to obtain a dependency-preserving 3NF decomposition' is true, and 'it is not always possible to obtain a dependency-preserving BCNF decomposition' is true. GATE 2026 also lists 'a dependency-preserving 1NF decomposition' (trivially possible: the relation itself) and 'it is not always possible to obtain a dependency-preserving 2NF decomposition' (false, since a 3NF one exists). The true statements are **A, B and C**." },
    { t: "ex", id: "d6-e7" },
    { t: "trap", i: 0 },
    { t: "p", text: "A decomposition can be perfect for the dependencies and still bad: R(A, B, C) with A → B decomposed into (A, B) and (A, C) is lossless and preserving. The lesson is that the two properties are independent: a decomposition can be lossless and not preserving, preserving and not lossless, both, or neither." },

    { t: "h2", text: "How to decompose" },
    { t: "p", text: "**BCNF decomposition.** While some piece has a dependency X → A that violates BCNF (X not a superkey), split it into the piece (X ∪ A's closure inside the piece) and the piece (the rest, keeping X). Each split is lossless because X is a key of the first piece. The result is in BCNF, and it is lossless, but it may lose dependencies." },
    { t: "p", text: "**3NF synthesis.** Compute a **minimal cover** of F. Make a relation for each dependency X → A of the cover (with all dependencies of the same left side merged). If none of the pieces contains a candidate key of R, add one piece holding a candidate key. Drop any piece contained in another. The result is in 3NF, **lossless and dependency preserving**." },
    { t: "p", text: "Multivalued dependencies (**4NF**) and join dependencies (**5NF**) go beyond the syllabus and the bank has no question on them. Briefly: X →→ Y says that the set of Y values for a given X is independent of the other attributes; a relation is in 4NF if every non-trivial multivalued dependency has a superkey on its left. It is enough to know the names." },

    { t: "h2", text: "Chapter summary" },
    { t: "ul", items: ["Anomalies (update, insertion, deletion) come from a dependency whose left side is not a key.", "1NF atomic values; 2NF no partial dependency of a non-prime attribute; 3NF left side is a superkey or the right side is prime; BCNF left side is a superkey.", "Test order: keys, prime attributes, then each dependency. All-prime relations are in 3NF; two-attribute relations are in BCNF.", "Lossless: binary test (common attributes form a key of one piece) or the chase.", "Preservation: each FD must be checkable inside the pieces. BCNF is always lossless, not always preserving; 3NF can always be both.", "BCNF decomposition by splitting on a violating FD; 3NF synthesis from a minimal cover plus a key."] },
    { t: "gate" },
  ],
  blocks: [
    { type: "figure", id: "d6-f1", caption: "The four schemas of GATE 2018 FN Q52 and the strongest normal form of each. Schema II is the one that is in 3NF but not in BCNF.", alt: "A table of four schemas with their keys, the dependency that causes the violation and the strongest normal form.", fig: { kind: "trace", title: "Which schema is in 3NF but not in BCNF?", cols: ["schema", "keys", "the telling dependency", "strongest form"], rows: [
      { cells: ["I", "rollno", "courses is a set", "not 1NF"], tone: "bad" }, { cells: ["II", "(rollno, courseid), (email, courseid)", "email → rollno: email not a key, rollno prime", "3NF, not BCNF"], tone: "ok" }, { cells: ["III", "(rollno, courseid)", "marks → grade: grade non-prime", "2NF"] }, { cells: ["IV", "(rollno, courseid)", "courseid → credit: partial", "1NF"] },
    ] } },

    { type: "figure", id: "d6-f2", caption: "The chase for D1 of GATE 2021 FN Q40. The first row ends with every symbol distinguished (shown as the attribute letter), so the decomposition is lossless; in D2 the T column of the PQS row never becomes distinguished.", alt: "A table of the first row of the chase tableau after each dependency has been applied.", fig: { kind: "trace", title: "Row of the piece PQST", cols: ["after", "P", "Q", "S", "T", "X", "Y", "Z", "W"], rows: [
      { cells: ["start", "P", "Q", "S", "T", "b", "b", "b", "b"] }, { cells: ["P → YX (with the row PTX)", "P", "Q", "S", "T", "X", "b", "b", "b"], changed: [5] }, { cells: ["Q → Y (with the row QY)", "P", "Q", "S", "T", "X", "Y", "b", "b"], changed: [6] }, { cells: ["Y → ZW (with the row YZW)", "P", "Q", "S", "T", "X", "Y", "Z", "W"], changed: [7, 8], tone: "ok" },
    ] } },
    { type: "example", id: "d6-e1", level: "gate", title: "GATE CS 2018 (forenoon), Q52 · 2 marks · which schema is in 3NF but not BCNF", file: "gate2018_fn_q52.txt", given: `Schema I Registration(rollno, courses) with a set-valued courses. Schema II (rollno, courseid, email): (rollno, courseid) → email, email → rollno. Schema III (rollno, courseid, marks, grade): (rollno, courseid) → marks, grade; marks → grade. Schema IV (rollno, courseid, credit): (rollno, courseid) → credit; courseid → credit. Which is in 3NF but not BCNF?
A) I   B) II   C) III   D) IV`, find: "The schema.", steps: [
      { say: "II: the keys are (rollno, courseid) and (email, courseid), so rollno is prime.", result: "email → rollno: 3NF yes, BCNF no" },
      { say: "I is not 1NF; III has a transitive dependency of a non-prime; IV has a partial dependency.", result: "not 3NF" },
    ], answer: "B", check: "The program in this chapter prints 3NF for schema II and 2NF for schema III." },
    { type: "example", id: "d6-e2", level: "gate", title: "GATE CS 2025 (afternoon), Q46 · 2 marks · MSQ: is R1 or R2 in 3NF", file: "gate2025_an_q46.txt", given: `R1(A, B, C, D, E): D → E, EA → B, EB → C. R2(A, B, C, D): A → D, A → B, C → A. Which are TRUE? A) R1 is in 3NF   B) R2 is in 3NF   C) R1 is NOT in 3NF   D) R2 is NOT in 3NF`, find: "The true statements.", steps: [
      { say: "R1: the key is AD; D → E has a left side that is part of the key and E is non-prime.", result: "not even 2NF" },
      { say: "R2: the key is C; A → D has a non-key left side and D is non-prime.", result: "not 3NF" },
    ], answer: "C, D", check: "The program prints 1NF for R1 and 2NF for R2." },
    { type: "example", id: "d6-e3", level: "gate", title: "GATE CS 2022 (forenoon), Q14 and 2020 (forenoon), Q65 · always-true statements; 3NF but not BCNF", file: "gate2022_fn_q14.txt", given: `2022: which is TRUE? A) a relation with only two attributes is always in BCNF   B) if all attributes are prime the relation is in BCNF   C) every relation has at least one non-prime attribute   D) BCNF decompositions preserve FDs. 2020: R is in 3NF but not in BCNF. Which is TRUE? A) a non-trivial X → A with X not a superkey and A prime ...`, find: "The two answers.", steps: [
      { say: "Two attributes: any non-trivial FD has a left side that determines the other attribute, so it is a key.", result: "2022: A" },
      { say: "3NF allows a non-superkey left side only when the right side is prime.", result: "2020: A" },
    ], answer: "A; A", check: "B fails on Schema II; C fails when all attributes are in keys; D fails on the example of this chapter." },
    { type: "example", id: "d6-e4", level: "gate", title: "GATE CS 2024 (forenoon), Q25 · 1 mark · MSQ: relations in 1NF", file: "gate2024_fn_q25.txt", given: `Which statements about a relation R in first normal form are TRUE? A) R can have a multi-attribute key   B) R cannot have a foreign key   C) R cannot have a composite attribute   D) R cannot have more than one candidate key`, find: "The true statements.", steps: [
      { say: "1NF only requires atomic values: composite attributes are not atomic.", result: "C true" },
      { say: "Keys and foreign keys are unrestricted.", result: "A true; B, D false" },
    ], answer: "A, C", check: "1NF is about atomic values, nothing else." },
    { type: "example", id: "d6-e5", level: "gate", title: "GATE CS 2019 (forenoon), Q37 · 2 marks · BCNF, lossless and preserving", file: "gate2019_fn_q37.txt", given: `F = {QR → S, R → P, S → Q} on X(P, Q, R, S); X is decomposed into Y(P, R) and Z(Q, R, S). I: both Y and Z are in BCNF. II: the decomposition is dependency preserving and lossless.
A) both   B) I only   C) II only   D) neither`, find: "Which statements are correct.", steps: [
      { say: "Common attribute R; R → P makes R a key of Y: lossless. All three FDs lie inside Y or Z: preserved.", result: "II true" },
      { say: "In Z, S → Q holds but S is not a key of Z (S does not determine R).", result: "I false" },
    ], answer: "C", check: "The chase in the program confirms the lossless join." },
    { type: "example", id: "d6-e6", level: "gate", title: "GATE CS 2021 (forenoon), Q40 · 2 marks · two decompositions", file: "gate2021_fn_q40.txt", given: `R(P, Q, S, T, X, Y, Z, W): PQ → X, P → YX, Q → Y, Y → ZW. D1 = {PQST}, {PTX}, {QY}, {YZW}. D2 = {PQS}, {TX}, {QY}, {YZW}. Which is correct?
A) D1 lossless, D2 lossy   B) D1 lossy, D2 lossless   C) both lossless   D) both lossy`, find: "The decompositions.", steps: [
      { say: "D1: the chase makes the row of PQST all distinguished (X from P → YX, Y from Q → Y, then Z and W from Y → ZW).", result: "lossless" },
      { say: "D2: T never gets the remaining attributes; no piece contains a key.", result: "lossy" },
    ], answer: "A", check: "The program prints 1 0 for D1 and D2." },
    { type: "example", id: "d6-e7", level: "gate", title: "GATE CS 2026 (forenoon), Q31 and 2025 (forenoon), Q47 · what is always possible; a lossless split", file: "gate2026_fn_q31.txt", given: `2026: A) it is always possible to obtain a dependency-preserving 3NF decomposition   B) ... a dependency-preserving 1NF decomposition   C) it is not always possible to obtain a dependency-preserving BCNF decomposition   D) it is not always possible to obtain a dependency-preserving 2NF decomposition. 2025: team(name, city, owner) with name → city, name → owner is decomposed into t1(name, city) and t2(name, owner). A) team is NOT in BCNF   B) t1 and t2 are in BCNF   C) lossless join   D) team is NOT in 3NF`, find: "The true statements.", steps: [
      { say: "2026: 3NF synthesis always preserves; 1NF trivially; BCNF may lose dependencies; a 3NF result is also 2NF.", result: "A, B, C" },
      { say: "2025: name is the key of team, so team is in BCNF; t1 and t2 are in BCNF; the common attribute name is a key of both.", result: "B, C" },
    ], answer: "A, B, C; B, C", check: "The 2026 key is taken from the reasoning above; the owner can confirm it against the official key." },

    { type: "trap", wrong: "A BCNF decomposition always keeps all the dependencies.", tempting: "BCNF is the strictest form, so it must be the best.", whyWrong: "BCNF decomposition is always lossless but can lose dependencies. With AB → C and C → B, splitting into (A, C) and (B, C) removes the violating C → B but leaves AB → C uncheckable without a join. 3NF is the form for which lossless and dependency-preserving decomposition always exists.", rule: "BCNF: lossless, maybe not preserving. 3NF: both, always.", ex: { text: "R(A, B, C), AB → C, C → B: BCNF cannot keep AB → C." } },

    { type: "gate", text: "Real GATE questions solved in this chapter, nine of them: 2026 FN Q31 · 2025 FN Q47 · 2025 AN Q46 · 2024 FN Q25 · 2022 FN Q14 · 2021 FN Q40 · 2020 FN Q65 · 2019 FN Q37 · 2018 FN Q52. Find the keys first; then test each dependency." },
    { type: "recall", cards: [
      { q: "What is a prime attribute?", a: "One that belongs to some candidate key." },
      { q: "The 3NF condition?", a: "For each non-trivial X → A: X is a superkey or A is prime." },
      { q: "The BCNF condition?", a: "For each non-trivial X → A: X is a superkey." },
      { q: "2NF forbids?", a: "A non-prime attribute depending on part of a key." },
      { q: "Is a two-attribute relation in BCNF?", a: "Always." },
      { q: "The binary lossless test?", a: "The common attributes are a key of one of the pieces." },
      { q: "What is a dependency-preserving decomposition?", a: "Every FD can be checked inside one piece." },
      { q: "Which form always has a lossless, preserving decomposition?", a: "3NF." },
      { q: "BCNF decomposition?", a: "Always lossless, not always preserving." },
      { q: "What does 3NF synthesis start from?", a: "A minimal cover." },
    ] },
    { type: "check", questions: [
      { id: "d6c1", kind: "MCQ", marks: 1, q: "R(A, B, C) with A → B and B → C has key A. R is in", options: ["BCNF", "3NF but not BCNF", "2NF but not 3NF", "1NF only"], answer: "C", solution: "B → C: B is not a key and C is non-prime: a transitive dependency, so not 3NF; no partial dependency, so 2NF." },
      { id: "d6c2", kind: "MCQ", marks: 1, q: "R(A, B, C, D) with AB → CD and C → A (keys AB and BC). R is in", options: ["BCNF", "3NF but not BCNF", "2NF only", "1NF only"], answer: "B", solution: "C → A: C is not a superkey, but A is prime: 3NF holds, BCNF fails." },
      { id: "d6c3", kind: "MCQ", marks: 2, q: "R(A, B, C) with A → B is decomposed into (A, B) and (B, C). The decomposition is", options: ["Lossless", "Lossy", "Lossless only if B → C", "Not defined"], answer: "B", solution: "The common attribute B is not a key of either piece." },
      { id: "d6c4", kind: "MSQ", marks: 2, q: "Which are always true?", options: ["BCNF decompositions are lossless", "3NF decompositions that preserve dependencies always exist", "BCNF decompositions preserve dependencies", "A relation with all prime attributes is in BCNF"], answer: "A, B", solution: "C and D are false (counterexamples in the chapter)." },
      { id: "d6c5", kind: "MCQ", marks: 1, q: "A relation with a set-valued attribute violates", options: ["1NF", "2NF only", "3NF only", "BCNF only"], answer: "A", solution: "Values must be atomic." },
      { id: "d6c6", kind: "NAT", marks: 2, q: "R(A, B, C, D) with AB → C, C → D has the single key AB. The number of non-prime attributes is", answer: "2", solution: "C and D are non-prime." },
      { id: "d6c7", kind: "MCQ", marks: 1, q: "In the example R(A, B, C) with AB → C and C → B, decomposing into (A, C) and (B, C) is", options: ["Lossless and preserving", "Lossless but not preserving", "Lossy but preserving", "Neither"], answer: "B", solution: "AB → C needs A and B together, which are in different pieces." },
      { id: "d6c8", kind: "MSQ", marks: 2, q: "Which are true of 3NF synthesis?", options: ["It starts from a minimal cover", "It adds a key piece if none contains a key", "The result may be lossy", "The result preserves dependencies"], answer: "A, B, D", solution: "The result is lossless and preserving." },
    ] },
    { type: "practice", links: [{ label: "Real GATE questions on normal forms", sub: "Databases", href: "/topics/database-management-systems-dbms" }, { label: "Indexing", sub: "the next chapter", href: "/study/indexing" }] },
    { type: "links", prereq: ["Functional dependencies (D5)", "Relational model (D2)"], usedIn: ["Practice (D10)"], cross: ["Discrete Maths: relations"] },
  ],
};
