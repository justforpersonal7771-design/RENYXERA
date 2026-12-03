# Databases: review merge and plan v1

Merged: Gemini (`gemini.md`, primary) and ChatGPT (`chatgpt-review-databases.md`, comparison). Every number and every disputed item below was re-checked against `00-REVIEW-INPUT.md` (the 72-question bank) or recomputed by a program on 28 Nov 2026. "Verified" means we did that ourselves; "reviewers agree" means both reviewers accept the official key and we did not re-solve it.

## 1. How good were they
Both agree on the spine and on the verdict ("not yet a book that teaches from zero"). Both found the same two bank defects and the same missing-prerequisite chapter. Where they differ:
- **ChatGPT** is careful and sometimes too cautious: it refuses to certify two questions that are in fact solvable from the printed text (2025_AN_Q53, 2023_FN_Q62). It splits Functional Dependencies from Normal Forms and has finer lessons (NULL logic, set vs bag, referential actions, the 72-row audit with a "FACT-DOUBT" label).
- **Gemini** verifies more questions from the text, ties every diagram to a PYQ, and has the correct difficulty counts. It merges FDs and Normal Forms in one chapter (30 marks), which is too heavy.
- **Numbers:** both stat tables match the bank. Questions 72, marks 111 (7.4% of 1500), difficulty 15 Easy / 51 Medium / 6 Hard (Gemini states it correctly), 16 figure placeholders. Verified.

