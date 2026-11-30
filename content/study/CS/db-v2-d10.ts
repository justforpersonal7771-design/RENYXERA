import type { Topic } from "@/lib/study/schema";

/**
 * Databases chapter D10 "Previous-year patterns and mixed practice" (30 Nov 2026). All 72 Databases questions of 2017 to 2026 in the bank, grouped by the chapter that solves them, the patterns the paper uses
 * with a method for each, and mixed practice across the book. Bank statistics (checked 30 Nov 2026): 72 questions, 111 marks (7.4 percent of 1500), 15 easy, 51 medium and 6 hard; 36 MCQ, 16 MSQ and 20 NAT.
 * Two worked edge examples join chapters (keys, superkeys and the normal form of one schema; the serializable interleavings of two read-modify-write transactions).
 */
export const chapterD10: Topic = {
  id: "cs.db.v2.practice10",
  title: "Previous-year patterns and mixed practice",
  no: "D10",
  book: [
    { t: "p", text: "The bank holds 72 Databases questions from 2017 to 2026, worth 111 marks, about 7.4 percent of the 1500 marks in the bank. Only 6 are hard; 15 are easy and 51 are of medium difficulty. Thirty-six are multiple-choice, 16 multiple-select and 20 numerical. Databases is a subject of **rules applied carefully**: each question is settled by a definition (a normal form, a join, a lock rule) and a short calculation." },
    { t: "p", text: "This last chapter lists every question under the chapter that solves it, names the patterns the paper uses, gives a method for each, and finishes with mixed practice. Use it in two ways: skim the pattern list before you start, and after each chapter come back to its row of the table and solve those questions without looking at the solutions." },
    { t: "p", text: "By the end of this chapter you will be able to:" },
    { t: "ul", items: ["name the pattern of a Databases question at a glance;", "apply the standard method for each pattern within the time the paper allows;", "find the questions of any chapter, and the ones that come with a picture;", "combine ideas from different chapters in one answer."] },

    { t: "h2", text: "Where the marks are" },
    { t: "p", text: "The 72 questions fall into ten groups by the chapter that solves them: foundations 1, the ER model 5, the relational model 4, relational algebra and calculus 11, SQL 10, functional dependencies 7, normal forms 9, indexing 10, transactions 12 and concurrency control 3. Transactions and concurrency control together hold 15 questions (23 marks), then relational algebra (11), SQL and indexing (10 each), and functional dependencies with normal forms (16 questions, 25 marks together)." },
    { t: "fig", id: "d10-f1" },
    { t: "p", text: "A study order by value: functional dependencies and normal forms, which are purely mechanical; relational algebra and SQL, where evaluation on small tables is the skill; transactions, where the precedence graph settles most questions; indexing, where everything is a division by what fits in a block; and last the ER model and the foundations, which are short." },

    { t: "h2", text: "Every question, by chapter" },
    { t: "p", text: "The table gives the year, shift and number of each question. A question that gives part of its data as a picture is marked (fig); it is solved in its chapter from the picture's values." },
    { t: "table", head: ["Chapter", "Questions"], rows: [
      ["D0 Foundations", "2026 AN Q15"],
      ["D1 ER model", "2024 FN Q24 (fig) · 2024 AN Q22 · 2020 FN Q13 · 2018 FN Q21 · 2017 AN Q22"],
      ["D2 Relational model", "2026 FN Q65 · 2023 FN Q16 · 2021 AN Q16 · 2017 AN Q26 (fig)"],
      ["D3 Relational algebra and calculus", "2026 FN Q43 · 2025 FN Q39 · 2024 FN Q35 (fig) · 2024 AN Q59 · 2022 FN Q25 · 2021 FN Q45, Q53 · 2019 FN Q47 (fig) · 2018 FN Q51 · 2017 FN Q39, Q38 (fig)"],
      ["D4 SQL", "2025 FN Q55 (fig) · 2025 AN Q54 · 2023 FN Q61 (fig) · 2022 FN Q56 (fig) · 2021 AN Q45 · 2020 FN Q12 (fig) · 2019 FN Q41 (fig) · 2018 FN Q22 · 2017 FN Q31 (fig) · 2017 AN Q55 (fig)"],
      ["D5 Functional dependencies", "2026 FN Q30 · 2026 AN Q42 · 2024 FN Q44 · 2024 AN Q39 · 2022 FN Q31 · 2021 AN Q28 · 2017 FN Q17"],
      ["D6 Normal forms", "2026 FN Q31 · 2025 FN Q47 · 2025 AN Q46 · 2024 FN Q25 · 2022 FN Q14 · 2021 FN Q40 · 2020 FN Q65 · 2019 FN Q37 · 2018 FN Q52"],
      ["D7 File organisation and indexing", "2026 AN Q46 · 2025 FN Q21 (fig) · 2025 AN Q57 · 2024 FN Q11 · 2024 AN Q16 · 2023 FN Q62 (fig) · 2021 AN Q26 · 2020 FN Q51 · 2019 FN Q20 · 2017 AN Q54"],
      ["D8 Transactions and recovery", "2026 AN Q20 · 2025 FN Q15 · 2025 AN Q27, Q53 (fig) · 2024 FN Q45 · 2024 AN Q13 · 2022 FN Q39 · 2021 FN Q28, Q47 · 2021 AN Q34 · 2020 FN Q45 (fig) · 2017 AN Q62"],
      ["D9 Concurrency control", "2024 AN Q31 · 2019 FN Q27 · 2017 FN Q51"],
    ], caption: "All 72 Databases questions of the bank, by chapter." },

    { t: "h2", text: "The eight patterns" },
    { t: "p", text: "Nearly every question is one of eight patterns. Naming the pattern first takes seconds and tells you the tool." },
    { t: "ol", items: [
      "**Evaluate on tables:** the number of rows of an algebra expression or a SQL query. Tool: the evaluation order (FROM, WHERE, GROUP BY, HAVING, SELECT); work on the printed rows.",
      "**Say what it computes:** a self-join, a division, a NOT EXISTS. Tool: translate to words ('for all', 'not the minimum').",
      "**Closure and keys:** is an FD implied, what are the candidate keys, how many superkeys. Tool: attribute closure; keys are sets with the whole relation as closure.",
      "**Normal form and decomposition:** the form of a schema, lossless or not, preserving or not. Tool: keys and prime attributes first; the binary test or the chase.",
      "**Size an index:** blocks of a file or an index, the order and height of a B+ tree, accesses. Tool: divide by what fits in a block; ⌈log₂⌉ for binary search.",
      "**B+ tree behaviour:** the effect of an insertion, occupancy, what nodes hold. Tool: draw the split; copy up for a leaf, push up for an internal node.",
      "**Draw the precedence graph:** serializable, equivalent serial order, recoverable. Tool: the edges from earlier to later conflicting operations; a cycle means not serializable.",
      "**Judge statements:** ACID, ER, locking, isolation. Tool: the fact tables of the chapters; 'always', 'only' and 'must' are warnings.",
    ] },
    { t: "fig", id: "d10-f2" },
    { t: "p", text: "Two habits save marks. **State the assumption a question leaves open**: whether the active-domain convention is used for a safe query, whether (rollno, courseno) is unique, which B+ tree split convention. And **trust the key over a picture**: when a printed table contradicts a stated primary key, the key wins, as in the 2020 supplier query." },

    { t: "p", text: "A word on the figures. Sixteen of the 72 questions come with a picture (a table, an ER diagram, a tree, a schedule). The pictures are in the app and the chapters read their values aloud, so a question with a picture is solved exactly like one without: copy the values, then apply the method. Where a picture is inconsistent with its question (the supplier table of 2020), the chapter says so and gives the reading that matches the stated key." },

    { t: "h2", text: "A method for each pattern" },
    { t: "p", text: "**Evaluate on tables.** Copy the printed rows into a list. Apply the clauses in the evaluation order and write the intermediate rows. For a join with no condition use the cross product; for a subquery decide whether it is correlated; for NULL use the three-valued tables." },
    { t: "p", text: "**Closure and keys.** Write the FDs as arrows. Mark the attributes that never appear on a right side: they are in every key. Compute the closure of that set; add attributes one at a time until the closure is everything. Count the superkeys as supersets of the keys, by inclusion and exclusion if there are several." },
    { t: "p", text: "**Normal forms.** For each dependency ask the three questions in order: is the left side a superkey (BCNF)? if not, is the right side prime (3NF)? if not, is the left side part of a key and the right side non-prime (not 2NF)? The result for the schema is the weakest form that every dependency satisfies." },
    { t: "p", text: "**Decomposition.** For two pieces check that the common attributes are a key of one of them. For more pieces run the chase. For dependency preservation, test each FD by growing its left side through the pieces." },
    { t: "p", text: "**Index sizes.** Write each quantity with its unit: bytes per record, records per block, blocks, entries per index block. Round **down** for what fits in a block and **up** for the number of blocks. For a B+ tree, the order comes from p × pointer + (p − 1) × key ≤ block." },
    { t: "p", text: "**Schedules.** List the operations in order with their transaction and item. For each item, list the conflicting pairs and draw the arrows. A cycle means not serializable; the topological orders are the equivalent serial schedules. For recoverability look at who read from whom and who committed first." },

    { t: "h2", text: "Mixed practice" },
    { t: "p", text: "Real questions rarely stay inside one chapter. The two examples below join two ideas each, in the way the paper does." },
    { t: "ex", id: "d10-e1" },
    { t: "code", text: `#include <stdio.h>

static int closure(int x, const int (*fd)[2], int n) {
    int changed = 1;
    while (changed) {
        changed = 0;
        for (int i = 0; i < n; i++)
            if ((fd[i][0] & x) == fd[i][0] && (fd[i][1] & ~x)) { x |= fd[i][1]; changed = 1; }
    }
    return x;
}

int main(void) {
    enum { A = 1, B = 2, C = 4, D = 8 };
    int fd[3][2] = {{A | B, C}, {C, D}, {D, A}};                 /* AB -> C, C -> D, D -> A */
    int all = A | B | C | D, keys = 0, supers = 0, prime = 0, bcnf = 1;
    for (int s = 1; s <= all; s++) {
        if (closure(s, fd, 3) != all) continue;
        supers++;
        int minimal = 1;
        for (int t = 1; t < s; t++) if ((t & s) == t && closure(t, fd, 3) == all) minimal = 0;
        if (minimal) { keys++; prime |= s; }
    }
    for (int i = 0; i < 3; i++) if (closure(fd[i][0], fd, 3) != all) bcnf = 0;      /* every left side must be a superkey */
    printf("%d %d %s\\n", keys, supers, bcnf ? "BCNF" : prime == all ? "3NF" : "lower");
    return 0;
}`, out: "3 7 3NF", file: "mixed_keys.c" },
    { t: "ex", id: "d10-e2" },
    { t: "trap", i: 0 },

    { t: "h2", text: "Time and the usual slips" },
    { t: "p", text: "The paper gives about three minutes per mark. A one-mark statement or an evaluation should take a minute or two; a two-mark sizing or a precedence graph, four minutes at most. If a calculation runs longer, the pattern was probably misread." },
    { t: "p", text: "The slips that cost marks repeat from year to year. Forgetting that projection removes duplicates; treating a join without a condition as a join; reading > ALL of an empty set as false; forgetting that NOT IN fails with a NULL; removing an attribute from the left side of an FD; testing the normal form without finding all candidate keys; treating a cycle in a multi-instance graph as a deadlock; rounding the entries per block up instead of down; and calling a schedule recoverable because it is serializable." },
    { t: "p", text: "For numerical answers, check the size of the result. A selection cannot return more rows than the table; a count of keys cannot exceed the number of subsets; an index cannot take more blocks than the file has records; a B+ tree of three levels cannot hold more than p³ entries. A thirty-second plausibility check catches most slips." },
    { t: "p", text: "Finally, keep the solved examples of each chapter as templates. The paper reuses its structures: a closure with new attributes, a precedence graph with new transactions, a block count with new sizes. A solved example of each pattern is worth more than a dozen unsolved ones." },

    { t: "h2", text: "Chapter summary" },
    { t: "ul", items: ["72 questions, 111 marks, 7.4 percent of the paper; transactions and concurrency control are the largest group, then algebra, SQL, indexing, and FDs with normal forms.", "Eight patterns: evaluate, say what it computes, closure and keys, normal forms and decomposition, index sizes, B+ tree behaviour, precedence graphs, statements.", "State open assumptions; trust a stated key over a printed picture.", "Join chapters: keys feed normal forms; closure feeds decomposition; a precedence graph feeds recoverability."] },
    { t: "gate" },
  ],
  blocks: [
    { type: "figure", id: "d10-f1", caption: "The 72 questions by chapter. Transactions with concurrency control, relational algebra, SQL and indexing together hold nearly 60 percent.", alt: "A table that lists the number of questions in each chapter group.", fig: { kind: "trace", title: "Questions by chapter", cols: ["chapter", "questions"], rows: [
      { cells: ["D8 Transactions and recovery", 12], tone: "ok" }, { cells: ["D3 Relational algebra and calculus", 11], tone: "ok" }, { cells: ["D4 SQL", 10] }, { cells: ["D7 File organisation and indexing", 10] }, { cells: ["D6 Normal forms", 9] }, { cells: ["D5 Functional dependencies", 7] }, { cells: ["D1 ER model", 5] }, { cells: ["D2 Relational model", 4] }, { cells: ["D9 Concurrency control", 3] }, { cells: ["D0 Foundations", 1] }, { cells: ["total", 72] },
    ] } },
    { type: "figure", id: "d10-f2", caption: "The eight patterns, the chapter that teaches each and the one-line tool.", alt: "A table of the eight question patterns with the chapter and the tool for each.", fig: { kind: "trace", title: "Pattern, chapter, tool", cols: ["pattern", "chapter", "tool"], rows: [
      { cells: ["evaluate on tables", "D3, D4", "evaluation order; rows from the picture"] }, { cells: ["say what it computes", "D3, D4", "translate to words"] }, { cells: ["closure and keys", "D5", "attribute closure"] }, { cells: ["normal form, decomposition", "D6", "keys first; binary test or chase"] }, { cells: ["size an index", "D7", "divide by what fits in a block"] }, { cells: ["B+ tree behaviour", "D7", "draw the split"] }, { cells: ["precedence graph", "D8", "edges from conflicts; cycle = no"] }, { cells: ["judge statements", "all", "fact tables; watch 'always'"] },
    ] } },

    { type: "example", id: "d10-e1", level: "edge", title: "Mixed · keys, superkeys and the normal form of one schema", file: "mixed_keys.txt", given: `R(A, B, C, D) with AB → C, C → D, D → A. Find the candidate keys, the number of superkeys and the highest normal form.`, find: "The keys, the superkey count and the normal form.", steps: [
      { say: "AB → C → D → A; BC → D → A, and C is determined by AB; BD → A then AB → C.", result: "AB, BC, BD are keys" },
      { say: "Every key contains B; B with any non-empty subset of {A, C, D}.", result: "7 superkeys" },
      { say: "All attributes are prime. C → D has a left side that is not a superkey: BCNF fails; the right side is prime: 3NF holds.", result: "3NF, not BCNF" },
    ], answer: "3 keys; 7 superkeys; 3NF", check: "The program in this chapter prints 3 7 3NF. This joins D5 and D6." },
    { type: "example", id: "d10-e2", level: "edge", title: "Mixed · the interleavings of two read-modify-write transactions", file: "mixed_schedules.txt", given: `T1 = r1(X) w1(X) and T2 = r2(X) w2(X). How many of the 6 interleavings are conflict serializable?`, find: "The count.", steps: [
      { say: "T1 then T2 and T2 then T1 are serial: serializable.", result: "2" },
      { say: "Any interleaving puts r1 and r2 before both writes or one transaction between the other's read and write: edges both ways.", result: "4 with a cycle" },
    ], answer: "2", check: "This is the lost-update pattern: each interleaving is either serial or has a cycle." },

    { type: "trap", wrong: "The answer to a normal-form question can be read off one dependency.", tempting: "The dependency B → C looks like a violation, so the schema is not in 3NF.", whyWrong: "The form depends on the keys and the prime attributes. A dependency whose left side is not a key violates BCNF, but it violates 3NF only if its right side is non-prime. Always find every candidate key first.", rule: "Keys first, then each dependency against the form's condition.", ex: { text: "In the mixed example C → D violates BCNF but not 3NF, since D is prime." } },

    { type: "gate", text: "This chapter lists all 72 Databases questions of the bank. Solve each chapter's row of the table without the solutions, then mix the chapters." },
    { type: "recall", cards: [
      { q: "How many Databases questions and marks are in the bank?", a: "72 questions, 111 marks, about 7.4 percent." },
      { q: "Which groups are largest?", a: "Transactions with concurrency control, relational algebra, SQL, indexing, FDs with normal forms." },
      { q: "The first step of a normal-form question?", a: "Find all candidate keys." },
      { q: "The evaluation order of a SQL query?", a: "FROM, WHERE, GROUP BY, HAVING, SELECT, DISTINCT, ORDER BY." },
      { q: "The test for conflict serializability?", a: "The precedence graph has no cycle." },
      { q: "Round down or up?", a: "Down for entries per block; up for the number of blocks." },
      { q: "A warning word in a statement?", a: "'always', 'only', 'must'." },
      { q: "When a picture contradicts a key?", a: "Trust the key." },
    ] },
    { type: "check", questions: [
      { id: "d10c1", kind: "NAT", marks: 1, q: "R(A, B, C) has the FDs A → B and B → C. The number of candidate keys is", answer: "1", solution: "A⁺ = ABC; only A." },
      { id: "d10c2", kind: "NAT", marks: 2, q: "A relation has 3 000 000 records of 120 bytes in 4096-byte blocks. The number of blocks is", answer: "88236", solution: "34 records per block; ⌈3 000 000 ÷ 34⌉ = 88 236." },
      { id: "d10c3", kind: "MCQ", marks: 1, q: "R(A, B, C) with A → B in a relation with key AC is in", options: ["BCNF", "3NF but not BCNF", "1NF only", "2NF only"], answer: "C", solution: "A → B is a partial dependency of a non-prime B: only 1NF." },
      { id: "d10c4", kind: "MSQ", marks: 2, q: "Which are true?", options: ["A full outer join contains the left outer join", "Strict 2PL is recoverable", "A cycle in the precedence graph means serializable", "A B+ tree internal node holds data pointers"], answer: "A, B", solution: "A cycle means not serializable; internal nodes hold no data pointers." },
      { id: "d10c5", kind: "NAT", marks: 2, q: "A B+ tree of order 5 (4 keys per node) has 3 levels, all nodes full. The number of keys in its leaves is", answer: "100", solution: "25 leaves × 4 keys = 100." },
      { id: "d10c6", kind: "NAT", marks: 2, q: "r1(x) w2(x) r3(x) w1(x): the number of distinct edges in the precedence graph is", answer: "4", solution: "The conflicting pairs are (r1, w2): T1 → T2; (w2, r3): T2 → T3; (w2, w1): T2 → T1; (r3, w1): T3 → T1. That is 4 distinct edges." },
      { id: "d10c7", kind: "MCQ", marks: 1, q: "NOT IN with a NULL in the list returns", options: ["All other rows", "No rows", "Only the NULL rows", "An error"], answer: "B", solution: "The condition is never TRUE." },
      { id: "d10c8", kind: "NAT", marks: 2, q: "R(A, B, C, D, E) with the single candidate key A has how many superkeys?", answer: "16", solution: "2⁴ = 16." },
    ] },
    { type: "practice", links: [{ label: "All real Databases questions", sub: "Databases", href: "/topics/database-management-systems-dbms" }, { label: "Transactions", sub: "the biggest group", href: "/study/transactions" }] },
    { type: "links", prereq: ["Chapters D0 to D9"], usedIn: ["Revision before the paper"], cross: ["Operating Systems: synchronisation and deadlock"] },
  ],
};
