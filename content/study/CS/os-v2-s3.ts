import type { Topic } from "@/lib/study/schema";

/**
 * Operating Systems chapter S3 "Deadlock" (29 Nov 2026). The four necessary conditions, resource-allocation and wait-for graphs, prevention, avoidance with safe states and the Banker's algorithm,
 * the n(k - 1) + 1 rule, detection and recovery, and livelock and starvation. Real GATE questions (texts from public/data/questions.json), each re-solved here, nine in all: 2026 FN Q29 (A, C),
 * Q35 (6), 2025 AN Q48 (C, D), 2022 FN Q26 (A, D), 2021 AN Q13 (A, B, C), 2019 FN Q43 (A), 2018 FN Q34 (2), Q49 (A), 2017 AN Q42 (B).
 * Programs compiled and run with gcc: a Banker's safety check for the two allocation tables; the minimum number of instances that makes a system deadlock-free.
 */
export const chapterS3: Topic = {
  id: "cs.os.v2.dead3",
  title: "Deadlock",
  no: "S3",
  book: [
    { t: "p", text: "Two cars meet on a one-lane bridge, and neither will back up. Each holds a part of the road the other needs, and each waits for the other. That is a **deadlock**: a set of processes each waiting for a resource that another process in the set holds, so that none of them can ever go on. Deadlock needs no mistake in any single process; it comes from the way they share resources." },
    { t: "p", text: "Deadlock is a small, rule-based topic, and it is predictable in the paper: nine real questions, all medium or hard. They ask for the necessary conditions, for cycles in a graph, for the Banker's algorithm and for the smallest number of resource instances that makes deadlock impossible. Each reduces to a table or a formula." },
    { t: "p", text: "By the end of this chapter you will be able to:" },
    { t: "ul", items: ["state the four necessary conditions for deadlock;", "read a resource-allocation graph and a wait-for graph and find a deadlock;", "say which condition each prevention method removes;", "decide whether a state is safe, and find a safe sequence with the Banker's algorithm;", "find the smallest number of instances that makes deadlock impossible;", "describe detection and recovery, and tell deadlock from starvation and livelock."] },

    { t: "h2", text: "What a deadlock needs" },
    { t: "p", text: "A process uses a resource in three steps: **request**, **use**, **release**. A deadlock can occur only if **all four** of the following hold at the same time. **Mutual exclusion**: a resource can be held by only one process at a time. **Hold and wait**: a process holding some resources is waiting for others. **No preemption**: a resource cannot be taken from the process that holds it; the holder must release it. **Circular wait**: there is a cycle of processes, each waiting for a resource held by the next." },
    { t: "p", text: "The four are **necessary**, not sufficient: with all four a deadlock is possible, and removing any one makes it impossible. Circular wait is the one that matches the picture: P1 waits for P2, P2 for P3, P3 for P1. GATE 2022 asks which statements about deadlock are true, and the first is 'circular wait is a necessary condition': **true**." },
    { t: "callout", kind: "key", text: "Deadlock needs all four: mutual exclusion, hold and wait, no preemption, circular wait. Break any one and deadlock cannot occur." },

    { t: "h2", text: "Resource-allocation and wait-for graphs" },
    { t: "p", text: "A **resource-allocation graph** (RAG) draws processes and resource types as nodes. A **request edge** goes from a **process to a resource** (P → R): the process waits for it. An **assignment edge** goes from a **resource to a process** (R → P): the resource is held by the process. GATE 2026 asks which statements about deadlock are false, and one of them says that an assignment edge is drawn from a process to a resource: that is **false**, the arrow of an assignment goes from the resource to the process." },
    { t: "p", text: "If every resource has **one instance**, a **cycle** in the graph means a deadlock, always. If a resource type has **several instances**, a cycle is **necessary but not sufficient**: another process outside the cycle may release an instance and break it. So 'in a system where each resource has more than one instance, a cycle in the wait-for graph indicates a deadlock' is **false** (GATE 2022 option B). And if **every edge is an assignment edge**, nobody is waiting, so there is no deadlock (option D, true)." },
    { t: "p", text: "A **wait-for graph** is the RAG with the resource nodes removed: an edge P → Q means P waits for a resource that Q holds. It is simpler to read and to search for a cycle." },
    { t: "p", text: "Use it on GATE 2025. The resources R1 to R4 (one instance each) are assigned to P1 to P4. The claims say P1 waits for R2 (held by P2), P2 for R3 (held by P3), P3 for R1 (held by P1), P2 for R4 (held by P4) and P4 for R2 (held by P2). The wait-for edges are P1 → P2, P2 → P3, P3 → P1, P2 → P4, P4 → P2. There are two cycles: P1 → P2 → P3 → P1 and P2 → P4 → P2. Aborting P2, which is in both, breaks both: the system is free of deadlock (**C**). Aborting P1 and P4 breaks the first cycle (P1 is in it) and the second (P4 is in it): also free (**D**). Aborting only P1 or only P3 leaves the cycle P2 ↔ P4 (**A and B are false**)." },
    { t: "fig", id: "s3-f1" },
    { t: "ex", id: "s3-e1" },
    { t: "ex", id: "s3-e2" },

    { t: "h2", text: "Prevention, avoidance, detection" },
    { t: "p", text: "There are four ways to treat deadlock. **Ignore** it (the ostrich algorithm; what most general-purpose systems do). **Prevent** it by making one of the four conditions impossible. **Avoid** it by deciding each request with knowledge of the future needs. **Detect and recover**." },
    { t: "p", text: "**Prevention** attacks one condition. Break **mutual exclusion**: make resources shareable (only possible for some). Break **hold and wait**: a process must request all its resources at once, or release what it holds before asking (low utilisation, possible starvation). Break **no preemption**: take resources away from a waiting process. Break **circular wait**: number the resources and require every process to request them in **increasing order**, so no cycle can form. This is the usual practical rule, for example always taking locks in a fixed order." },
    { t: "p", text: "**Avoidance** lets all four conditions hold but refuses a request that could lead to deadlock. It needs each process to declare its **maximum** need in advance. The **Banker's algorithm** is the avoidance algorithm, **not a prevention** method, which is why 'Banker's algorithm is used to prevent deadlocks' is one of the false statements of GATE 2026." },

    { t: "h2", text: "Safe states and the Banker's algorithm" },
    { t: "p", text: "The state of the system is **safe** if there is some order of the processes, a **safe sequence**, in which each can get all it may still ask for, finish and release everything it holds, so that the next one can do the same. An **unsafe** state is not yet a deadlock, but the OS can no longer promise to avoid one. **Deadlock states are unsafe; a safe state is never deadlocked.** An unsafe state does not necessarily lead to deadlock (a process may never ask for its maximum), so 'an unsafe state means deadlock will necessarily occur' is false (GATE 2022 option C)." },
    { t: "p", text: "The **Banker's algorithm** keeps three matrices. **Allocation**: what each process holds now. **Max**: the most each may ask for. **Need = Max − Allocation**. And a vector **Available**: what is free. To test safety, repeat: find a process whose Need is at most Available in every resource; pretend it runs to the end and adds its Allocation to Available; mark it done. If all processes are marked done, the state is safe, and the order of marking is a safe sequence. If at some point no unfinished process has Need ≤ Available, the state is unsafe." },
    { t: "p", text: "Work GATE 2018. There are three resources E, F, G and four processes. Allocation: P0 (1,0,1), P1 (1,1,2), P2 (1,0,3), P3 (2,0,0). Max: P0 (4,3,1), P1 (2,1,4), P2 (1,3,3), P3 (5,4,1). Available: E 3, F 3, G 0. The Need is P0 (3,3,0), P1 (1,0,2), P2 (0,3,0), P3 (3,4,1). P0 needs (3,3,0), which fits (3,3,0): it runs, and Available becomes (4,3,1). P1 needs G = 2 and only 1 is free: skip. P2 needs (0,3,0): fits; Available becomes (5,3,4). Now P1 fits: Available (6,4,6). P3 fits. The safe sequence is **P0, P2, P1, P3**, so the state is **safe (A)**." },
    { t: "fig", id: "s3-f2" },
    { t: "code", text: `#include <stdio.h>

/* Banker's safety check: m resources, n processes; prints a safe sequence or "unsafe" */
static void safe(int n, int m, int base, int alloc[][3], int need[][3], int avail[3]) {
    int done[4] = {0, 0, 0, 0}, order[4], k = 0, progress = 1;
    while (progress) {
        progress = 0;
        for (int p = 0; p < n; p++) {
            if (done[p]) continue;
            int ok = 1;
            for (int r = 0; r < m; r++) if (need[p][r] > avail[r]) ok = 0;
            if (!ok) continue;
            for (int r = 0; r < m; r++) avail[r] += alloc[p][r];    /* it finishes and releases everything */
            done[p] = 1; order[k++] = p; progress = 1;
        }
    }
    if (k < n) { printf("unsafe\\n"); return; }
    for (int i = 0; i < n; i++) printf("P%d%s", order[i] + base, i + 1 < n ? " " : "\\n");
}

int main(void) {
    int a1[4][3] = {{1, 0, 1}, {1, 1, 2}, {1, 0, 3}, {2, 0, 0}};
    int n1[4][3] = {{3, 3, 0}, {1, 0, 2}, {0, 3, 0}, {3, 4, 1}};   /* Max - Allocation, GATE 2018 */
    int v1[3] = {3, 3, 0};
    safe(4, 3, 0, a1, n1, v1);
    int a2[4][3] = {{3, 0, 0}, {1, 0, 0}, {3, 0, 0}, {0, 0, 0}};   /* three processes, one resource: 9 tape drives */
    int n2[4][3] = {{4, 0, 0}, {5, 0, 0}, {2, 0, 0}, {0, 0, 0}};   /* Max - Allocation, GATE 2017 */
    int v2[3] = {2, 0, 0};
    safe(3, 1, 1, a2, n2, v2);                                      /* the tape-drive processes are P1 to P3 */
    return 0;
}`, out: "P0 P2 P1 P3\nP3 P1 P2", file: "bankers.c" },
    { t: "ex", id: "s3-e3" },
    { t: "p", text: "The second state, GATE 2017, has 9 tape drives and three processes with allocation 3, 1, 3 and maximum 7, 6, 5. The free drives are 9 − 7 = 2 and the needs are 4, 5, 2. Only P3 (need 2) can go; it releases 3 and Available is 5; then P1 (need 4) goes, Available 8; then P2. A safe sequence exists, so the state is **safe**. Is it **deadlocked**? No: nobody is waiting for a resource that cannot be given, since a deadlock means a waiting cycle that exists now. The answer is **safe, not deadlocked (B)**." },
    { t: "ex", id: "s3-e4" },
    { t: "trap", i: 0 },

    { t: "h2", text: "How many instances make deadlock impossible" },
    { t: "p", text: "A famous short formula. Suppose n processes share a resource of which there are R identical instances, each process needs at most k instances, and each asks for one at a time. The worst case for deadlock is when every process holds **k − 1** instances and asks for one more: n(k − 1) instances are in use and everyone is stuck. As long as **one instance is left over**, some process can get its last one, finish and release k, and the others follow. So the system is deadlock-free when **R ≥ n(k − 1) + 1**." },
    { t: "p", text: "GATE 2026: 5 processes, at most two instances each; the least number of instances is 5 × (2 − 1) + 1 = **6**. GATE 2018: 3 processes sharing 4 instances; the largest k such that deadlock is impossible satisfies 3(k − 1) + 1 ≤ 4, so k − 1 ≤ 1 and **k = 2**. With k = 3 deadlock is possible: the three processes can hold 2, 1 and 1 instances, all four in use, and each still wants more." },
    { t: "code", text: `#include <stdio.h>

static int min_instances(int n, int k) { return n * (k - 1) + 1; }   /* deadlock-free when R is at least this */

int main(void) {
    int best_k = 1;
    for (int k = 1; k <= 10; k++) if (min_instances(3, k) <= 4) best_k = k;   /* 3 processes, 4 instances */
    printf("%d %d\\n", min_instances(5, 2), best_k);                          /* GATE 2026 and GATE 2018 */
    return 0;
}`, out: "6 2", file: "min_instances.c" },
    { t: "ex", id: "s3-e5" },
    { t: "p", text: "A variant, GATE 2019: n processes, process i holds X_i instances and may ask for at most Y_i more, all instances are in use, and exactly two processes p and q have Y = 0 (they can finish at once). Which condition guarantees that **no other** process can ever finish? After p and q finish and release X_p + X_q instances, any other process k needs Y_k. If X_p + X_q is **less than the smallest** Y_k of the others, none of them can get what it needs: **X_p + X_q < min Y_k (option A)**." },
    { t: "ex", id: "s3-e6" },

    { t: "h2", text: "Detection, recovery, starvation and livelock" },
    { t: "p", text: "Instead of preventing deadlock, a system can let it happen and **detect** it. With single-instance resources the OS searches the **wait-for graph** for a cycle. With multi-instance resources it runs a detection algorithm like the Banker's safety check on the actual requests: processes whose requests cannot be met are deadlocked. Detection runs periodically or when the processor is idle." },
    { t: "p", text: "**Recovery** breaks the deadlock. Either **terminate** processes (all of them, or one at a time until the cycle is broken, choosing the cheapest victim) or **preempt** resources from some processes and roll them back. The danger is **starvation**: the same process picked as victim again and again, so the OS counts rollbacks in the cost." },
    { t: "p", text: "Two relatives of deadlock are often confused with it. **Starvation**: a process waits for ever because others always get the resource first, although the system as a whole is making progress. **Livelock**: processes are not blocked but keep changing state in response to each other and make no progress, like two people in a corridor who both step aside the same way. GATE 2021 shows a scheme in which a process that wants a resource terminates its owner and restarts it. No process waits, so **deadlock cannot occur** (A); but the processes can kill each other again and again (**livelock, B**), and a process can be killed over and over (**starvation, C**); mutual exclusion is not violated (D is false). The answer is **A, B and C**." },
    { t: "ex", id: "s3-e7" },
    { t: "table", head: ["Approach", "What it does", "Example"], rows: [
      ["Prevention", "makes one of the four conditions impossible", "request resources in a fixed order (no circular wait)"], ["Avoidance", "refuses requests that lead to unsafe states", "Banker's algorithm (needs maximum claims)"],
      ["Detection and recovery", "lets deadlock happen, finds it, breaks it", "wait-for graph cycle, then terminate or preempt"], ["Ignore", "assumes it is rare", "most general-purpose systems"],
    ], caption: "The four treatments of deadlock." },

    { t: "h2", text: "Chapter summary" },
    { t: "ul", items: ["Four conditions: mutual exclusion, hold and wait, no preemption, circular wait. All are needed.", "RAG: request edge process → resource; assignment edge resource → process. One instance: a cycle is a deadlock. Several instances: a cycle is necessary, not sufficient.", "Prevention removes a condition (resource ordering kills circular wait). Avoidance (Banker's) is not prevention.", "Safe: a sequence exists. Deadlocked states are unsafe; unsafe does not mean deadlocked; safe is never deadlocked.", "Banker's: Need = Max − Allocation; repeatedly run any process with Need ≤ Available.", "Deadlock-free when R ≥ n(k − 1) + 1.", "Detection: cycle in the wait-for graph; recovery: terminate or preempt, watching for starvation.", "Livelock: moving but no progress. Starvation: never served."] },
    { t: "gate" },
  ],
  blocks: [
    { type: "figure", id: "s3-f1", caption: "The wait-for graph of GATE 2025 AN Q48 as a list of edges. Two cycles share the process P2; removing P2 breaks both.", alt: "A table of the wait-for edges and the cycles they form, with the effect of aborting different processes.", fig: { kind: "trace", title: "Edges: P1→P2, P2→P3, P3→P1, P2→P4, P4→P2", cols: ["abort", "cycle P1→P2→P3→P1", "cycle P2→P4→P2", "deadlock free?"], rows: [
      { cells: ["P1", "broken", "remains", "no"], tone: "bad" }, { cells: ["P2", "broken", "broken", "yes"], tone: "ok" }, { cells: ["P3", "broken", "remains", "no"], tone: "bad" }, { cells: ["P1 and P4", "broken", "broken", "yes"], tone: "ok" },
    ] } },
    { type: "figure", id: "s3-f2", caption: "The safety check of GATE 2018 FN Q49. Each row shows the process that fits, and the Available vector after it releases its allocation. All four finish, so the state is safe.", alt: "A table of the steps of the Banker's safety check with the process chosen and the available vector.", fig: { kind: "trace", title: "Available starts at (3, 3, 0)", cols: ["step", "process", "need", "available after"], rows: [
      { cells: [1, "P0", "(3, 3, 0)", "(4, 3, 1)"] }, { cells: [2, "P2", "(0, 3, 0)", "(5, 3, 4)"] }, { cells: [3, "P1", "(1, 0, 2)", "(6, 4, 6)"] }, { cells: [4, "P3", "(3, 4, 1)", "(8, 4, 6)"], tone: "ok" },
    ] } },

    { type: "example", id: "s3-e1", level: "gate", title: "GATE CS 2026 (forenoon), Q29 · 1 mark · MSQ: false statements about deadlock", file: "gate2026_fn_q29.txt", given: `Which of the following statements is/are FALSE?
A) Banker's algorithm is used to prevent deadlocks   B) deadlock formation can be prevented by ensuring that hold and wait is not allowed   C) an assignment edge in a resource allocation graph is marked from a process to a resource   D) a safe state guarantees that all processes can finish without formation of a deadlock`, find: "The false statements.", steps: [
      { say: "The Banker's algorithm is avoidance, not prevention.", result: "A false" },
      { say: "Preventing hold and wait removes a necessary condition.", result: "B true" },
      { say: "An assignment edge goes from the resource to the process.", result: "C false" },
      { say: "A safe state has a safe sequence in which everyone finishes.", result: "D true" },
    ], answer: "A, C", check: "Request edge: process → resource. Assignment edge: resource → process." },
    { type: "example", id: "s3-e2", level: "gate", title: "GATE CS 2025 (afternoon), Q48 and 2022 (forenoon), Q26 · MSQ: the graph and the conditions", file: "gate2025_an_q48.txt", given: `2025: R1→P1, R2→P2, R3→P3, R4→P4 assigned; P1 waits for R2, P2 for R3 and R4, P3 for R1, P4 for R2. Which makes the system deadlock free: A) abort P1   B) abort P3   C) abort P2   D) abort P1 and P4? 2022: which are true: A) circular wait is necessary   B) with several instances a cycle in the wait-for graph means deadlock   C) an unsafe state necessarily leads to deadlock   D) if every edge of the RAG is an assignment edge there is no deadlock?`, find: "The two sets of answers.", steps: [
      { say: "2025: wait-for edges P1→P2, P2→P3, P3→P1, P2→P4, P4→P2: two cycles through P2.", result: "C, D" },
      { say: "2022: A true; B false (several instances); C false (unsafe is not deadlocked); D true (no one waits).", result: "A, D" },
    ], answer: "2025: C, D. 2022: A, D", check: "Single instance: cycle means deadlock. Several: only possible." },
    { type: "example", id: "s3-e3", level: "gate", title: "GATE CS 2018 (forenoon), Q49 · 2 marks · is the state safe", file: "gate2018_fn_q49.txt", given: `Three resources E, F, G; four processes. Allocation: P0 (1,0,1), P1 (1,1,2), P2 (1,0,3), P3 (2,0,0). Max: P0 (4,3,1), P1 (2,1,4), P2 (1,3,3), P3 (5,4,1). Available: 3 of E, 3 of F. Which is true?
A) safe   B) not safe, but would be safe with one more E   C) … one more F   D) … one more G`, find: "The state.", steps: [
      { say: "Need = Max − Allocation; Available is (3, 3, 0).", result: "P0 (3,3,0), P1 (1,0,2), P2 (0,3,0), P3 (3,4,1)" },
      { say: "Run P0, then P2, then P1, then P3.", result: "safe sequence" },
    ], answer: "A", check: "The program in this chapter prints P0 P2 P1 P3." },
    { type: "example", id: "s3-e4", level: "gate", title: "GATE CS 2017 (afternoon), Q42 · 2 marks · tape drives: safe, deadlocked?", file: "gate2017_an_q42.txt", given: `9 tape drives. Allocation 3, 1, 3 and maximum 7, 6, 5 for P1, P2, P3. Which best describes the state?
A) safe, deadlocked   B) safe, not deadlocked   C) not safe, deadlocked   D) not safe, not deadlocked`, find: "The state.", steps: [
      { say: "Available = 9 − 7 = 2; needs 4, 5, 2.", result: "only P3 fits" },
      { say: "P3, then P1, then P2 all fit: a safe sequence.", result: "safe" },
      { say: "Nobody is waiting on a resource that cannot be given.", result: "not deadlocked" },
    ], answer: "B", check: "A safe state is never deadlocked." },
    { type: "example", id: "s3-e5", level: "gate", title: "GATE CS 2026 (forenoon), Q35 and 2018 (forenoon), Q34 · 1 mark each · instances for no deadlock", file: "gate2026_fn_q35.txt", given: `2026: 5 processes share k instances; each needs at most 2, one at a time. The least k for no deadlock? 2018: 3 processes share 4 instances; each needs at most K. The largest K that always avoids deadlock?`, find: "k and K.", steps: [
      { say: "n(k − 1) + 1 = 5 × 1 + 1.", result: "6" },
      { say: "3(K − 1) + 1 ≤ 4 gives K − 1 ≤ 1.", result: "K = 2" },
    ], answer: "6; 2", check: "The program prints 6 2." },
    { type: "example", id: "s3-e6", level: "gate", title: "GATE CS 2019 (forenoon), Q43 · 2 marks · when no other process can finish", file: "gate2019_fn_q43.txt", given: `n processes, process i holds X_i instances and may ask for at most Y_i more; all instances are in use; exactly two processes p and q have Y = 0. Which condition guarantees that no other process can complete?
A) X_p + X_q < min{Y_k of the others}   B) X_p + X_q < max{…}   C) min(X_p, X_q) ≥ min{…}   D) min(X_p, X_q) ≤ max{…}`, find: "The condition.", steps: [
      { say: "p and q finish and release X_p + X_q instances; nothing else is free.", result: "free = X_p + X_q" },
      { say: "No other process can finish if even the smallest request exceeds the free instances.", result: "X_p + X_q < min Y_k" },
    ], answer: "A", check: "'Max' in option B would only stop the largest request." },
    { type: "example", id: "s3-e7", level: "gate", title: "GATE CS 2021 (afternoon), Q13 · 2 marks · MSQ: a scheme that terminates the owner of a resource", file: "gate2021_an_q13.txt", given: `A global lock L guards ownership. OwnResource(R): acquire L; if R is available, take it and release L; otherwise terminate the owner P after releasing its resources, acquire R, restart P, release L. Which are correct?
A) deadlock will not occur   B) the scheme may lead to livelock   C) the scheme may lead to starvation   D) the scheme violates mutual exclusion`, find: "The correct statements.", steps: [
      { say: "A requester never waits for an owner (it kills it), so no circular wait.", result: "A true" },
      { say: "Restarted processes can kill each other repeatedly without progress.", result: "B true" },
      { say: "A process can be terminated again and again.", result: "C true" },
      { say: "The resource is still owned by one process at a time.", result: "D false" },
    ], answer: "A, B, C", check: "Owner-killing replaces waiting by repeated restarts." },

    { type: "trap", wrong: "A cycle in the graph always means deadlock.", tempting: "'Circular wait' is a condition, so a cycle is a deadlock.", whyWrong: "That holds only when each resource has one instance. With several instances a process outside the cycle may hold an instance and release it, so the cycle can dissolve. A cycle is then necessary for deadlock, not sufficient.", rule: "One instance per resource: cycle = deadlock. Several instances: cycle = possible deadlock.", ex: { text: "GATE 2022 option B (several instances, cycle in the wait-for graph means deadlock) is false." } },

    { type: "gate", text: "Real GATE questions solved in this chapter, nine of them: 2026 FN Q29, Q35 · 2025 AN Q48 · 2022 FN Q26 · 2021 AN Q13 · 2019 FN Q43 · 2018 FN Q34, Q49 · 2017 AN Q42. Use n(k − 1) + 1 for the instance count and Need = Max − Allocation for safety." },
    { type: "recall", cards: [
      { q: "The four conditions for deadlock?", a: "Mutual exclusion, hold and wait, no preemption, circular wait." },
      { q: "Direction of a request edge and an assignment edge?", a: "Request: process to resource. Assignment: resource to process." },
      { q: "When does a cycle mean deadlock?", a: "When every resource has a single instance." },
      { q: "How to prevent circular wait?", a: "Number the resources; request them in increasing order." },
      { q: "Is the Banker's algorithm prevention?", a: "No: it is avoidance." },
      { q: "Need?", a: "Max − Allocation." },
      { q: "Safe against deadlocked?", a: "Safe: a safe sequence exists. A safe state is never deadlocked." },
      { q: "Instances for a deadlock-free system?", a: "R ≥ n(k − 1) + 1." },
      { q: "Livelock?", a: "Processes keep changing state but make no progress." },
      { q: "Detection with several instances?", a: "A Banker-style check on the actual requests." },
    ] },
    { type: "check", questions: [
      { id: "s3c1", kind: "NAT", marks: 1, q: "7 processes share a resource; each needs at most 4 instances, one at a time. The least number of instances for no deadlock is", answer: "22", solution: "7 × 3 + 1 = 22." },
      { id: "s3c2", kind: "MCQ", marks: 1, q: "Which prevents circular wait?", options: ["Request resources in a fixed order", "Request everything at once", "Preempt resources", "Allow sharing"], answer: "A", solution: "Ordering removes cycles; the others break other conditions." },
      { id: "s3c3", kind: "MSQ", marks: 2, q: "Which statements are true?", options: ["A safe state is never deadlocked", "An unsafe state is always deadlocked", "Need = Max − Allocation", "Prevention and avoidance are the same"], answer: "A, C", solution: "Unsafe states may never deadlock." },
      { id: "s3c4", kind: "NAT", marks: 2, q: "A single resource type has 10 instances; three processes hold 3, 2, 2 and have maxima 8, 5, 7. The number of free instances is", answer: "3", solution: "10 − 7 = 3." },
      { id: "s3c5", kind: "MCQ", marks: 2, q: "With the state above (Available 3; needs 5, 3, 5), the state is", options: ["Safe", "Unsafe", "Deadlocked", "Cannot be said"], answer: "A", solution: "P2 (need 3) runs, Available 5; P1 (need 5) runs, Available 8; P3 runs." },
      { id: "s3c6", kind: "MCQ", marks: 1, q: "Starvation differs from deadlock in that", options: ["Others still make progress", "Nobody makes progress", "Needs four conditions", "Only for disks"], answer: "A", solution: "Starvation is one process left out." },
      { id: "s3c7", kind: "NAT", marks: 2, q: "Four processes share 9 instances; each needs at most K one at a time. The largest K that always avoids deadlock is", answer: "3", solution: "4(K − 1) + 1 ≤ 9 gives K ≤ 3." },
      { id: "s3c8", kind: "MSQ", marks: 2, q: "Which break the hold-and-wait condition?", options: ["Request all resources at once", "Release held resources before asking for more", "Number the resources", "Preempt resources"], answer: "A, B", solution: "Numbering breaks circular wait; preemption breaks no-preemption." },
    ] },
    { type: "practice", links: [{ label: "Real GATE questions on deadlock", sub: "Operating Systems", href: "/topics/operating-system" }, { label: "CPU scheduling", sub: "the next chapter", href: "/study/scheduling" }] },
    { type: "links", prereq: ["Synchronisation (S2)"], usedIn: ["Databases: deadlock in transactions"], cross: ["Databases: concurrency control"] },
  ],
};
