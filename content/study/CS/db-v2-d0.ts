import type { Topic } from "@/lib/study/schema";

/**
 * Databases chapter D0 "Database foundations: why a DBMS, the three schemas, keys and NULL" (30 Nov 2026). What a database system gives that files do not, the three-schema architecture and data independence,
 * the vocabulary of the relational model, keys, and three-valued logic with NULL. Real GATE question (text from public/data/questions.json), re-solved here: 2026 AN Q15 (schemas against their contents: C).
 * Program compiled and run with gcc: the three-valued truth tables that SQL uses.
 */
export const chapterD0: Topic = {
  id: "cs.db.v2.found0",
  title: "Database foundations: why a DBMS, the three schemas, keys and NULL",
  no: "D0",
  book: [
    { t: "p", text: "A company keeps its customers, orders and payments somewhere. The first idea is to keep them in files, one program writing each file. It works until two programs need the same data, or two users change the same record at the same moment, or a crash leaves a file half written. A **database management system** (DBMS) is the software that solves these problems once, for every application: it stores the data, answers questions about it, keeps it consistent, and recovers it after failure." },
    { t: "p", text: "This first chapter gives the vocabulary that the rest of the book uses: what a DBMS provides, how its design is layered into three levels of description, what a relation, a tuple and a key are, and how a missing value, the **NULL**, changes the logic of every query. One real GATE question tests the layers directly; the rest of the chapter is the ground on which the next ten chapters stand." },
    { t: "p", text: "By the end of this chapter you will be able to:" },
    { t: "ul", items: ["say what a DBMS gives that a collection of files does not;", "name the three schemas of the three-level architecture and what each contains;", "explain physical and logical data independence;", "use the words relation, attribute, tuple, domain, degree and cardinality correctly;", "tell superkey, candidate key, primary key and foreign key apart;", "evaluate a condition with NULL in three-valued logic."] },

    { t: "h2", text: "Why a database system" },
    { t: "p", text: "Keeping data in ordinary files has well-known troubles. The same fact is stored in several files, and the copies drift apart (**redundancy and inconsistency**). Every program must know how each file is laid out, so changing the layout breaks the programs (**no data independence**). Two users updating together can overwrite each other (**concurrency anomalies**). A crash in the middle of a transfer between two accounts can leave one debited and the other not (**atomicity**). And there is no central place to say who may see what (**security**)." },
    { t: "p", text: "A DBMS removes these troubles. It offers a **data model** to describe the data, a **query language** to ask questions in a few lines without saying how the answer is found, **integrity constraints** that the system enforces, **transactions** that make a group of changes all-or-nothing, **concurrency control** for simultaneous users, **recovery** from crashes, and **access control**. The relational model, built on tables, is the one the GATE syllabus asks about." },
    { t: "p", text: "The people around a database have different roles. The **database administrator** designs the physical storage, grants access and tunes performance. The **application programmer** writes programs that send queries. The **end user** uses those programs. The DBMS itself has a **query processor** (parses a query and chooses a plan), a **storage manager** (files, buffers, indexes) and a **transaction manager** (locks, logs, recovery)." },
    { t: "callout", kind: "key", text: "A DBMS gives: a data model, a declarative query language, integrity constraints, transactions (ACID), concurrency control, recovery and security, so programs need not." },

    { t: "h2", text: "The three-schema architecture and data independence" },
    { t: "p", text: "A database is described at three levels, so that a change at one level does not disturb the others. The **physical schema** (internal schema) says how the data is stored: the file organisation, the **indexes**, the block layout, the record formats. The **logical schema** (conceptual schema) says what the data is: the **relations**, their attributes and their constraints, for the whole database. The **external schemas** (views) say what each group of users sees: a **view** is a virtual table defined by a query, showing only some columns or rows." },
    { t: "p", text: "This is what GATE 2026 asks as a matching question. The logical schema is made of the **relations** (N), the physical schema of the **file organisation and indexes** (M), and the external schema of the **views** (L). The correct matching is I with N, II with M and III with L, **option C**." },
    { t: "ex", id: "d0-e1" },
    { t: "fig", id: "d0-f1" },
    { t: "p", text: "The layers buy **data independence**. **Physical data independence** is the ability to change the physical schema, for example to add an index or reorganise the file, without changing the logical schema or the programs: queries give the same answers, only faster. **Logical data independence** is the ability to change the logical schema, for example to add a column or split a table, without changing the external schemas, which a view can be redefined to hide. Physical independence is the easier to achieve and the one in common use." },
    { t: "p", text: "Two more words from this level: the **schema** is the description of the database (its tables and constraints) and changes rarely; the **instance** is the data in it at one moment and changes constantly. A **data definition language** (DDL: `CREATE TABLE`, `ALTER`) describes the schema; a **data manipulation language** (DML: `SELECT`, `INSERT`, `UPDATE`, `DELETE`) works on the instance." },

    { t: "h2", text: "The relational model: the vocabulary" },
    { t: "p", text: "In the **relational model** the data is a set of **relations**. A relation is drawn as a table. Its columns are **attributes**, each with a **domain** (the set of allowed values: integers, strings of up to 20 characters). Its rows are **tuples**. A relation is a **set** of tuples: no two tuples are equal, and the order of the rows (and of the columns) does not matter. A relation **schema** lists the name and the attributes, `Student(rollNo, name, dept)`; a relation **instance** is the set of tuples at a given time." },
    { t: "p", text: "Two numbers describe a relation. Its **degree** (arity) is the **number of attributes**. Its **cardinality** is the **number of tuples**. GATE 2023 asks which option is the degree: the number of attributes of its schema. A table with 5 columns and 100 rows has degree 5 and cardinality 100." },
    { t: "p", text: "A value in a tuple is **atomic**: a single indivisible value, not a list. That rule is the **first normal form**, studied in the chapter on normal forms; it is why a student's several phone numbers are placed in a second relation instead of in one cell." },

    { t: "h2", text: "Keys" },
    { t: "p", text: "A **superkey** is a set of attributes whose values are different in every tuple, so it identifies a tuple uniquely. A **candidate key** is a **minimal** superkey: no attribute can be removed from it without losing uniqueness. The **primary key** is the candidate key that the designer picks; its attributes may not be NULL. Any other candidate key is an **alternate key**. An attribute that is part of some candidate key is a **prime attribute**; the others are **non-prime**." },
    { t: "p", text: "A **foreign key** is a set of attributes in one relation that refers to the primary key (or a candidate key) of another relation, or of the same relation. It enforces **referential integrity**: every value in the foreign key must either be NULL or match an existing key value in the referenced relation. A relation can have **several** foreign keys, and a foreign key can refer to its **own** relation (an employee's manager is an employee). Both of those are the true statements that GATE 2021 tests in the chapter on the relational model." },
    { t: "p", text: "How many superkeys does a relation have? Every superset of a candidate key is a superkey. For a relation with n attributes and one candidate key of k attributes the count is 2^(n − k); with several candidate keys count the sets that contain at least one of them, by inclusion and exclusion. The chapter on functional dependencies does this carefully." },

    { t: "h2", text: "NULL and three-valued logic" },
    { t: "p", text: "A tuple may have no value for an attribute: the value is unknown, or does not apply. The database stores a special marker, **NULL**. NULL is **not** zero and not the empty string; it means 'no value'. Any comparison with NULL is neither true nor false but **unknown**: `NULL = NULL` is unknown, and so is `NULL <> 5`. So SQL's logic has **three values**, TRUE, FALSE and UNKNOWN." },
    { t: "p", text: "The rules extend AND, OR and NOT. **TRUE AND UNKNOWN** is UNKNOWN; **FALSE AND UNKNOWN** is FALSE (whatever the unknown is, the result is false); **TRUE OR UNKNOWN** is TRUE; **FALSE OR UNKNOWN** is UNKNOWN; **NOT UNKNOWN** is UNKNOWN. A `WHERE` clause keeps a row only when the condition is **TRUE**; rows for which it is FALSE or UNKNOWN are both discarded. That is why `WHERE x <> 5` drops the rows where x is NULL. To test for NULL use `IS NULL`, never `= NULL`." },
    { t: "code", text: `#include <stdio.h>

enum { F, U, T };                                   /* FALSE, UNKNOWN, TRUE: ordered so that AND is min and OR is max */

static int land(int a, int b) { return a < b ? a : b; }
static int lor(int a, int b) { return a > b ? a : b; }
static const char *name(int v) { return v == T ? "TRUE" : v == F ? "FALSE" : "UNKNOWN"; }

int main(void) {
    int eq_null = U;                                 /* NULL = NULL is unknown */
    printf("%s %s %s %s\\n", name(eq_null), name(land(T, U)), name(land(F, U)), name(lor(T, U)));
    return 0;
}`, out: "UNKNOWN UNKNOWN FALSE TRUE", file: "three_valued.c" },
    { t: "p", text: "NULL also affects aggregates and set operations. `COUNT(*)` counts rows; `COUNT(col)` counts the non-NULL values; `SUM`, `AVG`, `MIN`, `MAX` ignore NULLs. `NOT IN` against a list that contains a NULL never returns TRUE (the SQL chapter shows the trap). In a join, a NULL in a join column never matches." },
    { t: "fig", id: "d0-f2" },
    { t: "ex", id: "d0-e2" },
    { t: "trap", i: 0 },

    { t: "h2", text: "A map of the book" },
    { t: "p", text: "The chapters that follow take the topics of the syllabus in teaching order. The **ER model** designs the data on paper. The **relational model** gives it its tables and constraints. **Relational algebra and calculus** are the formal query languages, and **SQL** is the practical one. **Functional dependencies** and **normal forms** say how to design good tables. **Indexing** (B and B+ trees) makes queries fast. **Transactions** and **concurrency control** keep the data correct under many users and failures. The last chapter lists every question of the bank by pattern." },
    { t: "p", text: "In the bank the 72 Databases questions carry 111 marks, about 7.4 percent of the paper. Transactions and concurrency control are the largest group, then relational algebra and calculus, SQL, functional dependencies together with normal forms, and indexing. ER questions are few and easy: five one-mark questions." },

    { t: "h2", text: "Chapter summary" },
    { t: "ul", items: ["A DBMS gives a data model, a query language, constraints, transactions, concurrency control, recovery and security.", "Three schemas: physical (files, indexes), logical (relations), external (views). Physical and logical data independence follow.", "Schema is the description; instance is the data now. DDL defines, DML manipulates.", "Relation = set of tuples; degree = number of attributes; cardinality = number of tuples.", "Superkey: unique; candidate key: minimal superkey; primary key: the chosen one; foreign key: refers to a key, possibly of its own relation, and a relation may have several.", "NULL means no value; comparisons with NULL are UNKNOWN; WHERE keeps only TRUE; use IS NULL."] },
    { t: "gate" },
  ],
  blocks: [
    { type: "figure", id: "d0-f1", caption: "The three levels of description and what each holds. A change at the physical level (an index) leaves the logical and external levels alone.", alt: "A table of the three schemas with their contents and a change that does not affect the level above.", fig: { kind: "trace", title: "Three-schema architecture", cols: ["level", "schema", "contains", "a change here leaves the level above alone"], rows: [
      { cells: ["top", "external (views)", "what each user group sees", "—"] }, { cells: ["middle", "logical (conceptual)", "the relations and constraints", "add a column: views can hide it (logical independence)"], tone: "ok" }, { cells: ["bottom", "physical (internal)", "file organisation, indexes, blocks", "add an index: queries unchanged (physical independence)"], tone: "ok" },
    ] } },

    { type: "figure", id: "d0-f2", caption: "SQL's three-valued AND and OR. The ordering FALSE < UNKNOWN < TRUE makes AND the minimum and OR the maximum; NOT swaps TRUE and FALSE and leaves UNKNOWN.", alt: "A table of AND, OR and NOT for the values TRUE, FALSE and UNKNOWN.", fig: { kind: "trace", title: "Three-valued logic", cols: ["a", "b", "a AND b", "a OR b", "NOT a"], rows: [
      { cells: ["TRUE", "UNKNOWN", "UNKNOWN", "TRUE", "FALSE"] }, { cells: ["FALSE", "UNKNOWN", "FALSE", "UNKNOWN", "TRUE"], tone: "hl" }, { cells: ["UNKNOWN", "UNKNOWN", "UNKNOWN", "UNKNOWN", "UNKNOWN"] }, { cells: ["TRUE", "FALSE", "FALSE", "TRUE", "FALSE"] },
    ] } },
    { type: "example", id: "d0-e1", level: "gate", title: "GATE CS 2026 (afternoon), Q15 · 1 mark · matching the schemas", file: "gate2026_an_q15.txt", given: `T: I logical schema, II physical schema, III external schema. S: L views, M file organisation and indexes, N relations. Which is the correct match?
A) I-L, II-M, III-N   B) I-M, II-L, III-N   C) I-N, II-M, III-L   D) I-N, II-L, III-M`, find: "The matching.", steps: [
      { say: "The logical schema is the set of relations.", result: "I – N" },
      { say: "The physical schema is how the data is stored: files and indexes.", result: "II – M" },
      { say: "The external schema is what users see: views.", result: "III – L" },
    ], answer: "C", check: "Logical = what the data is; physical = how it is stored; external = who sees what." },
    { type: "example", id: "d0-e2", level: "edge", title: "A condition with NULL", file: "null_edge.txt", given: `A table has the rows (1, 5), (2, NULL), (3, 7) in (id, x). How many rows does each query return? Q1: WHERE x = 5. Q2: WHERE x <> 5. Q3: WHERE x <> 5 OR x IS NULL. Q4: WHERE NOT (x = 5).`, find: "The four counts.", steps: [
      { say: "Q1: x = 5 is TRUE only for id 1.", result: "1" },
      { say: "Q2: x <> 5 is TRUE for id 3; UNKNOWN for the NULL row, which is dropped.", result: "1" },
      { say: "Q3: the NULL row now passes through IS NULL.", result: "2" },
      { say: "Q4: NOT (UNKNOWN) is UNKNOWN: only id 3 passes.", result: "1" },
    ], answer: "1, 1, 2, 1", check: "The program in this chapter prints the three-valued results of the rules used." },

    { type: "trap", wrong: "NULL = NULL is true, so two NULLs are equal.", tempting: "They look the same, so they should match.", whyWrong: "NULL means 'no value known', and two unknowns are not known to be equal. The comparison is UNKNOWN, and a WHERE or a join treats UNKNOWN like FALSE. Only IS NULL tests for NULL.", rule: "Comparisons with NULL are UNKNOWN; use IS NULL.", ex: { text: "WHERE x <> 5 loses the rows where x is NULL." } },

    { type: "gate", text: "Real GATE question solved in this chapter: 2026 AN Q15. The rest of the chapter is the vocabulary used everywhere: schema and instance, degree and cardinality, the key words, three-valued logic." },
    { type: "recall", cards: [
      { q: "The three schemas?", a: "Physical (files, indexes), logical (relations), external (views)." },
      { q: "Physical data independence?", a: "Change storage (an index) without changing the logical schema or programs." },
      { q: "Schema against instance?", a: "Schema: the description. Instance: the data at a moment." },
      { q: "Degree and cardinality?", a: "Number of attributes; number of tuples." },
      { q: "Candidate key?", a: "A minimal superkey." },
      { q: "Can a foreign key refer to its own relation?", a: "Yes; and a relation can have several foreign keys." },
      { q: "Value of NULL = NULL?", a: "UNKNOWN." },
      { q: "What does WHERE keep?", a: "Only rows for which the condition is TRUE." },
      { q: "COUNT(*) against COUNT(col)?", a: "All rows; the non-NULL values of col." },
      { q: "DDL against DML?", a: "DDL defines the schema; DML works on the data." },
    ] },
    { type: "check", questions: [
      { id: "d0c1", kind: "MCQ", marks: 1, q: "Adding an index to a table without changing any query illustrates", options: ["Logical data independence", "Physical data independence", "Referential integrity", "Normalisation"], answer: "B", solution: "The physical schema changed; the logical schema and queries did not." },
      { id: "d0c2", kind: "NAT", marks: 1, q: "A relation has 7 attributes and 300 tuples. Its degree is", answer: "7", solution: "Degree = number of attributes." },
      { id: "d0c3", kind: "MCQ", marks: 1, q: "Which describes a view?", options: ["A stored copy of a table", "A virtual table defined by a query", "An index", "A constraint"], answer: "B", solution: "A view belongs to the external schema." },
      { id: "d0c4", kind: "MSQ", marks: 2, q: "Which are true?", options: ["A relation may have several foreign keys", "A foreign key may refer to its own relation", "NULL = NULL is TRUE", "A candidate key is a minimal superkey"], answer: "A, B, D", solution: "NULL = NULL is UNKNOWN." },
      { id: "d0c5", kind: "NAT", marks: 2, q: "A table has rows with x = 1, 2, NULL, 4, NULL. The number of rows returned by WHERE x <> 2 is", answer: "2", solution: "Only x = 1 and x = 4 are TRUE; NULL rows are UNKNOWN." },
      { id: "d0c6", kind: "NAT", marks: 1, q: "A column has the values 3, NULL, 5, NULL, 7. The value of COUNT(col) is", answer: "3", solution: "COUNT(col) ignores NULLs." },
      { id: "d0c7", kind: "MCQ", marks: 1, q: "FALSE AND UNKNOWN is", options: ["TRUE", "FALSE", "UNKNOWN", "NULL"], answer: "B", solution: "Whatever the unknown is, the AND is false." },
      { id: "d0c8", kind: "NAT", marks: 2, q: "A relation R(A, B, C) has the single candidate key A. The number of superkeys is", answer: "4", solution: "Supersets of {A}: 2² = 4." },
    ] },
    { type: "practice", links: [{ label: "Real GATE questions on databases", sub: "Databases", href: "/topics/database-management-systems-dbms" }, { label: "ER model", sub: "the next chapter", href: "/study/er-model" }] },
    { type: "links", prereq: ["Sets and relations (Discrete Maths)"], usedIn: ["Every later Databases chapter"], cross: ["Operating Systems: file systems"] },
  ],
};
