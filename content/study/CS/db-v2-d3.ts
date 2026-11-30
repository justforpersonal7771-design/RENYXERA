import type { Topic } from "@/lib/study/schema";

/**
 * Databases chapter D3 "Relational algebra and tuple relational calculus" (30 Nov 2026). Selection, projection, the set operations, rename, cross product and the joins (theta, equi, natural, outer), division,
 * counting with only these operators, selectivity estimates, and the tuple relational calculus with safety. Real GATE questions (texts from public/data/questions.json, pictures read from public/images), each
 * re-solved here, 11 in all: 2026 FN Q43 (B), 2025 FN Q39 (A), 2024 FN Q35 (2), 2024 AN Q59 (B), 2022 FN Q25 (A, B), 2021 FN Q45 (820), Q53 (C), 2019 FN Q47 (1), 2018 FN Q51 (C), 2017 FN Q39 (D), Q38 (4).
 * Program compiled and run with gcc: the join count, the division, the set-difference query and the selectivity estimate.
 */
export const chapterD3: Topic = {
  id: "cs.db.v2.ra3",
  title: "Relational algebra and tuple relational calculus",
  no: "D3",
  book: [
    { t: "p", text: "A query language lets the user say **what** is wanted and leaves **how** to the system. **Relational algebra** does this with operators: each takes one or two relations and returns a relation, so a query is an expression of nested operators. It is the language in which a DBMS plans queries internally, and it is the base of SQL. **Relational calculus** says the same thing as a logical formula, without naming the operators." },
    { t: "p", text: "This is the second-largest group of questions in the paper: 13 questions and 21 marks in the bank. They are of five kinds: evaluate an expression on small tables, say what an expression computes (the maximum, the minimum, 'all brands'), find equivalent expressions, translate between calculus and algebra, and estimate the number of rows an operator returns. Each kind has a short method." },
    { t: "p", text: "By the end of this chapter you will be able to:" },
    { t: "ul", items: ["apply selection, projection, union, difference, intersection, rename and cross product;", "evaluate theta, equi, natural and outer joins on small tables;", "use division to express 'for all' queries and test equivalent forms;", "decide what a self-join computes (the maximum, the minimum, not the minimum);", "estimate the size of a selection under independence;", "read and write tuple relational calculus queries and decide whether they are safe."] },

    { t: "h2", text: "The basic operators" },
    { t: "p", text: "**Selection** σ_c(R) keeps the tuples of R for which the condition c is true. It does not change the attributes. **Projection** π_A(R) keeps only the attributes in A and, since a relation is a set, **removes duplicate tuples**. **Rename** ρ gives a new name to a relation or to its attributes, which is what lets a table be joined with itself." },
    { t: "p", text: "The **set operations** need relations with the same attributes (**union-compatible**). **Union** R ∪ S has the tuples in R or S; **intersection** R ∩ S those in both; **difference** R − S those in R and not in S. Intersection can be written with difference, R ∩ S = R − (R − S), so it adds no power. **Cross product** R × S pairs every tuple of R with every tuple of S: the result has |R| × |S| tuples and the attributes of both." },
    { t: "p", text: "These five operators (selection, projection, union, difference, cross product, with rename) are **complete**: every other operator, joins and division included, can be written with them. The extra operators are conveniences. Note what the operators **cannot** do: relational algebra, in its basic form, has no **aggregation** (count, sum) and no **recursion** (the transitive closure of a graph). SQL adds both." },
    { t: "table", head: ["Operator", "Symbol", "Result", "Size"], rows: [
      ["Selection", "σ_c(R)", "tuples satisfying c", "≤ |R|"], ["Projection", "π_A(R)", "chosen columns, duplicates removed", "≤ |R|"], ["Union", "R ∪ S", "tuples in either", "≤ |R| + |S|"],
      ["Difference", "R − S", "tuples in R not in S", "≤ |R|"], ["Cross product", "R × S", "all pairs", "|R| × |S|"],
    ], caption: "The basic operators and the size of the result." },

    { t: "h2", text: "Joins" },
    { t: "p", text: "A **join** combines two relations on a condition: R ⋈_c S = σ_c(R × S). A **theta join** has any condition; an **equi-join** has only equalities; a **natural join** R ⋈ S is the equi-join on **all attributes that have the same name** in R and S, with the duplicate columns dropped. If R and S share no attribute, the natural join is the cross product." },
    { t: "p", text: "Evaluate by pairing the tuples that match, then applying any further condition. GATE 2024: R(A, B) = {(10,20), (20,30), (30,40), (30,50), (50,95)} and S(A, C) = {(10,90), (30,45), (40,80)}; find the number of tuples of σ_{B < C}(R ⋈_{R.A = S.A} S). The join pairs A = 10 (R has (10,20); S has (10,90)) and A = 30 (R has (30,40) and (30,50); S has (30,45)); A = 40 has no partner in R. That is three joined tuples: (10, 20, 90), (30, 40, 45), (30, 50, 45). The condition B < C keeps the first (20 < 90) and the second (40 < 45) and drops the third (50 > 45): **2 tuples**." },
    { t: "ex", id: "d3-e1" },
    { t: "p", text: "**Outer joins** keep the tuples that find no partner, padding with NULL. A **left outer join** R ⟕ S keeps every tuple of R; a **right outer join** keeps every tuple of S; a **full outer join** keeps both. The inner join is contained in each of them. GATE 2018 uses the foreign key: r(A, B) and s(B, C) with s.B a primary key and r.B a foreign key to it, and the query Q = r ⋈ σ_{B<5}(s). Because every r tuple has a partner in s, 'r LOJ s' returns exactly the join, so σ_{B<5}(r ⋈ s), σ_{B<5}(r LOJ s) and σ_{B<5}(r) LOJ s are all equivalent to Q. The odd one is **r LOJ σ_{B<5}(s)**, which keeps the r tuples whose B is not below 5, padded with NULLs: it is **not equivalent (C)**." },
    { t: "ex", id: "d3-e2" },

    { t: "h2", text: "Division and 'for all' queries" },
    { t: "p", text: "**Division** R ÷ S answers 'for all' questions. If R(A, B) and S(B), then R ÷ S is the set of A values that are paired in R with **every** B value in S. Example: R holds (student, course) pairs and S holds the courses of a particular student; R ÷ S is the students who take **all** those courses." },
    { t: "p", text: "Division is not a basic operator. It can be written as π_A(R) − π_A((π_A(R) × S) − R): take every student, form every possible (student, course) pair with the courses in S, remove the pairs that exist in R, and what is left are the (student, course) pairs that are **missing**; the students who appear in that are the ones to subtract." },
    { t: "p", text: "GATE 2017: CR(StudentName, CourseName) has 17 rows. T₁ = π_CourseName(σ_{StudentName = 'SA'}(CR)) = {CA, CB, CC}, the courses of SA. T₂ = CR ÷ T₁ is the students who take **all** of CA, CB and CC. SA takes all three; SB lacks CA; SC takes all three; SD takes all three (and CD); SE lacks CC; SF takes all three. So T₂ = {SA, SC, SD, SF}: **4 rows**." },
    { t: "p", text: "GATE 2022: Employee(eId, Name), Brand(bId, bName), Own(eId, bId); which expressions return the eIds that own **all** brands? A: π_eId(π_{eId,bId}(Own) ÷ π_bId(Brand)) is exactly the division: **correct**. B: π_eId(Own) − π_eId((π_eId(Own) × π_bId(Brand)) − π_{eId,bId}(Own)) is the long form: the employees minus those with a missing pair: **correct**. C divides by π_bId(Own), the brands that are owned by someone, not all brands: wrong if some brand has no owner. D is not a valid division. The answer is **A and B**." },
    { t: "ex", id: "d3-e3" },
    { t: "fig", id: "d3-f1" },

    { t: "h2", text: "What an expression computes" },
    { t: "p", text: "A common question shows an expression and asks what it means. The key idea is the **self-join with rename**, which compares each tuple with every other. GATE 2021: empAge(empNo, age) with 500 employees and the expression π_empNo(empAge ⋈_{age > age1} ρ_{empNo1, age1}(empAge)). The join pairs every employee with every other employee whose age is **smaller**; the projection keeps the employee numbers on the left. An employee survives if there is **some** other employee younger than they are: that is every employee who is **not of the minimum age**. The answer is **C**." },
    { t: "p", text: "The family of such questions: 'age > age1' gives all but the minimum; 'age < age1' all but the maximum; the maximum is the set of all employees minus those that survive the 'age < age1' join; 'exactly one other' is not expressible with such a single join. Remember that the join with a strict comparison **excludes ties**: two employees with the same minimum age are both of minimum age." },
    { t: "ex", id: "d3-e4" },
    { t: "p", text: "How far can the basic operators count? GATE 2024: Person(pid, city), only selection, projection, cross product and rename; the minimum number of cross products to find the cities where **at least 3** persons live. We need three tuples of the same city with different pids: Person × Person × Person (renamed three times), which uses **2 cross products**, then a selection (same city, pids pairwise different) and a projection of the city. Two cross products are enough, and one cannot give three tuples at a time: the answer is **B**." },
    { t: "p", text: "A set-difference query combines two such pieces. GATE 2019 has P(X, Y, Z), Q(X, Y, T) and R(Y, V). The first part, π_X(σ_{P.Y = R.Y ∧ R.V = V2}(P × R)), keeps the X of the P rows whose Y has a partner in R with V = V2: R has (Y3, V2) and (Y2, V2); P has (X2, Y2, Z2): the result is {X2}. The second part, π_X(σ_{Q.Y = R.Y ∧ Q.T > 2}(Q × R)), keeps the X of the Q rows with T > 2 whose Y is in R: Q's (X1, Y2, 5) and (X1, Y1, 6) both match R, so the result is {X1}. The difference {X2} − {X1} = {X2}: **1 tuple**." },
    { t: "ex", id: "d3-e5" },

    { t: "h2", text: "Estimating the size of a selection" },
    { t: "p", text: "The DBMS must guess how many tuples an operator returns, to choose a plan. If the attribute values are **uniformly distributed** over their range, the **selectivity** of a condition is the fraction of the values it allows. If two attributes are **independent**, the probability that both conditions hold is the **product** of their selectivities, and for an OR it is P(a) + P(b) − P(a)P(b)." },
    { t: "p", text: "GATE 2021: r(A, B) has 1200 tuples; A takes the integers 6 to 20 (15 values) and B takes 1 to 20 (20 values), independent. The query σ_{(A > 10) ∨ (B = 18)}(r). P(A > 10) = 10/15 (the values 11 to 20) = 2/3. P(B = 18) = 1/20. P(A > 10 or B = 18) = 2/3 + 1/20 − (2/3)(1/20) = 0.6667 + 0.05 − 0.0333 = 0.6833. The estimate is 1200 × 0.6833 = **820** tuples." },
    { t: "ex", id: "d3-e6" },
    { t: "code", text: `#include <stdio.h>
#include <string.h>

int main(void) {
    /* GATE 2024 FN Q35: sigma_{B<C}(R join S on A) */
    int ra[5] = {10, 20, 30, 30, 50}, rb[5] = {20, 30, 40, 50, 95};
    int sa[3] = {10, 30, 40}, sc[3] = {90, 45, 80}, join = 0;
    for (int i = 0; i < 5; i++) for (int j = 0; j < 3; j++) if (ra[i] == sa[j] && rb[i] < sc[j]) join++;

    /* GATE 2017 FN Q38: CR divided by the courses of SA; students 0..5 = SA..SF, courses 0..3 = CA..CD */
    int has[6][4] = {{1,1,1,0},{0,1,1,0},{1,1,1,0},{1,1,1,1},{1,1,0,1},{1,1,1,0}};
    int div = 0;
    for (int s = 0; s < 6; s++) { int all = 1; for (int c = 0; c < 3; c++) if (!has[s][c]) all = 0; div += all; }

    /* GATE 2019 FN Q47: { X of P with a V2 partner in R } minus { X of Q with T > 2 and a partner in R }  (Y1,Y2,Y3 = 1,2,3; V1,V2,V3 = 1,2,3) */
    int pX[4] = {1, 1, 2, 2}, pY[4] = {1, 1, 2, 4};
    int qX[4] = {2, 1, 1, 3}, qY[4] = {1, 2, 1, 3}, qT[4] = {2, 5, 6, 1};
    int rY[4] = {1, 3, 2, 2}, rV[4] = {1, 2, 3, 2};
    int first[8] = {0}, second[8] = {0}, diff = 0;
    for (int i = 0; i < 4; i++) for (int j = 0; j < 4; j++) {
        if (pY[i] == rY[j] && rV[j] == 2) first[pX[i]] = 1;
        if (qY[i] == rY[j] && qT[i] > 2) second[qX[i]] = 1;
    }
    for (int x = 0; x < 8; x++) if (first[x] && !second[x]) diff++;

    double est = 1200 * (10.0 / 15 + 1.0 / 20 - 10.0 / 15 * 1.0 / 20);   /* GATE 2021 FN Q45 */
    printf("%d %d %d %.0f\\n", join, div, diff, est);
    return 0;
}`, out: "2 4 1 820", file: "algebra_checks.c" },

    { t: "h2", text: "Tuple relational calculus" },
    { t: "p", text: "In the **tuple relational calculus** (TRC) a query is a set {t | P(t)}: all tuples t for which the formula P is true. Tuple variables range over relations (`t ∈ R`); the formula uses attribute access (`t.A`), comparisons, the connectives ∧, ∨, ¬, and the quantifiers **∃** (there exists) and **∀** (for all). A query is **declarative**: it says what the answer must satisfy, not how to compute it." },
    { t: "p", text: "Translating to algebra is a matter of reading the quantifiers. An **∃** over a second relation with a matching condition is a **join** followed by a projection. A **∀** is a division, or a double negation (¬∃¬). GATE 2026: E = {⟨u⟩ | ∃v ∃w (⟨u, v⟩ ∈ R ∧ ⟨v, w⟩ ∈ S)} with R(P, Q) and S(X, Y). The answer pairs u with a P value of R, whose Q value v equals the X value of some S tuple. That is the join R ⋈_{R.Q = S.X} S followed by a projection on P: **option B**, Π_P(S ⋈_{S.X = R.Q} R). The other options join on the wrong attributes (P = X, P = Y or Y = Q)." },
    { t: "p", text: "GATE 2025 asks for the TRC query that returns the names of the players of team 'MI', with teams(tid, tname) and players(pid, pname, tid). The correct query ranges over players p, requires an existing team t that is **the player's own team** (p.tid = t.tid) and has tname = 'MI': **option A**. Option C forgets the join condition (any player passes if some team is MI), and B and D range over the wrong relations." },
    { t: "ex", id: "d3-e7" },
    { t: "p", text: "**Safety.** A calculus query is **safe** if it returns a finite answer and uses only values from the database. The formula {t | ¬(t ∈ R)} is unsafe: it asks for every tuple not in R, an infinite set. Safety is defined through the **domain** of the query: the values that appear in the relations and constants of the query. GATE 2017 gives three queries on EMP(EmpId, EmpName, DeptId) with DeptId possibly NULL and DEPT(DeptName, DeptId). Query I names an employee whose DeptId differs from **every** department's; query II one whose DeptId differs from **some** department's; query III one whose DeptId equals some department's. All three are restricted to employee names that appear in EMP and compare only with values in the database, so under the convention that the quantifiers range over the active domain, **all three are safe (D)**." },
    { t: "ex", id: "d3-e8" },
    { t: "fig", id: "d3-f2" },
    { t: "trap", i: 0 },

    { t: "h2", text: "Chapter summary" },
    { t: "ul", items: ["σ keeps tuples, π keeps columns (and removes duplicates); union, difference need compatible schemas; × gives |R| × |S| tuples. These five are complete.", "Joins: theta, equi, natural; outer joins keep unmatched tuples with NULL; a left outer join with a foreign key is the inner join.", "Division R ÷ S: the A values paired with every B in S; the long form is π_A(R) − π_A((π_A(R) × S) − R).", "Self-join with rename: age > age1 gives everyone who is not the minimum.", "Counting at least k of something needs k − 1 cross products with a selection.", "Selectivity: independent conditions multiply; OR is P(a) + P(b) − P(a)P(b).", "TRC: ∃ becomes a join plus a projection, ∀ a division; safe queries return a finite answer from the database's values."] },
    { t: "gate" },
  ],
  blocks: [
    { type: "figure", id: "d3-f1", caption: "Division on the instance of GATE 2017 FN Q38. A student survives only if all three courses of SA appear in their row.", alt: "A table of the students with whether each takes CA, CB and CC and whether the student is in the result.", fig: { kind: "trace", title: "CR ÷ {CA, CB, CC}", cols: ["student", "CA", "CB", "CC", "in the result?"], rows: [
      { cells: ["SA", "yes", "yes", "yes", "yes"], tone: "ok" }, { cells: ["SB", "no", "yes", "yes", "no"] }, { cells: ["SC", "yes", "yes", "yes", "yes"], tone: "ok" }, { cells: ["SD", "yes", "yes", "yes", "yes"], tone: "ok" }, { cells: ["SE", "yes", "yes", "no", "no"] }, { cells: ["SF", "yes", "yes", "yes", "yes"], tone: "ok" },
    ] } },
    { type: "figure", id: "d3-f2", caption: "The operators of the algebra and the calculus side by side. Each quantifier of the calculus has an algebra counterpart.", alt: "A table that matches calculus constructs to algebra operators.", fig: { kind: "trace", title: "Calculus against algebra", cols: ["calculus", "algebra"], rows: [
      { cells: ["t ∈ R ∧ condition", "selection σ"] }, { cells: ["only some attributes of t", "projection π"] }, { cells: ["∃ s ∈ S with a matching condition", "join plus projection"] }, { cells: ["∀ s ∈ S (…)", "division, or ¬∃¬ (difference)"] }, { cells: ["t ∈ R ∨ t ∈ S", "union"] }, { cells: ["t ∈ R ∧ ¬(t ∈ S)", "difference"] },
    ] } },

    { type: "example", id: "d3-e1", level: "gate", title: "GATE CS 2024 (forenoon), Q35 · 1 mark · a join and a selection", file: "gate2024_fn_q35.txt", given: `R(A, B): (10,20), (20,30), (30,40), (30,50), (50,95). S(A, C): (10,90), (30,45), (40,80). The number of tuples of σ_{B<C}(R ⋈_{R.A=S.A} S)?`, find: "The count.", steps: [
      { say: "The join on A pairs A = 10 and A = 30 (twice).", result: "(10,20,90), (30,40,45), (30,50,45)" },
      { say: "B < C: 20 < 90 yes; 40 < 45 yes; 50 < 45 no.", result: "2" },
    ], answer: "2", check: "The program in this chapter prints 2 first." },
    { type: "example", id: "d3-e2", level: "gate", title: "GATE CS 2018 (forenoon), Q51 · 2 marks · which query is not equivalent", file: "gate2018_fn_q51.txt", given: `r(A, B), s(B, C), s.B primary key, r.B foreign key to s.B; no NULLs. Q: r ⋈ σ_{B<5}(s). Which is NOT equivalent to Q?
A) σ_{B<5}(r ⋈ s)   B) σ_{B<5}(r LOJ s)   C) r LOJ σ_{B<5}(s)   D) σ_{B<5}(r) LOJ s`, find: "The non-equivalent query.", steps: [
      { say: "Every r tuple has a partner in s, so r LOJ s is the same as r ⋈ s.", result: "A, B, D equivalent" },
      { say: "r LOJ σ_{B<5}(s) keeps r tuples with B ≥ 5, padded with NULL.", result: "C differs" },
    ], answer: "C", check: "The left outer join keeps the unmatched side whole." },
    { type: "example", id: "d3-e3", level: "gate", title: "GATE CS 2022 (forenoon), Q25 and 2017 (forenoon), Q38 · division", file: "gate2022_fn_q25.txt", given: `2022: Own(eId, bId), Brand(bId, bName). Which return the eIds that own all brands? A) π_eId(π_{eId,bId}(Own) ÷ π_bId(Brand))  B) π_eId(Own) − π_eId((π_eId(Own) × π_bId(Brand)) − π_{eId,bId}(Own))  C) the same as A but dividing by π_bId(Own)  D) a division written with a cross product of Own. 2017: CR(StudentName, CourseName); T1 = π_CourseName(σ_{StudentName='SA'}(CR)); T2 = CR ÷ T1. The number of rows in T2?`, find: "The correct expressions and the rows.", steps: [
      { say: "A is division by the set of all brands; B is its long form.", result: "A, B" },
      { say: "C divides by the brands that are owned, not all brands; D is malformed.", result: "C, D wrong" },
      { say: "2017: students with all of CA, CB, CC: SA, SC, SD, SF.", result: "4" },
    ], answer: "A, B; 4", check: "The program prints 4 for the division." },
    { type: "example", id: "d3-e4", level: "gate", title: "GATE CS 2021 (forenoon), Q53 · 2 marks · what a self-join computes", file: "gate2021_fn_q53.txt", given: `empAge(empNo, age), 500 employees. What does Π_empNo(empAge ⋈_{age > age1} ρ_{empNo1, age1}(empAge)) generate?
A) the oldest employees   B) employees older than exactly one other   C) employees whose age is not the minimum   D) employees of minimum age`, find: "The meaning.", steps: [
      { say: "The join pairs each employee with every other employee who is strictly younger.", result: "a pair exists for e unless nobody is younger" },
      { say: "Employees with no younger employee are those of minimum age; all others survive.", result: "not the minimum" },
    ], answer: "C", check: "With ties at the minimum, all of them are excluded." },
    { type: "example", id: "d3-e5", level: "gate", title: "GATE CS 2024 (afternoon), Q59 and 2019 (forenoon), Q47 · counting with few operators; a difference query", file: "gate2024_an_q59.txt", given: `2024: Person(pid, city) with only selection, projection, cross product and rename: the minimum number of cross products to list cities where at least 3 persons reside? 2019: P(X,Y,Z), Q(X,Y,T), R(Y,V) as pictured; how many tuples does Π_X(σ_{P.Y=R.Y ∧ R.V=V2}(P × R)) − Π_X(σ_{Q.Y=R.Y ∧ Q.T>2}(Q × R)) return?`, find: "The number of cross products and of tuples.", steps: [
      { say: "Three copies of Person need Person × Person × Person.", result: "2 cross products (B)" },
      { say: "First part: P(X2, Y2, Z2) pairs with R(Y2, V2): {X2}. Second part: Q(X1, Y2, 5) and Q(X1, Y1, 6) pair with R: {X1}.", result: "{X2} − {X1} = {X2}" },
    ], answer: "B; 1", check: "The program prints 1 for the second." },
    { type: "example", id: "d3-e6", level: "gate", title: "GATE CS 2021 (forenoon), Q45 · 1 mark · estimating the size of a selection", file: "gate2021_fn_q45.txt", given: `r(A, B) has 1200 tuples; A takes integer values 6 to 20, B takes 1 to 20, independently and uniformly. The estimated number of tuples of σ_{(A>10) ∨ (B=18)}(r)?`, find: "The estimate.", steps: [
      { say: "P(A > 10) = 10 ÷ 15; P(B = 18) = 1 ÷ 20.", result: "2/3 and 1/20" },
      { say: "P(or) = 2/3 + 1/20 − (2/3)(1/20) = 0.6833.", result: "0.6833" },
      { say: "1200 × 0.6833.", result: "820" },
    ], answer: "820", check: "The program prints 820." },
    { type: "example", id: "d3-e7", level: "gate", title: "GATE CS 2026 (forenoon), Q43 and 2025 (forenoon), Q39 · calculus to algebra, and a TRC query", file: "gate2026_fn_q43.txt", given: `2026: R(P, Q), S(X, Y); E = {<u> | ∃v ∃w (<u,v> ∈ R ∧ <v,w> ∈ S)}. Which algebra expression is equivalent? A) Π_P(R ⋈_{P=S.X} S)  B) Π_P(S ⋈_{S.X=R.Q} R)  C) Π_P(R ⋈_{R.P=S.Y} S)  D) Π_P(S ⋈_{S.Y=R.Q} R). 2025: teams(tid, tname), players(pid, pname, tid): which TRC query returns the names of the players of the team 'MI'? (A: p ∈ players with ∃ t ∈ teams, p.tid = t.tid, t.tname = 'MI'.)`, find: "The two answers.", steps: [
      { say: "2026: R.Q must equal the first attribute of S, which is X.", result: "B" },
      { say: "2025: the player's own team must be the MI team: p.tid = t.tid.", result: "A" },
    ], answer: "B; A", check: "Match the join attributes to the variables shared by the two atoms." },
    { type: "example", id: "d3-e8", level: "gate", title: "GATE CS 2017 (forenoon), Q39 · 2 marks · which calculus queries are safe", file: "gate2017_fn_q39.txt", given: `EMP(EmpId, EmpName, DeptId) with DeptId possibly NULL; DEPT(DeptName, DeptId). I: names of employees whose DeptId differs from every department's. II: ... differs from some department's. III: ... equals some department's. Which are safe?
A) I and II only   B) I and III only   C) II and III only   D) I, II and III`, find: "The safe queries.", steps: [
      { say: "Each query picks an EmpName from EMP and compares DeptId with values drawn from DEPT: the answer is a subset of names in EMP.", result: "finite, from the database" },
      { say: "Under the active-domain convention for quantifiers all three are safe.", result: "I, II, III" },
    ], answer: "D", check: "The official key rests on this convention; an unsafe query would ask for values outside the database." },

    { type: "trap", wrong: "Division is the same as a join on the common attribute.", tempting: "Both pair tuples on a shared column.", whyWrong: "A join keeps pairs that match on **some** value. Division keeps an A value only if it matches **every** value of the divisor. That is why a student who takes two of the three courses is dropped by the division but appears in the join.", rule: "Division = 'for all'; join = 'there exists'.", ex: { text: "SB takes CB and CC but not CA: joined with CA, CB, CC, but not in CR ÷ {CA, CB, CC}." } },

    { type: "gate", text: "Real GATE questions solved in this chapter, 11 of them: 2026 FN Q43 · 2025 FN Q39 · 2024 FN Q35 · 2024 AN Q59 · 2022 FN Q25 · 2021 FN Q45, Q53 · 2019 FN Q47 · 2018 FN Q51 · 2017 FN Q39, Q38. Evaluate on the small tables first; use 'for all' to recognise division." },
    { type: "recall", cards: [
      { q: "Does projection remove duplicates?", a: "Yes: a relation is a set." },
      { q: "The five basic operators?", a: "Selection, projection, union, difference, cross product (with rename)." },
      { q: "Size of R × S?", a: "|R| × |S|." },
      { q: "Natural join joins on?", a: "All attributes with the same name; duplicate columns are dropped." },
      { q: "Left outer join keeps?", a: "Every tuple of the left relation, padding with NULL." },
      { q: "What does R ÷ S return?", a: "The A values paired in R with every B value of S." },
      { q: "Self-join with age > age1 gives?", a: "Everyone who is not of minimum age." },
      { q: "P(a or b) for independent a and b?", a: "P(a) + P(b) − P(a)P(b)." },
      { q: "A safe calculus query?", a: "One with a finite answer from the database's values." },
      { q: "What can basic algebra not express?", a: "Aggregation and recursion." },
    ] },
    { type: "check", questions: [
      { id: "d3c1", kind: "NAT", marks: 1, q: "R has 12 tuples and S has 5. The number of tuples of R × S is", answer: "60", solution: "12 × 5." },
      { id: "d3c2", kind: "NAT", marks: 2, q: "r(A, B) has 2000 tuples; A takes integers 1 to 10 and B takes 1 to 5, independently. The estimated size of σ_{(A ≤ 3) ∧ (B = 2)}(r) is", answer: "120", solution: "2000 × 0.3 × 0.2 = 120." },
      { id: "d3c3", kind: "MCQ", marks: 1, q: "Which operator cannot be written with the other basic ones?", options: ["Intersection", "Natural join", "Difference", "Division"], answer: "C", solution: "Difference is one of the five basic operators." },
      { id: "d3c4", kind: "NAT", marks: 2, q: "Take(student, course) has the rows (1,a), (1,b), (2,a), (3,a), (3,b), (3,c). Courses = {a, b}. The number of rows of Take ÷ Courses is", answer: "2", solution: "Students 1 and 3 take both a and b." },
      { id: "d3c5", kind: "MSQ", marks: 2, q: "Which are true?", options: ["π removes duplicates", "A left outer join contains the inner join", "R − S = S − R", "R ∩ S = R − (R − S)"], answer: "A, B, D", solution: "Difference is not symmetric." },
      { id: "d3c6", kind: "MCQ", marks: 1, q: "A calculus query {t | ¬(t ∈ R)} is", options: ["Safe", "Unsafe", "Equivalent to R", "Empty"], answer: "B", solution: "It asks for infinitely many tuples." },
      { id: "d3c7", kind: "NAT", marks: 2, q: "E(id, salary) has salaries 10, 20, 20, 30. The number of rows of π_id(E ⋈_{salary > salary1} ρ_{id1, salary1}(E)) is (ids are distinct, 4 employees)", answer: "3", solution: "Everyone except the minimum (salary 10): 3." },
      { id: "d3c8", kind: "MCQ", marks: 1, q: "To find 'at least 4 persons in a city' with only σ, π, × and ρ, the minimum number of cross products is", options: ["2", "3", "4", "5"], answer: "B", solution: "Four copies need 3 cross products." },
    ] },
    { type: "practice", links: [{ label: "Real GATE questions on relational algebra", sub: "Databases", href: "/topics/database-management-systems-dbms" }, { label: "SQL", sub: "the next chapter", href: "/study/sql" }] },
    { type: "links", prereq: ["Relational model (D2)", "Sets and relations (Discrete Maths)"], usedIn: ["SQL (D4)"], cross: ["Discrete Maths: predicate logic"] },
  ],
};
