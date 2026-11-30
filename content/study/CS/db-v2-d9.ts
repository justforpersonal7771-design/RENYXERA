import type { Topic } from "@/lib/study/schema";

/**
 * Databases chapter D9 "Concurrency control" (30 Nov 2026). Shared and exclusive locks and their compatibility, two-phase locking (basic, strict, rigorous, conservative) and what it guarantees, deadlock under
 * locking, the wait-die and wound-wait schemes, timestamp ordering and the Thomas write rule, validation, multiple-granularity locking and isolation levels. Real GATE questions (texts from
 * public/data/questions.json), each re-solved here, three in all: 2024 AN Q31 (A, C, D), 2019 FN Q27 (C), 2017 FN Q51 (A). Program compiled and run with gcc: the wound-wait decisions and the
 * timestamp-ordering and Thomas-write-rule decisions on a small schedule.
 */
export const chapterD9: Topic = {
  id: "cs.db.v2.cc9",
  title: "Concurrency control",
  no: "D9",
  book: [
    { t: "p", text: "The previous chapter said which schedules are correct. This chapter is about **producing** them. A concurrency control protocol is a set of rules that transactions follow while they run, so that every schedule that can occur is serializable (and recoverable). The protocols are of two families: **pessimistic** ones that prevent conflicts by making transactions wait (locking), and ones that **order** the transactions by a timestamp and abort the ones that arrive too late." },
    { t: "p", text: "Only three questions of the bank are purely about protocols, but they are the questions behind many of the statements of the transactions chapter: what two-phase locking guarantees, what it does not, how deadlocks are prevented, and what the timestamp protocol with the Thomas write rule can produce. The method is to know the rule of each protocol exactly and to test each statement against it." },
    { t: "p", text: "By the end of this chapter you will be able to:" },
    { t: "ul", items: ["use shared and exclusive locks and read the compatibility matrix;", "state the two phases of two-phase locking and what it guarantees;", "distinguish basic, strict, rigorous and conservative 2PL;", "explain why 2PL can deadlock, and apply wait-die and wound-wait;", "apply the timestamp-ordering rules and the Thomas write rule;", "decide whether a statement about a protocol is true."] },

    { t: "h2", text: "Locks and their compatibility" },
    { t: "p", text: "A **lock** is a flag on a data item that says who may use it. Two kinds are enough. A **shared lock** (S, read lock) lets a transaction **read** the item; several transactions can hold shared locks on the same item at once. An **exclusive lock** (X, write lock) lets a transaction **read and write** it; no other transaction can hold any lock on that item at the same time. A transaction must hold the right lock before each operation, and a request that conflicts with a lock held by another must wait." },
    { t: "fig", id: "d9-f1" },
    { t: "p", text: "The matrix says the same as the conflict rule of the previous chapter: **read-read is compatible**, and every combination that contains a write is not. A transaction that holds an S lock may **upgrade** it to X if no other transaction shares it, and may **downgrade** X to S." },
    { t: "p", text: "Locks alone do not give serializability. A transaction that locks, uses and **unlocks** an item at once (lock, read, unlock, ..., lock, write, unlock) leaves gaps in which other transactions can slip in and produce a non-serializable result. The cure is a rule about **when** locks may be released." },

    { t: "h2", text: "Two-phase locking" },
    { t: "p", text: "In **two-phase locking** (2PL) every transaction has two phases. In the **growing phase** it may acquire locks but not release any. In the **shrinking phase** it may release locks but not acquire any. The moment of the first release is the **lock point**. So **once a lock has been released on any item, no more locks can be obtained**: that is the rule that GATE 2024 states as true." },
    { t: "p", text: "The guarantee: **2PL permits only (conflict) serializable schedules**. The proof is by the lock points: order the transactions by their lock points, and every conflict goes from the earlier lock point to the later, so the precedence graph has no cycle. The converse is false: some serializable schedules cannot be produced by 2PL. So statement A of GATE 2024, 'two-phase locking permits only serializable schedules', is **true**." },
    { t: "p", text: "Statement B of the same question says that with 2PL a transaction 'always locks the data item just before every operation and always releases it just after the operation'. That is the **opposite** of 2PL (it would release a lock before acquiring the next one): **false**. Statement D says that a deadlock is possible with 2PL: **true**, as the next section shows. The correct options are **A, C and D**." },
    { t: "ex", id: "d9-e1" },
    { t: "p", text: "Plain 2PL does not give recoverability: a transaction can release a lock early in its shrinking phase and another transaction can read the value before the first commits; if the first then aborts, a cascading rollback follows. The stricter versions fix that. **Strict 2PL** holds all **exclusive** locks until the transaction **commits or aborts**. **Rigorous 2PL** holds **all** locks (shared too) until the end. **Conservative 2PL** (static 2PL) acquires **all** its locks before it starts, and so cannot deadlock, but needs to know them in advance." },
    { t: "table", head: ["Protocol", "When locks are released", "Guarantees", "Deadlock?"], rows: [
      ["Basic 2PL", "any time in the shrinking phase", "conflict serializable", "possible"], ["Strict 2PL", "X locks held until commit or abort", "serializable, strict (so recoverable, cascadeless)", "possible"],
      ["Rigorous 2PL", "all locks held until commit or abort", "serializable, strict; equivalent to the commit order", "possible"], ["Conservative 2PL", "all locks taken before the start", "serializable", "no"],
    ], caption: "The versions of two-phase locking." },
    { t: "p", text: "GATE 2019 gives two statements. I: **strict 2PL generates conflict serializable schedules that are also recoverable**: **true**, since it is serializable by the lock-point argument, and because exclusive locks are held to the end no transaction reads or overwrites uncommitted data, so the schedule is even strict. II: the **timestamp-ordering protocol with Thomas' write rule** can generate **view serializable schedules that are not conflict serializable**: **true**, as the next section explains. Both are true: **option C**." },
    { t: "ex", id: "d9-e2" },

    { t: "h2", text: "Deadlock in locking" },
    { t: "p", text: "Locking makes transactions wait, and waiting can form a cycle. T₁ holds a lock on A and asks for B; T₂ holds B and asks for A: **deadlock**. Two-phase locking does not prevent it, and conservative 2PL avoids it only by demanding all locks in advance. The database can **detect** deadlock by looking for a cycle in the **wait-for graph** (an edge Tᵢ → Tⱼ when Tᵢ waits for a lock held by Tⱼ) and abort a victim; or **prevent** it with a rule based on **timestamps**." },
    { t: "p", text: "Each transaction receives a **timestamp** when it starts: a smaller timestamp means **older**. Suppose Tᵢ requests a lock that Tⱼ holds. **Wait-die** (non-preemptive): if Tᵢ is **older** than Tⱼ, Tᵢ **waits**; if Tᵢ is **younger**, it **dies** (is aborted and restarted). **Wound-wait** (preemptive): if Tᵢ is **older**, it **wounds** Tⱼ (Tⱼ is aborted and restarted); if Tᵢ is **younger**, it **waits**. In both schemes the transactions that wait are in a fixed age order, so there is **never a cycle: no deadlock**." },
    { t: "fig", id: "d9-f2" },
    { t: "p", text: "Starvation: a killed transaction is **restarted with its original timestamp**. It therefore gets older relative to everyone else as time passes, and sooner or later it is the oldest and nobody can kill it: **no starvation**. (If it were restarted with a new timestamp, it could be killed again and again.)" },
    { t: "p", text: "GATE 2017 describes the rule: T₁ holds a lock on R and T₂ requests a conflicting lock; 'if TS(T₂) < TS(T₁) then T₁ is killed, else T₂ waits', with timestamps from Lamport's clock and killed transactions restarted with the same timestamp. T₂ is older (smaller timestamp) and requests a lock held by the younger T₁: the older one kills the holder; a younger requester waits. That is **wound-wait**. It is **deadlock-free**, because waiting is always from younger to older, and **starvation-free**, because of the unchanged timestamp: **option A**." },
    { t: "ex", id: "d9-e3" },
    { t: "trap", i: 0 },

    { t: "h2", text: "Timestamp ordering and the Thomas write rule" },
    { t: "p", text: "The **timestamp-ordering** (TO) protocol uses no locks. Each transaction T has a timestamp TS(T). Each item X keeps two stamps: **R-timestamp(X)**, the largest timestamp of a transaction that read X, and **W-timestamp(X)**, the largest timestamp of a transaction that wrote it. The protocol makes the schedule equivalent to the serial order of the timestamps, and aborts any operation that would break it." },
    { t: "p", text: "**Read by T**: if TS(T) < W-timestamp(X), T would read a value 'from its future' (already overwritten by a younger transaction): **abort T**; otherwise perform the read and set R-timestamp(X) = max(R-timestamp(X), TS(T)). **Write by T**: if TS(T) < R-timestamp(X), a younger transaction has already read the old value: **abort T**; if TS(T) < W-timestamp(X), T is writing a value that a younger transaction has already overwritten; otherwise perform the write and set W-timestamp(X) = TS(T)." },
    { t: "p", text: "The **Thomas write rule** changes one case. When T writes X and TS(T) < W-timestamp(X) (but not below R-timestamp), the write is **obsolete**: a younger transaction has already written X, and no one will ever need T's value. Instead of aborting T, the rule **ignores the write** and carries on. This accepts schedules that basic timestamp ordering would reject, and they can be **view serializable but not conflict serializable** (they contain blind writes). That is the content of statement II of GATE 2019." },
    { t: "p", text: "Timestamp ordering is deadlock-free (no waiting) but can **starve** a transaction that is aborted again and again, and it does not by itself ensure recoverability. **Validation** (optimistic) protocols let transactions run without locks, in a read phase, a validation phase and a write phase, and abort at validation time if a conflict has occurred: good when conflicts are rare." },
    { t: "code", text: `#include <stdio.h>

int main(void) {
    /* GATE 2017 FN Q51: T1 holds R, T2 requests it; "if TS(T2) < TS(T1) then T1 is killed else T2 waits" */
    int ts_holder = 5, ts_requester = 3;
    printf("%s ", ts_requester < ts_holder ? "kill" : "wait");       /* the older requester wounds the younger holder */
    ts_holder = 3; ts_requester = 5;
    printf("%s ", ts_requester < ts_holder ? "kill" : "wait");       /* a younger requester waits for the older holder */

    /* timestamp ordering on w2(X) then w1(X) with TS(T1) = 1 < TS(T2) = 2 and no read of X */
    int wts = 2, ts = 1, rts = 0;
    int basic = (ts < rts || ts < wts) ? 1 : 0;                       /* basic TO: the late write aborts T1 */
    int thomas_skip = (ts >= rts && ts < wts);                        /* Thomas write rule: ignore the obsolete write instead */
    printf("%s %s\\n", basic ? "abort" : "write", thomas_skip ? "skip" : "write");
    return 0;
}`, out: "kill wait abort skip", file: "wound_wait_and_thomas.c" },
    { t: "ex", id: "d9-e4" },

    { t: "h2", text: "Granularity, phantoms and isolation levels" },
    { t: "p", text: "Locks can be taken on a whole database, a table, a page or a row. **Multiple-granularity locking** lets a transaction lock at the level that suits it, with **intention locks** on the ancestors: before locking a row in X mode, a transaction takes an **IX** lock on its table; before S mode, an **IS**. A table lock then conflicts with the intention locks of other transactions without having to inspect every row." },
    { t: "p", text: "A **phantom** is a row that appears between two reads of the same query because another transaction inserted it: locking the rows that exist does not stop it. It is prevented by locking the **range** or the index. The SQL standard defines four **isolation levels**, from weakest to strongest: **read uncommitted** (dirty reads allowed), **read committed** (no dirty reads), **repeatable read** (no unrepeatable reads) and **serializable** (no phantoms: fully serializable). Weaker levels run faster and allow more anomalies." },
    { t: "table", head: ["Isolation level", "Dirty read", "Unrepeatable read", "Phantom"], rows: [
      ["Read uncommitted", "possible", "possible", "possible"], ["Read committed", "no", "possible", "possible"], ["Repeatable read", "no", "no", "possible"], ["Serializable", "no", "no", "no"],
    ], caption: "The SQL isolation levels." },

    { t: "h2", text: "Chapter summary" },
    { t: "ul", items: ["Locks: S is shared (reads), X is exclusive; only S-S is compatible.", "2PL: a growing phase then a shrinking phase; after the first release no lock can be acquired. It permits only serializable schedules; it can deadlock.", "Strict 2PL holds X locks to the end (serializable and recoverable); rigorous holds all locks; conservative takes all locks first and cannot deadlock.", "Wait-die and wound-wait prevent deadlock with timestamps; restart with the original timestamp prevents starvation.", "Timestamp ordering: reads and writes are checked against the item's R and W timestamps; late operations abort. Thomas write rule skips an obsolete write: view serializable, not always conflict serializable.", "Phantoms need range or index locks; isolation levels trade anomalies for speed."] },
    { t: "gate" },
  ],
  blocks: [
    { type: "figure", id: "d9-f1", caption: "The lock compatibility matrix. A request is granted only when it is compatible with every lock already held on the item.", alt: "A table of the requested lock against the held lock with yes or no for each combination.", fig: { kind: "trace", title: "Can the request be granted?", cols: ["requested ↓  held →", "none", "S", "X"], rows: [
      { cells: ["S", "yes", "yes", "no"], tone: "ok" }, { cells: ["X", "yes", "no", "no"], tone: "bad" },
    ] } },
    { type: "figure", id: "d9-f2", caption: "What happens when Ti requests a lock held by Tj, in the two timestamp-based prevention schemes. In both, the waiting transactions are ordered by age, so no cycle can form.", alt: "A table of wait-die and wound-wait with the outcome for an older and a younger requester.", fig: { kind: "trace", title: "Ti requests a lock held by Tj", cols: ["scheme", "Ti older than Tj", "Ti younger than Tj"], rows: [
      { cells: ["wait-die", "Ti waits", "Ti dies (aborted)"] }, { cells: ["wound-wait", "Ti wounds Tj (Tj aborted)", "Ti waits"] }, { cells: ["both", "no deadlock; no starvation if restarted with the original timestamp", ""], tone: "ok" },
    ] } },

    { type: "example", id: "d9-e1", level: "gate", title: "GATE CS 2024 (afternoon), Q31 · 1 mark · MSQ: statements about two-phase locking", file: "gate2024_an_q31.txt", given: `Which statements about 2PL are TRUE? A) 2PL permits only serializable schedules   B) a transaction always locks the item just before every operation and releases it just after   C) once a lock is released on any item in a transaction, no more locks can be obtained in it   D) a deadlock is possible with 2PL`, find: "The true statements.", steps: [
      { say: "A: the lock-point argument. C: the definition of the shrinking phase.", result: "A, C true" },
      { say: "B releases before acquiring the next lock: that is not 2PL.", result: "B false" },
      { say: "Two transactions can hold one lock each and ask for the other's.", result: "D true" },
    ], answer: "A, C, D", check: "2PL fixes serializability, not deadlock." },
    { type: "example", id: "d9-e2", level: "gate", title: "GATE CS 2019 (forenoon), Q27 · 1 mark · strict 2PL and the Thomas write rule", file: "gate2019_fn_q27.txt", given: `I: strict two-phase locking generates conflict serializable schedules that are also recoverable. II: timestamp ordering with Thomas' write rule can generate view serializable schedules that are not conflict serializable.
A) I only   B) II only   C) both   D) neither`, find: "The true statements.", steps: [
      { say: "I: 2PL gives serializability; holding X locks to the end gives strictness and so recoverability.", result: "I true" },
      { say: "II: ignoring an obsolete blind write gives a schedule that is view but not conflict serializable.", result: "II true" },
    ], answer: "C", check: "The program in this chapter shows the basic rule aborting and the Thomas rule skipping the same late write." },
    { type: "example", id: "d9-e3", level: "gate", title: "GATE CS 2017 (forenoon), Q51 · 2 marks · the timestamp rule that prevents deadlock", file: "gate2017_fn_q51.txt", given: `Unique timestamps by Lamport's clock. T1 holds a lock on R; T2 requests a conflicting lock. Rule: if TS(T2) < TS(T1) then T1 is killed, else T2 waits. A killed transaction restarts with the same timestamp. Which is TRUE?
A) deadlock-free and starvation-free   B) deadlock-free but not starvation-free   C) starvation-free but not deadlock-free   D) neither`, find: "The properties.", steps: [
      { say: "An older requester kills the younger holder; a younger requester waits: this is wound-wait. Waiting is always younger to older: no cycle.", result: "deadlock-free" },
      { say: "A restarted transaction keeps its timestamp, so it eventually becomes the oldest and cannot be killed.", result: "starvation-free" },
    ], answer: "A", check: "The program prints kill for an older requester and wait for a younger one." },
    { type: "example", id: "d9-e4", level: "edge", title: "Timestamp ordering and the Thomas write rule", file: "to_edge.txt", given: `T1 (timestamp 1) and T2 (timestamp 2). The schedule is w2(X) then w1(X); nobody reads X. What do basic timestamp ordering and the Thomas write rule do with w1(X)?`, find: "The decisions.", steps: [
      { say: "After w2(X), W-timestamp(X) = 2. T1's write has TS = 1 < 2: it arrives too late.", result: "late write" },
      { say: "Basic TO aborts T1. The Thomas rule sees that no one read X, so the write is obsolete and ignores it.", result: "abort / skip" },
    ], answer: "basic: abort T1; Thomas: skip the write", check: "The final value of X is T2's in both cases; with the Thomas rule T1 survives." },

    { type: "trap", wrong: "Two-phase locking prevents deadlock.", tempting: "It is a careful, ordered protocol, so it should be safe.", whyWrong: "2PL guarantees serializability, not freedom from deadlock. T1: lock A then B; T2: lock B then A is perfectly 2PL, and can deadlock. Only conservative 2PL (all locks up front) and the timestamp schemes wait-die and wound-wait avoid it.", rule: "2PL = serializable; deadlock needs a separate remedy.", ex: { text: "T1 holds A and asks for B while T2 holds B and asks for A: a cycle in the wait-for graph." } },

    { type: "gate", text: "Real GATE questions solved in this chapter, three of them: 2024 AN Q31 · 2019 FN Q27 · 2017 FN Q51. Know the rule of each protocol exactly and test each statement against it." },
    { type: "recall", cards: [
      { q: "Which lock pair is compatible?", a: "Shared with shared." },
      { q: "The two phases of 2PL?", a: "Growing (acquire only), then shrinking (release only)." },
      { q: "What does 2PL guarantee?", a: "Conflict serializable schedules; not freedom from deadlock." },
      { q: "Strict 2PL holds?", a: "All exclusive locks until commit or abort." },
      { q: "Conservative 2PL?", a: "Takes all locks before starting; no deadlock." },
      { q: "Wait-die against wound-wait?", a: "Wait-die: the older waits, the younger dies. Wound-wait: the older wounds the holder, the younger waits." },
      { q: "Why restart with the same timestamp?", a: "So the transaction eventually becomes the oldest: no starvation." },
      { q: "The Thomas write rule?", a: "Ignore an obsolete write instead of aborting." },
      { q: "What is a phantom?", a: "A row that appears between two reads of the same query." },
      { q: "An intention lock?", a: "A lock on an ancestor to announce locking at a lower level." },
    ] },
    { type: "check", questions: [
      { id: "d9c1", kind: "MCQ", marks: 1, q: "Which pair of locks can be held on an item by different transactions at the same time?", options: ["S and S", "S and X", "X and X", "None"], answer: "A", solution: "Only shared with shared." },
      { id: "d9c2", kind: "MSQ", marks: 2, q: "Which are true?", options: ["2PL can deadlock", "Strict 2PL schedules are recoverable", "Conservative 2PL can deadlock", "Wound-wait avoids deadlock"], answer: "A, B, D", solution: "Conservative 2PL takes all locks first and cannot deadlock." },
      { id: "d9c3", kind: "MCQ", marks: 1, q: "In wait-die a younger transaction requesting a lock held by an older one", options: ["Waits", "Dies", "Wounds the holder", "Proceeds"], answer: "B", solution: "The younger requester is aborted." },
      { id: "d9c4", kind: "NAT", marks: 2, q: "Timestamp ordering: W-timestamp(X) = 5, R-timestamp(X) = 3; T with TS = 4 wants to read X. The read is allowed if its timestamp is at least the W-timestamp. Is it? (1 for yes, 0 for no)", answer: "0", solution: "4 < 5: T would read from its future; T is aborted." },
      { id: "d9c5", kind: "MCQ", marks: 1, q: "The isolation level that still allows phantoms but not unrepeatable reads is", options: ["Read uncommitted", "Read committed", "Repeatable read", "Serializable"], answer: "C", solution: "Repeatable read." },
      { id: "d9c6", kind: "MCQ", marks: 1, q: "A killed transaction restarted with a new timestamp may", options: ["Starve", "Never be killed", "Deadlock", "Skip its writes"], answer: "A", solution: "It may be killed again and again." },
      { id: "d9c7", kind: "NAT", marks: 2, q: "Basic timestamp ordering with W-timestamp(X) = 7, R-timestamp(X) = 2: a transaction with TS = 4 writes X. The Thomas write rule does what? (1 skip the write, 2 abort, 3 perform the write)", answer: "1", solution: "4 ≥ R-timestamp and 4 < W-timestamp: the write is obsolete." },
      { id: "d9c8", kind: "MSQ", marks: 2, q: "Which hold X locks until commit or abort?", options: ["Strict 2PL", "Rigorous 2PL", "Basic 2PL", "Conservative 2PL after start"], answer: "A, B", solution: "Basic 2PL may release early; conservative 2PL releases per its own rule." },
    ] },
    { type: "practice", links: [{ label: "Real GATE questions on concurrency control", sub: "Databases", href: "/topics/database-management-systems-dbms" }, { label: "Previous-year patterns", sub: "the last chapter", href: "/study/concurrency-control" }] },
    { type: "links", prereq: ["Transactions (D8)", "Deadlock (Operating Systems S3)"], usedIn: ["Practice (D10)"], cross: ["Operating Systems: synchronisation"] },
  ],
};
