import type { Topic } from "@/lib/study/schema";

/**
 * Databases chapter D8 "Transactions, schedules and recovery" (30 Nov 2026). The transaction and the ACID properties, schedules and conflicts, serial and serializable schedules, conflict serializability with the
 * precedence graph, conflict equivalence, view serializability, recoverable, cascadeless and strict schedules, logging and crash recovery, and counting serializable schedules. Real GATE questions (texts from
 * public/data/questions.json, pictures read from public/images), each re-solved here, 12 in all: 2026 AN Q20 (A), 2025 FN Q15 (C), 2025 AN Q27 (B, C), Q53 (B), 2024 FN Q45 (B, C, D), 2024 AN Q13 (A),
 * 2022 FN Q39 (A), 2021 FN Q28 (A), Q47 (B), 2021 AN Q34 (B), 2020 FN Q45 (B), 2017 AN Q62 (54).
 * Program compiled and run with gcc: a precedence-graph tester, a conflict-equivalence tester and the interleaving counter.
 */
export const chapterD8: Topic = {
  id: "cs.db.v2.txn8",
  title: "Transactions, schedules and recovery",
  no: "D8",
  book: [
    { t: "p", text: "A bank transfer moves 1000 rupees from account A to account B. It is two steps: subtract from A, add to B. If the system crashes between them, money has vanished. If another transfer reads A in between, it sees a total that never existed. A **transaction** is the unit that prevents this: a group of operations that the database treats as **one indivisible step**, executed completely or not at all, and without interference from other transactions." },
    { t: "p", text: "Transactions are the largest group in the Databases paper: 15 questions, 23 marks in the bank, together with concurrency control. This chapter covers the definition and the **ACID** properties, how to decide whether a **schedule** (an interleaving of several transactions) is correct, which schedules are safe to recover from, and how the log brings the database back after a crash. The next chapter covers the locking protocols that produce good schedules." },
    { t: "p", text: "By the end of this chapter you will be able to:" },
    { t: "ul", items: ["state the four ACID properties and match a failure to the property it breaks;", "say when two operations conflict;", "build a precedence graph and decide conflict serializability;", "find the serial schedules a given schedule is conflict equivalent to;", "classify a schedule as recoverable, cascadeless or strict, and find the transactions that roll back after an abort;", "describe write-ahead logging and why recovery is repeatable;", "count the conflict serializable interleavings of two transactions."] },

    { t: "h2", text: "Transactions and the ACID properties" },
    { t: "p", text: "A transaction is a sequence of reads and writes of database items that starts with BEGIN and ends with **COMMIT** (the changes become permanent) or **ABORT** (ROLLBACK: the changes are undone). The four properties a DBMS guarantees are summarised as **ACID**." },
    { t: "table", head: ["Property", "Meaning", "Ensured by", "Broken by"], rows: [
      ["Atomicity", "all of the transaction or none of it", "the log and recovery (undo)", "a crash that leaves half a transfer"], ["Consistency", "a transaction takes a consistent database to a consistent one", "the programmer and the integrity constraints", "money created or destroyed"],
      ["Isolation", "each transaction behaves as if it ran alone", "concurrency control (locks)", "lost updates, dirty reads"], ["Durability", "a committed change survives a crash", "the log forced to disk before the commit", "a committed transfer lost after a power cut"],
    ], caption: "The ACID properties." },
    { t: "p", text: "GATE 2024 describes durability: once the DBMS has told the user that the transaction is complete, its effect must persist even if the system crashes before the changes reach the disk: **durability (A)**. GATE 2025 describes an audit: two joint holders each transfer 10 000 from account A to B; both read the balance 11 000 and were allowed; B was credited twice and A debited once. Each transaction ran to completion, so atomicity and durability are intact. The two transactions interfered with each other: **isolation** was violated (C). And the database is not consistent afterwards (the total money changed, so the transfer did not preserve the invariant): **consistency** was violated too. The answer is **B and C**." },
    { t: "ex", id: "d8-e1" },

    { t: "h2", text: "Schedules and conflicts" },
    { t: "p", text: "A **schedule** is an interleaving of the operations of several transactions, in which the operations of each transaction keep their own order. We write rᵢ(X) for 'transaction i reads X' and wᵢ(X) for 'transaction i writes X'. A schedule is **serial** if the transactions run one after another with no interleaving. Serial schedules are always correct (each transaction sees a consistent database), but slow. The aim is to allow interleaving and still get a result equal to some serial schedule." },
    { t: "p", text: "Two operations **conflict** if they are by **different transactions**, on the **same item**, and **at least one is a write**. Read-read never conflicts. The order of two conflicting operations matters (a read before a write sees the old value; after it, the new one), and the order of non-conflicting operations does not. So two transactions can safely run concurrently on item A only if they **both only read it**: GATE 2026 asks for the condition under which T₁ and T₂ do **not conflict** on A: **both only read A (A)**." },
    { t: "p", text: "The three kinds of conflict have names: **read-write** (an unrepeatable read), **write-read** (a **dirty read**: reading what an uncommitted transaction wrote) and **write-write** (a **lost update** or **blind write**)." },
    { t: "ex", id: "d8-e2" },

    { t: "h2", text: "Conflict serializability and the precedence graph" },
    { t: "p", text: "A schedule is **conflict serializable** if it is **conflict equivalent** to some serial schedule: it can be turned into that serial schedule by swapping adjacent non-conflicting operations. The test is the **precedence graph** (serialization graph): one node per transaction; an edge Tᵢ → Tⱼ if an operation of Tᵢ conflicts with a **later** operation of Tⱼ. **The schedule is conflict serializable if and only if the graph has no cycle.** Any topological order of the graph is an equivalent serial order." },
    { t: "fig", id: "d8-f1" },
    { t: "p", text: "Apply it. GATE 2021: S₁ = r₁(x), r₁(y), r₂(x), r₂(y), w₂(y), w₁(x). Conflicts: r₁(y) before w₂(y) gives T₁ → T₂; r₂(x) before w₁(x) gives T₂ → T₁. The cycle T₁ ⇄ T₂ makes S₁ **not conflict serializable**. S₂ = r₁(x), r₂(x), r₂(y), w₂(y), r₁(y), w₁(x): w₂(y) before r₁(y) gives T₂ → T₁; r₂(x) before w₁(x) gives T₂ → T₁; there is no edge from T₁ to T₂: **conflict serializable** (as T₂ then T₁). So S₁ is not and S₂ is: **option B**." },
    { t: "ex", id: "d8-e3" },
    { t: "p", text: "GATE 2025 AN gives four schedules of T₁ and T₂ and asks which are conflict serializable. The test in each case is the pair of edges on X and on Y. In (A) R₁(X) comes before W₂(X) (T₁ → T₂) but the later W₂(X) is before R₁(X) the second time (T₂ → T₁): a cycle. In (B) every conflict has T₂ first: W₂(X) before R₁(X), W₂(Y) before W₁(Y), W₂(X) before W₁(X): all edges T₂ → T₁, no cycle: **serializable**. (C) and (D) both have edges in both directions. Only **B** is conflict serializable." },
    { t: "ex", id: "d8-e4" },
    { t: "p", text: "Equivalent serial orders. GATE 2024: S = r₁(z), w₁(z), r₂(x), r₃(y), w₃(y), r₂(y), w₂(x), w₂(y). Item z is used by T₁ only; x by T₂ only; y by T₃ and T₂: w₃(y) comes before r₂(y), so T₃ → T₂, and r₃(y) before w₂(y) says the same. T₁ has no conflicts with anyone. A serial order is equivalent exactly when T₃ comes before T₂: T₁T₃T₂, T₃T₁T₂ and T₃T₂T₁ qualify, but T₁T₂T₃ does not: **B, C, D**." },
    { t: "p", text: "GATE 2022: S = R₄(x), R₂(x), R₃(x), R₁(y), W₁(y), W₂(x), W₃(y), R₄(y). On x: the reads of T₄, T₂, T₃ come before W₂(x): T₄ → T₂ and T₃ → T₂. On y: R₁(y), W₁(y) come before W₃(y): T₁ → T₃; W₁(y) before R₄(y): T₁ → T₄; W₃(y) before R₄(y): T₃ → T₄. The edges give T₁ before T₃ before T₄ before T₂: the equivalent serial schedule is **T₁ → T₃ → T₄ → T₂ (A)**." },
    { t: "ex", id: "d8-e5" },
    { t: "p", text: "Two schedules are **conflict equivalent** if the order of every pair of conflicting operations is the same in both. GATE 2020 gives a schedule of T₁ and T₂ and four others. The original forces T₂ before T₁ on B (T₂ writes B before T₁ does) and on D (T₂ reads D before T₁ writes it), and T₁ before T₂ on C (T₁ reads C before T₂ writes it). Of the four options only (b) respects all three orders: T₂'s RB, WB, RD first, then T₁'s four operations, then T₂'s WC at the end. In (a) T₂ completes before T₁ starts (C is reversed); in (c) T₁ completes first (B and D are reversed); in (d) T₁'s WD comes before T₂'s RD. The answer is **(b)**; notice that the original schedule is itself not serializable, and equivalence does not require it to be." },
    { t: "ex", id: "d8-e6" },
    { t: "p", text: "**View serializability** is a weaker test: two schedules are **view equivalent** if each transaction reads the same values and the final write of each item is by the same transaction. Every conflict serializable schedule is view serializable, but not conversely: the difference is **blind writes** (writes without a preceding read). Deciding view serializability is NP-complete, so systems use conflict serializability. The timestamp protocol with the Thomas write rule, in the next chapter, can produce schedules that are view serializable but not conflict serializable." },

    { t: "h2", text: "Recoverability" },
    { t: "p", text: "Serializability is about the final state; **recoverability** is about aborts. If T₂ reads a value that T₁ wrote and T₁ later aborts, T₂ has used data that never officially existed. A schedule is **recoverable** if whenever Tⱼ **reads from** Tᵢ (reads an item Tᵢ wrote), Tᵢ **commits before Tⱼ commits**. Otherwise a committed Tⱼ would depend on an aborted Tᵢ and cannot be undone." },
    { t: "p", text: "Three levels, each inside the previous. A **recoverable** schedule commits readers after writers. A **cascadeless** (avoids cascading aborts, ACA) schedule allows a transaction to read an item only **after the writer has committed**, so no abort ever drags another transaction along. A **strict** schedule also forbids **overwriting** an uncommitted write, so that an abort can restore the before-image simply. Strict ⊂ cascadeless ⊂ recoverable." },
    { t: "fig", id: "d8-f2" },
    { t: "p", text: "A **cascading rollback** is what happens when the schedule is not cascadeless. GATE 2025: R₁(X), W₁(Y), R₂(X), R₂(Y), R₃(Y), ABORT(T₁). T₁ wrote Y; T₂ and T₃ both read Y afterwards, so both have read uncommitted data and both must roll back: **both T₂ and T₃ (C)**. T₂'s read of X is not a dependency (X was only read by T₁)." },
    { t: "ex", id: "d8-e7" },
    { t: "p", text: "GATE 2021: S = R₂(Y), R₁(X), R₃(Z), R₁(Y), W₁(X), R₂(Z), W₂(Y), R₃(X), W₃(Z). The conflicts: R₁(Y) before W₂(Y) gives T₁ → T₂; W₁(X) before R₃(X) gives T₁ → T₃; R₂(Z) before W₃(Z) gives T₂ → T₃. The graph is acyclic: **P (conflict serializable) is true**. For Q: T₃ reads X, which T₁ wrote (W₁(X) then R₃(X)). If T₃ **commits before T₁ finishes**, a reader commits before its writer: the schedule is **not recoverable**, so Q is false. The answer is **P true, Q false (B)**." },
    { t: "ex", id: "d8-e8" },

    { t: "h2", text: "Logging and recovery" },
    { t: "p", text: "How does the system keep atomicity and durability when memory is lost in a crash? It writes a **log** (journal) to stable storage: a record for every start, every update (with the **before-image**, the old value, and the **after-image**, the new value) and every commit or abort. The rule that makes it work is **write-ahead logging**: the log record of an update reaches the disk **before** the changed data does, and all log records of a transaction reach the disk **before** it commits." },
    { t: "p", text: "After a crash the **recovery manager** reads the log. Committed transactions whose changes might not have reached the disk are **redone** (the after-images are written again). Transactions that were active at the crash are **undone** (the before-images are restored). A **checkpoint** records a moment when the database and log agree, so the recovery can start from there instead of the beginning of the log." },
    { t: "p", text: "Recovery is **idempotent**: redoing or undoing the same record twice gives the same result as doing it once. That is what makes it safe to **crash again during recovery**. GATE 2021: with no checkpointing during the transactions or during recovery, a second crash during recovery is handled by running recovery again from the log: the **same undo and redo lists** are rebuilt and used (**A**); the system **can** recover (B false); and it does not matter that some of the work was already done once, since repeating it changes nothing, so the transactions that were already undone or redone are simply processed again (C false) and the database does not become inconsistent (D false). The answer is **A**." },
    { t: "ex", id: "d8-e9" },

    { t: "h2", text: "Counting schedules" },
    { t: "p", text: "How many conflict serializable schedules do two transactions have? Count the interleavings that give an acyclic graph. GATE 2017: T₁ = r₁(X) w₁(X) r₁(Y) w₁(Y) and T₂ = r₂(Y) w₂(Y) r₂(Z) w₂(Z). The only shared item is Y, so conflicts come only between T₁'s last two operations and T₂'s first two. The two transactions have 4 operations each, so there are C(8, 4) = 70 interleavings. The graph has an edge T₁ → T₂ if some T₁ operation on Y precedes a conflicting T₂ operation on Y, and T₂ → T₁ in the reverse case; a cycle needs both. The schedule is conflict serializable when T₁'s Y operations come **all before** or **all after** T₂'s Y operations, or no conflicting pair is reversed. Counting by program gives **54 of the 70**." },
    { t: "ex", id: "d8-e10" },
    { t: "code", text: `#include <stdio.h>

typedef struct { int t; char op, x; } Op;

static int conflict(Op a, Op b) { return a.t != b.t && a.x == b.x && (a.op == 'W' || b.op == 'W'); }

static int serializable(const Op *s, int n) {                 /* precedence graph has no cycle */
    int e[8][8] = {{0}};
    for (int i = 0; i < n; i++) for (int j = i + 1; j < n; j++) if (conflict(s[i], s[j])) e[s[i].t][s[j].t] = 1;
    for (int k = 0; k < 8; k++) for (int i = 0; i < 8; i++) for (int j = 0; j < 8; j++) if (e[i][k] && e[k][j]) e[i][j] = 1;
    for (int i = 0; i < 8; i++) if (e[i][i]) return 0;
    return 1;
}

static int equivalent_serial(const Op *s, int n, const int *order, int nt) {   /* every conflicting pair keeps the serial order */
    int pos[8];
    for (int k = 0; k < nt; k++) pos[order[k]] = k;
    for (int i = 0; i < n; i++) for (int j = i + 1; j < n; j++) if (conflict(s[i], s[j]) && pos[s[i].t] > pos[s[j].t]) return 0;
    return 1;
}

static int same_orientation(const Op *a, const Op *b, int n) {  /* conflict equivalence of two schedules of the same operations */
    int id_a[16], id_b[16], cnt[8] = {0};
    for (int i = 0; i < n; i++) id_a[i] = a[i].t * 10 + cnt[a[i].t]++;
    for (int k = 0; k < 8; k++) cnt[k] = 0;
    for (int i = 0; i < n; i++) id_b[i] = b[i].t * 10 + cnt[b[i].t]++;
    for (int i = 0; i < n; i++) for (int j = i + 1; j < n; j++) if (conflict(a[i], a[j])) {
        int pi = -1, pj = -1;
        for (int k = 0; k < n; k++) { if (id_b[k] == id_a[i]) pi = k; if (id_b[k] == id_a[j]) pj = k; }
        if (pi > pj) return 0;
    }
    return 1;
}

int main(void) {
    /* GATE 2025 AN Q53: schedules A to D (commits omitted) */
    Op sa[6] = {{1,'R','X'},{2,'W','X'},{1,'W','Y'},{2,'W','Y'},{1,'R','X'},{1,'W','X'}};
    Op sb[6] = {{2,'W','X'},{1,'R','X'},{2,'W','Y'},{1,'W','Y'},{1,'R','X'},{1,'W','X'}};
    Op sc[6] = {{1,'R','X'},{1,'W','Y'},{2,'W','X'},{2,'W','Y'},{1,'R','X'},{1,'W','X'}};
    Op sd[6] = {{2,'W','X'},{1,'R','X'},{1,'W','Y'},{2,'W','Y'},{1,'R','X'},{1,'W','X'}};
    const Op *c25[4] = {sa, sb, sc, sd};
    for (int i = 0; i < 4; i++) if (serializable(c25[i], 6)) putchar('A' + i);
    putchar(' ');
    /* GATE 2024 FN Q45 */
    Op s24[8] = {{1,'R','z'},{1,'W','z'},{2,'R','x'},{3,'R','y'},{3,'W','y'},{2,'R','y'},{2,'W','x'},{2,'W','y'}};
    int o24[4][3] = {{1,2,3}, {1,3,2}, {3,2,1}, {3,1,2}};
    for (int i = 0; i < 4; i++) if (equivalent_serial(s24, 8, o24[i], 3)) putchar('A' + i);
    putchar(' ');
    /* GATE 2022 FN Q39 */
    Op s22[8] = {{4,'R','x'},{2,'R','x'},{3,'R','x'},{1,'R','y'},{1,'W','y'},{2,'W','x'},{3,'W','y'},{4,'R','y'}};
    int o22[4][4] = {{1,3,4,2}, {1,4,3,2}, {4,1,3,2}, {3,1,4,2}};
    for (int i = 0; i < 4; i++) if (equivalent_serial(s22, 8, o22[i], 4)) putchar('A' + i);
    putchar(' ');
    /* GATE 2021 FN Q47 and AN Q34 */
    Op s1[6] = {{1,'R','x'},{1,'R','y'},{2,'R','x'},{2,'R','y'},{2,'W','y'},{1,'W','x'}};
    Op s2[6] = {{1,'R','x'},{2,'R','x'},{2,'R','y'},{2,'W','y'},{1,'R','y'},{1,'W','x'}};
    Op s34[9] = {{2,'R','Y'},{1,'R','X'},{3,'R','Z'},{1,'R','Y'},{1,'W','X'},{2,'R','Z'},{2,'W','Y'},{3,'R','X'},{3,'W','Z'}};
    printf("%d%d %d ", serializable(s1, 6), serializable(s2, 6), serializable(s34, 9));
    /* GATE 2017 AN Q62: interleavings of T1 and T2 that are conflict serializable */
    Op t1[4] = {{1,'R','X'},{1,'W','X'},{1,'R','Y'},{1,'W','Y'}}, t2[4] = {{2,'R','Y'},{2,'W','Y'},{2,'R','Z'},{2,'W','Z'}};
    int good = 0;
    for (int mask = 0; mask < 256; mask++) {
        if (__builtin_popcount(mask) != 4) continue;
        Op s[8]; int a = 0, b = 0;
        for (int k = 0; k < 8; k++) s[k] = (mask >> k & 1) ? t1[a++] : t2[b++];
        good += serializable(s, 8);
    }
    printf("%d ", good);
    /* GATE 2020 FN Q45: the original and the options (T1: RA RC WD WB, T2: RB WB RD WC) */
    Op orig[8] = {{1,'R','A'},{2,'R','B'},{2,'W','B'},{1,'R','C'},{2,'R','D'},{1,'W','D'},{2,'W','C'},{1,'W','B'}};
    Op oa[8] = {{2,'R','B'},{2,'W','B'},{2,'R','D'},{2,'W','C'},{1,'R','A'},{1,'R','C'},{1,'W','D'},{1,'W','B'}};
    Op ob[8] = {{2,'R','B'},{2,'W','B'},{2,'R','D'},{1,'R','A'},{1,'R','C'},{1,'W','D'},{1,'W','B'},{2,'W','C'}};
    Op oc[8] = {{1,'R','A'},{1,'R','C'},{1,'W','D'},{1,'W','B'},{2,'R','B'},{2,'W','B'},{2,'R','D'},{2,'W','C'}};
    Op od[8] = {{1,'R','A'},{1,'R','C'},{1,'W','D'},{2,'R','B'},{2,'W','B'},{2,'R','D'},{1,'W','B'},{2,'W','C'}};
    const Op *opts[4] = {oa, ob, oc, od};
    for (int i = 0; i < 4; i++) if (same_orientation(orig, opts[i], 8)) putchar('A' + i);
    printf("\\n");
    return 0;
}`, out: "B BCD A 01 1 54 B", file: "schedules.c" },
    { t: "trap", i: 0 },

    { t: "h2", text: "Chapter summary" },
    { t: "ul", items: ["ACID: atomicity (all or none), consistency, isolation (no interference), durability (a commit survives a crash).", "Two operations conflict if they are by different transactions, on the same item, and one is a write.", "Conflict serializable iff the precedence graph (edges from earlier to later conflicting operations) has no cycle; topological orders are the equivalent serial schedules.", "Conflict equivalence: same order for every conflicting pair. The original need not be serializable.", "Recoverable: readers commit after the writers they read from. Cascadeless: read only committed data. Strict: also no overwriting uncommitted data.", "After an abort, every transaction that read the aborted one's writes rolls back (cascading rollback).", "Write-ahead log: before and after images; redo the committed, undo the active; recovery is idempotent, so a crash during recovery just reruns it.", "Count serializable interleavings by building each and testing the graph."] },
    { t: "gate" },
  ],
  blocks: [
    { type: "figure", id: "d8-f1", caption: "The precedence graphs of the two schedules of GATE 2021 FN Q47. S1 has edges in both directions between T1 and T2 (a cycle); S2 has only T2 to T1.", alt: "A table of the conflicting pairs of two schedules with the edge each creates and whether the graph has a cycle.", fig: { kind: "trace", title: "Edges of the precedence graphs", cols: ["schedule", "conflicting pair (earlier, later)", "edge"], rows: [
      { cells: ["S1", "r1(y) … w2(y)", "T1 → T2"] }, { cells: ["S1", "r2(x) … w1(x)", "T2 → T1"] }, { cells: ["S1", "cycle T1 ⇄ T2", "not serializable"], tone: "bad" }, { cells: ["S2", "w2(y) … r1(y)", "T2 → T1"] }, { cells: ["S2", "r2(x) … w1(x)", "T2 → T1"] }, { cells: ["S2", "no cycle", "serializable (T2, T1)"], tone: "ok" },
    ] } },
    { type: "figure", id: "d8-f2", caption: "The three levels of recoverability. Each class is inside the previous one; the examples show where the line falls.", alt: "A table of the recoverable, cascadeless and strict classes with what each forbids.", fig: { kind: "trace", title: "Strict ⊂ cascadeless ⊂ recoverable", cols: ["class", "forbids", "example of a schedule that breaks it"], rows: [
      { cells: ["recoverable", "a transaction committing before one it read from", "w1(x) r2(x) c2 c1"] }, { cells: ["cascadeless", "reading uncommitted data", "w1(x) r2(x) c1 c2 (recoverable, not cascadeless)"] }, { cells: ["strict", "reading or overwriting uncommitted data", "w1(x) w2(x) c1 c2 (cascadeless, not strict)"] },
    ] } },

    { type: "example", id: "d8-e1", level: "gate", title: "GATE CS 2024 (afternoon), Q13 and 2025 (afternoon), Q27 · which ACID property", file: "gate2024_an_q13.txt", given: `2024: after the DBMS tells the user a transaction has completed, its effect must persist even if the system crashes before all changes reach the disk. This property is? 2025: two joint holders each transfer Rs. 10000 from A to B; both read the balance 11000 and were allowed; B was credited twice, A debited once and ends with 1000. Which properties are certain to have been violated? A) atomicity  B) consistency  C) isolation  D) durability`, find: "The properties.", steps: [
      { say: "2024: a committed effect that survives a crash is durability.", result: "durability" },
      { say: "2025: the two transfers interfered (isolation) and left the total changed (consistency). Each ran to completion and nothing was lost after commit.", result: "B, C" },
    ], answer: "durability; B, C", check: "Atomicity concerns half-done transactions; durability concerns lost committed ones." },
    { type: "example", id: "d8-e2", level: "gate", title: "GATE CS 2026 (afternoon), Q20 · 1 mark · when do two transactions not conflict on A", file: "gate2026_an_q20.txt", given: `T1 and T2 both access A. For them not to conflict on A, which must be true?
A) both only read A   B) T1 reads and T2 writes A   C) T1 writes and T2 reads A   D) both write A`, find: "The non-conflicting case.", steps: [
      { say: "Conflict needs different transactions, the same item, and at least one write.", result: "only read-read is safe" },
    ], answer: "A", check: "B, C and D each contain a write." },
    { type: "example", id: "d8-e3", level: "gate", title: "GATE CS 2021 (forenoon), Q47 · 2 marks · two schedules and conflict serializability", file: "gate2021_fn_q47.txt", given: `S1: r1(x), r1(y), r2(x), r2(y), w2(y), w1(x). S2: r1(x), r2(x), r2(y), w2(y), r1(y), w1(x).
A) S1 serializable, S2 not   B) S1 not, S2 serializable   C) both   D) neither`, find: "The correct option.", steps: [
      { say: "S1: r1(y) before w2(y) gives T1 → T2; r2(x) before w1(x) gives T2 → T1: a cycle.", result: "S1 not serializable" },
      { say: "S2: both edges are T2 → T1.", result: "S2 serializable" },
    ], answer: "B", check: "The program prints 01 for S1 and S2." },
    { type: "example", id: "d8-e4", level: "gate", title: "GATE CS 2025 (afternoon), Q53 · 2 marks · MSQ: which schedules are conflict serializable", file: "gate2025_an_q53.txt", given: `T1 and T2 on X and Y. A) R1(X) W2(X) W1(Y) W2(Y) R1(X) W1(X)  B) W2(X) R1(X) W2(Y) W1(Y) R1(X) W1(X)  C) R1(X) W1(Y) W2(X) W2(Y) R1(X) W1(X)  D) W2(X) R1(X) W1(Y) W2(Y) R1(X) W1(X) (commits omitted)`, find: "The serializable schedules.", steps: [
      { say: "A, C and D each have a conflict in each direction: T1 → T2 on one item and T2 → T1 on another.", result: "cycles" },
      { say: "B has every conflict with T2 first.", result: "T2 → T1 only" },
    ], answer: "B", check: "The program prints B." },
    { type: "example", id: "d8-e5", level: "gate", title: "GATE CS 2024 (forenoon), Q45 and 2022 (forenoon), Q39 · equivalent serial schedules", file: "gate2024_fn_q45.txt", given: `2024: S = r1(z), w1(z), r2(x), r3(y), w3(y), r2(y), w2(x), w2(y). Which serial orders are conflict equivalent? A) T1 T2 T3   B) T1 T3 T2   C) T3 T2 T1   D) T3 T1 T2. 2022: S = R4(x), R2(x), R3(x), R1(y), W1(y), W2(x), W3(y), R4(y). Which serial order is equivalent? A) T1 T3 T4 T2   B) T1 T4 T3 T2   C) T4 T1 T3 T2   D) T3 T1 T4 T2`, find: "The equivalent orders.", steps: [
      { say: "2024: the only constraint is T3 before T2 (on y).", result: "B, C, D" },
      { say: "2022: edges T4→T2, T3→T2, T1→T3, T1→T4, T3→T4: the only topological order is T1, T3, T4, T2.", result: "A" },
    ], answer: "B, C, D; A", check: "The program prints BCD and A." },
    { type: "example", id: "d8-e6", level: "gate", title: "GATE CS 2020 (forenoon), Q45 · 2 marks · which schedule is conflict equivalent", file: "gate2020_fn_q45.txt", given: `T1: RA, RC, WD, WB and T2: RB, WB, RD, WC interleaved as RA1, RB2, WB2, RC1, RD2, WD1, WC2, WB1. Options (a) to (d) are four other interleavings. Which is conflict equivalent to the given schedule?`, find: "The equivalent schedule.", steps: [
      { say: "Conflicting pairs: on B T2 before T1; on D T2 before T1; on C T1 before T2.", result: "three orders to keep" },
      { say: "Only (b) (T2: RB WB RD; then T1 entirely; then T2: WC) keeps all three.", result: "(b)" },
    ], answer: "B", check: "The program tests all four options and prints B." },
    { type: "example", id: "d8-e7", level: "gate", title: "GATE CS 2025 (forenoon), Q15 · 1 mark · which transactions roll back", file: "gate2025_fn_q15.txt", given: `R1(X) W1(Y) R2(X) R2(Y) R3(Y) ABORT(T1). Which other transactions must be rolled back?
A) only T2   B) only T3   C) both T2 and T3   D) neither`, find: "The rolled-back transactions.", steps: [
      { say: "T1 wrote Y. T2 and T3 both read Y afterwards.", result: "both read uncommitted data" },
      { say: "R2(X) reads only what T1 read.", result: "not a dependency" },
    ], answer: "C", check: "Cascading rollback follows the 'reads from' relation." },
    { type: "example", id: "d8-e8", level: "gate", title: "GATE CS 2021 (afternoon), Q34 · 2 marks · serializable and recoverable", file: "gate2021_an_q34.txt", given: `S: R2(Y), R1(X), R3(Z), R1(Y), W1(X), R2(Z), W2(Y), R3(X), W3(Z). P: S is conflict serializable. Q: if T3 commits before T1 finishes, S is recoverable.
A) both true   B) P true, Q false   C) P false, Q true   D) both false`, find: "The truth of P and Q.", steps: [
      { say: "Edges: T1 → T2, T1 → T3, T2 → T3: no cycle.", result: "P true" },
      { say: "T3 reads X written by T1 (W1(X) before R3(X)); T3 committing first breaks recoverability.", result: "Q false" },
    ], answer: "B", check: "The program prints 1 for the serializability test." },
    { type: "example", id: "d8-e9", level: "gate", title: "GATE CS 2021 (forenoon), Q28 · 1 mark · a crash during recovery", file: "gate2021_fn_q28.txt", given: `A database crashes again while recovering from a previous crash; no checkpointing is done during the transactions or the recovery. Which are correct? A) the same undo and redo list is used when recovering again   B) the system cannot recover any further   C) transactions already undone and redone will not be recovered again   D) the database becomes inconsistent`, find: "The correct statements.", steps: [
      { say: "Recovery rebuilds the lists from the log, and redo and undo are idempotent.", result: "A true" },
      { say: "Repeating a finished step changes nothing, so the system can recover; the work is simply done again.", result: "B, C, D false" },
    ], answer: "A", check: "Idempotence is what makes recovery restartable." },
    { type: "example", id: "d8-e10", level: "gate", title: "GATE CS 2017 (afternoon), Q62 · 2 marks · how many conflict serializable interleavings", file: "gate2017_an_q62.txt", given: `T1: r1(X) w1(X) r1(Y) w1(Y); T2: r2(Y) w2(Y) r2(Z) w2(Z). The total number of conflict serializable schedules that can be formed by T1 and T2?`, find: "The count.", steps: [
      { say: "There are C(8, 4) = 70 interleavings.", result: "70" },
      { say: "Build each and test its precedence graph (the shared item is Y).", result: "54 are acyclic" },
    ], answer: "54", check: "The program prints 54 as the sixth value." },

    { type: "trap", wrong: "A conflict serializable schedule is always recoverable.", tempting: "Serializable means equivalent to a serial schedule, which is correct.", whyWrong: "Serializability and recoverability are independent. w1(x) r2(x) c2 c1 is conflict serializable (T1 before T2) but not recoverable: T2 committed after reading T1's uncommitted write and T1 may still abort. In GATE 2021 AN the schedule is serializable but not recoverable if T3 commits first.", rule: "Serializable: the end state. Recoverable: what happens on an abort.", ex: { text: "w1(x) r2(x) c2 c1: serializable, not recoverable." } },

    { type: "gate", text: "Real GATE questions solved in this chapter, 12 of them: 2026 AN Q20 · 2025 FN Q15 · 2025 AN Q27, Q53 · 2024 FN Q45 · 2024 AN Q13 · 2022 FN Q39 · 2021 FN Q28, Q47 · 2021 AN Q34 · 2020 FN Q45 · 2017 AN Q62. Draw the precedence graph; test for a cycle." },
    { type: "recall", cards: [
      { q: "ACID?", a: "Atomicity, consistency, isolation, durability." },
      { q: "When do two operations conflict?", a: "Different transactions, same item, at least one is a write." },
      { q: "The conflict serializability test?", a: "The precedence graph has no cycle." },
      { q: "What is conflict equivalence?", a: "Every conflicting pair is in the same order in both schedules." },
      { q: "A recoverable schedule?", a: "A reader commits after the writer it read from." },
      { q: "Cascadeless?", a: "Reads only committed data." },
      { q: "Strict?", a: "Neither reads nor overwrites uncommitted data." },
      { q: "Write-ahead logging?", a: "The log record reaches the disk before the data change and before the commit." },
      { q: "Redo and undo?", a: "Redo committed changes; undo the changes of active transactions." },
      { q: "Is serializable the same as recoverable?", a: "No: they are independent." },
    ] },
    { type: "check", questions: [
      { id: "d8c1", kind: "MCQ", marks: 1, q: "w1(x) r2(x) c2 c1 is", options: ["Serializable and recoverable", "Serializable, not recoverable", "Recoverable only", "Neither"], answer: "B", solution: "T2 committed before the writer T1." },
      { id: "d8c2", kind: "MCQ", marks: 1, q: "Which pair of operations conflicts?", options: ["r1(x), r2(x)", "r1(x), w2(y)", "w1(x), r2(x)", "r1(x), r1(y)"], answer: "C", solution: "Different transactions, same item, one write." },
      { id: "d8c3", kind: "NAT", marks: 2, q: "r1(x) w2(x) w1(x) has how many edges in its precedence graph (T1 → T2 and T2 → T1 counted separately)?", answer: "2", solution: "r1(x) before w2(x): T1 → T2; w2(x) before w1(x): T2 → T1." },
      { id: "d8c4", kind: "MSQ", marks: 2, q: "Which are true?", options: ["A cycle in the precedence graph means not conflict serializable", "Every conflict serializable schedule is view serializable", "Every recoverable schedule is cascadeless", "Strict schedules are cascadeless"], answer: "A, B, D", solution: "Cascadeless is stronger than recoverable." },
      { id: "d8c5", kind: "NAT", marks: 2, q: "Two transactions have 3 operations each. The number of interleavings is", answer: "20", solution: "C(6, 3) = 20." },
      { id: "d8c6", kind: "MCQ", marks: 1, q: "A committed transaction's changes lost after a crash violate", options: ["Atomicity", "Consistency", "Isolation", "Durability"], answer: "D", solution: "Durability." },
      { id: "d8c7", kind: "MCQ", marks: 2, q: "w1(x) r2(x) w2(y) a1 (T1 aborts) requires", options: ["T2 to roll back", "Nothing", "T1 to commit", "A checkpoint"], answer: "A", solution: "T2 read T1's uncommitted write." },
      { id: "d8c8", kind: "NAT", marks: 2, q: "A schedule has the conflict edges T1 → T2, T2 → T3, T1 → T3. The number of equivalent serial schedules is", answer: "1", solution: "Only T1, T2, T3 is a topological order." },
    ] },
    { type: "practice", links: [{ label: "Real GATE questions on transactions", sub: "Databases", href: "/topics/database-management-systems-dbms" }, { label: "Concurrency control", sub: "the next chapter", href: "/study/concurrency-control" }] },
    { type: "links", prereq: ["SQL (D4)", "Synchronisation (Operating Systems S2)"], usedIn: ["Concurrency control (D9)"], cross: ["Operating Systems: deadlock"] },
  ],
};
