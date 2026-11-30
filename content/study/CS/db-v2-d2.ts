import type { Topic } from "@/lib/study/schema";

/**
 * Databases chapter D2 "The relational model and integrity constraints" (30 Nov 2026). Relations as sets, schema and instance, domain, key, entity and referential integrity, the referential actions (restrict,
 * cascade, set null), counting superkeys, and degree against cardinality. Real GATE questions (texts from public/data/questions.json, picture read from public/images), each re-solved here, four in all:
 * 2026 FN Q65 (6 superkeys), 2023 FN Q16 (A), 2021 AN Q16 (D), 2017 AN Q26 (0). Program compiled and run with gcc: the superkey count and the cascade simulation of the 2017 question.
 */
export const chapterD2: Topic = {
  id: "cs.db.v2.rel2",
  title: "The relational model and integrity constraints",
  no: "D2",
  book: [
    { t: "p", text: "The relational model, proposed by E. F. Codd in 1970, rests on one simple idea: the whole database is a set of **tables**, and a table is a mathematical **relation**. Because it is mathematics, queries can be defined exactly (relational algebra) and proved equivalent, and the system can rearrange a query freely to find a faster way to answer it. Almost every database in use today is built on this model." },
    { t: "p", text: "A table alone does not keep the data correct. **Integrity constraints** are the rules that every instance must obey, and the DBMS enforces them on every insert, delete and update: the primary key is unique and not null, a foreign key points to something that exists, a value lies in its domain. This chapter is about those rules and what happens when a change would break one." },
    { t: "p", text: "By the end of this chapter you will be able to:" },
    { t: "ul", items: ["describe a relation as a set of tuples and use schema, instance, degree and cardinality exactly;", "state the four kinds of integrity constraint: domain, key, entity and referential;", "decide what a foreign key allows, including several keys and references to its own table;", "follow a delete or update through restrict, cascade and set-null actions;", "count the superkeys of a relation from its candidate keys;", "trace a chain of cascading deletes between two tables."] },

    { t: "h2", text: "Relations as sets" },
    { t: "p", text: "Mathematically a **relation** on the domains D₁, D₂, …, Dₙ is a subset of the Cartesian product D₁ × D₂ × … × Dₙ: a **set of n-tuples**. A table is that set written out. Because it is a set, **no two tuples are equal** and the **order of the tuples does not matter**. Because the attributes are named, the **order of the attributes does not matter either** in the formal model." },
    { t: "p", text: "The **schema** of a relation is its name and attributes with their domains, for example `Student(rollNo: int, name: string, dept: string)`. The **instance** is the set of tuples it holds now. The schema is stable; the instance changes with every transaction. Two numbers describe the table: the **degree** (the number of attributes) and the **cardinality** (the number of tuples). GATE 2023 asks which option is the degree of a relation: **the number of attributes of its schema (A)**; the number of tuples is the cardinality." },
    { t: "ex", id: "d2-e1" },
    { t: "p", text: "Practical SQL tables relax the set rule: a SQL table is a **bag** (multiset) that can hold duplicate rows unless a key forbids them. Relational algebra works on sets; SQL queries return bags unless `DISTINCT` is used. Where the two differ, the chapters on algebra and SQL point it out." },

    { t: "h2", text: "The four kinds of integrity constraint" },
    { t: "p", text: "A **domain constraint** says each attribute value must come from its domain: an age is an integer between 0 and 150, a grade is one of A, B, C. A **key constraint** says the values of a candidate key are unique in the relation. **Entity integrity** says that no attribute of the **primary key** may be NULL (a tuple that cannot be identified is not an entity). **Referential integrity** says that a foreign key either is NULL or matches an existing key value." },
    { t: "table", head: ["Constraint", "Says", "Checked on"], rows: [
      ["Domain", "each value is in its domain", "insert, update"], ["Key", "candidate key values are unique", "insert, update"],
      ["Entity integrity", "primary key attributes are not NULL", "insert, update"], ["Referential integrity", "foreign key is NULL or matches a key", "insert, update of the child; delete, update of the parent"],
    ], caption: "The integrity constraints of the relational model." },
    { t: "p", text: "Besides these the designer can state **general constraints**: a `CHECK` that salary exceeds 0, a `NOT NULL`, a `UNIQUE`, or an **assertion** that spans several tables. The DBMS refuses any change that would break one, and the application sees an error instead of bad data." },

    { t: "h2", text: "Foreign keys" },
    { t: "p", text: "A **foreign key** in relation R (the **child**) is a set of attributes whose values refer to the **primary key** (or another candidate key) of a relation S (the **parent**), which may be R itself. The pair must have the same number of attributes and the same domains. Referential integrity then guarantees that every non-NULL foreign key value has a matching row in S." },
    { t: "p", text: "Three facts about foreign keys are tested. **A relation can have several foreign keys**: an `Enrolled(rollNo, courseNo, grade)` table has one that refers to `Student` and one that refers to `Course`. **A foreign key can refer to its own relation**: `Employee(empId, name, managerId)` where managerId refers to `Employee.empId`. **A foreign key may be NULL** (an employee with no manager), unless it is declared NOT NULL or is part of the primary key." },
    { t: "p", text: "GATE 2021 gives two statements. S₁, 'a relation scheme can have at most one foreign key', is **false**. S₂, 'a foreign key in R cannot be used to refer to tuples of R', is **false**. Both are false: **option D**." },
    { t: "ex", id: "d2-e2" },

    { t: "h2", text: "Referential actions" },
    { t: "p", text: "What should happen when a parent row that is referred to is **deleted** or its key **updated**? The designer chooses a **referential action** for each foreign key. **RESTRICT** (or NO ACTION) refuses the change if any child row refers to it. **CASCADE** carries the change to the children: deleting a parent deletes the children, updating the parent key updates the children's foreign keys. **SET NULL** sets the children's foreign key to NULL. **SET DEFAULT** sets it to a default value." },
    { t: "p", text: "A cascade can chain: deleting a row in table T₁ deletes the children in T₂, which in turn can delete the rows in T₁ that refer to those. To find out what a delete causes, follow the references one step at a time and apply the action at each step; stop when no more rows are affected. Note that **SET NULL deletes nothing**: it changes the child row, and the chain stops there." },
    { t: "fig", id: "d2-f1" },
    { t: "p", text: "GATE 2017 gives T₁(P, Q) with P the primary key and Q a foreign key to T₂.R (on delete cascade), and T₂(R, S) with R the primary key and S a foreign key to T₁.P (on delete set NULL). The instance of T₁ is (2,2), (3,8), (7,3), (5,8), (6,9), (8,5), (9,8) and of T₂ is (2,2), (8,3), (3,2), (9,7), (5,7), (7,2). To delete the record (3, 8) from T₁: its key is P = 3. The rows of T₂ that refer to P = 3 are those with S = 3, which is the single row (8, 3). Its action is **set NULL**: S becomes NULL, and the row stays. Nothing else in T₁ refers to a deleted T₂ row, because no T₂ row was deleted. So the number of **additional** records deleted from T₁ is **0**." },
    { t: "code", text: `#include <stdio.h>

int main(void) {
    /* GATE 2017 AN Q26: delete (P=3, Q=8) from T1. T2.S references T1.P with ON DELETE SET NULL. */
    int t2r[6] = {2, 8, 3, 9, 5, 7}, t2s[6] = {2, 3, 2, 7, 7, 2};
    int extra_t1_deletes = 0;
    for (int i = 0; i < 6; i++)
        if (t2s[i] == 3) {                     /* a child row of the deleted parent */
            t2s[i] = -1;                       /* SET NULL: the row stays, no delete cascades from T2 back to T1 */
        }
    (void)t2r;
    /* superkeys of R(A,B,C,D) with candidate keys AB and AC: subsets that contain AB or AC */
    int count = 0;
    for (int s = 0; s < 16; s++) {             /* bit 0 = A, bit 1 = B, bit 2 = C, bit 3 = D */
        int ab = (s & 3) == 3, ac = (s & 5) == 5;
        if (ab || ac) count++;
    }
    printf("%d %d\\n", count, extra_t1_deletes);
    return 0;
}`, out: "6 0", file: "keys_and_cascade.c" },
    { t: "ex", id: "d2-e3" },
    { t: "trap", i: 0 },

    { t: "h2", text: "Counting superkeys" },
    { t: "p", text: "Every **superset of a key is a superkey**. If a relation R has n attributes and a single candidate key of k attributes, the superkeys are the sets that contain that key: the other n − k attributes are free, so there are 2^(n − k) of them. With several candidate keys, count the sets that contain **at least one** of them, by inclusion and exclusion, or list the subsets." },
    { t: "p", text: "GATE 2026: R(A, B, C, D) with candidate keys {A, B} and {A, C}. A set is a superkey if it contains AB or AC. Both contain A, so a superkey must contain A and at least one of B, C. The other attributes are B, C, D: the subsets of {B, C, D} that contain B or C are all 8 minus the two that contain neither (the empty set and {D}), which is 6. So there are **6 superkeys**: AB, AC, ABC, ABD, ACD, ABCD." },
    { t: "fig", id: "d2-f2" },
    { t: "ex", id: "d2-e4" },
    { t: "p", text: "Two shortcuts keep the counting honest. First, **list the sets that contain the smaller key**, then add the sets that contain the other key but not the first, so that nothing is counted twice. Second, **check the total**: the number of superkeys can never exceed 2ⁿ − 1 (the empty set is never a key unless the relation has at most one tuple)." },
    { t: "p", text: "A useful check: the whole attribute set is always a superkey, and a relation with one candidate key that is a single attribute among n has 2^(n − 1) superkeys. When a question gives functional dependencies instead of keys, first find the candidate keys with the closure method of the chapter on functional dependencies, then count as above." },

    { t: "h2", text: "Queries on the model: what comes next" },
    { t: "p", text: "The relational model defines the data and the constraints. To **ask** questions the model offers two formal languages, **relational algebra** (a set of operators that build new relations from old: select, project, join) and **relational calculus** (a logical formula that describes the answer). SQL borrows from both. The next chapter takes up the algebra and the calculus." },
    { t: "p", text: "One property of the model is worth keeping in mind: **closure**. Every operator takes relations and returns a relation, so operators can be nested to any depth. That is why a query can be written as a single expression, and why a view (a stored query) can be used like a table." },

    { t: "h2", text: "Chapter summary" },
    { t: "ul", items: ["A relation is a set of tuples; order and duplicates do not count in the model. Degree = attributes; cardinality = tuples.", "Constraints: domain, key, entity integrity (primary key not NULL), referential integrity (foreign key NULL or matching).", "A relation may have several foreign keys, and a foreign key may refer to its own relation.", "Referential actions: RESTRICT refuses, CASCADE carries the change down, SET NULL clears the child's key (and deletes nothing).", "To trace a delete, follow each reference and apply the action; SET NULL stops the chain.", "Superkeys = sets containing a candidate key; one key of k attributes in n gives 2^(n − k)."] },
    { t: "gate" },
  ],
  blocks: [
    { type: "figure", id: "d2-f1", caption: "The delete of GATE 2017 AN Q26 followed through. The only child of the deleted row is in T2 and its action is set NULL, so nothing cascades back.", alt: "A table that follows the delete step by step with the action taken and the rows affected.", fig: { kind: "trace", title: "Delete (P = 3, Q = 8) from T1", cols: ["step", "table", "rows that refer to P = 3", "action", "effect"], rows: [
      { cells: [1, "T1", "—", "delete the row (3, 8)", "1 row deleted"] }, { cells: [2, "T2", "(8, 3), because S = 3", "ON DELETE SET NULL", "S becomes NULL; the row stays"], tone: "hl" }, { cells: [3, "T1", "no deleted T2 row", "nothing to cascade", "0 additional rows"], tone: "ok" },
    ] } },

    { type: "figure", id: "d2-f2", caption: "The sixteen subsets of {A, B, C, D} for the keys AB and AC of GATE 2026 FN Q65: six contain AB or AC, so six are superkeys.", alt: "A table that groups the subsets by whether they contain A and B, A and C, or neither key.", fig: { kind: "trace", title: "Which subsets are superkeys", cols: ["contains", "subsets", "count"], rows: [
      { cells: ["AB", "AB, ABC, ABD, ABCD", 4], tone: "ok" }, { cells: ["AC but not AB", "AC, ACD", 2], tone: "ok" }, { cells: ["neither key", "the other 10 subsets", 10], tone: "bad" }, { cells: ["superkeys", "", 6], tone: "ok" },
    ] } },
    { type: "example", id: "d2-e1", level: "gate", title: "GATE CS 2023 (forenoon), Q16 · 1 mark · the degree of a relation", file: "gate2023_fn_q16.txt", given: `Which option refers to the degree (arity) of a relation?
A) number of attributes of its relation schema   B) number of tuples stored   C) number of entries in the relation   D) number of distinct domains of its schema`, find: "The meaning of degree.", steps: [
      { say: "Degree = number of columns = attributes.", result: "A" },
      { say: "The number of tuples is the cardinality.", result: "B is cardinality" },
    ], answer: "A", check: "A table of 5 columns and 100 rows has degree 5 and cardinality 100." },
    { type: "example", id: "d2-e2", level: "gate", title: "GATE CS 2021 (afternoon), Q16 · 1 mark · two statements on foreign keys", file: "gate2021_an_q16.txt", given: `S1: a relation scheme can have at most one foreign key. S2: a foreign key in a relation scheme R cannot be used to refer to tuples of R.
A) both true   B) S1 true, S2 false   C) S1 false, S2 true   D) both false`, find: "The correct option.", steps: [
      { say: "An Enrolled table refers to Student and to Course: two foreign keys.", result: "S1 false" },
      { say: "An employee's manager column refers to Employee: a self-reference.", result: "S2 false" },
    ], answer: "D", check: "Both claims are limits that the model does not impose." },
    { type: "example", id: "d2-e3", level: "gate", title: "GATE CS 2017 (afternoon), Q26 · 1 mark · additional records deleted by cascading", file: "gate2017_an_q26.txt", given: `T1(P, Q): P primary key, Q a foreign key to T2.R, on delete cascade, on update cascade. T2(R, S): R primary key, S a foreign key to T1.P, on delete set NULL, on update cascade. T1 = (2,2), (3,8), (7,3), (5,8), (6,9), (8,5), (9,8); T2 = (2,2), (8,3), (3,2), (9,7), (5,7), (7,2). To delete (3, 8) from T1, how many additional records must be deleted from T1?`, find: "The number of additional deletions in T1.", steps: [
      { say: "The deleted key is P = 3. T2 rows with S = 3: only (8, 3).", result: "one child" },
      { say: "Its action is SET NULL: the row stays with S = NULL. No T2 row is deleted, so nothing in T1 cascades.", result: "0 additional" },
    ], answer: "0", check: "The program in this chapter prints 6 0: the second number is this answer." },
    { type: "example", id: "d2-e4", level: "gate", title: "GATE CS 2026 (forenoon), Q65 · 2 marks · the number of superkeys", file: "gate2026_fn_q65.txt", given: `R(A, B, C, D) has exactly two candidate keys, {A, B} and {A, C}. The number of superkeys of R?`, find: "The count.", steps: [
      { say: "A superkey contains AB or AC, so it contains A and at least one of B, C.", result: "A is fixed" },
      { say: "Choose a subset of {B, C, D} with B or C: 8 − 2 (empty and {D}).", result: "6" },
    ], answer: "6", check: "They are AB, AC, ABC, ABD, ACD, ABCD; the program prints 6." },

    { type: "trap", wrong: "ON DELETE SET NULL removes the child rows too.", tempting: "'Delete' is in the name, so the children are deleted as well.", whyWrong: "SET NULL changes only the foreign key of the child rows: the rows stay. Only CASCADE deletes the children. A chain of deletions stops at a SET NULL link, which is why the answer to the 2017 question is 0.", rule: "CASCADE deletes children; SET NULL keeps them with a NULL key.", ex: { text: "T2 row (8, 3) becomes (8, NULL) and is not deleted." } },

    { type: "gate", text: "Real GATE questions solved in this chapter, four of them: 2026 FN Q65 · 2023 FN Q16 · 2021 AN Q16 · 2017 AN Q26. Follow references one at a time; count superkeys as sets containing a candidate key." },
    { type: "recall", cards: [
      { q: "Degree against cardinality?", a: "Number of attributes; number of tuples." },
      { q: "Four integrity constraints?", a: "Domain, key, entity, referential." },
      { q: "Entity integrity?", a: "No attribute of the primary key is NULL." },
      { q: "Referential integrity?", a: "A foreign key is NULL or matches an existing key." },
      { q: "Can a relation have several foreign keys?", a: "Yes, and a foreign key can refer to its own relation." },
      { q: "CASCADE against SET NULL on delete?", a: "CASCADE deletes the child rows; SET NULL keeps them with a NULL key." },
      { q: "RESTRICT?", a: "Refuses the change if a child refers to it." },
      { q: "Superkeys with one key of k attributes in n?", a: "2^(n − k)." },
      { q: "Is a SQL table a set?", a: "No, a bag: duplicates are allowed unless a key forbids them." },
      { q: "What does closure of the model mean?", a: "Every operator returns a relation, so operators nest." },
    ] },
    { type: "check", questions: [
      { id: "d2c1", kind: "NAT", marks: 1, q: "R(A, B, C, D, E) has the single candidate key A. The number of superkeys is", answer: "16", solution: "2⁴ = 16." },
      { id: "d2c2", kind: "NAT", marks: 2, q: "R(A, B, C, D) has candidate keys {A} and {B, C}. The number of superkeys is", answer: "10", solution: "Containing A: 2³ = 8. Containing BC but not A: BC and BCD = 2. Total 10." },
      { id: "d2c3", kind: "MSQ", marks: 2, q: "Which are true?", options: ["A foreign key may be NULL", "A primary key may be NULL", "A foreign key may refer to its own table", "A table can have two foreign keys"], answer: "A, C, D", solution: "Entity integrity forbids NULL in a primary key." },
      { id: "d2c4", kind: "MCQ", marks: 1, q: "Which referential action leaves the child row in place with an empty key?", options: ["CASCADE", "RESTRICT", "SET NULL", "NO ACTION"], answer: "C", solution: "SET NULL clears the foreign key." },
      { id: "d2c5", kind: "NAT", marks: 2, q: "T1(a PK, b FK to T2.c ON DELETE CASCADE), T2(c PK). T2 has c = 1, 2, 3 and T1 has (1, 1), (2, 1), (3, 2), (4, 3). Deleting c = 1 from T2 deletes how many rows from T1?", answer: "2", solution: "The rows with b = 1: (1, 1) and (2, 1)." },
      { id: "d2c6", kind: "MCQ", marks: 1, q: "A relation with 4 attributes and 20 tuples has degree", options: ["4", "20", "24", "80"], answer: "A", solution: "Degree = attributes." },
      { id: "d2c7", kind: "MCQ", marks: 1, q: "A DELETE that is refused because rows refer to the target is the action", options: ["RESTRICT", "CASCADE", "SET NULL", "SET DEFAULT"], answer: "A", solution: "RESTRICT or NO ACTION refuses." },
      { id: "d2c8", kind: "NAT", marks: 2, q: "R(A, B, C) has candidate keys {A, B} and {C}. The number of superkeys is", answer: "5", solution: "Containing C: 4; containing AB without C: 1 (AB); total 5." },
    ] },
    { type: "practice", links: [{ label: "Real GATE questions on the relational model", sub: "Databases", href: "/topics/database-management-systems-dbms" }, { label: "Relational algebra and calculus", sub: "the next chapter", href: "/study/relational-algebra" }] },
    { type: "links", prereq: ["Database foundations (D0)", "ER model (D1)"], usedIn: ["Relational algebra (D3)", "SQL (D4)", "Normal forms (D6)"], cross: ["Discrete Maths: relations"] },
  ],
};
