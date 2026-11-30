import type { Topic } from "@/lib/study/schema";

/**
 * Operating Systems chapter S4 "CPU scheduling" (29 Nov 2026). The CPU-I/O burst cycle and the criteria (turnaround, waiting, response, throughput), FCFS, SJF and SRTF, round robin,
 * priority scheduling with aging, starvation, ready-queue entries around I/O, a two-processor priority question, and the statements of the paper. Real GATE questions (texts from public/data/questions.json,
 * pictures read from public/images), each re-solved here, 14 in all: 2026 FN Q64 (9.5), 2026 AN Q23 (B), 2025 FN Q29 (21), Q38 (A: 9.00), 2025 AN Q26 (D: 19), 2024 AN Q54 (B), 2023 FN Q27 (A, C, D),
 * 2022 FN Q42 (D), 2021 FN Q14 (12), 2021 AN Q29 (A, C, D), 2020 FN Q61 (5.25), 2019 FN Q51 (2), 2017 FN Q34 (3.0), 2017 AN Q57 (29).
 * Programs compiled and run with gcc: one scheduler simulator (FCFS, SJF, SRTF, preemptive priority, round robin) that reproduces every number.
 */
export const chapterS4: Topic = {
  id: "cs.os.v2.sched4",
  title: "CPU scheduling",
  no: "S4",
  book: [
    { t: "p", text: "When several processes are ready and there is one processor, the OS must choose which runs next. That choice is **CPU scheduling**, and the rule used is the **scheduling algorithm**. A good rule keeps the processor busy, serves the short jobs quickly and treats everyone fairly. No single rule is best at all three, and the algorithms differ in which they favour." },
    { t: "p", text: "This chapter has 14 real questions, 21 marks. Most are numerical: given arrival times and bursts, compute an average waiting or turnaround time. The method is always the same, **draw the Gantt chart** (who runs from when to when), and then read the numbers off it. To remove the chance of arithmetic slips, the chapter's programs include one scheduler simulator that reproduces every answer." },
    { t: "p", text: "By the end of this chapter you will be able to:" },
    { t: "ul", items: ["define turnaround time, waiting time, response time and throughput, and compute them from a Gantt chart;", "apply FCFS, non-preemptive SJF, SRTF, round robin and priority scheduling, with and without preemption;", "say which algorithms can cause starvation, and how aging cures it;", "count ready-queue entries around I/O requests;", "solve the multi-processor and context-switch counting questions;", "judge the true-or-false statements about scheduling."] },

    { t: "h2", text: "Bursts, criteria and the Gantt chart" },
    { t: "p", text: "A process alternates between **CPU bursts** (computing) and **I/O bursts** (waiting for a device). The scheduler works on the CPU bursts. The questions ignore the I/O and give each process a single CPU burst, the **burst time** or CPU time, and an **arrival time**, the moment it becomes ready." },
    { t: "p", text: "The measures, for one process, are: **completion time** (when it finishes); **turnaround time = completion − arrival**; **waiting time = turnaround − burst**, the time spent ready but not running; and **response time** = (first time it runs) − arrival. The averages over all processes are what the questions ask. **Throughput** is the number of processes finished per unit of time, and **CPU utilisation** is the fraction of time the processor is busy." },
    { t: "p", text: "The scheduler is **non-preemptive** if a running process keeps the processor until it finishes or blocks, and **preemptive** if the OS can take the processor away, for example when a shorter job arrives or the time slice ends. Preemption needs a **timer interrupt** (hardware support), and it makes sharing responsive at the cost of more context switches." },
    { t: "callout", kind: "key", text: "Turnaround = completion − arrival. Waiting = turnaround − burst. Draw the Gantt chart first; then every number is a subtraction." },

    { t: "h2", text: "First come first served" },
    { t: "p", text: "**FCFS** runs the processes in the order of arrival, to completion. It is the simplest rule, it never starves anyone, and it is **non-preemptive by nature**: the first process in is never taken off the processor, so FCFS cannot be preemptive. GATE 2026 asks which of SRTF, FCFS, round robin and priority scheduling cannot be preemptive: **FCFS (B)**." },
    { t: "p", text: "Its weakness is the **convoy effect**: a long job at the front holds up many short ones, and the average waiting time can be large. GATE 2026 gives a periodic arrival pattern: type A processes of 6 s arrive at t = 10, 20, …, 50 and type C processes of 8 s at t = 11, 22, …, 55, and FCFS starts at t = 10. Following the queue by arrival order, each process waits until the previous one is done; the waiting times add up to 95 s for the ten processes, so the average is **9.5 s**." },
    { t: "ex", id: "s4-e1" },

    { t: "h2", text: "Shortest job first and shortest remaining time first" },
    { t: "p", text: "**SJF** picks, from the processes that have arrived, the one with the **smallest burst**. For a given set of processes it gives the **smallest possible average waiting time** among non-preemptive rules, which is why it is the benchmark. Its problems are that the burst must be known in advance (it is **predicted** from the past by exponential averaging, next guess = α × last burst + (1 − α) × last guess) and that long jobs may **starve** if short jobs keep coming." },
    { t: "p", text: "GATE 2021 gives three processes at time zero with bursts 16, 20 and 10 ms and asks for the best achievable average waiting time in a non-preemptive scheduler. Run them in order of burst: 10, 16, 20. The waits are 0, 10 and 26, so the average is 36 ÷ 3 = **12 ms**. Any other order is worse." },
    { t: "p", text: "**SRTF** (shortest remaining time first) is the **preemptive** version of SJF: whenever a new process arrives, compare its burst with the **remaining** time of the running one, and switch if the new one is shorter. SRTF gives the smallest average waiting time of all, preemptive or not." },
    { t: "p", text: "Work GATE 2024 with A(0, 10), B(2, 6), C(4, 3), D(6, 7). **SRTF.** A runs 0–2; B (6) arrives and A has 8 left, so B runs 2–4; C (3) arrives and B has 4 left, so C runs 4–7; at 7 the shortest is B (4 left), so B runs 7–11; then D (7) beats A (8 left): D runs 11–18; A runs 18–26. Completions: C 7, B 11, D 18, A 26. Waiting = turnaround − burst: A 16, B 3, C 0, D 5, average **6**. **Non-preemptive SJF.** A runs 0–10; then the shortest waiting is C (3), then B (6), then D (7): C 10–13, B 13–19, D 19–26. Waits: A 0, B 11, C 6, D 13, average **7.5**. The answer is **SRTF = 6, NP-SJF = 7.5 (B)**." },
    { t: "fig", id: "s4-g1" },
    { t: "fig", id: "s4-g2" },
    { t: "fig", id: "s4-f1" },
    { t: "ex", id: "s4-e2" },
    { t: "p", text: "GATE 2025 gives P1(0, 10), P2(1, 13), P3(2, 6), P4(8, 9) under SRTF and asks for the average **turnaround** time. P1 runs 0–2, P3 (6) preempts it and runs 2–8; at 8 the choices are P1 (8 left), P2 (13) and P4 (9), so P1 runs 8–16, then P4 16–25, then P2 25–38. Completions: P3 8, P1 16, P4 25, P2 38; turnaround: P1 16, P2 37, P3 6, P4 17; the average is 76 ÷ 4 = **19 (D)**." },
    { t: "p", text: "GATE 2017 gives P1(0, 7), P2(3, 3), P3(5, 5), P4(6, 2) under SRTF and asks for the average waiting time. P1 runs 0–3; P2 (3) arrives and P1 has 4 left, so P2 runs 3–6 (P3 arriving at 5 does not preempt it, its 1 remaining unit is shorter); at 6 the choices are P1 (4 left), P3 (5) and P4 (2): P4 runs 6–8, then P1 8–12, then P3 12–17. Completions: P2 6, P4 8, P1 12, P3 17. The waits are P1 5, P2 0, P3 7, P4 0, total 12, so the average is **3.0 ms**." },
    { t: "fig", id: "s4-g3" },
    { t: "fig", id: "s4-g6" },
    { t: "ex", id: "s4-e3" },
    { t: "p", text: "A question can give a missing burst. GATE 2019: P1(0, 3), P2(1, 1), P3(3, 3), P4(4, Z) under SRTF, and the average waiting time is 1 ms. Try Z. For Z = 2 the chart is P1 0–1, P2 1–2, P1 2–4, P4 4–6 (P3 arrives at 3 with 3 and loses to P4's 2), P3 6–9. Waits: P1 1, P2 0, P3 3, P4 0, total 4, average 1. So **Z = 2**; the program tries Z = 1 to 9 and finds only 2." },

    { t: "h2", text: "Round robin" },
    { t: "p", text: "**Round robin** (RR) is the preemptive rule for time-sharing. The ready processes form a queue; each runs for at most one **time quantum** q, and if it has not finished it goes to the **back** of the queue. A new arrival joins the back too (when a new process and a preempted one reach the queue at the same moment, the usual convention puts the new arrival first). It needs no knowledge of the burst times, which is why it can be used 'even when the CPU time required is not known in advance'." },
    { t: "p", text: "The quantum matters. A very large q makes RR the same as FCFS. A very small q makes the processes feel parallel but the **context-switch** cost eats the time. A good q is a little longer than the typical interaction. RR is **fair**, with every process served within (n − 1) × q, so it does not starve anyone; its average waiting time is usually longer than SJF's." },
    { t: "p", text: "GATE 2020: processes P1 to P4 with bursts 8, 7, 2, 4, all at time 0, in that order. **SJF** order is 2, 4, 7, 8: completions 2, 6, 13, 21; the average turnaround is 42 ÷ 4 = 10.5. **RR with q = 4**: P1 0–4, P2 4–8, P3 8–10 (done), P4 10–14 (done), P1 14–18 (done), P2 18–21 (done). Completions: P3 10, P4 14, P1 18, P2 21; average turnaround 63 ÷ 4 = 15.75. The difference is **5.25 ms**." },
    { t: "fig", id: "s4-g4" },
    { t: "fig", id: "s4-f2" },
    { t: "ex", id: "s4-e4" },
    { t: "p", text: "A question can ask for the **number of context switches** or which bursts are possible. GATE 2022 has four processes P, Q, R, S in a round robin with quantum 4, all at time 0, and says there is exactly one switch S to Q, exactly one R to Q, exactly two Q to R, and no S to P. Run each option: for the bursts (4, 10, 6, 2) the order of running is P Q R S Q R Q: the switches are P→Q, Q→R, R→S, S→Q, Q→R, R→Q: the conditions hold. The same sequence results for (2, 9, 5, 1) and (4, 12, 5, 4). For (3, 7, 7, 3) the order is P Q R S Q R: Q ends in the second round and R last, so there is **no R→Q switch**. The one that is not possible is **D**." },
    { t: "ex", id: "s4-e5" },

    { t: "h2", text: "Priority scheduling and starvation" },
    { t: "p", text: "In **priority scheduling** each process has a priority number, and the one with the best priority runs. (In GATE a smaller number often means a higher priority; read the question.) It can be **preemptive** (a higher-priority arrival takes the processor at once) or **non-preemptive** (it waits for the running process to finish). SJF is a priority rule whose priority is the burst length." },
    { t: "p", text: "Its danger is **starvation** (indefinite blocking): a low-priority process may never run if higher-priority ones keep arriving. The cure is **aging**: raise the priority of a process the longer it waits. Which algorithms can starve? **Priority scheduling and SJF/SRTF** can, because they always prefer another kind of process. **Round robin** cannot, because everyone gets a turn. **FCFS** cannot either, under the normal assumption that every job ends. GATE 2023 asks which can potentially cause starvation: the key is **priority scheduling and SJF (C, D)**; the bank also records an alternative key that adds FIFO, for the case where one job never ends and blocks all those behind it." },
    { t: "p", text: "GATE 2017 AN gives P1(0, 11, prio 2), P2(5, 28, 0), P3(12, 2, 3), P4(2, 10, 1), P5(9, 16, 4), where 0 is the highest priority, scheduled preemptively. The chart: P1 0–2; P4 (prio 1) takes over at 2 and runs 2–5; P2 (prio 0) arrives at 5 and runs 5–33; then P4 (7 left) 33–40, P1 (9 left) 40–49, P3 49–51, P5 51–67. Completions: P2 33, P4 40, P1 49, P3 51, P5 67. Waits (completion − arrival − burst): P1 38, P2 0, P3 37, P4 28, P5 42, total 145, so the average waiting time is **29 ms**." },
    { t: "fig", id: "s4-g5" },
    { t: "ex", id: "s4-e6" },
    { t: "table", head: ["Algorithm", "Preemptive?", "Starves?", "Notes"], rows: [
      ["FCFS", "no", "no (if jobs end)", "convoy effect; simplest"], ["SJF", "no", "yes (long jobs)", "least average waiting among non-preemptive rules"], ["SRTF", "yes", "yes (long jobs)", "least average waiting of all"],
      ["Round robin", "yes", "no", "needs a quantum and a timer; fair"], ["Priority", "either", "yes (low priority)", "cure: aging"],
    ], caption: "The scheduling algorithms at a glance." },

    { t: "h2", text: "I/O, several processors and the statements" },
    { t: "p", text: "A process that does I/O leaves the ready queue and returns to it when the I/O completes. GATE 2025 counts the visits: a program does one `scanf` and twenty `printf`, a context switch happens at every I/O request and at every return from I/O, and we count the times the process **enters the ready queue after the first time**. Each I/O operation sends the process to the I/O queue, and when it finishes the process **returns to the ready queue**: one return for the scanf and twenty for the printfs, **21** entries." },
    { t: "ex", id: "s4-e7" },
    { t: "p", text: "A **multiprocessor** has several CPUs and the rule says when each takes a process. GATE 2025 has two processors M1 and M2 and four processes with bursts 20, 16, 25, 10 ms, all arriving at 0, with different priority orders per processor: M1 prefers P1 > P3 > P2 > P4 and M2 prefers P2 > P3 > P4 > P1. At t = 0 M1 takes P1 and M2 takes P2. M2 is free first, at t = 16, and takes its best waiting process, P3 (waiting time 16). M1 is free at t = 20 and takes the remaining P4 (waiting time 20). The waits are 0, 0, 16 and 20, so the average is 36 ÷ 4 = **9.00 ms (A)**." },
    { t: "p", text: "The remaining questions are statements. GATE 2021: 'turnaround time includes waiting time' is **true** (turnaround = waiting + burst); 'the goal is only to maximise utilisation and minimise throughput' is **false** (throughput should be maximised); 'round robin can be used even when the CPU time of each process is not known beforehand' is **true**; 'implementing preemptive scheduling needs hardware support' is **true** (the timer). The answer is **A, C, D**." },
    { t: "code", text: `#include <stdio.h>

struct P { int arr, burst, prio; };
enum { FCFS, SJF, SRTF, PRIO, RR };

/* one-tick scheduler: returns the average turnaround and waiting times */
static void run(const struct P *p, int n, int pol, int q, double *tat, double *wt) {
    int rem[16], fin[16], arrived[16] = {0}, queue[256], qh = 0, qt = 0, t = 0, done = 0, last = -1, left = 0;
    for (int i = 0; i < n; i++) rem[i] = p[i].burst;
    while (done < n) {
        for (int i = 0; i < n; i++) if (!arrived[i] && p[i].arr <= t) { arrived[i] = 1; queue[qt++] = i; }
        if (pol == RR && last >= 0 && rem[last] > 0 && left == 0) { queue[qt++] = last; last = -1; }   /* slice over: back of the queue */
        int pick = -1;
        if (pol == RR) {
            if (last >= 0) pick = last;
            else if (qh < qt) { pick = queue[qh++]; left = q; }
        } else if ((pol == FCFS || pol == SJF) && last >= 0) pick = last;                              /* non-preemptive: keep running */
        else {
            for (int i = 0; i < n; i++) {
                if (!arrived[i] || rem[i] == 0) continue;
                if (pick < 0) { pick = i; continue; }
                int a = pol == FCFS ? p[i].arr : pol == PRIO ? p[i].prio : rem[i];
                int b = pol == FCFS ? p[pick].arr : pol == PRIO ? p[pick].prio : rem[pick];
                if (a < b) pick = i;
            }
        }
        if (pick < 0) { t++; continue; }
        last = pick; rem[pick]--; t++; left--;
        if (rem[pick] == 0) { fin[pick] = t; done++; last = -1; left = 0; }
    }
    *tat = *wt = 0;
    for (int i = 0; i < n; i++) { *tat += fin[i] - p[i].arr; *wt += fin[i] - p[i].arr - p[i].burst; }
    *tat /= n; *wt /= n;
}

int main(void) {
    double tat, wt, t2, w2;
    struct P g25[4] = {{0, 10, 0}, {1, 13, 0}, {2, 6, 0}, {8, 9, 0}};
    run(g25, 4, SRTF, 0, &tat, &wt);                       printf("%.2f ", tat);          /* 2025 AN Q26: turnaround */
    struct P g24[4] = {{0, 10, 0}, {2, 6, 0}, {4, 3, 0}, {6, 7, 0}};
    run(g24, 4, SRTF, 0, &tat, &wt); run(g24, 4, SJF, 0, &t2, &w2); printf("%.2f %.2f ", wt, w2);   /* 2024 AN Q54 */
    struct P g21[3] = {{0, 16, 0}, {0, 20, 0}, {0, 10, 0}};
    run(g21, 3, SJF, 0, &tat, &wt);                        printf("%.2f ", wt);           /* 2021 FN Q14 */
    struct P g20[4] = {{0, 8, 0}, {0, 7, 0}, {0, 2, 0}, {0, 4, 0}};
    run(g20, 4, SJF, 0, &tat, &wt); run(g20, 4, RR, 4, &t2, &w2); printf("%.2f ", t2 - tat);    /* 2020 FN Q61 */
    struct P g17[4] = {{0, 7, 0}, {3, 3, 0}, {5, 5, 0}, {6, 2, 0}};
    run(g17, 4, SRTF, 0, &tat, &wt);                       printf("%.2f ", wt);           /* 2017 FN Q34 */
    struct P g57[5] = {{0, 11, 2}, {5, 28, 0}, {12, 2, 3}, {2, 10, 1}, {9, 16, 4}};
    run(g57, 5, PRIO, 0, &tat, &wt);                       printf("%.2f ", wt);           /* 2017 AN Q57 */
    struct P g26[10];
    for (int i = 0; i < 5; i++) { g26[2 * i] = (struct P){10 + 10 * i, 6, 0}; g26[2 * i + 1] = (struct P){11 + 11 * i, 8, 0}; }
    run(g26, 10, FCFS, 0, &tat, &wt);                      printf("%.2f ", wt);           /* 2026 FN Q64 */
    for (int z = 1; z <= 9; z++) {                         /* 2019 FN Q51: the Z that gives an average wait of 1 */
        struct P g19[4] = {{0, 3, 0}, {1, 1, 0}, {3, 3, 0}, {4, z, 0}};
        run(g19, 4, SRTF, 0, &tat, &wt);
        if (wt > 0.999 && wt < 1.001) printf("%d", z);
    }
    printf("\\n");
    return 0;
}`, out: "19.00 6.00 7.50 12.00 5.25 3.00 29.00 9.50 2", file: "scheduler.c" },
    { t: "ex", id: "s4-e8" },
    { t: "trap", i: 0 },

    { t: "h2", text: "Chapter summary" },
    { t: "ul", items: ["Turnaround = completion − arrival; waiting = turnaround − burst; draw the Gantt chart first.", "FCFS: non-preemptive, convoy effect, no starvation. SJF: least average waiting among non-preemptive rules, long jobs may starve. SRTF: preemptive SJF, least average waiting overall.", "Round robin: queue and quantum, no starvation, needs a timer; a huge quantum is FCFS.", "Priority: preemptive or not; starvation cured by aging.", "Starvation: priority, SJF, SRTF. Not: round robin, FCFS (jobs end).", "I/O: each completed request returns the process to the ready queue.", "Multiprocessor: each free CPU takes its own best waiting process.", "Preemptive scheduling needs a hardware timer."] },
    { t: "gate" },
  ],
  blocks: [
    { type: "figure", id: "s4-g1", caption: "SRTF on GATE 2024 AN Q54. The CPU lane shows who runs; each process lane shows its own running spans (green) and the time it waits ready (grey). The waiting times 16, 3, 0 and 5 are the grey lengths.", alt: "A timeline with a CPU lane and one lane per process showing running and waiting spans under SRTF.", fig: { kind: "gantt", title: "SRTF: A(0,10) B(2,6) C(4,3) D(6,7)", unit: "time", marks: [{ at: 2, label: "B" }, { at: 4, label: "C" }, { at: 6, label: "D" }], lanes: [
      { name: "CPU", spans: [{ from: 0, to: 2, label: "A", tone: "hl" }, { from: 2, to: 4, label: "B" }, { from: 4, to: 7, label: "C", tone: "hl" }, { from: 7, to: 11, label: "B" }, { from: 11, to: 18, label: "D", tone: "hl" }, { from: 18, to: 26, label: "A" }] },
      { name: "A", spans: [{ from: 0, to: 2, label: "A", tone: "ok" }, { from: 2, to: 18, label: "wait", tone: "dim" }, { from: 18, to: 26, label: "A", tone: "ok" }] },
      { name: "B", spans: [{ from: 2, to: 4, label: "B", tone: "ok" }, { from: 4, to: 7, label: "wait", tone: "dim" }, { from: 7, to: 11, label: "B", tone: "ok" }] },
      { name: "C", spans: [{ from: 4, to: 7, label: "C", tone: "ok" }] },
      { name: "D", spans: [{ from: 6, to: 11, label: "wait", tone: "dim" }, { from: 11, to: 18, label: "D", tone: "ok" }] },
    ] } },
    { type: "figure", id: "s4-g2", caption: "The same four processes under non-preemptive SJF. A is never interrupted; when it ends at 10 the shortest waiting job (C) goes first. Waits: A 0, B 11, C 6, D 13, average 7.5.", alt: "A timeline of non-preemptive SJF with waiting spans for each process.", fig: { kind: "gantt", title: "Non-preemptive SJF: same processes", unit: "time", marks: [{ at: 2, label: "B" }, { at: 4, label: "C" }, { at: 6, label: "D" }], lanes: [
      { name: "CPU", spans: [{ from: 0, to: 10, label: "A", tone: "hl" }, { from: 10, to: 13, label: "C" }, { from: 13, to: 19, label: "B", tone: "hl" }, { from: 19, to: 26, label: "D" }] },
      { name: "A", spans: [{ from: 0, to: 10, label: "A", tone: "ok" }] },
      { name: "B", spans: [{ from: 2, to: 13, label: "wait", tone: "dim" }, { from: 13, to: 19, label: "B", tone: "ok" }] },
      { name: "C", spans: [{ from: 4, to: 10, label: "wait", tone: "dim" }, { from: 10, to: 13, label: "C", tone: "ok" }] },
      { name: "D", spans: [{ from: 6, to: 19, label: "wait", tone: "dim" }, { from: 19, to: 26, label: "D", tone: "ok" }] },
    ] } },
    { type: "figure", id: "s4-g3", caption: "SRTF on GATE 2025 AN Q26. P3 preempts P1 at time 2; at time 8 P1 (8 left) beats P4 (9) and P2 (13). Completions 16, 38, 8, 25.", alt: "A timeline of SRTF for four processes with waiting spans.", fig: { kind: "gantt", title: "SRTF: P1(0,10) P2(1,13) P3(2,6) P4(8,9)", unit: "ms", marks: [{ at: 1, label: "P2" }, { at: 2, label: "P3" }, { at: 8, label: "P4" }], lanes: [
      { name: "CPU", spans: [{ from: 0, to: 2, label: "P1", tone: "hl" }, { from: 2, to: 8, label: "P3" }, { from: 8, to: 16, label: "P1", tone: "hl" }, { from: 16, to: 25, label: "P4" }, { from: 25, to: 38, label: "P2", tone: "hl" }] },
      { name: "P1", spans: [{ from: 0, to: 2, label: "P1", tone: "ok" }, { from: 2, to: 8, label: "wait", tone: "dim" }, { from: 8, to: 16, label: "P1", tone: "ok" }] },
      { name: "P2", spans: [{ from: 1, to: 25, label: "wait", tone: "dim" }, { from: 25, to: 38, label: "P2", tone: "ok" }] },
      { name: "P3", spans: [{ from: 2, to: 8, label: "P3", tone: "ok" }] },
      { name: "P4", spans: [{ from: 8, to: 16, label: "wait", tone: "dim" }, { from: 16, to: 25, label: "P4", tone: "ok" }] },
    ] } },
    { type: "figure", id: "s4-g4", caption: "Round robin with quantum 4 on the bursts of GATE 2020 FN Q61 (all arrive at 0). The CPU lane alternates P1, P2, then the short jobs; each process lane shows how it waits between turns.", alt: "A timeline of round robin with quantum 4 for four processes.", fig: { kind: "gantt", title: "Round robin, q = 4: P1 8, P2 7, P3 2, P4 4", unit: "ms", marks: [], lanes: [
      { name: "CPU", spans: [{ from: 0, to: 4, label: "P1", tone: "hl" }, { from: 4, to: 8, label: "P2" }, { from: 8, to: 10, label: "P3", tone: "hl" }, { from: 10, to: 14, label: "P4" }, { from: 14, to: 18, label: "P1", tone: "hl" }, { from: 18, to: 21, label: "P2" }] },
      { name: "P1", spans: [{ from: 0, to: 4, label: "P1", tone: "ok" }, { from: 4, to: 14, label: "wait", tone: "dim" }, { from: 14, to: 18, label: "P1", tone: "ok" }] },
      { name: "P2", spans: [{ from: 0, to: 4, label: "wait", tone: "dim" }, { from: 4, to: 8, label: "P2", tone: "ok" }, { from: 8, to: 18, label: "wait", tone: "dim" }, { from: 18, to: 21, label: "P2", tone: "ok" }] },
      { name: "P3", spans: [{ from: 0, to: 8, label: "wait", tone: "dim" }, { from: 8, to: 10, label: "P3", tone: "ok" }] },
      { name: "P4", spans: [{ from: 0, to: 10, label: "wait", tone: "dim" }, { from: 10, to: 14, label: "P4", tone: "ok" }] },
    ] } },
    { type: "figure", id: "s4-g5", caption: "Preemptive priority on GATE 2017 AN Q57 (priority 0 is highest). P4 preempts P1 at time 2, P2 preempts P4 at time 5 and runs to 33; the low-priority P3 and P5 wait longest.", alt: "A timeline of preemptive priority scheduling with waiting spans.", fig: { kind: "gantt", title: "Preemptive priority: P1(0,11,p2) P2(5,28,p0) P3(12,2,p3) P4(2,10,p1) P5(9,16,p4)", unit: "ms", marks: [{ at: 5, label: "P2" }, { at: 12, label: "P3" }, { at: 2, label: "P4" }, { at: 9, label: "P5" }], lanes: [
      { name: "CPU", spans: [{ from: 0, to: 2, label: "P1", tone: "hl" }, { from: 2, to: 5, label: "P4" }, { from: 5, to: 33, label: "P2", tone: "hl" }, { from: 33, to: 40, label: "P4" }, { from: 40, to: 49, label: "P1", tone: "hl" }, { from: 49, to: 51, label: "P3" }, { from: 51, to: 67, label: "P5", tone: "hl" }] },
      { name: "P1", spans: [{ from: 0, to: 2, label: "P1", tone: "ok" }, { from: 2, to: 40, label: "wait", tone: "dim" }, { from: 40, to: 49, label: "P1", tone: "ok" }] },
      { name: "P2", spans: [{ from: 5, to: 33, label: "P2", tone: "ok" }] },
      { name: "P3", spans: [{ from: 12, to: 49, label: "wait", tone: "dim" }, { from: 49, to: 51, label: "P3", tone: "ok" }] },
      { name: "P4", spans: [{ from: 2, to: 5, label: "P4", tone: "ok" }, { from: 5, to: 33, label: "wait", tone: "dim" }, { from: 33, to: 40, label: "P4", tone: "ok" }] },
      { name: "P5", spans: [{ from: 9, to: 51, label: "wait", tone: "dim" }, { from: 51, to: 67, label: "P5", tone: "ok" }] },
    ] } },
    { type: "figure", id: "s4-g6", caption: "SRTF on GATE 2017 FN Q34. P2 (3) takes over from P1 at time 3; at 6 the shortest is P4 (2); then P1, then P3. Waits 5, 0, 7, 0: average 3.", alt: "A timeline of SRTF for four processes with waiting spans.", fig: { kind: "gantt", title: "SRTF: P1(0,7) P2(3,3) P3(5,5) P4(6,2)", unit: "ms", marks: [{ at: 3, label: "P2" }, { at: 5, label: "P3" }, { at: 6, label: "P4" }], lanes: [
      { name: "CPU", spans: [{ from: 0, to: 3, label: "P1", tone: "hl" }, { from: 3, to: 6, label: "P2" }, { from: 6, to: 8, label: "P4", tone: "hl" }, { from: 8, to: 12, label: "P1" }, { from: 12, to: 17, label: "P3", tone: "hl" }] },
      { name: "P1", spans: [{ from: 0, to: 3, label: "P1", tone: "ok" }, { from: 3, to: 8, label: "wait", tone: "dim" }, { from: 8, to: 12, label: "P1", tone: "ok" }] },
      { name: "P2", spans: [{ from: 3, to: 6, label: "P2", tone: "ok" }] },
      { name: "P3", spans: [{ from: 5, to: 12, label: "wait", tone: "dim" }, { from: 12, to: 17, label: "P3", tone: "ok" }] },
      { name: "P4", spans: [{ from: 6, to: 8, label: "P4", tone: "ok" }] },
    ] } },
    { type: "figure", id: "s4-f1", caption: "The SRTF Gantt chart of GATE 2024 AN Q54. The running process changes whenever a new arrival has a shorter remaining time; the completion times give the waiting times 16, 3, 0 and 5.", alt: "A table of time intervals, the process running in each, and the remaining times that decided the choice.", fig: { kind: "trace", title: "SRTF: A(0,10), B(2,6), C(4,3), D(6,7)", cols: ["from", "to", "runs", "why"], rows: [
      { cells: [0, 2, "A", "only A has arrived"] }, { cells: [2, 4, "B", "B (6) beats A (8 left)"] }, { cells: [4, 7, "C", "C (3) beats B (4 left)"] }, { cells: [7, 11, "B", "B has 4 left, D 7, A 8"] }, { cells: [11, 18, "D", "D (7) beats A (8 left)"] }, { cells: [18, 26, "A", "the last one"], tone: "ok" },
    ] } },

    { type: "figure", id: "s4-f2", caption: "Round robin with quantum 4 on the bursts of GATE 2020 FN Q61. Completions P3 10, P4 14, P1 18, P2 21 give an average turnaround of 15.75; SJF gives 10.5.", alt: "A table of the time slices of round robin with the process running and the burst left afterwards.", fig: { kind: "trace", title: "RR, q = 4: P1 8, P2 7, P3 2, P4 4", cols: ["from", "to", "runs", "left after"], rows: [
      { cells: [0, 4, "P1", 4] }, { cells: [4, 8, "P2", 3] }, { cells: [8, 10, "P3", 0] }, { cells: [10, 14, "P4", 0] }, { cells: [14, 18, "P1", 0] }, { cells: [18, 21, "P2", 0], tone: "ok" },
    ] } },
    { type: "example", id: "s4-e1", level: "gate", title: "GATE CS 2026 (forenoon), Q64 and (afternoon), Q23 · FCFS", file: "gate2026_fn_q64.txt", given: `2026 FN: type A processes of 6 s arrive at t = 10, 20, 30, 40, 50; type C of 8 s at t = 11, 22, 33, 44, 55; FCFS; the first A starts at 10. The average waiting time of the 10 processes? 2026 AN: which cannot be preemptive: A) SRTF   B) FCFS   C) Round Robin   D) Priority?`, find: "The average wait; the non-preemptive algorithm.", steps: [
      { say: "Run the queue in order of arrival; each starts when the previous ends or when it arrives.", result: "total wait 95 s" },
      { say: "Average over 10 processes.", result: "9.5 s" },
      { say: "FCFS never takes the processor from the running process.", result: "B" },
    ], answer: "9.5; B", check: "The scheduler program prints 9.50 for the first." },
    { type: "example", id: "s4-e2", level: "gate", title: "GATE CS 2024 (afternoon), Q54 and 2021 (forenoon), Q14 · SRTF and non-preemptive SJF", file: "gate2024_an_q54.txt", given: `2024: A(0,10), B(2,6), C(4,3), D(6,7). Average waiting time with SRTF and with non-preemptive SJF? A) 6 and 7   B) 6 and 7.5   C) 7 and 7.5   D) 7 and 8.5. 2021: three processes at time 0 with bursts 16, 20, 10: the minimum average waiting time in a non-preemptive scheduler?`, find: "The averages.", steps: [
      { say: "SRTF waits: A 16, B 3, C 0, D 5.", result: "6" },
      { say: "NP-SJF: C 10–13, B 13–19, D 19–26; waits A 0, B 11, C 6, D 13.", result: "7.5" },
      { say: "2021: order 10, 16, 20: waits 0, 10, 26.", result: "12" },
    ], answer: "B (6 and 7.5); 12", check: "The scheduler program prints 6.00 7.50 12.00." },
    { type: "example", id: "s4-e3", level: "gate", title: "GATE CS 2025 (afternoon), Q26 and 2017 (forenoon), Q34 · SRTF averages", file: "gate2025_an_q26.txt", given: `2025: P1(0,10), P2(1,13), P3(2,6), P4(8,9) under SRTF: the average turnaround time? A) 22   B) 15   C) 37   D) 19. 2017: P1(0,7), P2(3,3), P3(5,5), P4(6,2) under SRTF: the average waiting time?`, find: "The two averages.", steps: [
      { say: "2025: completions P3 8, P1 16, P4 25, P2 38; turnarounds 16, 37, 6, 17.", result: "76 ÷ 4 = 19" },
      { say: "2017: the simulator's chart gives total waiting 12 ms.", result: "3.0" },
    ], answer: "D (19); 3.0", check: "The program prints 19.00 and 3.00." },
    { type: "example", id: "s4-e4", level: "gate", title: "GATE CS 2020 (forenoon), Q61 and 2019 (forenoon), Q51 · SJF against RR; the missing burst", file: "gate2020_fn_q61.txt", given: `2020: P1 to P4 with bursts 8, 7, 2, 4 at time 0. The absolute difference between the average turnaround times of SJF and of RR with quantum 4? 2019: P1(0,3), P2(1,1), P3(3,3), P4(4,Z) under SRTF with average waiting time 1 ms: Z?`, find: "The difference and Z.", steps: [
      { say: "SJF turnarounds 2, 6, 13, 21: average 10.5. RR (q = 4) completions 10, 14, 18, 21 for P3, P4, P1, P2: average 15.75.", result: "5.25" },
      { say: "Try Z: only Z = 2 gives total waiting 4.", result: "Z = 2" },
    ], answer: "5.25; 2", check: "The program prints 5.25 and finds Z = 2." },
    { type: "example", id: "s4-e5", level: "gate", title: "GATE CS 2022 (forenoon), Q42 · 2 marks · which bursts are impossible", file: "gate2022_fn_q42.txt", given: `P, Q, R, S round robin with quantum 4 at t = 0. Exactly one switch S to Q, exactly one R to Q, exactly two Q to R, no S to P. Which is NOT possible as bursts (P, Q, R, S)?
A) 4,10,6,2   B) 2,9,5,1   C) 4,12,5,4   D) 3,7,7,3`, find: "The impossible set.", steps: [
      { say: "A, B and C all run as P Q R S Q R Q: the required switches occur.", result: "possible" },
      { say: "D runs P Q R S Q R: Q finishes before R's last turn, so there is no R to Q switch.", result: "D impossible" },
    ], answer: "D", check: "Write the order of running and count each pair." },
    { type: "example", id: "s4-e6", level: "gate", title: "GATE CS 2017 (afternoon), Q57 · 2 marks · preemptive priority", file: "gate2017_an_q57.txt", given: `P1(arrival 0, burst 11, priority 2), P2(5, 28, 0), P3(12, 2, 3), P4(2, 10, 1), P5(9, 16, 4); 0 is the highest priority; preemptive. The average waiting time?`, find: "The average waiting time.", steps: [
      { say: "P1 0–2, P4 2–5, P2 5–33, P4 33–40, P1 40–49, P3 49–51, P5 51–67.", result: "the Gantt chart" },
      { say: "Waiting = completion − arrival − burst, summed and divided by 5.", result: "29 ms" },
    ], answer: "29", check: "The program prints 29.00." },
    { type: "example", id: "s4-e7", level: "gate", title: "GATE CS 2025 (forenoon), Q29 · 1 mark · how often the process enters the ready queue", file: "gate2025_fn_q29.txt", given: `A program reads one value with scanf and then runs a loop of 20 printf calls. A process goes into the I/O queue for every I/O operation; there is a context switch at every request and every return. How many times does it enter the ready queue after its first entry?`, find: "The number of entries.", steps: [
      { say: "One scanf: one return from I/O.", result: "1" },
      { say: "Twenty printf: twenty returns from I/O.", result: "20" },
    ], answer: "21", check: "Each completed I/O puts the process back in the ready queue." },
    { type: "example", id: "s4-e8", level: "gate", title: "GATE CS 2025 (forenoon), Q38 · 2023 (forenoon), Q27 · 2021 (afternoon), Q29 · two processors and the statements", file: "gate2025_fn_q38.txt", given: `2025: processors M1 and M2; bursts P1 20, P2 16, P3 25, P4 10 ms; non-preemptive; M1 priority P1 > P3 > P2 > P4; M2 priority P2 > P3 > P4 > P1. The average waiting time? A) 9.00 B) 8.75 C) 6.50 D) 7.50. 2023: which can cause starvation: A) FIFO B) Round Robin C) Priority D) SJF? 2021: which are correct: A) turnaround includes waiting B) only maximise utilisation and minimise throughput C) RR works without knowing the bursts D) preemption needs hardware support?`, find: "The three answers.", steps: [
      { say: "2025: P1 on M1 and P2 on M2 at 0; M2 frees at 16 and takes P3; M1 frees at 20 and takes P4. Waits 0, 0, 16, 20.", result: "9.00 (A)" },
      { say: "2023: priority and SJF can starve. The official key also includes FIFO: if the process at the head never finishes (an endless loop), every process behind it waits for ever. Round robin gives every process a turn, so it cannot starve anyone.", result: "A, C, D" },
      { say: "2021: A true; B false; C true; D true (timer).", result: "A, C, D" },
    ], answer: "A; A, C, D; A, C, D", check: "Turnaround = waiting + burst, so A is always true." },

    { type: "trap", wrong: "SJF always gives the smallest average waiting time.", tempting: "SJF is called optimal.", whyWrong: "SJF is optimal among non-preemptive rules for jobs that are all present. With arrivals over time, the preemptive SRTF can do better, because it can switch to a newly arrived short job. In GATE 2024 SRTF gives 6 and non-preemptive SJF 7.5 on the same processes.", rule: "SRTF is optimal overall; SJF only among non-preemptive rules.", ex: { text: "A(0,10), B(2,6), C(4,3), D(6,7): SRTF 6 against NP-SJF 7.5." } },

    { type: "gate", text: "Real GATE questions solved in this chapter, 14 of them: 2026 FN Q64 · 2026 AN Q23 · 2025 FN Q29, Q38 · 2025 AN Q26 · 2024 AN Q54 · 2023 FN Q27 · 2022 FN Q42 · 2021 FN Q14 · 2021 AN Q29 · 2020 FN Q61 · 2019 FN Q51 · 2017 FN Q34 · 2017 AN Q57. Draw the Gantt chart, then subtract." },
    { type: "recall", cards: [
      { q: "Turnaround and waiting time?", a: "Turnaround = completion − arrival. Waiting = turnaround − burst." },
      { q: "Which algorithm is non-preemptive by nature?", a: "FCFS." },
      { q: "Which rule gives the least average waiting time?", a: "SRTF overall; SJF among non-preemptive rules." },
      { q: "What is the convoy effect?", a: "Short jobs wait behind a long one in FCFS." },
      { q: "Round robin with a huge quantum?", a: "The same as FCFS." },
      { q: "Which algorithms can starve a process?", a: "Priority, SJF, SRTF." },
      { q: "The cure for starvation?", a: "Aging: raise the priority of a process as it waits." },
      { q: "What does preemption need?", a: "A hardware timer interrupt." },
      { q: "Exponential averaging of the next burst?", a: "τ(n+1) = α t(n) + (1 − α) τ(n)." },
      { q: "Where does a process go when its I/O ends?", a: "Back to the ready queue." },
    ] },
    { type: "check", questions: [
      { id: "s4c1", kind: "NAT", marks: 1, q: "Three processes arrive at t = 0 with bursts 5, 3, 8. Under FCFS in this order the average waiting time is", answer: "4.33", solution: "Waits 0, 5, 8: 13 ÷ 3 = 4.33." },
      { id: "s4c2", kind: "NAT", marks: 1, q: "The same processes under non-preemptive SJF have an average waiting time of", answer: "3.67", solution: "Order 3, 5, 8: waits 0, 3, 8, total 11, so 11 ÷ 3 = 3.67." },
      { id: "s4c3", kind: "MSQ", marks: 2, q: "Which can lead to starvation?", options: ["Priority scheduling without aging", "Round robin", "SRTF", "FCFS with finite jobs"], answer: "A, C", solution: "Round robin and FCFS serve every process." },
      { id: "s4c4", kind: "NAT", marks: 2, q: "Round robin, q = 2, processes P1(0,4), P2(0,3), P3(0,2) in that order. The completion time of P2 is", answer: "9", solution: "P1 0–2, P2 2–4, P3 4–6 (done), P1 6–8 (done), P2 8–9." },
      { id: "s4c5", kind: "MCQ", marks: 1, q: "Preemptive scheduling needs", options: ["A hardware timer", "No hardware", "A disk", "Virtual memory"], answer: "A", solution: "The timer interrupt returns control to the OS." },
      { id: "s4c6", kind: "NAT", marks: 2, q: "SRTF with P1(0,6), P2(1,2). The waiting time of P1 is", answer: "2", solution: "P1 runs 0–1, P2 1–3, P1 3–8: P1 waits 2." },
      { id: "s4c7", kind: "NAT", marks: 1, q: "A process does 5 I/O operations. The number of times it returns to the ready queue because of I/O is", answer: "5", solution: "One return per completed operation." },
      { id: "s4c8", kind: "MCQ", marks: 1, q: "The scheduling algorithm that is the same as FCFS when the quantum is very large is", options: ["SRTF", "Round robin", "Priority", "Multilevel feedback"], answer: "B", solution: "No one is preempted." },
    ] },
    { type: "practice", links: [{ label: "Real GATE questions on CPU scheduling", sub: "Operating Systems", href: "/topics/operating-system" }, { label: "Memory management", sub: "the next chapter", href: "/study/memory" }] },
    { type: "links", prereq: ["Processes and threads (S1)"], usedIn: ["Disk scheduling (S7)"], cross: ["Computer Organisation: interrupts (O6)"] },
  ],
};