## 2. Data defects in the question bank (verified)
| Question | Problem | Status |
|---|---|---|
| 2025_AN_Q53 | Marked "figure missing" by ChatGPT. All four schedules are printed in the options. Precedence graphs computed by program: A, C, D have a cycle, **only B is conflict serializable**, key B correct | **Not a missing figure**: remove the placeholder tag |
| 2023_FN_Q62 | Marked "figure missing" by ChatGPT. 2500 data blocks, 51 index entries per block, 50 index blocks, ceil(log2 50) = **6**; key correct | **Solvable from text**; the wording asks only to identify the data block, so no extra data-block access |
| 2017_FN_Q39 (TRC safety) | Key D (I, II and III safe). A strict range-restriction reading makes only III safe, so the key rests on the active-domain convention. Both reviewers flag it | **Keep the key**, teach the convention, owner to confirm against the official key PDF |
| 2017_FN_Q31 | SQL is not standard (`COUNT(EmpId) AS EC(DeptName, Num)` inside the subquery, outer `FROM EC` undefined) and the EMP table is a missing figure. ChatGPT rebuilds the table (group sizes 4, 3, 3, 2, 1 average 2.6) from the original paper; we cannot check it here | Add a corrected equivalent SQL; restore the table |
| 2022_FN_Q56 | `NOT EXIST` should be `NOT EXISTS`; four tables missing | Fix wording after checking the paper; restore tables |
| 2025_AN_Q54 option D | NATURAL JOIN is correct only under set semantics or a unique (rollno, courseno) | Keep the key; state the assumption (ChatGPT's caveat is right) |
| 2026_FN_Q65 | Superkeys of R(A,B,C,D) with candidate keys AB, AC: **6** by program | Key correct |
| 2017_AN_Q62 | Conflict serializable schedules of two 4-operation transactions: **54** of 70 interleavings by program | Key correct |
| Figures (29 Nov update) | **The images exist in the app** (`public/images/<paper>/`); only the review files lacked them. Checked against the pictures: 2025_FN_Q21 (B+ tree with full root and full leaves: inserting 23 splits a leaf, splits the root, height grows: B and D), 2025_FN_Q55 = 26, 2024_FN_Q24 = diagram (iv), 2024_FN_Q35 = 2, 2023_FN_Q61 = 2, 2022_FN_Q56 = 2 (S01, S04), 2019_FN_Q41 = 5 (the query has no join condition, so the 5 students pair with the 5 qualifying marks), 2019_FN_Q47 = 1, 2017_AN_Q26 = 0, 2017_FN_Q31 = 2.6 (counts 4, 3, 3, 2, 1: ChatGPT's table was right), 2017_FN_Q38 = 4, 2017_AN_Q55 = 7, 2025_AN_Q57 = 33 under either leaf-split convention. **Two exceptions:** 2020_FN_Q12 (key 4): the Suppliers table in the picture lists S1 twice and has no S2, so as drawn the query returns 3 rows; with S2 in the second row (which the primary key implies) it returns 4, the key. 2020_FN_Q45 (key A): our own reading of the schedule picture preferred option B, but the official key is A (confirmed on a published solution), so our reading of the picture was wrong; no change. Original note: Two are solvable from text (above), so **14 are truly missing**: 2025_FN_Q21, 2025_FN_Q55, 2024_FN_Q24, 2024_FN_Q35, 2023_FN_Q61, 2022_FN_Q56, 2020_FN_Q12, 2020_FN_Q45, 2019_FN_Q41, 2019_FN_Q47, 2017_AN_Q26, 2017_FN_Q31, 2017_FN_Q38, 2017_AN_Q55 | **Done**: all 14 are now checked against the pictures in the app; only 2020_FN_Q12 has a picture defect |
| Other keys | For every text-complete question both reviewers agree with the official key. We re-solved the four above and the B+ tree split of 2025_AN_Q57 was **not** independently re-solved (the answer 33 depends on the copy-up convention) | Keep the keys; lesson states the convention |

## 3. Syllabus check
Official line: *ER-model. Relational model: relational algebra, tuple calculus, SQL. Integrity constraints, normal forms. File organization, indexing (e.g., B and B+ trees). Transactions and concurrency control.*
- Everything in both plans maps to those lines, except: **recovery and logging** (not named; asked in 2021_FN_Q28 and 2024_AN_Q13: tag [LEGACY-ASKED]) and **MVD / 4NF / 5NF** (not named, no bank question: tag [BEYOND], short note only).
- ChatGPT's remark that 4NF is not in the syllabus is correct.

## 4. The plan (merged)
Foundation first, then the ChatGPT split of FDs and normal forms, with Gemini's diagram per lesson.
**0 · Database foundations** [Foundation]: why a DBMS, three-schema architecture and data independence (2026_AN_Q15), sets, logic and counting bridge, relation vocabulary, NULL and three-valued logic.
**1 · ER model** [Medium, 5 q / 5 marks, all 1-mark]: entities, attributes, keys, cardinality and participation, weak entities (2024_AN_Q22), ER to tables.
**2 · Relational model and integrity** [Medium]: schema vs instance, degree vs cardinality, superkeys and counting (2026_FN_Q65), foreign keys, referential actions.
**3 · Relational algebra and tuple calculus** [High, 13 q / 21 marks]: operators, joins, outer joins, division (2022_FN_Q25), TRC and safety (2017_FN_Q39), selectivity.
**4 · SQL** [High, 10 q / 17 marks, 6 NAT]: clause order, joins, subqueries, EXISTS, IN and NOT IN with NULL, aggregates, set operations.
**5 · Functional dependencies** [High]: Armstrong's axioms, closure, candidate keys, minimal cover, counting superkeys.
**6 · Normal forms and decomposition** [High, 9 q / 15 marks]: prime attributes, 2NF, 3NF, BCNF, lossless join, dependency preservation, synthesis.
**7 · File organisation and indexing** [High]: blocking factor, dense and sparse, multilevel, B and B+ trees (order, split, copy-up vs push-up).
**8 · Transactions and recovery** [High, merged bucket 15 q / 23 marks]: ACID, serial vs serializable, precedence graphs, view serializability, recoverable, cascadeless, strict, logs [LEGACY-ASKED].
**9 · Concurrency control** [High]: lock compatibility, 2PL, strict 2PL, deadlock, timestamp ordering and Thomas rule, wait-die and wound-wait.
**10 · Previous-year practice** [Must]: all 72 by pattern.

Weights (bank, verified): Transactions/CC 15 q / 23, RA+TRC 13 / 21, SQL 10 / 17, FD 10 / 15, Normal forms 9 / 15, File/index 10 / 15, ER 5 / 5 (total 72 / 111). FDs plus normal forms are 19 q / 30 marks = 27% of the subject.

## 5. Next steps
1. Fix the two bank defects (remove the false figure tags; correct the wording of 2022_FN_Q56 and 2017_FN_Q31).
2. ~~Restore the 14 figures~~ Done 29 Nov: the pictures were already in the app; add them to the review input if a reviewer needs them again.
3. Add a `source` field and a note for the three assumption-dependent keys (2017_FN_Q39, 2025_AN_Q54, 2025_AN_Q57).
4. Tag the 72 PYQs to the lessons above, then write a six-lesson pilot (ChatGPT's list: DB0.1, DB1.2, DB5.3, DB6.2, DB7.4, DB8.2).


## 6. Second full pass (3 Dec 2026)
Both reviews were re-read line by line, the book (`db-a` to `db-c`, `db-v2-d0` to `d10`) was searched with about 90 loose patterns, and the 72 DB PYQs were listed from the bank.

### 6.1 Reviewer statements checked
| Statement | Verdict |
|---|---|
| Both: no Chapter 0 on three-schema architecture and data independence | Done: D0 exists (three-schema 7 hits, data independence 8). 2026_AN_Q15 is covered. |
| Gemini: 2017_FN_Q39 official key D is "formally wrong" (t[DeptId] unbound) | Treated as a convention question, not a key defect. The key stays; the lesson must show the active-domain convention and the strict range-restriction reading side by side. ChatGPT cites the official paper (question 41) which carries the same marker. Owner confirmation stays optional. |
| ChatGPT: 2025_AN_Q53 and 2023_FN_Q62 are "figure missing" | Already refuted in section 2 (solvable from the printed text: only B; answer 6). |
| ChatGPT: 2017_FN_Q31 SQL is non-standard | Already recorded; add the corrected equivalent query to the lesson. |
| ChatGPT: 2022_FN_Q56 `NOT EXIST` | Already recorded as a wording fix (0072 style correction, queue with the next batch). |
| ChatGPT: 2021_FN_Q45 has two accepted readings (820 and 205) | Both are in the key range by design; the lesson explains the two counting conventions (1200 tuples against 300 distinct value pairs). |
| Gemini: "16 PYQs have missing images" | Stale; the images exist in the app (29 Nov check). |
| Gemini: FDs and normal forms in one chapter | Rejected in section 4; they stay split. |
| ChatGPT: four sources include community sites (GATE Overflow, ExamSide) | Fine for reading, never cited as authority in the book. |
| ChatGPT: pilot of six lessons with five weak readers | Owner process step; not testable here. |

### 6.2 Coverage confirmed (hits across `db*.ts`)
weak entity 45, specialisation and ISA 61, outer join 41, division 43, safety and active domain 46, three-valued logic 58, NOT IN 45, HAVING 44, EXISTS 42, Armstrong 11, canonical cover 32, chase 16, dependency preservation 19, synthesis 23, 4NF and MVD 32, B+ 67, hash index 33, recoverability 62, cascadeless 37, view serializability 20, blind write 11, precedence graph 33, 2PL 62, Thomas 39, wait-die and wound-wait 29, isolation levels 12, multiple granularity 8, checkpoint 24, WAL 56, undo and redo 44. ChatGPT's proposed finer points (set against bag, referential actions, minimal cover, B+ deletion) are all present.

### 6.3 Verified gaps
| # | Gap | Evidence | Tag | Action |
|---|---|---|---|---|
| 1 | Spanned against unspanned records in blocking factor | "spanned" 2 hits; BFR itself has 16 | GATE+ | Add the spanned formula (records may straddle blocks, no wasted space) beside floor(B/R); one NAT in each form |
| 2 | Lock upgrade and the upgrade deadlock (two readers both asking for X) | 1 hit | GATE+ | Add to the 2PL lesson with the two-transaction timeline; 2024_AN_Q31(D) turns on deadlock under 2PL |
| 3 | Commit dependency and the read-from relation as the test for recoverability | 2 hits for commit order | GATE+ | State the read-from definition and the commit-order test before the recoverable, cascadeless and strict onion; 2025_FN_Q15 and 2021_AN_Q34 use it |
| 4 | Self-join patterns (not minimum, at least k items) | self-join 6 hits | GATE+ | Add the "k-1 cross products" counting rule and the "everyone except the minimum" rewrite; 2024_AN_Q59 and 2021_FN_Q53 |
| 5 | Ternary relationships and their mapping to tables | 5 hits | SHOULD | One ER-to-tables example with a ternary diamond and its key |
| 6 | CREATE INDEX and where an SQL index meets the indexing chapter | 2 hits | SHOULD | One paragraph bridging SQL to the B+ chapter |
| 7 | Triggers, assertions and CHECK | 8 hits | SHOULD | Keep brief; no PYQ in 72 |
| 8 | Shadow paging | 1 hit | BEYOND | Keep as a one-line note under recovery |
| 9 | Embedded SQL and cursors | 0 hits | BEYOND | Not in the official line; one-line note only |
| 10 | 5NF and join dependency | 4 hits | BEYOND | Keep as the existing short note |
| 11 | TRC safety convention for 2017_FN_Q39 | 4 hits on range restriction | CORE | Make sure the lesson shows the strict and the textbook reading and states which one the key follows |

### 6.4 PYQ coverage
All 72 DB PYQs map to lessons. Items that rest on a stated convention and so need the convention printed in the solution: 2017_FN_Q39 (active domain), 2025_AN_Q54 (set semantics), 2025_AN_Q57 (copy-up against push-up), 2021_FN_Q45 (two counts). No key changes found.

### 6.5 Rejected
ChatGPT's "30 Forge questions are missing from the input" is a review-input artefact, not a book gap. Distributed databases, NoSQL and data warehousing stay out (not in the official line).

## 9. Complete contents of the book as built (3 Dec 2026)

Generated from the live chapter files, not from memory: every chapter, then its sections in reading order, with the number of figures (of which step-by-step frame sequences), worked examples and check questions. Compare this list with the gap lists above: anything a review asked for that is not here is still to be written.

### 0. Database foundations: why a DBMS, the three schemas, keys and NULL  (`cs.db.v2.found0`)
- Figures 2 (frame sequences 0) · worked examples 2 · check questions 8
  1. Why a database system
  2. The three-schema architecture and data independence
  3. The relational model: the vocabulary
  4. Keys
  5. NULL and three-valued logic
  6. A map of the book
  7. Chapter summary

### 1. The entity-relationship model  (`cs.db.v2.er1`)
- Figures 2 (frame sequences 0) · worked examples 5 · check questions 8
  1. Entities and attributes
  2. Relationships, cardinality and participation
  3. Weak entities
  4. Reading a diagram against a specification
  5. Specialisation and aggregation
  6. From the diagram to tables
  7. Chapter summary

### 2. The relational model and integrity constraints  (`cs.db.v2.rel2`)
- Figures 2 (frame sequences 0) · worked examples 4 · check questions 8
  1. Relations as sets
  2. The four kinds of integrity constraint
  3. Foreign keys
  4. Referential actions
  5. Counting superkeys
  6. Queries on the model: what comes next
  7. Chapter summary

### 3. Relational algebra and tuple relational calculus  (`cs.db.v2.ra3`)
- Figures 2 (frame sequences 0) · worked examples 8 · check questions 8
  1. The basic operators
  2. Joins
  3. Division and 'for all' queries
  4. What an expression computes
  5. Estimating the size of a selection
  6. Tuple relational calculus
  7. Chapter summary

### 4. SQL  (`cs.db.v2.sql4`)
- Figures 2 (frame sequences 0) · worked examples 10 · check questions 8
  1. The shape of a query and the order of evaluation
  2. Joins
  3. Aggregates, GROUP BY and HAVING
  4. Subqueries
  5. EXISTS, EXCEPT and the 'for all' pattern
  6. A query on a picture, and when a printed query is wrong
  7. The language around the query
  8. Chapter summary

### 5. Functional dependencies  (`cs.db.v2.fd5`)
- Figures 2 (frame sequences 0) · worked examples 7 · check questions 8
  1. What a functional dependency says
  2. Armstrong's axioms and the derived rules
  3. The closure of an attribute set
  4. Candidate keys and counting superkeys
  5. Equivalence and the minimal cover
  6. Chapter summary

### 6. Normal forms and decomposition  (`cs.db.v2.nf6`)
- Figures 2 (frame sequences 0) · worked examples 7 · check questions 8
  1. Why normalise: the anomalies
  2. The normal forms
  3. Decomposition and the lossless join
  4. Dependency preservation
  5. How to decompose
  6. Chapter summary

### 7. File organisation and indexing  (`cs.db.v2.idx7`)
- Figures 2 (frame sequences 0) · worked examples 9 · check questions 8
  1. Blocks, records and the cost of access
  2. File organisations
  3. Indexes: primary, clustering, secondary; dense and sparse
  4. B trees and B+ trees
  5. Insertion into a B+ tree
  6. Hash indexes and choosing an index
  7. Chapter summary

### 8. Transactions, schedules and recovery  (`cs.db.v2.txn8`)
- Figures 2 (frame sequences 0) · worked examples 10 · check questions 8
  1. Transactions and the ACID properties
  2. Schedules and conflicts
  3. Conflict serializability and the precedence graph
  4. Recoverability
  5. Logging and recovery
  6. Counting schedules
  7. Chapter summary

### 9. Concurrency control  (`cs.db.v2.cc9`)
- Figures 2 (frame sequences 0) · worked examples 4 · check questions 8
  1. Locks and their compatibility
  2. Two-phase locking
  3. Deadlock in locking
  4. Timestamp ordering and the Thomas write rule
  5. Granularity, phantoms and isolation levels
  6. Chapter summary

### 10. Previous-year patterns and mixed practice  (`cs.db.v2.practice10`)
- Figures 2 (frame sequences 0) · worked examples 2 · check questions 8
  1. Where the marks are
  2. Every question, by chapter
  3. The eight patterns
  4. A method for each pattern
  5. Mixed practice
  6. Time and the usual slips
  7. Chapter summary

**Totals: 11 chapters, 22 figures, 68 worked examples.**
