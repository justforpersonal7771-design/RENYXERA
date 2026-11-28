import type { Topic } from "@/lib/study/schema";

/**
 * Operating Systems chapter S2 "Concurrency and synchronisation" (29 Nov 2026). Races and critical sections, the three requirements, locks and the test-and-set instruction, Peterson's solution,
 * semaphores, the producer-consumer, readers-writers and dining-philosophers problems, barriers, monitors, and the interleaving questions of the paper. Real GATE questions (texts from
 * public/data/questions.json), each re-solved here, 11 in all: 2026 AN Q51 (A, B, C), 2024 FN Q64 (A), 2024 AN Q44 (B, C), 2023 FN Q38 (C), 2022 FN Q19 (C), 2021 FN Q59 (A, B, D), 2021 AN Q41 (A, D),
 * 2020 FN Q38 (A), 2019 FN Q32 (80), 2018 FN Q50 (C), 2017 FN Q61 (D). Programs compiled and run with gcc: the lost-update enumerator; the semaphore ring that prints BCABCA; the interleavings of two threads.
 */
export const chapterS2: Topic = {
  id: "cs.os.v2.sync2",
  title: "Concurrency and synchronisation",
  no: "S2",
  book: [
    { t: "p", text: "When two processes or threads run at once and touch the same data, the result can depend on the exact order in which their instructions interleave. That is a **race condition**, and the bugs it causes are the hardest in programming, because they appear only on some runs. **Synchronisation** is the set of tools, locks, semaphores, monitors, that make concurrent code correct." },
    { t: "p", text: "Eleven real GATE questions come from this chapter, most of them for two marks. They are of three kinds: **interleavings** (what values can a shared variable end with?), **semaphore programs** (what is printed, can it deadlock, what does the code achieve?) and **classical problems** (producer-consumer). The method for all three is the same: write down the atomic steps and enumerate the orders that the semaphores allow." },
    { t: "p", text: "By the end of this chapter you will be able to:" },
    { t: "ul", items: ["recognise a race condition and a critical section, and state the three requirements of a solution;", "explain locks, test-and-set and Peterson's algorithm;", "trace a program with binary and counting semaphores;", "solve the producer-consumer problem with semaphores and assign the semaphores correctly;", "find the minimum and maximum of a shared variable under non-atomic updates;", "recognise a barrier, and decide when a semaphore program can deadlock."] },

    { t: "h2", text: "Races and critical sections" },
    { t: "p", text: "The statement `count = count + 1` is not one step. The machine does three: **load** count into a register, **add** 1, **store** the register back. If two threads execute it at once, both may load the same old value, and one of the two increments is lost. This is the **lost update**, the simplest race." },
    { t: "p", text: "The part of a program that touches shared data is its **critical section**. The aim is to let only one thread at a time be inside. A good solution has three properties. **Mutual exclusion**: at most one thread is in the critical section. **Progress**: if no thread is inside and some want to enter, the choice of who enters cannot be postponed for ever, and threads outside cannot block those that want in. **Bounded waiting**: a thread that wants to enter will enter after a bounded number of other threads have entered (no **starvation**)." },
    { t: "p", text: "How many results can a race give? Count the interleavings. For a variable D that three processes update non-atomically with D = D + 20, D = D − 50 and D = D + 10, starting at 100, each process reads D and later writes the result, and the reads and writes of the three can interleave in many ways. The final value is the one written **last**, which depends on what that process **read**. Enumerating the interleavings gives the possible values 50, 60, 70, 80, 110, 120 and 130. The smallest is 100 − 50 = 50 (the subtraction is the last write and read the original 100), and the largest 100 + 20 + 10 = 130 (the two additions both took effect and the subtraction was overwritten or went first and was lost). So Y − X = 130 − 50 = **80** (GATE 2019)." },
    { t: "code", text: `#include <stdio.h>

static int c[3] = {20, -50, 10};                       /* D = D + 20, D = D - 50, D = D + 10 */
static int minv = 1000, maxv = -1000;

static void go(int pc[3], int reg[3], int D) {
    int done = 1;
    for (int p = 0; p < 3; p++) {
        if (pc[p] == 2) continue;
        done = 0;
        int npc[3] = {pc[0], pc[1], pc[2]}, nreg[3] = {reg[0], reg[1], reg[2]}, nD = D;
        if (pc[p] == 0) nreg[p] = D;                    /* read D into a register */
        else nD = reg[p] + c[p];                        /* write register + constant back */
        npc[p]++;
        go(npc, nreg, nD);
    }
    if (done) { if (D < minv) minv = D; if (D > maxv) maxv = D; }
}

int main(void) {
    int pc[3] = {0, 0, 0}, reg[3] = {0, 0, 0};
    go(pc, reg, 100);
    printf("%d %d %d\\n", minv, maxv, maxv - minv);
    return 0;
}`, out: "50 130 80", file: "lost_update.c" },
    { t: "ex", id: "s2-e1" },
    { t: "callout", kind: "key", text: "Critical section: mutual exclusion, progress, bounded waiting. A non-atomic update is load, compute, store; the final value is what the last store wrote." },

    { t: "h2", text: "Locks, test-and-set and Peterson's solution" },
    { t: "p", text: "A **lock** (mutex) has two operations: **acquire**, which waits until the lock is free and takes it, and **release**. Code between them is a critical section. If a thread tries to acquire a **non-reentrant** lock that it already holds, it waits for itself for ever: a single thread and a single lock are enough for a deadlock. That is GATE 2017: the smallest x and y for which a program can deadlock are **x = 1, y = 1** (option D)." },
    { t: "ex", id: "s2-e2" },
    { t: "p", text: "A lock must be built from an **atomic** hardware instruction. **Test-and-set** reads a memory word and sets it to 1 in one indivisible step, returning the old value. A **spinlock** loops `while (test_and_set(&lock) == 1);` until it gets 0, then owns the lock. It wastes processor time while waiting (**busy waiting**), which is fine for very short critical sections on several processors and bad on one. **Compare-and-swap** is a similar instruction." },
    { t: "p", text: "**Peterson's algorithm** solves mutual exclusion for two threads with no special instruction, using two shared variables: `flag[i]` (thread i wants to enter) and `turn` (whose turn it is to give way). Thread i sets `flag[i] = true`, sets `turn = j`, and waits while `flag[j] && turn == j`. It satisfies mutual exclusion, progress and bounded waiting, if reads and writes happen in program order." },

    { t: "h2", text: "Semaphores" },
    { t: "p", text: "A **semaphore** is an integer with two atomic operations. **wait(S)** (also P or down) waits until S > 0 and then decrements it; **signal(S)** (V or up) increments it, waking a waiting thread if there is one. A **binary semaphore** has the values 0 and 1 and works as a lock. A **counting semaphore** starts at the number of units of a resource and allows that many threads in at once." },
    { t: "p", text: "A semaphore initialised to 1 around a critical section gives mutual exclusion: `wait(s); ...; signal(s);`. A semaphore initialised to 0 is a **signalling** device: one thread waits for an event that another announces. This second use is how a program forces an **order**. The questions use both." },
    { t: "p", text: "GATE 2022 asks which initial values make three threads print BCABCA…. T1 waits S3, prints C, signals S2; T2 waits S1, prints B, signals S3; T3 waits S2, prints A, signals S1. The first letter is B, so only T2 may start: S1 = 1 and S2 = S3 = 0. Then B runs and signals S3, which lets C run, which signals S2, which lets A run, which signals S1, and the cycle repeats: **S1 = 1, S2 = 0, S3 = 0** (option C). The semaphores form a ring that passes a single token." },
    { t: "code", text: `#include <stdio.h>

int main(void) {
    int S1 = 1, S2 = 0, S3 = 0;                         /* the initial values of option C */
    for (int k = 0; k < 9; k++) {
        if (S1 > 0)      { S1--; putchar('B'); S3++; }  /* T2 */
        else if (S3 > 0) { S3--; putchar('C'); S2++; }  /* T1 */
        else if (S2 > 0) { S2--; putchar('A'); S1++; }  /* T3 */
    }
    putchar('\\n');
    return 0;
}`, out: "BCABCABCA", file: "semaphore_ring.c" },
    { t: "ex", id: "s2-e3" },
    { t: "p", text: "GATE 2024 AN has two threads. T1: wait(s1); x = x + 1; print(x); wait(s2); signal(s1). T2: wait(s1); x = x + 1; print(x); signal(s2); signal(s1). With s1 = 1 and s2 = 0, if **T1 runs first** it prints 1 and then blocks at wait(s2) **still holding s1**; T2 cannot get s1, so both are stuck: **deadlock**, so C is possible and A (T1 then T2 printing 2) is not. If **T2 runs first** it prints 1, signals s2 and s1; T1 then prints 2 and passes wait(s2): B is possible; D (T2 first and T1 deadlocked) is not. The answer is **B and C**." },
    { t: "ex", id: "s2-e4" },
    { t: "p", text: "A counting semaphore allows several threads in. GATE 2023 has 5 threads that add 1 to X and 3 that subtract 1, from X = 10, each update wrapped in wait(s) and signal(s). With a **binary** semaphore only one thread is inside, the updates are atomic, and X ends at 10 + 5 − 3 = **12** whatever the order. With a **counting semaphore initialised to 2**, two threads can be inside at once, and the non-atomic updates can lose some; the smallest result is when every addition is lost and all three subtractions count: 10 − 3 = **7**. The minimum pair is **(12, 7), option C**." },
    { t: "ex", id: "s2-e5" },

    { t: "h2", text: "Semaphore programs: what is printed, what can happen" },
    { t: "p", text: "For a larger program the safest method is exhaustive: write each line as an atomic step, list the states (program counters, semaphore values, variables) and follow every choice of which thread moves next, as a search. The program of this chapter's checks did so for GATE 2026 AN Q51, three identical processes with a binary semaphore A = 1, a semaphore B = 0 and a shared X, and found the possible outputs." },
    { t: "p", text: "Read the code first. Each process does Wait(A), prints *, X = X + 1, and if X == 2 prints $ and signals B; then Signal(A), Wait(B), prints #, Signal(B). The first section (Wait(A) to Signal(A)) is mutually exclusive, so the three stars come out one per entry, and the $ comes with the second star. The # section waits for B, which only the process that saw X == 2 opens. After that each # passes the token on with Signal(B). So $ always comes after the second star, and every # comes after $." },
    { t: "p", text: "The possible outputs are **\\*\\*$\\*###**, **\\*\\*$#\\*##** and **\\*\\*$##\\*#**: the third star can appear before the first, after the first or after the second # (it needs only A, which the others have released). The pattern **\\*\\*\\*$###** is impossible, because $ is printed by the process that makes X equal 2, before the third star. The answer is **A, B and C**." },
    { t: "ex", id: "s2-e6" },
    { t: "p", text: "GATE 2021 FN: S = 5, each of five threads does wait(S) twice, then a non-atomic counter++, then signal twice. Possible outcomes: counter = 5 if the threads run one after another (**A**); counter = 1 is possible, because one thread can read 0 and stay paused in the critical section while four others run and finish, and then write 1 (**B**); counter = 0 is impossible, since each thread increments at least once (C); and a **deadlock** is possible if each of the five threads executes its first wait(S), leaving S = 0 with every thread blocked on its second (**D**). The answer is **A, B, D**." },
    { t: "ex", id: "s2-e7" },
    { t: "p", text: "GATE 2021 AN has two **processes**, each with its own copy of the global x and its own lock, and each spawns two threads that call foo. Within one process the lock makes the two updates exclusive, so x ends at 2 in both processes (**A** true, **B** false); y is a **local** variable, one per thread, so each thread prints y = 1 (**D** true, **C** false). The answer is **A, D**; the processes do not share x." },
    { t: "p", text: "Interleaving of plain statements. GATE 2024 FN: T1 is a = a + 1; b = b + 1 and T2 is b = 2 × b; a = 2 × a, each statement atomic, a = b = 1 at the start. Choose the six positions where T1's two statements go among four slots: the possible final pairs are (3, 3), (4, 3) and (4, 4). The program of this chapter's tests lists them; the answer is **option A**." },

    { t: "h2", text: "Producer-consumer and the other classical problems" },
    { t: "p", text: "The **producer-consumer** problem has a producer that puts items into a buffer of N slots and a consumer that takes them out. The producer must wait when the buffer is **full**, the consumer must wait when it is **empty**, and both must not touch the buffer at the same time. Three semaphores solve it: a **mutex** (initial 1) for exclusive access, a semaphore counting **empty slots** (initial N) and a semaphore counting **filled slots** (initial 0). The producer does wait(empty slots), wait(mutex), add, signal(mutex), signal(filled slots). The consumer does wait(filled slots), wait(mutex), remove, signal(mutex), signal(empty slots)." },
    { t: "p", text: "GATE 2018 uses the names the other way round: `empty` is the number of slots to **read** from (initially 0) and `full` is the number of slots to **write** to (initially N). The producer waits for a slot to write to, so P = full, and after adding an item it signals that there is something to read, so Q = empty. The consumer waits for something to read, R = empty, and then signals a free slot, S = full. That is **P: full, Q: empty, R: empty, S: full, option C**. The test is the initial values: a semaphore that starts at 0 counts items for the consumer; one that starts at N counts room for the producer." },
    { t: "fig", id: "s2-f2" },
    { t: "ex", id: "s2-e8" },
    { t: "p", text: "The **readers-writers** problem lets many readers read together but a writer needs the data alone. The **dining philosophers** problem seats five philosophers round a table with five forks; each needs two forks to eat. If all pick up the left fork at once, every philosopher waits for the right one for ever: a **deadlock**. Cures: allow at most four to sit, pick up both forks only together, or break the symmetry with one left-handed philosopher." },
    { t: "p", text: "A **barrier** makes a group of processes all reach a point before any goes on. GATE 2020 FN gives the code of n processes: wait(a); count = count + 1; if (count == n) signal(b); signal(a); wait(b); signal(b). The count is incremented under mutual exclusion; the last process to arrive signals b, and each process after passing wait(b) signals b again so that the next one passes. So no process executes CODE SECTION Q **before every process has finished CODE SECTION P**: **option A**." },
    { t: "ex", id: "s2-e9" },
    { t: "trap", i: 0 },

    { t: "h2", text: "Monitors and condition variables" },
    { t: "p", text: "Semaphores are low-level, and a misplaced wait or signal is an easy mistake. A **monitor** is a language construct that groups shared data with the procedures that use it, and lets **only one thread at a time** run any of its procedures: mutual exclusion is automatic. Inside it a thread can wait for a condition with a **condition variable**: `wait(c)` releases the monitor and sleeps; `signal(c)` wakes one waiting thread." },
    { t: "p", text: "Two styles differ in what a signal does. In **Hoare** semantics the signalled thread runs at once and the signaller waits; in **Mesa** semantics (used in practice) the signal is only a hint, the signalled thread runs later and must **re-check its condition in a loop**: `while (!ok) wait(c);`. Condition variables have no memory: a signal with nobody waiting is lost, unlike a semaphore signal, which increments the count." },
    { t: "table", head: ["Tool", "What it is", "Typical use"], rows: [
      ["Lock (mutex)", "acquire and release; one owner", "mutual exclusion"], ["Spinlock", "lock that busy-waits (test-and-set)", "very short sections on several processors"],
      ["Binary semaphore", "integer 0 or 1; wait and signal", "mutual exclusion, signalling"], ["Counting semaphore", "integer of free units", "N identical resources, bounded buffers"],
      ["Monitor + condition variable", "language-level exclusion plus waiting", "structured shared objects"],
    ], caption: "The synchronisation tools of the syllabus." },
    { t: "fig", id: "s2-f1" },

    { t: "h2", text: "Chapter summary" },
    { t: "ul", items: ["A race is an update that is several steps; the final value is what the last store wrote.", "Critical section: mutual exclusion, progress, bounded waiting. A non-reentrant lock held twice deadlocks with one thread and one lock.", "Test-and-set is atomic; a spinlock busy-waits; Peterson works for two threads.", "wait decrements (blocks at 0); signal increments. 1: lock; 0: signalling; N: counting.", "A ring of semaphores with one token prints a fixed pattern; start with 1 on the thread that prints first.", "Binary semaphore: updates atomic (12); counting 2: lost updates possible (minimum 7).", "Producer-consumer: mutex, empty-slots (N), filled-slots (0). Read which name starts at which value.", "Barrier: count under a mutex; the last arrival signals; each passer signals again.", "Monitors give automatic exclusion; Mesa condition waits must be in a loop."] },
    { t: "gate" },
  ],
  blocks: [
    { type: "figure", id: "s2-f1", caption: "The semaphore ring of GATE 2022 with S1 = 1, S2 = 0, S3 = 0. Only the thread with a positive semaphore can run, so the letters come out in a fixed cycle.", alt: "A table that follows the three semaphores through the first steps of the ring.", fig: { kind: "trace", title: "Which thread can run", cols: ["step", "S1", "S2", "S3", "runs", "prints"], rows: [
      { cells: ["start", 1, 0, 0, "T2 only", ""] }, { cells: [1, 0, 0, 1, "T1 only", "B"], changed: [1, 3] }, { cells: [2, 0, 1, 0, "T3 only", "C"], changed: [2, 3] }, { cells: [3, 1, 0, 0, "T2 only", "A"], changed: [1, 2] }, { cells: [4, 0, 0, 1, "T1 only", "B"], changed: [1, 3], tone: "ok" },
    ] } },

    { type: "figure", id: "s2-f2", caption: "The producer-consumer semaphores of GATE 2018 FN Q50. The semaphore that starts at N counts room for the producer; the one that starts at 0 counts items for the consumer.", alt: "A table of the semaphores of the bounded buffer with their initial values, who waits on them and who signals them.", fig: { kind: "trace", title: "Bounded buffer of N slots", cols: ["semaphore", "starts at", "producer", "consumer"], rows: [
      { cells: ["full (room to write)", "N", "wait before adding", "signal after removing"] }, { cells: ["empty (items to read)", "0", "signal after adding", "wait before removing"] }, { cells: ["mutex", "1", "wait, then signal around the buffer", "wait, then signal around the buffer"] },
    ] } },
    { type: "example", id: "s2-e1", level: "gate", title: "GATE CS 2019 (forenoon), Q32 · 1 mark · the range of a shared variable", file: "gate2019_fn_q32.txt", given: `P1: D = D + 20, P2: D = D − 50, P3: D = D + 10 on a shared D = 100, on a time-shared uniprocessor, each statement a load, compute and store. X and Y are the least and greatest values of D at the end. Y − X?`, find: "Y − X.", steps: [
      { say: "Enumerate the interleavings of the reads and writes of the three processes.", result: "50, 60, 70, 80, 110, 120, 130" },
      { say: "X = 50 (the subtraction is last and has read 100), Y = 130 (both additions kept, the subtraction lost).", result: "130 − 50" },
    ], answer: "80", check: "The program in this chapter prints 50 130 80." },
    { type: "example", id: "s2-e2", level: "gate", title: "GATE CS 2017 (forenoon), Q61 · 2 marks · the smallest deadlock", file: "gate2017_fn_q61.txt", given: `A multithreaded program with x threads and y non-reentrant locks; a thread that cannot acquire a lock blocks. The minimum x and the minimum y for which a deadlock can occur?
A) x = 1, y = 2   B) x = 2, y = 1   C) x = 2, y = 2   D) x = 1, y = 1`, find: "The smallest pair.", steps: [
      { say: "A non-reentrant lock cannot be re-acquired by its holder.", result: "a thread can wait for itself" },
      { say: "One thread acquiring one lock twice blocks for ever.", result: "x = 1, y = 1" },
    ], answer: "D", check: "No second thread or second lock is needed." },
    { type: "example", id: "s2-e3", level: "gate", title: "GATE CS 2022 (forenoon), Q19 · 1 mark · semaphores that print BCABCA…", file: "gate2022_fn_q19.txt", given: `T1: wait(S3); print C; signal(S2). T2: wait(S1); print B; signal(S3). T3: wait(S2); print A; signal(S1). Which initialisation prints BCABCABCA…?
A) 1,1,1   B) 1,1,0   C) 1,0,0   D) 0,1,1 (S1, S2, S3)`, find: "The initial values.", steps: [
      { say: "B first: only T2 may run, so S1 = 1 and S2 = S3 = 0.", result: "(1, 0, 0)" },
      { say: "B signals S3, so C runs; C signals S2, so A runs; A signals S1: the ring repeats.", result: "BCABCA…" },
    ], answer: "C", check: "The program in this chapter prints BCABCABCA." },
    { type: "example", id: "s2-e4", level: "gate", title: "GATE CS 2024 (afternoon), Q44 · 2 marks · MSQ: two threads, s1 = 1, s2 = 0", file: "gate2024_an_q44.txt", given: `T1: wait(s1); x = x + 1; print(x); wait(s2); signal(s1). T2: wait(s1); x = x + 1; print(x); signal(s2); signal(s1). s1 = 1, s2 = 0, x = 0. Which outcomes are possible?
A) T1 first prints 1, then T2 prints 2   B) T2 first prints 1, then T1 prints 2   C) T1 first prints 1 and T2 prints nothing (deadlock)   D) T2 first prints 1 and T1 prints nothing (deadlock)`, find: "The possible outcomes.", steps: [
      { say: "If T1 is first it blocks on s2 while holding s1; T2 cannot take s1.", result: "A no, C yes" },
      { say: "If T2 is first it signals s2 and s1; T1 then passes both waits.", result: "B yes, D no" },
    ], answer: "B, C", check: "The thread that waits on s2 while holding s1 is the danger." },
    { type: "example", id: "s2-e5", level: "gate", title: "GATE CS 2023 (forenoon), Q38 · 2 marks · binary and counting semaphores", file: "gate2023_fn_q38.txt", given: `5 threads each run incr (X = X + 1) and 3 each run decr (X = X − 1) inside wait(s) … signal(s); X starts at 10. I-1: s binary, 1. I-2: s counting, 2. V1 and V2 are the values of X at the end. The minimum possible values of V1 and V2?
A) 15, 7   B) 7, 7   C) 12, 7   D) 12, 8`, find: "The minimum pair.", steps: [
      { say: "I-1: the updates are exclusive, so the result is fixed: 10 + 5 − 3.", result: "V1 = 12" },
      { say: "I-2: two threads at once can lose updates; the worst case loses all the additions.", result: "V2 = 10 − 3 = 7" },
    ], answer: "C", check: "The brute-force enumeration gives the minimum 12 for one slot and 7 for two." },
    { type: "example", id: "s2-e6", level: "gate", title: "GATE CS 2026 (afternoon), Q51 · 2 marks · MSQ: the output of three identical processes", file: "gate2026_an_q51.txt", given: `Three processes run: Wait(A); Print(*); X = X + 1; if (X == 2) { Print($); Signal(B); } Signal(A); Wait(B); Print(#); Signal(B). A = 1, B = 0, X = 0. Which outputs are possible?
A) **$*###   B) **$#*##   C) **$##*#   D) ***$###`, find: "The possible patterns.", steps: [
      { say: "The $ is printed together with the second *, by the process that makes X = 2; the third * comes later.", result: "D impossible" },
      { say: "Every # waits for the $ (which opens B), and the third process can print its * at any point after the first # has started.", result: "the third * may come before, between or after the #s" },
    ], answer: "A, B, C", check: "An exhaustive search over the interleavings finds exactly these three." },
    { type: "example", id: "s2-e7", level: "gate", title: "GATE CS 2021 (forenoon), Q59 and (afternoon), Q41 · 2 marks each · counting semaphore with a race, and processes against threads", file: "gate2021_fn_q59.txt", given: `FN: S = 5; five threads each do wait(S), wait(S), counter++ (not atomic), signal, signal. Which are possible: A) counter = 5   B) counter = 1   C) counter = 0   D) deadlock of all threads? AN: two processes, each with its own x and lock, each spawn two threads that call foo (lock, x++, y++, unlock, print y; y is local). Which are correct: A) both print x = 2   B) one prints x = 4   C) some thread prints y = 2   D) every thread prints y = 1?`, find: "The possible outcomes.", steps: [
      { say: "FN: sequential runs give 5; a paused reader gives 1; each increments at least once so 0 is impossible; five first waits leave S = 0.", result: "A, B, D" },
      { say: "AN: x is per process (2 each); y is per thread (1 each).", result: "A, D" },
    ], answer: "FN: A, B, D; AN: A, D", check: "Shared data is shared only inside one process." },
    { type: "example", id: "s2-e8", level: "gate", title: "GATE CS 2018 (forenoon), Q50 · 2 marks · assigning the producer-consumer semaphores", file: "gate2018_fn_q50.txt", given: `empty = 0 (slots to read from), full = N (slots to write to), mutex = 1. Producer: wait(P); wait(mutex); add; signal(mutex); signal(Q). Consumer: wait(R); wait(mutex); consume; signal(mutex); signal(S).
A) P full, Q full, R empty, S empty   B) P empty, Q empty, R full, S full   C) P full, Q empty, R empty, S full   D) P empty, Q full, R full, S empty`, find: "P, Q, R, S.", steps: [
      { say: "The producer needs room to write: it waits on full (N at the start) and, after adding, signals that there is an item to read: empty.", result: "P = full, Q = empty" },
      { say: "The consumer waits for an item to read (empty), then signals that a slot is free (full).", result: "R = empty, S = full" },
    ], answer: "C", check: "Starting values: full = N lets the producer start; empty = 0 holds the consumer." },
    { type: "example", id: "s2-e9", level: "gate", title: "GATE CS 2020 (forenoon), Q38 · 2 marks · what the code with a and b achieves", file: "gate2020_fn_q38.txt", given: `n processes: wait(a); count = count + 1; if (count == n) signal(b); signal(a); wait(b); signal(b); then CODE SECTION Q. a = 1, b = 0. What does it achieve?
A) no process executes Q before every process has finished P   B) at most two processes in Q   C) all execute P mutually exclusively   D) at most n − 1 processes in P`, find: "The effect.", steps: [
      { say: "b starts at 0: wait(b) blocks every process until the last arrival signals b.", result: "nobody passes early" },
      { say: "Once open, each passing process signals b again, so all go on.", result: "a barrier" },
    ], answer: "A", check: "The count is protected by a; the group waits at b." },

    { type: "trap", wrong: "A semaphore signal with nobody waiting is lost.", tempting: "Condition variables work that way, so semaphores must too.", whyWrong: "A semaphore signal increments the count even if no thread waits, so a later wait passes at once. That is what lets the ring of GATE 2022 work: a signal can come before the wait. Only a condition variable forgets a signal sent to no one.", rule: "Semaphore: remembers. Condition variable: does not.", ex: { text: "signal(S3) before wait(S3) leaves S3 = 1, and the next wait(S3) passes." } },

    { type: "gate", text: "Real GATE questions solved in this chapter, 11 of them: 2026 AN Q51 · 2024 FN Q64 · 2024 AN Q44 · 2023 FN Q38 · 2022 FN Q19 · 2021 FN Q59 · 2021 AN Q41 · 2020 FN Q38 · 2019 FN Q32 · 2018 FN Q50 · 2017 FN Q61. Enumerate the interleavings the semaphores allow; read which semaphore starts at which value." },
    { type: "recall", cards: [
      { q: "The three requirements of a critical section solution?", a: "Mutual exclusion, progress, bounded waiting." },
      { q: "What is a lost update?", a: "Two threads load the same old value; one increment is overwritten." },
      { q: "What does wait do?", a: "Waits until S > 0, then decrements." },
      { q: "Semaphore starting values and their use?", a: "1: lock. 0: signalling. N: counting." },
      { q: "What is test-and-set?", a: "An atomic read-and-set-to-1 instruction." },
      { q: "Can a single thread deadlock?", a: "Yes, by acquiring a non-reentrant lock it already holds." },
      { q: "Producer-consumer semaphores?", a: "mutex = 1, empty slots = N, filled slots = 0." },
      { q: "How does a barrier work?", a: "Count under a mutex; the last arrival signals; each passer signals again." },
      { q: "Mesa condition wait?", a: "Re-check the condition in a while loop." },
      { q: "Do processes share x after a fork?", a: "No: each has its own copy." },
    ] },
    { type: "check", questions: [
      { id: "s2c1", kind: "NAT", marks: 1, q: "x = 0 initially; ten threads each run x = x + 1 inside wait(m), signal(m) with m a binary semaphore initialised to 1. The final value of x is", answer: "10", solution: "Exclusive updates: no lost update." },
      { id: "s2c2", kind: "NAT", marks: 2, q: "x = 0; two threads each execute x = x + 1 three times with no synchronisation (each increment is load, add, store). The smallest possible final value is", answer: "2", solution: "The classic lost-update minimum for two threads and n increments each is 2." },
      { id: "s2c3", kind: "MCQ", marks: 1, q: "A semaphore initialised to 0 is typically used for", options: ["Mutual exclusion", "Signalling an event", "Counting 5 resources", "Disabling interrupts"], answer: "B", solution: "The waiter blocks until another thread signals." },
      { id: "s2c4", kind: "MSQ", marks: 2, q: "Which can deadlock?", options: ["Two threads taking locks A then B and B then A", "One thread acquiring a non-reentrant lock twice", "Five philosophers each taking the left fork first", "A semaphore with initial value 5 and five threads each waiting once"], answer: "A, B, C", solution: "Five waits on a semaphore of 5 all succeed." },
      { id: "s2c5", kind: "NAT", marks: 2, q: "A bounded buffer has N = 8 slots. Initially the semaphore for filled slots has the value", answer: "0", solution: "Nothing has been produced." },
      { id: "s2c6", kind: "MCQ", marks: 2, q: "Counting semaphore S = 3, five threads each do wait(S); work; signal(S). The largest number of threads inside the work at once is", options: ["1", "3", "5", "2"], answer: "B", solution: "The semaphore admits 3." },
      { id: "s2c7", kind: "MSQ", marks: 2, q: "In Peterson's algorithm for two threads", options: ["Both can enter the critical section together", "A flag array and a turn variable are used", "Mutual exclusion holds", "No atomic instruction is needed"], answer: "B, C, D", solution: "Both entering would violate mutual exclusion." },
      { id: "s2c8", kind: "NAT", marks: 2, q: "Three semaphores in a ring print the cycle XYZXYZ…. With the initial values (1, 0, 0) for the thread that prints X, then Y, then Z, the number of Z printed in the first 10 letters is", answer: "3", solution: "XYZXYZXYZX: Z appears at positions 3, 6, 9." },
    ] },
    { type: "practice", links: [{ label: "Real GATE questions on synchronisation", sub: "Operating Systems", href: "/topics/operating-system" }, { label: "Deadlock", sub: "the next chapter", href: "/study/deadlock" }] },
    { type: "links", prereq: ["Processes and threads (S1)"], usedIn: ["Deadlock (S3)"], cross: ["Databases: concurrency control"] },
  ],
};
