# Databases: v3 contents and upgrade list

Deep pass of 4 Dec 2026. Inputs: the v2 merge and plan (`v2/databases/01-REVIEW-MERGE-AND-PLAN.md`, 11 chapters), the Unacademy DBMS outline (231 pp; analysis in `REFERENCE-MATERIAL-ANALYSIS.md`; bodies not read), PYQ Volume 3 (251 questions, tagged in `databases-pyq-index.md`), our chapters as built.

**Not used yet:** a database textbook pass (no OCR text); marked "textbook pass pending".

## 1. Where we stand
- 11 chapters, 0 frame sequences. Normalisation, B+ trees and schedules need step traces.
- Verified gaps (0 hits): **graph-based protocols, ER specialisation and generalisation, "irrecoverable" schedules**; "strict timestamp" is thin.

## 2. What the Unacademy notes do, and what to take
- Strong: ER minimisation and ER into relational design (p20 to 28), specialisation (p29 to 30), attribute closure (p33 to 41), step-by-step 2NF, 3NF, BCNF and 4NF checks (p47 to 51), lossless and dependency-preserving decomposition (p53 to 62), SQL feature by feature with order of execution (p97), correlated queries (p88), relational calculus with unsafe expressions (p128 to 134), conflict and view serializability with test procedures, the recoverability ladder (p168 to 171), 2PL variants (p180 to 185), timestamp ordering with Thomas write rule (p188 to 192), graph-based protocols (p191).
- **Thin (we supply):** precedence graphs drawn for a schedule, a B+ tree insert and delete as frames, a decomposition as a tree of splits.

## 3. Volume 3 topics mapped to v3 chapters (251 PYQs)

| v3 chapter | PYQs |
|---|---|
| 1 ER model and the relational model | 16 |
| 2 Relational algebra and calculus | 52 |
| 3 SQL | 54 |
| 4 Functional dependencies, keys and normal forms | 56 |
| 5 File organisation and indexing (B and B+ trees) | 40 |
| 6 Transactions and concurrency control | 33 |

Counts are by volume topic name and are reviewed with each chapter's exercise.

## 4. The v3 chapter list
### 1 ER model and the relational model
Entities, weak entities, cardinality and participation, **specialisation and generalisation (new)**, ER into tables with a count-the-tables rule, keys and referential integrity, data independence. Frames: an ER diagram turned into tables.

### 2 Relational algebra and calculus
Select, project, rename, union, difference, product, joins (natural, theta, outer), division, **each query as a tree evaluated bottom up**, tuple and domain calculus, safe expressions, equivalences and counting result sizes. 52 PYQs.

### 3 SQL
DDL and DML, joins, **order of execution (FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY) as a table at each step**, aggregates and NULL, correlated and nested queries, EXISTS, views, constraints. 54 PYQs; every query traced on a small table.

### 4 Functional dependencies, keys and normal forms
Attribute closure **one step per frame**, candidate keys and counting them, canonical cover, 1NF to BCNF and 4NF checks, **lossless and dependency-preserving decomposition as a tree**, the chase test. 56 PYQs.

### 5 File organisation and indexing
Records and blocks, ordered and hashed files, dense and sparse indexes, multi-level index, **B tree and B+ tree order, insert, split and delete as frames** (reuse the Data Structures heap and tree frame style), height and capacity arithmetic. 40 PYQs.

### 6 Transactions and concurrency control
ACID, schedules, **precedence graph for conflict serializability**, view serializability, recoverability ladder (irrecoverable, recoverable, cascadeless, strict), 2PL variants (basic, strict, rigorous, conservative), deadlock, **timestamp ordering with Thomas write rule traced**, graph-based protocol (new), recovery (log, checkpoint, ARIES in brief). 33 PYQs.

## 5. Build order
1. Chapter 4 (56 PYQs, decomposition frames). 2. Chapter 3 (54, SQL traces). 3. Chapter 2 (52). 4. Chapter 5 (B+ frames), 6, 1. Frame sequences needed: about 22.

## 6. Open items
- Textbook pass pending; Unacademy bodies not read.
- Review first-pass tags; tag our own bank questions; verify normal-form and key-count examples by a script before writing.
