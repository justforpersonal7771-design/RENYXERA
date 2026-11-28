import type { Topic } from "@/lib/study/schema";

/**
 * Operating Systems chapter S8 "Previous-year patterns and mixed practice" (29 Nov 2026). All 78 Operating Systems questions of 2017 to 2026 in the bank, grouped by the chapter that solves them, the patterns
 * the paper uses with a method for each, and mixed practice across the book. Bank statistics (checked 29 Nov 2026): 78 questions, 126 marks (8.4 percent of 1500), 15 easy, 49 medium and 14 hard;
 * 26 MCQ, 20 MSQ and 32 NAT. Two worked edge examples join chapters (translation with a four-level table; the processor share lost to context switches).
 */
export const chapterS8: Topic = {
  id: "cs.os.v2.practice8",
  title: "Previous-year patterns and mixed practice",
  no: "S8",
  book: [
    { t: "p", text: "The bank holds 78 Operating Systems questions from 2017 to 2026, worth 126 marks, about 8.4 percent of the 1500 marks in the bank. Only 14 are hard; 15 are easy and 49 are of medium difficulty. Thirty-two of the 78 ask for a number, and 25 of those are worth two marks. Operating Systems is therefore a subject of **tracing and arithmetic**: draw the chart, follow the interleaving, count the bits, and read off the answer." },
    { t: "p", text: "This last chapter lists every question under the chapter that solves it, names the patterns the paper uses, gives a method for each, and finishes with mixed practice. Use it in two ways: skim the pattern list before you start, and after each chapter come back to its row of the table and solve those questions without looking at the solutions." },
    { t: "p", text: "By the end of this chapter you will be able to:" },
    { t: "ul", items: ["name the pattern of an Operating Systems question at a glance;", "apply the standard method for each pattern within the time the paper allows;", "find the questions of any chapter, and the ones that come with a picture;", "combine ideas from different chapters in one answer."] },

    { t: "h2", text: "Where the marks are" },
    { t: "p", text: "The 78 questions fall into eight groups by the chapter that solves them: foundations 2, processes and threads 10, synchronisation 11, deadlock 9, CPU scheduling 14, memory management 14, virtual memory 7 and file systems and disk 11. Memory management and virtual memory together hold 21 questions, and scheduling and synchronisation another 25: four chapters carry 46 of the 78, nearly 60 percent." },
    { t: "fig", id: "s8-f1" },
    { t: "p", text: "By type there are 26 multiple-choice, 20 multiple-select and 32 numerical-answer questions. The multiple-select questions are mostly one-mark statements: they give no partial credit, so judge every option on its own against the fact tables of the chapters." },
    { t: "p", text: "A study order by value: scheduling (S4) and paging (S5, S6), which are rules plus arithmetic and are the most certain; then synchronisation (S2) and processes (S1), for the tracing; then the file system and disk (S7) for the formulas; and deadlock (S3) and the foundations (S0) last, because they are short." },

    { t: "h2", text: "Every question, by chapter" },
    { t: "p", text: "The table gives the year, shift and number of each question. A question that gives part of its data as a picture is marked (fig); it is solved in its chapter from the picture's values." },
    { t: "table", head: ["Chapter", "Questions"], rows: [
      ["S0 Foundations", "2023 FN Q23 · 2021 FN Q60"],
      ["S1 Processes and threads", "2026 FN Q63 · 2024 FN Q12, Q26, Q53 · 2024 AN Q12 · 2023 FN Q22 · 2020 FN Q18 · 2019 FN Q29 · 2017 FN Q25 · 2017 AN Q14"],
      ["S2 Synchronisation", "2026 AN Q51 · 2024 FN Q64 · 2024 AN Q44 · 2023 FN Q38 · 2022 FN Q19 · 2021 FN Q59 · 2021 AN Q41 · 2020 FN Q38 · 2019 FN Q32 (fig) · 2018 FN Q50 · 2017 FN Q61"],
      ["S3 Deadlock", "2026 FN Q29, Q35 · 2025 AN Q48 · 2022 FN Q26 · 2021 AN Q13 · 2019 FN Q43 · 2018 FN Q34, Q49 · 2017 AN Q42 (fig)"],
      ["S4 CPU scheduling", "2026 FN Q64 · 2026 AN Q23 · 2025 FN Q29, Q38 · 2025 AN Q26 · 2024 AN Q54 · 2023 FN Q27 · 2022 FN Q42 · 2021 FN Q14 · 2021 AN Q29 · 2020 FN Q61 (fig) · 2019 FN Q51 (fig) · 2017 FN Q34 (fig) · 2017 AN Q57 (fig)"],
      ["S5 Memory management", "2026 AN Q54, Q55 · 2025 FN Q14 · 2025 AN Q58 · 2024 FN Q50 · 2024 AN Q28, Q47 · 2023 FN Q42 (fig), Q58 · 2022 FN Q38 · 2021 FN Q31 · 2021 AN Q62 (fig) · 2020 FN Q14 · 2019 FN Q42"],
      ["S6 Virtual memory", "2025 FN Q54 · 2025 AN Q47 (fig) · 2023 FN Q57 · 2022 FN Q64 · 2020 FN Q37 · 2018 FN Q20 · 2017 FN Q36"],
      ["S7 File systems and disk", "2026 FN Q59 · 2026 AN Q53 · 2025 FN Q51 · 2024 FN Q39 · 2024 AN Q61 · 2022 FN Q63 · 2021 FN Q34 · 2020 FN Q40 · 2019 FN Q63 · 2018 FN Q63 · 2017 AN Q21"],
    ], caption: "All 78 Operating Systems questions of the bank, by chapter." },

    { t: "h2", text: "The eight patterns" },
    { t: "p", text: "Nearly every question is one of eight patterns. Naming the pattern first takes seconds and tells you the tool." },
    { t: "ol", items: [
      "**Count the forks:** how many processes or lines? Tool: each fork doubles; follow the code with the parent and the child going their own ways.",
      "**Interleave:** what values or outputs are possible? Tool: write each statement as atomic steps; for semaphores follow which thread can move; brute force when in doubt.",
      "**Draw the Gantt chart:** average waiting or turnaround time. Tool: the chart, then turnaround = completion − arrival and waiting = turnaround − burst.",
      "**Check the state:** deadlock, safe state, minimum instances. Tool: wait-for graph cycles, Need = Max − Allocation and the safety loop, n(k − 1) + 1.",
      "**Split the address:** page number and offset, levels, TLB size, table memory. Tool: bits from sizes; one table fits one page; entries from the logical address.",
      "**Walk the reference string:** page faults under FIFO, LRU, OPT. Tool: a table of frames, a hit or a fault for each reference.",
      "**Add the disk times:** seek, half a rotation, transfer; capacity; inode size; free-list size. Tool: the formulas of the chapter, with units kept straight.",
      "**Judge the statements:** facts about modes, threads, scheduling, deadlock, paging, files. Tool: the fact tables; 'always', 'never' and 'only' are warnings.",
    ] },
    { t: "fig", id: "s8-f2" },
    { t: "p", text: "Two habits save marks across all the patterns. **State the assumptions the question leaves to you**: whether a statement is atomic, whether a tie goes to the new arrival, whether the memory is word or byte addressable, whether K means 1000 or 1024. And **recompute with the program in mind**: the chapters' programs reproduce nearly every number, and writing a ten-line simulation in your head is faster than checking a long hand calculation." },

    { t: "h2", text: "A method for each pattern" },
    { t: "p", text: "**Forks.** Write the code as a tree. After each fork there are two copies, each with its own variables. A loop with a fork in every pass gives 2ⁿ processes; a fork under a condition counts only the passes where the condition holds; a `continue` or `break` changes which copy stays in the loop. Count the lines printed as the sum over all the copies." },
    { t: "p", text: "**Interleavings.** For non-atomic updates the end value is the value written last. For semaphore programs, ask at each step which threads are allowed to run: a thread blocked on a semaphore at 0 cannot move. Look for the order that makes the output the question lists, and for the order that makes the program stop (a deadlock)." },
    { t: "p", text: "**Gantt charts.** Write time along a line and, for each interval, the process that runs and the reason it was chosen (shortest remaining, quantum ended, higher priority). At each arrival and each completion, re-decide. Then compute completion times and subtract." },
    { t: "p", text: "**State checks.** For deadlock, draw the wait-for graph and find the cycles; remember that a cycle is deadlock only for single-instance resources. For safety, compute Need, keep Available, and repeatedly run any process whose Need fits. For counts of instances use n(k − 1) + 1." },
    { t: "p", text: "**Address splitting.** Start from the sizes and write the number of bits of each field. Entries come from the logical address; entry size and frame number from the physical address; for a multi-level table, each table is one page. TLB reach is entries × page size; mind word and byte addressing." },
    { t: "p", text: "**Reference strings.** Make a table with one column per reference and one row per frame. Mark hits and faults. For LRU keep the recency order; for FIFO the arrival order; for OPT look ahead. Count the faults and divide by the references if a rate is asked." },
    { t: "p", text: "**Disk and file arithmetic.** Convert units first (K and M as powers of two; rpm to milliseconds per rotation). Write the formula with every term, then substitute. For head scheduling write the order of service before computing any distance." },

    { t: "h2", text: "Mixed practice" },
    { t: "p", text: "Real questions rarely stay inside one chapter. The two examples below join two ideas each, in the way the paper does." },
    { t: "ex", id: "s8-e1" },
    { t: "code", text: `#include <stdio.h>

int main(void) {
    int bits = 40 - 12;                              /* virtual page number bits with 4 KB pages */
    int levels = (bits + 8) / 9;                      /* 9 bits per level (512 entries of 8 bytes), rounded up */
    double miss = 10 + levels * 100 + 100;            /* TLB lookup, one access per level, then the data */
    double eat = 0.98 * (10 + 100) + 0.02 * miss;
    printf("%d %.1f\\n", levels, eat);
    return 0;
}`, out: "4 118.0", file: "mixed_translation.c" },
    { t: "ex", id: "s8-e2" },
    { t: "code", text: `#include <stdio.h>

int main(void) {
    double q = 10, s = 1;                             /* quantum and context-switch time, in ms */
    printf("%.1f\\n", 100 * q / (q + s));              /* percent of the processor doing user work */
    return 0;
}`, out: "90.9", file: "mixed_switch.c" },
    { t: "trap", i: 0 },

    { t: "h2", text: "Time and the usual slips" },
    { t: "p", text: "The paper gives about three minutes per mark. A one-mark statement question should take under a minute; a two-mark Gantt chart or page-table calculation, four minutes at most. If a calculation runs longer, the pattern was probably misread, and a second look at the units or at the question's assumptions usually repairs it." },
    { t: "p", text: "The slips that cost marks repeat from year to year. Counting waiting time as turnaround; forgetting that a quantum expiry sends a process to the back of the queue after the new arrivals; treating a cycle in a multi-instance graph as a deadlock; computing the page table entries from the physical address; counting bytes on a word-addressable memory; using a full rotation as the average latency; and ignoring the word 'always' in a statement." },
    { t: "p", text: "For numerical answers, check the size of the result. An average waiting time larger than the total of all bursts is wrong; a page-fault count above the number of references is wrong; a TLB entry smaller than its page number is wrong; a disk access time below the seek time is wrong. A thirty-second plausibility check catches most slips." },
    { t: "p", text: "Finally, keep the solved examples of each chapter as templates. The paper reuses its structures: a round-robin chart with new bursts, a semaphore ring with new letters, a multi-level table with a new address length, an SSTF queue with new cylinders. A solved example of each pattern is worth more than a dozen unsolved ones." },

    { t: "h2", text: "Chapter summary" },
    { t: "ul", items: ["78 questions, 126 marks, 8.4 percent of the paper; 32 are numerical, 20 multiple-select.", "Scheduling, paging, synchronisation and processes hold nearly 60 percent of the questions.", "Eight patterns: forks, interleavings, Gantt charts, state checks, address splitting, reference strings, disk times, statements.", "State the assumptions the question leaves open; check the size of every result.", "Join chapters: translation time adds table levels to the TLB miss; context switches take a share of the quantum."] },
    { t: "gate" },
  ],
  blocks: [
    { type: "figure", id: "s8-f1", caption: "The 78 questions by chapter. Scheduling and memory management are the largest groups; four chapters hold nearly 60 percent.", alt: "A table that lists the number of questions in each chapter group.", fig: { kind: "trace", title: "Questions by chapter", cols: ["chapter", "questions"], rows: [
      { cells: ["S4 CPU scheduling", 14], tone: "ok" }, { cells: ["S5 Memory management", 14], tone: "ok" }, { cells: ["S2 Synchronisation", 11], tone: "ok" }, { cells: ["S7 File systems and disk", 11] }, { cells: ["S1 Processes and threads", 10] }, { cells: ["S3 Deadlock", 9] }, { cells: ["S6 Virtual memory", 7] }, { cells: ["S0 Foundations", 2] }, { cells: ["total", 78] },
    ] } },
    { type: "figure", id: "s8-f2", caption: "The eight patterns, the chapter that teaches each and the one-line tool.", alt: "A table of the eight question patterns with the chapter and the tool for each.", fig: { kind: "trace", title: "Pattern, chapter, tool", cols: ["pattern", "chapter", "tool"], rows: [
      { cells: ["count the forks", "S1", "each fork doubles; follow parent and child"] }, { cells: ["interleave", "S2", "atomic steps; which thread can move"] }, { cells: ["Gantt chart", "S4", "turnaround = completion − arrival; waiting = turnaround − burst"] }, { cells: ["state check", "S3", "cycles; Need = Max − Allocation; n(k − 1) + 1"] }, { cells: ["split the address", "S5", "bits from sizes; a table fits a page"] }, { cells: ["reference string", "S6", "frames table; hit or fault"] }, { cells: ["disk times", "S7", "seek + ½ rotation + transfer"] }, { cells: ["judge statements", "S0 to S7", "fact tables; watch 'always'"] },
    ] } },

    { type: "example", id: "s8-e1", level: "edge", title: "Mixed · a four-level table and the TLB", file: "mixed_translation.txt", given: `A 40-bit virtual address, 4 KB pages, 8-byte page-table entries, multi-level paging with each table one page. Memory access 100 ns, TLB lookup 10 ns, TLB hit ratio 98%. How many levels, and the effective access time (a TLB miss reads one table per level, then the data)?`, find: "The levels and the EAT.", steps: [
      { say: "Page number 40 − 12 = 28 bits; each level takes 9 bits (512 entries): ⌈28 ÷ 9⌉.", result: "4 levels" },
      { say: "Hit: 10 + 100 = 110 ns. Miss: 10 + 4 × 100 + 100 = 510 ns.", result: "110 and 510" },
      { say: "0.98 × 110 + 0.02 × 510.", result: "118.0 ns" },
    ], answer: "4 levels; 118.0 ns", check: "The program in this chapter prints 4 118.0. This joins S5 and S6." },
    { type: "example", id: "s8-e2", level: "edge", title: "Mixed · the processor share lost to context switches", file: "mixed_switch.txt", given: `A round-robin scheduler has a quantum of 10 ms and a context switch costs 1 ms. What percentage of the processor time is spent on user work (all processes use their full quantum)?`, find: "The share.", steps: [
      { say: "Each cycle is a quantum plus a switch: 10 + 1 = 11 ms.", result: "11 ms" },
      { say: "User work is 10 of every 11 ms.", result: "90.9%" },
    ], answer: "90.9%", check: "The program prints 90.9. This joins S0 and S4: a shorter quantum loses a larger share." },

    { type: "trap", wrong: "Waiting time and turnaround time are the same thing.", tempting: "Both measure how long a process is in the system.", whyWrong: "Turnaround includes the time the process spends running; waiting does not. Waiting = turnaround − burst. A question asking for the average waiting time and one asking for the average turnaround time on the same chart have different answers: in GATE 2025 AN the average turnaround is 19 ms while the average waiting time is 9.5 ms.", rule: "Turnaround = completion − arrival. Waiting = turnaround − burst.", ex: { text: "P3 in that chart: turnaround 6, burst 6, waiting 0." } },

    { type: "gate", text: "This chapter lists all 78 Operating Systems questions of the bank. Solve each chapter's row of the table without the solutions, then mix the chapters." },
    { type: "recall", cards: [
      { q: "How many questions and marks does Operating Systems carry in the bank?", a: "78 questions, 126 marks, about 8.4 percent." },
      { q: "Which chapters hold most of the questions?", a: "Scheduling, memory management, synchronisation, file systems and disk." },
      { q: "How many questions ask for a number?", a: "32 of the 78." },
      { q: "A fork in every pass of an n-pass loop?", a: "2ⁿ processes." },
      { q: "Waiting time?", a: "Turnaround minus burst." },
      { q: "Page table entries?", a: "2^(logical address bits − offset bits)." },
      { q: "Disk access time?", a: "Seek + half a rotation + transfer." },
      { q: "A warning word in a statement?", a: "'always', 'never', 'only'." },
    ] },
    { type: "check", questions: [
      { id: "s8c1", kind: "NAT", marks: 1, q: "A loop of 4 passes forks in every pass. The number of processes at the end (including the original) is", answer: "16", solution: "2⁴ = 16." },
      { id: "s8c2", kind: "NAT", marks: 2, q: "A process P1 (arrival 0, burst 8) and P2 (arrival 2, burst 3) run under SRTF. The average waiting time is", answer: "1.5", solution: "P1 0–2; P2 2–5; P1 5–11. Waits: P1 3, P2 0: 1.5." },
      { id: "s8c3", kind: "NAT", marks: 2, q: "A 36-bit virtual address, 4 KB pages, 4-byte entries, multi-level paging with one page per table. The number of levels is", answer: "3", solution: "Page number 24 bits; 10 bits per level: 3 levels." },
      { id: "s8c4", kind: "MSQ", marks: 2, q: "Which are true?", options: ["A safe state is never deadlocked", "LRU can show Belady's anomaly", "Turnaround = waiting + burst", "Creating a file in a linear directory needs a full scan"], answer: "A, C, D", solution: "LRU is a stack algorithm." },
      { id: "s8c5", kind: "NAT", marks: 2, q: "LRU with 3 frames on 1 2 3 4 1 2 5: the number of faults is", answer: "7", solution: "Every reference faults: 1, 2, 3 cold; 4 evicts 1; 1 evicts 2; 2 evicts 3; 5 evicts 4: 7." },
      { id: "s8c6", kind: "NAT", marks: 2, q: "A disk at 10 000 rpm with 200 sectors per track and an average seek of 4 ms. The time to read one random sector in ms (two decimals) is", answer: "7.03", solution: "Rotation 6 ms; latency 3; transfer 6 ÷ 200 = 0.03; 4 + 3 + 0.03 = 7.03." },
      { id: "s8c7", kind: "NAT", marks: 1, q: "A system has 6 processes sharing a resource; each needs at most 3 instances. The least number of instances for no deadlock is", answer: "13", solution: "6 × 2 + 1 = 13." },
      { id: "s8c8", kind: "NAT", marks: 2, q: "A round-robin scheduler has a 4 ms quantum and a 1 ms switch. The processor share lost to switching, in percent, is", answer: "20", solution: "1 ÷ (4 + 1) = 20%." },
    ] },
    { type: "practice", links: [{ label: "All real Operating Systems questions", sub: "Operating Systems", href: "/topics/operating-system" }, { label: "Memory management", sub: "the biggest group with scheduling", href: "/study/memory" }] },
    { type: "links", prereq: ["Chapters S0 to S7"], usedIn: ["Revision before the paper"], cross: ["Computer Organisation: cache and pipelining"] },
  ],
};
