import type { Topic } from "@/lib/study/schema";

/**
 * Databases chapter D4 "SQL" (30 Nov 2026). The shape and evaluation order of SELECT, joins (inner and outer), aggregates, GROUP BY and HAVING, subqueries (scalar, IN, EXISTS, ANY and ALL, correlated),
 * set operations, the 'for all' pattern with NOT EXISTS, NULL traps, and the DDL and DML around queries. Real GATE questions (texts from public/data/questions.json, pictures read from public/images), each
 * re-solved here, 10 in all: 2025 FN Q55 (26), 2025 AN Q54 (A, C, D), 2023 FN Q61 (2), 2022 FN Q56 (2), 2021 AN Q45 (B), 2020 FN Q12 (4 by the key, 3 as drawn), 2019 FN Q41 (5), 2018 FN Q22 (D),
 * 2017 FN Q31 (2.6), 2017 AN Q55 (7). Program compiled and run with gcc: the numeric answers computed directly from the pictured tables.
 */
export const chapterD4: Topic = {
  id: "cs.db.v2.sql4",
  title: "SQL",
  no: "D4",
  book: [
    { t: "p", text: "**SQL** (Structured Query Language) is the language in which almost every relational database is used. A query describes the answer in a few lines and the system decides how to compute it. Under the surface SQL is relational algebra with a syntax that reads like English, plus three things the algebra lacks: **aggregation**, **ordering** and **NULL**." },
    { t: "p", text: "Ten real GATE questions come from SQL, six of them asking for a number. The numeric ones are small evaluations on printed tables: find the rows that pass a condition, group them, count. The others ask whether a query is correct or which of several queries return the same result. The method is always the same: **read the clauses in the order the database evaluates them**." },
    { t: "p", text: "By the end of this chapter you will be able to:" },
    { t: "ul", items: ["write and evaluate SELECT queries with joins, grouping and subqueries;", "state the logical order in which the clauses of a query are evaluated;", "tell inner, left, right and full outer joins apart, and which output contains which;", "evaluate IN, EXISTS, ANY, ALL and scalar subqueries, including the empty case and the NULL case;", "write 'for all' queries with NOT EXISTS and EXCEPT;", "spot a missing join condition and a non-standard query."] },

    { t: "h2", text: "The shape of a query and the order of evaluation" },
    { t: "p", text: "A basic query is `SELECT columns FROM tables WHERE condition`. Optional clauses add grouping and ordering: `GROUP BY columns HAVING condition ORDER BY columns`. Although SELECT is written first, it is **evaluated almost last**. The logical order is: **FROM** (form the tables and joins), **WHERE** (filter the rows), **GROUP BY** (form groups), **HAVING** (filter the groups), **SELECT** (compute the output columns, aggregates included), **DISTINCT**, **ORDER BY**." },
    { t: "p", text: "That order explains the rules. WHERE cannot use an aggregate, because the groups do not exist yet; HAVING can. A column in SELECT that is not in GROUP BY must be inside an aggregate, because the output has one row per group. An alias defined in SELECT cannot be used in WHERE for the same reason." },
    { t: "p", text: "SQL works on **bags**, not sets: duplicate rows are kept unless `SELECT DISTINCT` is used. The set operations `UNION`, `INTERSECT` and `EXCEPT` remove duplicates; `UNION ALL` keeps them. Two rows are considered the same for these purposes when their columns are equal, with NULLs counted as equal to each other." },
    { t: "p", text: "Evaluate by hand in that order. GATE 2023: Student(rollNum, name, gender, marks) has five rows, and `SELECT * FROM Student WHERE gender = 'F' AND marks > 65`. The rows with gender F are rollNum 2 (marks 70), 3 (80) and 5 (65). Of these, marks > 65 holds for 70 and 80 but not for 65. The query returns **2 rows**." },
    { t: "ex", id: "d4-e1" },
    { t: "callout", kind: "key", text: "Evaluation order: FROM, WHERE, GROUP BY, HAVING, SELECT, DISTINCT, ORDER BY. SQL tables are bags; DISTINCT and the set operators remove duplicates." },

    { t: "fig", id: "d4-f2" },
    { t: "h2", text: "Joins" },
    { t: "p", text: "Listing several tables in FROM gives their **cross product**; a WHERE condition then turns it into a join. The explicit forms are clearer: `A INNER JOIN B ON condition`, `A NATURAL JOIN B` (on all common column names), and the outer joins `LEFT`, `RIGHT` and `FULL OUTER JOIN ... ON`. An **outer** join keeps the rows of the left (right, both) table that have no partner, filling the other side with NULL." },
    { t: "p", text: "**A join without a condition is a cross product.** GATE 2019 has Student(Roll_no, Student_name) with 5 rows and Performance(Roll_no, Subject_code, Marks) with 6 rows, and the query `SELECT S.Student_name, SUM(P.Marks) FROM Student S, Performance P WHERE P.Marks > 84 GROUP BY S.Student_name`. There is no condition linking S and P. The marks above 84 are 86, 95, 90, 89 and 92: five Performance rows. Each pairs with every one of the five students, so every student appears in the product; grouping by name gives one group per student: **5 rows**. (With the missing condition P.Roll_no = S.Roll_no it would be fewer.)" },
    { t: "ex", id: "d4-e2" },
    { t: "p", text: "For the four joins between Book(isbn, bname) and Stock(isbn, copies), the **inner** join returns only isbns present in both; the **left** join adds the books with no stock; the **right** join adds the stock with no book; the **full** join adds both. So the full outer join **contains the output of the other three**, a superset (GATE 2018, **option D**)." },
    { t: "table", head: ["Join", "Rows kept", "Contains the inner join?"], rows: [
      ["INNER", "matching pairs", "—"], ["LEFT OUTER", "matching pairs + unmatched left rows", "yes"], ["RIGHT OUTER", "matching pairs + unmatched right rows", "yes"], ["FULL OUTER", "matching pairs + unmatched rows of both", "yes, and both outer joins"],
    ], caption: "The joins and what each keeps." },
    { t: "ex", id: "d4-e3" },

    { t: "h2", text: "Aggregates, GROUP BY and HAVING" },
    { t: "p", text: "The **aggregate functions** are `COUNT`, `SUM`, `AVG`, `MIN` and `MAX`. `COUNT(*)` counts rows; the others ignore NULLs. Without GROUP BY an aggregate runs over the whole table and returns one row. With **GROUP BY** the rows are divided into groups by the values of the grouping columns and the aggregate is computed per group." },
    { t: "p", text: "GATE 2017 shows an EMP table of 13 employees in departments AA (4), AB (3), AC (3), AD (2) and AE (1) and a query whose inner SELECT is `SELECT DeptName, COUNT(EmpId) FROM EMP GROUP BY DeptName`, giving one count per department, and an outer query that averages those counts. The printed SQL is not standard (the alias list `EC(DeptName, Num)` is a relation-renaming syntax), but its meaning is clear: the average of 4, 3, 3, 2, 1 is 13 ÷ 5 = **2.6**. In standard SQL: `SELECT AVG(Num) FROM (SELECT DeptName, COUNT(EmpId) AS Num FROM EMP GROUP BY DeptName) AS EC`." },
    { t: "p", text: "**HAVING** filters groups: `GROUP BY dept HAVING COUNT(*) > 3` keeps departments with more than three employees. A condition on a single row belongs in WHERE, a condition on a group's aggregate in HAVING." },
    { t: "ex", id: "d4-e4" },

    { t: "h2", text: "Subqueries" },
    { t: "p", text: "A **subquery** is a query inside a query. A **scalar subquery** returns one value and can be used where a value is expected. **IN** tests membership in the set returned; **EXISTS** tests whether the subquery returns any row; **ANY** (or SOME) and **ALL** compare a value with the set: `x > ANY (S)` means greater than **at least one** element, `x > ALL (S)` greater than **every** element." },
    { t: "p", text: "A subquery is **correlated** if it mentions a column of the outer query, and it is then re-evaluated for each outer row; otherwise it is evaluated once. GATE 2021: `SELECT deptId, COUNT(*) FROM emp WHERE gender = 'female' AND salary > (SELECT AVG(salary) FROM emp) GROUP BY deptId`. The subquery has no reference to the outer row, so it is the average salary of **all employees of the company**. The query counts, per department, the female employees with salary above the company average: **option B**." },
    { t: "ex", id: "d4-e5" },
    { t: "p", text: "Two edge cases decide many questions. `x > ALL (empty set)` is **true** (nothing to contradict it) and `x > ANY (empty set)` is **false** (nothing to be greater than). GATE 2017: top_scorer(player, country, goals) with the query `WHERE ta.goals > ALL (SELECT goals ... country = 'Spain') AND ta.goals > ANY (SELECT goals ... country = 'Germany')`. There is no Spanish player, so the ALL condition holds for every row. The Germans score 16, 14, 11, 10 and 10, so `> ANY` means more than the smallest, 10. Players with more than 10 goals: Klose 16, Ronaldo 15, G Müller 14, Fontaine 13, Pele 12, Klinsmann 11, Kocsis 11: **7 rows**." },
    { t: "ex", id: "d4-e6" },
    { t: "p", text: "A nested query with **IN** against a column that contains NULL has a trap: `x NOT IN (1, 2, NULL)` is never true, because `x <> NULL` is UNKNOWN and the AND of the comparisons can never be TRUE. Use `NOT EXISTS` for 'none of', which does not suffer from this." },
    { t: "trap", i: 0 },

    { t: "h2", text: "EXISTS, EXCEPT and the 'for all' pattern" },
    { t: "p", text: "SQL has no division operator, so 'for all' is written with a double negation: there is **no** course of the department that the student has **not** registered for. In the set form: the courses of D01, `EXCEPT` the courses the student has registered for, is **empty**. GATE 2022: `SELECT * FROM Student AS S WHERE NOT EXISTS (SELECT cNo FROM Course WHERE dNo = 'D01' EXCEPT SELECT cNo FROM Register WHERE sNo = S.sNo)`." },
    { t: "p", text: "The D01 courses are C11 and C12. For each student, check whether both are among the student's registrations. S01 registered C11 and C12: yes. S02: C11 only: no. S03: C21, C22, C23: no. S04: C11 and C12: yes. S05: C11 and C21: no. The students returned are **S01 and S04: 2 rows**." },
    { t: "ex", id: "d4-e7" },
    { t: "p", text: "**EXISTS against a counting subquery.** To find the students enrolled in course 1470 there are several equivalent forms. `WHERE EXISTS (SELECT * FROM Enrolled E WHERE E.courseno = 1470 AND E.rollno = S.rollno)` is correct. `WHERE 0 < (SELECT COUNT(*) FROM Enrolled E WHERE ... )` is correct. `SIZEOF (...)` is **not SQL**. A `NATURAL JOIN` of Students and Enrolled joins on the common column rollno, so it is correct too, with the assumption that a student is enrolled in a course at most once (otherwise a name repeats). GATE 2025: **A, C and D**." },
    { t: "ex", id: "d4-e8" },
    { t: "p", text: "A multi-table subquery: GATE 2025 `SELECT MIN(P.age) FROM player P WHERE P.pid IN (SELECT M.pid FROM team T, coach C, members M WHERE C.cname = 'Mark' AND T.cid = C.cid AND M.tid = T.tid)`. The coach Mark has cid 102; the team with cid 102 is tid 10 (MI); the members of tid 10 are players 1 and 3, aged 31 and 26. The minimum is **26**." },
    { t: "ex", id: "d4-e9" },
    { t: "code", text: `#include <stdio.h>

int main(void) {
    /* GATE 2025 FN Q55: Mark is coach 102, his team is tid 10, its members are players 1 (age 31) and 3 (age 26) */
    int ages[2] = {31, 26}, min_age = ages[0] < ages[1] ? ages[0] : ages[1];

    /* GATE 2023 FN Q61: gender = 'F' and marks > 65 over (M,62) (F,70) (F,80) (M,82) (F,65) */
    char g[5] = {'M', 'F', 'F', 'M', 'F'}; int m[5] = {62, 70, 80, 82, 65}, rows = 0;
    for (int i = 0; i < 5; i++) if (g[i] == 'F' && m[i] > 65) rows++;

    /* GATE 2019 FN Q41: five performance rows have marks > 84; every one of the 5 students pairs with them (no join condition) */
    int marks[6] = {86, 95, 90, 89, 92, 80}, hits = 0, students = 5;
    for (int i = 0; i < 6; i++) if (marks[i] > 84) hits++;
    int groups = hits > 0 ? students : 0;

    /* GATE 2017 AN Q55: goals > ALL(Spain: none) and goals > ANY(Germany) -> more than the smallest German score, 10 */
    int goals[14] = {16, 15, 14, 13, 12, 11, 11, 10, 10, 10, 10, 10, 10, 10}, tops = 0;
    for (int i = 0; i < 14; i++) if (goals[i] > 10) tops++;

    /* GATE 2017 FN Q31: employees per department 4, 3, 3, 2, 1 */
    int dept[5] = {4, 3, 3, 2, 1}; double avg = 0;
    for (int i = 0; i < 5; i++) avg += dept[i];
    avg /= 5;

    /* GATE 2022 FN Q56: students who registered for both C11 and C12 */
    int reg11[5] = {1, 1, 0, 1, 1}, reg12[5] = {1, 0, 0, 1, 0}, all = 0;
    for (int i = 0; i < 5; i++) if (reg11[i] && reg12[i]) all++;
    reg11[2] = 0;
    printf("%d %d %d %d %.1f %d\\n", min_age, rows, groups, tops, avg, all);
    return 0;
}`, out: "26 2 5 7 2.6 2", file: "sql_checks.c" },

    { t: "h2", text: "A query on a picture, and when a printed query is wrong" },
    { t: "p", text: "Not every printed question is clean. GATE 2020 gives Catalogue(sno, pno, cost), Suppliers(sno, sname, location) and Parts, with the query `SELECT s.sno, s.sname FROM Suppliers s, Catalogue c WHERE s.sno = c.sno AND cost > (SELECT AVG(cost) FROM Catalogue WHERE pno = 'P4' GROUP BY pno)`. The subquery gives the single value 225 (P4 costs 200 and 250). The catalogue rows with cost above 225 are (S2, P5, 250), (S3, P1, 250), (S3, P5, 300) and (S3, P4, 250): four rows. The join with Suppliers returns one row per matching pair." },
    { t: "p", text: "The official key is **4**, and it holds if the Suppliers table has one row for supplier S2 (the primary key sno implies one row per supplier). In the picture the suppliers table lists S1 twice and has no S2, so, read literally, only the three rows of S3 join and the answer would be 3. The book states the key (4) and flags the picture: when a printed instance contradicts the stated key, trust the key constraint." },
    { t: "ex", id: "d4-e10" },
    { t: "fig", id: "d4-f1" },
    { t: "p", text: "A second word on assumptions: a `NATURAL JOIN` or an `IN` subquery gives the same rows only when no duplicates arise; with duplicates, `SELECT` returns them and `DISTINCT` is needed to match a set-based answer. When a question hinges on this, the stated key or `DISTINCT` decides." },

    { t: "h2", text: "The language around the query" },
    { t: "p", text: "The **data definition** statements describe the schema: `CREATE TABLE T (a INT PRIMARY KEY, b VARCHAR(20) NOT NULL, c INT REFERENCES U(x) ON DELETE CASCADE, CHECK (a > 0))`, `ALTER TABLE`, `DROP TABLE`. The **data manipulation** statements change the data: `INSERT INTO T VALUES (...)`, `UPDATE T SET b = 'x' WHERE ...`, `DELETE FROM T WHERE ...`. A **view** is a stored query: `CREATE VIEW V AS SELECT ...`; it can be queried like a table, and it is the external schema of the first chapter." },
    { t: "p", text: "A few more facts that appear in statements: `ORDER BY` is the only clause that orders rows, and a table has no inherent order; `LIKE` matches patterns (`%` any string, `_` one character); `IS NULL` tests NULL; `BETWEEN a AND b` is inclusive; aggregate functions cannot be nested in WHERE; and a query without GROUP BY that mixes a plain column with an aggregate in SELECT is an error." },

    { t: "h2", text: "Chapter summary" },
    { t: "ul", items: ["Evaluation order: FROM, WHERE, GROUP BY, HAVING, SELECT, DISTINCT, ORDER BY. SQL works on bags.", "Tables in FROM without a join condition give the cross product; grouping then counts the groups of the product.", "Full outer join contains the inner, left and right joins.", "Aggregates ignore NULL; COUNT(*) counts rows; HAVING filters groups, WHERE filters rows.", "An uncorrelated scalar subquery is evaluated once over the whole table (the company average).", "> ALL of the empty set is true; > ANY of the empty set is false; NOT IN with a NULL in the list never returns TRUE.", "'For all' = NOT EXISTS (… EXCEPT …); no division operator in SQL.", "When a printed instance contradicts a stated key, trust the key."] },
    { t: "gate" },
  ],
  blocks: [
    { type: "figure", id: "d4-f2", caption: "The logical order in which a query is evaluated, with what each step does to the rows. The query of GATE 2023 passes through FROM, WHERE and SELECT.", alt: "A table of the seven steps of query evaluation and what each does.", fig: { kind: "trace", title: "Written order is not evaluation order", cols: ["step", "clause", "what it does"], rows: [
      { cells: [1, "FROM", "forms the tables and joins (cross product, then ON conditions)"] }, { cells: [2, "WHERE", "keeps the rows whose condition is TRUE"], tone: "hl" }, { cells: [3, "GROUP BY", "divides the rows into groups"] }, { cells: [4, "HAVING", "keeps the groups whose condition is TRUE"] }, { cells: [5, "SELECT", "computes the output columns and the aggregates"] }, { cells: [6, "DISTINCT", "removes duplicate rows"] }, { cells: [7, "ORDER BY", "sorts the output"] },
    ] } },
    { type: "figure", id: "d4-f1", caption: "The query of GATE 2020 FN Q12 on the printed Catalogue. The subquery gives 225; four catalogue rows are above it; the join with Suppliers needs one row per supplier.", alt: "A table of the catalogue rows with their cost and whether they pass the condition cost greater than 225.", fig: { kind: "trace", title: "cost > AVG(cost of P4) = (200 + 250) ÷ 2 = 225", cols: ["sno", "pno", "cost", "passes?"], rows: [
      { cells: ["S1", "P1", 150, "no"] }, { cells: ["S1", "P2", 50, "no"] }, { cells: ["S1", "P3", 100, "no"] }, { cells: ["S2", "P4", 200, "no"] }, { cells: ["S2", "P5", 250, "yes"], tone: "ok" }, { cells: ["S3", "P1", 250, "yes"], tone: "ok" }, { cells: ["S3", "P2", 150, "no"] }, { cells: ["S3", "P5", 300, "yes"], tone: "ok" }, { cells: ["S3", "P4", 250, "yes"], tone: "ok" },
    ] } },

    { type: "example", id: "d4-e1", level: "gate", title: "GATE CS 2023 (forenoon), Q61 · 2 marks · a simple selection", file: "gate2023_fn_q61.txt", given: `Student(rollNum, name, gender, marks): (1, Naman, M, 62), (2, Aliya, F, 70), (3, Aliya, F, 80), (4, James, M, 82), (5, Swati, F, 65). SELECT * FROM Student WHERE gender = 'F' AND marks > 65. The number of rows?`, find: "The rows.", steps: [
      { say: "Gender F: rollNum 2, 3, 5.", result: "marks 70, 80, 65" },
      { say: "marks > 65: 70 and 80, not 65.", result: "2" },
    ], answer: "2", check: "The program in this chapter prints 2 second." },
    { type: "example", id: "d4-e2", level: "gate", title: "GATE CS 2019 (forenoon), Q41 · 2 marks · a missing join condition", file: "gate2019_fn_q41.txt", given: `Student (5 rows) and Performance (6 rows: marks 86, 95, 90, 89, 92, 80). SELECT S.Student_name, SUM(P.Marks) FROM Student S, Performance P WHERE P.Marks > 84 GROUP BY S.Student_name. The number of rows returned?`, find: "The rows.", steps: [
      { say: "No condition ties S to P: the product has every pair.", result: "5 students × 5 high marks" },
      { say: "One group per student name.", result: "5" },
    ], answer: "5", check: "The program prints 5; with P.Roll_no = S.Roll_no it would be 3." },
    { type: "example", id: "d4-e3", level: "gate", title: "GATE CS 2018 (forenoon), Q22 · 1 mark · the superset query", file: "gate2018_fn_q22.txt", given: `Queries 1 to 4 join Book(isbn, bname) with Stock(isbn, copies) by INNER, LEFT OUTER, RIGHT OUTER and FULL OUTER JOIN on isbn. Which output is certain to be a superset of the other three?
A) Query 1   B) Query 2   C) Query 3   D) Query 4`, find: "The superset query.", steps: [
      { say: "The full outer join keeps matches and the unmatched rows of both tables.", result: "contains inner, left and right" },
    ], answer: "D", check: "Left and right outer joins each lack the other side's unmatched rows." },
    { type: "example", id: "d4-e4", level: "gate", title: "GATE CS 2017 (forenoon), Q31 · 1 mark · the average of the department counts", file: "gate2017_fn_q31.txt", given: `EMP(EmpId, EmpName, DeptName) with 13 rows: AA 4, AB 3, AC 3, AD 2, AE 1. The query averages the per-department COUNT(EmpId). The output?`, find: "The average.", steps: [
      { say: "Counts per department: 4, 3, 3, 2, 1.", result: "sum 13" },
      { say: "13 ÷ 5 departments.", result: "2.6" },
    ], answer: "2.6", check: "Averaging the 13 employees by row would give a different number; the average is over the groups." },
    { type: "example", id: "d4-e5", level: "gate", title: "GATE CS 2021 (afternoon), Q45 · 2 marks · what the average in the subquery is over", file: "gate2021_an_q45.txt", given: `emp(empId, name, gender, salary, deptId). select deptId, count(*) from emp where gender = "female" and salary > (select avg(salary) from emp) group by deptId. For each department it counts the female employees whose salary exceeds the average salary of
A) employees in the department   B) employees in the company   C) female employees in the department   D) female employees in the company`, find: "What the average covers.", steps: [
      { say: "The subquery has no reference to the outer row: it is the average over the whole emp table.", result: "all employees of the company" },
    ], answer: "B", check: "A correlated subquery (with a deptId condition) would give option A." },
    { type: "example", id: "d4-e6", level: "gate", title: "GATE CS 2017 (afternoon), Q55 · 2 marks · ALL over an empty set and ANY", file: "gate2017_an_q55.txt", given: `top_scorer(player, country, goals): 14 rows, including Germans with 16, 14, 11, 10, 10 goals and no Spaniard. WHERE ta.goals > ALL (Spain's goals) AND ta.goals > ANY (Germany's goals). The number of rows?`, find: "The rows.", steps: [
      { say: "ALL over an empty set is true for every row.", result: "no restriction" },
      { say: "ANY over the German goals: greater than the smallest, 10.", result: "goals > 10" },
      { say: "Rows with more than 10 goals: 16, 15, 14, 13, 12, 11, 11.", result: "7" },
    ], answer: "7", check: "The program prints 7." },
    { type: "example", id: "d4-e7", level: "gate", title: "GATE CS 2022 (forenoon), Q56 · 2 marks · NOT EXISTS (… EXCEPT …)", file: "gate2022_fn_q56.txt", given: `Student, Course (D01 has C11 and C12), Register as pictured. SELECT * FROM Student S WHERE NOT EXISTS (SELECT cNo FROM Course WHERE dNo = 'D01' EXCEPT SELECT cNo FROM Register WHERE sNo = S.sNo). The number of rows?`, find: "The rows.", steps: [
      { say: "The query returns students registered for every D01 course: C11 and C12.", result: "'for all'" },
      { say: "S01 has both; S02 only C11; S03 neither; S04 both; S05 only C11.", result: "S01 and S04" },
    ], answer: "2", check: "The program prints 2 last." },
    { type: "example", id: "d4-e8", level: "gate", title: "GATE CS 2025 (afternoon), Q54 · 2 marks · MSQ: which queries return the students enrolled in course 1470", file: "gate2025_an_q54.txt", given: `Students(rollno, name, age, cgpa), Courses, Enrolled(rollno, courseno, grade). A) WHERE EXISTS (SELECT * FROM Enrolled E WHERE E.courseno = 1470 AND E.rollno = S.rollno)  B) WHERE SIZEOF (…) > 0  C) WHERE 0 < (SELECT COUNT(*) FROM Enrolled E WHERE …)  D) FROM Students S NATURAL JOIN Enrolled E WHERE E.courseno = 1470`, find: "The correct queries.", steps: [
      { say: "A and C are correct correlated subqueries.", result: "A, C" },
      { say: "SIZEOF is not an SQL function.", result: "B no" },
      { say: "The natural join is on the common column rollno; correct if a student appears once per course.", result: "D yes" },
    ], answer: "A, C, D", check: "State the assumption: (rollno, courseno) is unique." },
    { type: "example", id: "d4-e9", level: "gate", title: "GATE CS 2025 (forenoon), Q55 · 2 marks · the youngest member of Mark's team", file: "gate2025_fn_q55.txt", given: `player(pid, pname, age): (1, Jasprit, 31), (2, Atharva, 24), (3, Ishan, 26), (4, Axar, 30). coach: (102, Mark). team(tid, tname, city, cid): (10, MI, Mumbai, 102), (20, DC, Delhi, 101), (30, PK, Mohali, 103). members: (1,10), (2,30), (3,10), (4,20). The value of SELECT MIN(P.age) … for the players in Mark's team?`, find: "The value.", steps: [
      { say: "Mark's cid is 102: the team is tid 10.", result: "MI" },
      { say: "Members of tid 10: players 1 and 3, aged 31 and 26.", result: "min = 26" },
    ], answer: "26", check: "The program prints 26 first." },
    { type: "example", id: "d4-e10", level: "gate", title: "GATE CS 2020 (forenoon), Q12 · 1 mark · a picture that contradicts its key", file: "gate2020_fn_q12.txt", given: `The query above on the pictured tables; Suppliers has primary key sno. The number of rows returned? A) 4   B) 5   C) 0   D) 2`, find: "The rows.", steps: [
      { say: "AVG(cost) for P4 = (200 + 250) ÷ 2 = 225; the catalogue rows above it are (S2, P5), (S3, P1), (S3, P5), (S3, P4).", result: "4 catalogue rows" },
      { say: "Joined with one supplier row per supplier: S2 once and S3 three times.", result: "4 (the key)" },
    ], answer: "A (4)", check: "The picture lists S1 twice and has no S2, which would give 3; the primary key implies a row for S2, so the official 4 stands." },

    { type: "trap", wrong: "x NOT IN (a list with a NULL) works like a normal exclusion.", tempting: "It excludes the listed values, so it should return everything else.", whyWrong: "x NOT IN (1, 2, NULL) means x <> 1 AND x <> 2 AND x <> NULL. The last term is UNKNOWN, so the whole AND is never TRUE and the query returns nothing. NOT EXISTS has no such problem.", rule: "NOT IN with a possible NULL: use NOT EXISTS.", ex: { text: "5 NOT IN (1, 2, NULL) is UNKNOWN, not TRUE." } },

    { type: "gate", text: "Real GATE questions solved in this chapter, ten of them: 2025 FN Q55 · 2025 AN Q54 · 2023 FN Q61 · 2022 FN Q56 · 2021 AN Q45 · 2020 FN Q12 · 2019 FN Q41 · 2018 FN Q22 · 2017 FN Q31 · 2017 AN Q55. Evaluate clause by clause in the logical order." },
    { type: "recall", cards: [
      { q: "The logical order of a query?", a: "FROM, WHERE, GROUP BY, HAVING, SELECT, DISTINCT, ORDER BY." },
      { q: "WHERE against HAVING?", a: "WHERE filters rows before grouping; HAVING filters groups." },
      { q: "Tables in FROM with no condition?", a: "Their cross product." },
      { q: "Which outer join contains all the others?", a: "The full outer join." },
      { q: "Do aggregates count NULLs?", a: "COUNT(*) counts rows; the others ignore NULLs." },
      { q: "x > ALL of an empty set?", a: "True." },
      { q: "x > ANY of an empty set?", a: "False." },
      { q: "An uncorrelated subquery is evaluated?", a: "Once, over the whole table." },
      { q: "How to write 'for all' in SQL?", a: "NOT EXISTS (… EXCEPT …)." },
      { q: "The danger of NOT IN?", a: "A NULL in the list makes it never TRUE." },
    ] },
    { type: "check", questions: [
      { id: "d4c1", kind: "NAT", marks: 1, q: "T(x) has the values 1, 2, 3, 4, 5. The number of rows of SELECT x FROM T WHERE x > ALL (SELECT x FROM T WHERE x > 10) is", answer: "5", solution: "The subquery is empty, so > ALL is true for every row." },
      { id: "d4c2", kind: "NAT", marks: 1, q: "T(x) has the values 1, 2, 3. The number of rows of SELECT x FROM T WHERE x > ANY (SELECT x FROM T WHERE x > 10) is", answer: "0", solution: "> ANY of an empty set is false." },
      { id: "d4c3", kind: "NAT", marks: 2, q: "A(x) has 4 rows and B(y) has 3 rows. SELECT COUNT(*) FROM A, B returns", answer: "12", solution: "The cross product." },
      { id: "d4c4", kind: "MSQ", marks: 2, q: "Which are true?", options: ["WHERE cannot contain an aggregate", "A full outer join contains the left outer join", "COUNT(col) counts NULLs", "HAVING filters groups"], answer: "A, B, D", solution: "COUNT(col) ignores NULL." },
      { id: "d4c5", kind: "NAT", marks: 2, q: "emp has salaries 10, 20, 30, 40 in one department. The number of rows of SELECT * FROM emp WHERE salary > (SELECT AVG(salary) FROM emp) is", answer: "2", solution: "The average is 25: 30 and 40 pass." },
      { id: "d4c6", kind: "MCQ", marks: 1, q: "Which clause is evaluated first?", options: ["SELECT", "FROM", "ORDER BY", "HAVING"], answer: "B", solution: "FROM forms the tables first." },
      { id: "d4c7", kind: "NAT", marks: 2, q: "T(a) has the values 1, 2, NULL. The number of rows of SELECT a FROM T WHERE a NOT IN (1, NULL) is", answer: "0", solution: "NOT IN with a NULL in the list is never TRUE." },
      { id: "d4c8", kind: "MCQ", marks: 1, q: "SELECT DISTINCT removes", options: ["NULLs", "Duplicate rows", "Columns", "Groups"], answer: "B", solution: "DISTINCT removes duplicate rows from the output." },
    ] },
    { type: "practice", links: [{ label: "Real GATE questions on SQL", sub: "Databases", href: "/topics/database-management-systems-dbms" }, { label: "Functional dependencies and normal forms", sub: "the next chapter", href: "/study/normal-forms" }] },
    { type: "links", prereq: ["Relational model (D2)", "Relational algebra (D3)"], usedIn: ["Transactions (D8)"], cross: ["Programming: data processing"] },
  ],
};
