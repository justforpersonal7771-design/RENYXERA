import type { Topic } from "@/lib/study/schema";

/**
 * Operating Systems chapter S6 "Virtual memory" (29 Nov 2026). Demand paging and the page-fault steps, the effective access time with a TLB and page faults, the page replacement algorithms (FIFO, optimal, LRU,
 * limited-lookahead optimal, LFU and MFU), Belady's anomaly and stack algorithms, thrashing and the working set. Real GATE questions (texts from public/data/questions.json, picture read from public/images), each
 * re-solved here, seven in all: 2025 FN Q54 (6), 2025 AN Q47 (C, D), 2023 FN Q57 (4096), 2022 FN Q64 (0.6), 2020 FN Q37 (155.0), 2018 FN Q20 (B), 2017 FN Q36 (B).
 * Programs compiled and run with gcc: FIFO, LRU and optimal simulators (Belady's anomaly, the 2022 and 2023 fault counts, the lookahead rule of 2025) and the access-time formula.
 */
export const chapterS6: Topic = {
  id: "cs.os.v2.vm6",
  title: "Virtual memory",
  no: "S6",
  book: [
    { t: "p", text: "With paging, a process does not need all its pages in memory at once. **Virtual memory** takes this further: only the pages the process is using are kept in the physical memory, the rest wait on the disk, and the process still sees a large, continuous address space. A program larger than the memory can run, and more programs can share the memory, because each needs only part of its pages at a time." },
    { t: "p", text: "The price is the **page fault**: a reference to a page that is not in memory. The OS must fetch it from the disk, which takes about a million times longer than a memory access, so the whole subject is about keeping page faults rare. This chapter covers how a fault is handled, how its cost enters the average access time, and which page to throw out when memory is full. Seven real GATE questions come from it." },
    { t: "p", text: "By the end of this chapter you will be able to:" },
    { t: "ul", items: ["describe demand paging and the steps of a page fault;", "compute the effective access time with a TLB, page faults and dirty pages;", "run FIFO, optimal, LRU and the limited-lookahead optimal algorithm on a reference string;", "count the page faults of a program from its memory access pattern;", "explain Belady's anomaly and which algorithms can suffer it;", "decide which replacement policies are consistent with a trace;", "explain thrashing and the working-set model."] },

    { t: "h2", text: "Demand paging and the page fault" },
    { t: "p", text: "In **demand paging** a page is brought into memory only when it is first needed. Each page-table entry has a **valid bit**: 1 if the page is in memory, 0 if not (or if the address is illegal). When the program references a page whose valid bit is 0, the MMU raises a **page fault** exception." },
    { t: "p", text: "The OS then handles the fault in steps. **1.** Check that the reference is legal; if not, terminate the process. **2.** Find a **free frame**; if none is free, choose a **victim** page with the replacement algorithm, and if the victim is **dirty** (modified) write it back to the disk. **3.** Read the needed page from the disk into the frame. **4.** Update the page table (valid bit, frame number). **5.** **Restart** the instruction that faulted. While the disk works, the process is blocked and the processor runs another process." },
    { t: "p", text: "A **dirty bit** in the page-table entry records whether the page has been written since it was loaded. A clean victim can simply be overwritten, because the disk already has an identical copy; a dirty one must be written back first, which doubles the cost of that fault. A **copy-on-write** page shared after a fork is copied only when someone writes to it." },
    { t: "callout", kind: "key", text: "Page fault: valid bit 0 → trap → find a frame (replace a victim, write it back if dirty) → read the page → fix the table → restart the instruction." },

    { t: "h2", text: "The effective access time" },
    { t: "p", text: "How much does a page fault cost on average? Let p be the **page-fault rate** (probability that a reference faults). The **effective access time** is EAT = (1 − p) × (memory access time) + p × (page-fault service time). With M the time of an access that does not fault, D the time of one that does, and X the measured average, X = (1 − p) M + p D, so **p = (X − M) ÷ (D − M)**. That is GATE 2018: the fault rate is **(X − M) ÷ (D − M), option B**." },
    { t: "p", text: "A real calculation adds the **TLB**. A TLB **hit** (probability h) costs the TLB lookup plus one memory access. A TLB **miss** costs the lookup, one memory access for the page table, and then either one more access for the data (page present) or a **page fault** (page absent). A fault costs the disk transfer, doubled for a fraction of the faults in which a **dirty** page has to be written out first." },
    { t: "p", text: "GATE 2020: a one-level page table in memory, memory access 100 ns, TLB lookup 20 ns, a page transfer 5000 ns, TLB hit ratio 95%, page-fault rate 10%, and for 20% of the faults a dirty page must be written out first; the TLB update time is negligible. The paper's reading is that the 10% applies to the TLB-miss path (the page table is consulted only on a miss, and that is where the fault is found). **TLB hit:** 20 + 100 = 120 ns, probability 0.95. **TLB miss:** 20 + 100 (page table) = 120, then with probability 0.9 the page is present and one more access takes 100 ns, and with probability 0.1 a fault occurs, which costs 5000 for the read plus 0.2 × 5000 for a dirty write-back, plus 100 ns to access the data, a total of 6100 ns. So the miss path is 120 + 0.9 × 100 + 0.1 × 6100 = 120 + 90 + 610 = 820 ns. The average is 0.95 × 120 + 0.05 × 820 = 114 + 41 = **155.0 ns**. (If the 10% were read as a share of all accesses the answer would be about 720 ns, so the reading matters; the paper's is 155.)" },
    { t: "fig", id: "s6-f1" },
    { t: "ex", id: "s6-e1" },
    { t: "ex", id: "s6-e2" },

    { t: "h2", text: "Page replacement: FIFO, optimal and LRU" },
    { t: "p", text: "When every frame is in use and a new page is needed, the OS must choose a **victim**. The choice affects the number of faults. A **reference string** is the list of pages a process touches, and the standard exercise counts the faults for a given number of frames, all initially empty." },
    { t: "p", text: "**FIFO** evicts the page that has been in memory the **longest**. It is simple and sometimes poor, since an old page may be heavily used. **Optimal (OPT, Belady's MIN)** evicts the page whose **next use is farthest in the future** (or never). It gives the fewest faults possible, but it needs the future and so is only a yardstick. **LRU** (least recently used) evicts the page that has gone unused the **longest**, which approximates OPT by looking at the past instead of the future." },
    { t: "p", text: "Count by hand carefully. For each reference: if the page is in a frame, it is a **hit**; otherwise it is a **fault**, and if all frames are full, apply the rule. GATE 2022: four frames, LRU, the string 7, 2, 7, 3, 2, 5, 3, 4, 6, 7, 7, 1, 5, 6, 1. The first four distinct pages 7, 2, 3, 5 fault (the repeats of 7, 2 and 3 are hits). Then 4 faults and evicts 7 (least recently used); 6 faults and evicts 2; 7 faults (evicting 3); 7 hits; 1 faults (evicting 5); 5 faults (evicting 4); 6 hits; 1 hits. In all **9 faults** out of 15 references, a rate of **0.6**." },
    { t: "ex", id: "s6-e3" },
    { t: "code", text: `#include <stdio.h>

static int fifo(const int *r, int n, int fr) {                  /* evict the page that arrived first */
    int mem[8], size = 0, head = 0, faults = 0;
    for (int i = 0; i < n; i++) {
        int hit = 0;
        for (int k = 0; k < size; k++) if (mem[k] == r[i]) hit = 1;
        if (hit) continue;
        faults++;
        if (size < fr) mem[size++] = r[i]; else { mem[head] = r[i]; head = (head + 1) % fr; }
    }
    return faults;
}

static int lru(const int *r, int n, int fr) {                   /* evict the page used longest ago */
    int mem[64], last[64], size = 0, faults = 0;
    for (int i = 0; i < n; i++) {
        int at = -1;
        for (int k = 0; k < size; k++) if (mem[k] == r[i]) at = k;
        if (at >= 0) { last[at] = i; continue; }
        faults++;
        if (size < fr) { mem[size] = r[i]; last[size++] = i; continue; }
        int v = 0;
        for (int k = 1; k < size; k++) if (last[k] < last[v]) v = k;
        mem[v] = r[i]; last[v] = i;
    }
    return faults;
}

static int lookahead(const int *r, int n, int fr, int window) {   /* optimal, but sees only the next 'window' references */
    int mem[8], size = 0, faults = 0;
    for (int i = 0; i < n; i++) {
        int hit = 0;
        for (int k = 0; k < size; k++) if (mem[k] == r[i]) hit = 1;
        if (hit) continue;
        faults++;
        if (size < fr) { mem[size++] = r[i]; continue; }
        int v = -1, vd = -1;
        for (int k = 0; k < size; k++) {
            int d = window;                                         /* not seen in the window: as far as it gets */
            for (int j = 0; j < window && i + j < n; j++) if (r[i + j] == mem[k]) { d = j; break; }
            if (d > vd) { vd = d; v = k; }
        }
        mem[v] = r[i];
    }
    return faults;
}

int main(void) {
    int belady[12] = {1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5};
    int g22[15] = {7, 2, 7, 3, 2, 5, 3, 4, 6, 7, 7, 1, 5, 6, 1};
    int g25[12] = {1, 3, 2, 4, 2, 3, 1, 2, 4, 3, 1, 4};
    static int d[128 * 128];
    for (int i = 0; i < 128; i++) for (int j = 0; j < 128; j++) d[i * 128 + j] = (j * 128 + i) / 512;   /* D[j][i], 512 ints per page */
    printf("%d %d ", fifo(belady, 12, 3), fifo(belady, 12, 4));       /* Belady's anomaly: 9 then 10 */
    printf("%d %d %d\\n", lru(g22, 15, 4), lru(d, 128 * 128, 30), lookahead(g25, 12, 3, 4));
    return 0;
}`, out: "9 10 9 4096 6", file: "page_replacement.c" },
    { t: "p", text: "**The limited-lookahead optimal rule.** GATE 2025 modifies OPT: the OS sees only the next **4** references (the current one included) when it chooses the victim. With three frames and the string 1, 3, 2, 4, 2, 3, 1, 2, 4, 3, 1, 4: pages 1, 3 and 2 fault into the empty frames. The reference 4 faults; the window is 4, 2, 3, 1, which contains all three resident pages, so the victim is the one used **last** in the window: page 1, whose frame now holds 4. The reference 1 (position 7) faults; the window 1, 2, 4, 3 shows 2 first, 4, then 3: the victim is 3, the one used last. The reference 3 (position 10) faults; the window is 3, 1, 4 and page 2 is not in it, so 2 is evicted. The final references 1 and 4 hit. The total is 3 + 3 = **6 faults**." },
    { t: "ex", id: "s6-e4" },

    { t: "h2", text: "Counting the faults of a program" },
    { t: "p", text: "A program does not give a reference string; the **loops** do. The method is to find the order in which the program touches **pages** and count how often the page changes. A two-dimensional array in C is stored in **row-major** order: the elements of a row are consecutive in memory, so scanning along a row touches each page once, while scanning down a column jumps a whole row at a time." },
    { t: "p", text: "GATE 2023: `int D[128][128]` stored row-major, one frame holds 512 ints, 30 frames, LRU, and the code `for i … for j … D[j][i] *= 10;`. A row has 128 ints, so a page holds **4 rows**. The inner loop varies j, so it walks **down column i**, touching rows 0 to 127, that is **32 pages** in order, each page used for 4 consecutive accesses (1 fault, 3 hits). With only 30 frames and 32 pages visited cyclically, LRU always evicts the page that is needed next: **every new page faults**, in every one of the 128 columns. The count is 128 × 32 = **4096 faults**. (With 32 frames the count would fall to just 32.)" },
    { t: "ex", id: "s6-e5" },
    { t: "p", text: "**Choosing the replacement policy from a trace.** GATE 2025 AN shows the contents of three frames after each reference of 1 2 3 4 5 4 1 6 4 5 1 3 2, marking the references that replace a page. Test each policy against every replacement. At reference 4 the frames hold 1, 2, 3 and page **2** is replaced: **LRU** would replace 1 (the oldest use), so LRU is out. **LFU** (least frequently used) at reference 6 would replace 5 (used once) but the trace replaces 1: LFU is out. **MFU** (most frequently used) is consistent with every step (ties are broken freely, and at the later steps it replaces a page with the highest count). **Optimal** is consistent too: at each replacement it removes a page whose next use is the farthest. The possible policies are **MFU and Optimal (C, D)**." },
    { t: "ex", id: "s6-e6" },

    { t: "h2", text: "Belady's anomaly and stack algorithms" },
    { t: "p", text: "Surely more frames mean fewer faults? Not always. **Belady's anomaly** is the case where giving a process **more frames makes it fault more**. The classic example is FIFO on the string 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5: with 3 frames FIFO has 9 faults, with 4 frames it has **10**. The program of this chapter prints exactly that." },
    { t: "p", text: "The anomaly cannot happen to a **stack algorithm**: one for which the set of pages in memory with n frames is always a subset of the set with n + 1 frames. **LRU** and **OPT** are stack algorithms, so they never show the anomaly. **FIFO** is not, and it can. Neither is **random** replacement: the pages it keeps with n frames and with n + 1 frames are chosen independently, so the subset property can fail and the anomaly can occur. GATE 2017: S1, 'random replacement suffers from Belady's anomaly', is **true**; S2, 'LRU suffers from it', is **false**: option **B**." },
    { t: "ex", id: "s6-e7" },

    { t: "h2", text: "Other policies, thrashing and the working set" },
    { t: "p", text: "Real systems use cheaper approximations to LRU. The **clock** (second-chance) algorithm keeps the pages in a circle with a **reference bit**; the hand skips a page whose bit is 1 (clearing it) and evicts the first page whose bit is 0. **LFU** keeps a count of references and evicts the smallest; **MFU** evicts the largest, on the argument that a page with a low count has just arrived and will be used. Neither is a stack algorithm in general." },
    { t: "p", text: "A process that has **too few frames** faults all the time, spends its time waiting for the disk and does almost no work: it is **thrashing**. If the OS sees low CPU utilisation, and answers by admitting more processes, each gets fewer frames and the thrashing gets worse. The cure is to give each process the frames it needs. The **working set** of a process is the set of pages it has used in its last Δ references; the OS keeps the working sets of all running processes in memory, and **suspends** a process if they do not fit." },
    { t: "table", head: ["Policy", "Evicts", "Stack algorithm?", "Needs"], rows: [
      ["FIFO", "the oldest page", "no (Belady's anomaly)", "an arrival order"], ["Optimal", "the page used farthest in the future", "yes", "the future (a yardstick only)"],
      ["LRU", "the page unused for longest", "yes", "a use history (hardware help)"], ["Clock", "first page with reference bit 0", "approximates LRU", "a reference bit"],
      ["LFU / MFU", "least / most frequently used", "no", "a count per page"], ["Random", "any page", "no", "nothing"],
    ], caption: "The replacement policies." },
    { t: "fig", id: "s6-f2" },
    { t: "trap", i: 0 },

    { t: "h2", text: "Chapter summary" },
    { t: "ul", items: ["Demand paging: valid bit 0 → page fault → free frame (or victim, written back if dirty) → read page → update table → restart instruction.", "EAT = (1 − p) M + p D, so p = (X − M) ÷ (D − M).", "With a TLB: hit = lookup + memory; miss = lookup + table access + (data access or fault); a fault costs the transfer, plus a write-back for dirty victims.", "FIFO: oldest. OPT: used farthest ahead. LRU: unused longest. Count each reference as a hit or a fault.", "Loops: row-major arrays, a page holds several rows; a cyclic scan of more pages than frames makes LRU fault every time.", "Belady's anomaly: more frames, more faults; FIFO and random can show it; LRU and OPT are stack algorithms and cannot.", "Trace questions: test each policy against every replacement it makes.", "Thrashing: too few frames; the working set says how many a process needs."] },
    { t: "gate" },
  ],
  blocks: [
    { type: "figure", id: "s6-f1", caption: "The effective access time of GATE 2020 FN Q37, branch by branch. The TLB-miss path is rare but costs 820 ns, so it adds 41 ns to the 114 ns of the hit path.", alt: "A table of the paths of a memory reference with their probabilities, times and contributions to the average.", fig: { kind: "trace", title: "EAT = 155.0 ns", cols: ["path", "probability", "time (ns)", "contribution"], rows: [
      { cells: ["TLB hit", "0.95", 120, 114] }, { cells: ["TLB miss, page present", "0.05 × 0.9 = 0.045", "20 + 100 + 100 = 220", 9.9] }, { cells: ["TLB miss, page fault (dirty 20%)", "0.05 × 0.1 = 0.005", "20 + 100 + 6000 + 100 = 6220", 31.1] }, { cells: ["total", "1", "", 155.0], tone: "ok" },
    ] } },
    { type: "figure", id: "s6-f2", caption: "FIFO on the Belady string with 3 and with 4 frames: 9 faults, then 10. The extra frame changes which page is oldest, and the order of arrival works against it.", alt: "A table of the fault counts of FIFO and LRU with three and four frames for the same reference string.", fig: { kind: "trace", title: "1 2 3 4 1 2 5 1 2 3 4 5", cols: ["policy", "3 frames", "4 frames"], rows: [
      { cells: ["FIFO", 9, 10], tone: "bad" }, { cells: ["LRU", 10, 8], tone: "ok" }, { cells: ["OPT", 7, 6], tone: "ok" },
    ] } },

    { type: "example", id: "s6-e1", level: "gate", title: "GATE CS 2018 (forenoon), Q20 · 1 mark · the page-fault rate from the average access time", file: "gate2018_fn_q20.txt", given: `A memory access takes M units if the page is in memory and D units if it causes a page fault; the measured average is X. The page fault rate?
A) (D − M) ÷ (X − M)   B) (X − M) ÷ (D − M)   C) (D − X) ÷ (D − M)   D) (X − M) ÷ (D − X)`, find: "The fault rate.", steps: [
      { say: "X = (1 − p) M + p D = M + p (D − M).", result: "X − M = p (D − M)" },
      { say: "Divide.", result: "p = (X − M) ÷ (D − M)" },
    ], answer: "B", check: "If X = M there are no faults (p = 0); if X = D every reference faults (p = 1)." },
    { type: "example", id: "s6-e2", level: "gate", title: "GATE CS 2020 (forenoon), Q37 · 2 marks · EAT with TLB, page faults and dirty pages", file: "gate2020_fn_q37.txt", given: `One-level page table in memory; memory access 100 ns, TLB lookup 20 ns; page transfer 5000 ns; TLB hit ratio 95%; page-fault rate 10%; for 20% of the faults a dirty page is written back first; TLB update time negligible. The average memory access time in ns?`, find: "The EAT.", steps: [
      { say: "TLB hit: 20 + 100.", result: "120 ns, probability 0.95" },
      { say: "TLB miss: 120 for the lookup and the page table, then 0.9 × 100 for a present page, 0.1 × (5000 + 0.2 × 5000 + 100) for a fault.", result: "120 + 90 + 610 = 820 ns" },
      { say: "0.95 × 120 + 0.05 × 820.", result: "155.0" },
    ], answer: "155.0", check: "The program prints no figure for this one; the check is the arithmetic in the figure of this chapter." },
    { type: "example", id: "s6-e3", level: "gate", title: "GATE CS 2022 (forenoon), Q64 · 2 marks · LRU with four frames", file: "gate2022_fn_q64.txt", given: `Four frames, initially empty, LRU, the string 7, 2, 7, 3, 2, 5, 3, 4, 6, 7, 7, 1, 5, 6, 1. The page fault rate, to one decimal?`, find: "The rate.", steps: [
      { say: "Faults on 7, 2, 3, 5 (cold), then on 4, 6, 7, 1, 5.", result: "9 faults" },
      { say: "9 of 15 references.", result: "0.6" },
    ], answer: "0.6", check: "The program prints 9 faults." },
    { type: "example", id: "s6-e4", level: "gate", title: "GATE CS 2025 (forenoon), Q54 · 2 marks · optimal with a four-reference lookahead", file: "gate2025_fn_q54.txt", given: `OPT that sees only the next 4 references (the current one included). Three frames, initially empty. The string 1, 3, 2, 4, 2, 3, 1, 2, 4, 3, 1, 4. The number of page faults?`, find: "The faults.", steps: [
      { say: "Cold faults: 1, 3, 2.", result: "3" },
      { say: "4 (window 4, 2, 3, 1): evict 1, used last. 1 (window 1, 2, 4, 3): evict 3. 3 (window 3, 1, 4): evict 2, absent from the window.", result: "3 more" },
    ], answer: "6", check: "The program prints 6." },
    { type: "example", id: "s6-e5", level: "gate", title: "GATE CS 2023 (forenoon), Q57 · 2 marks · faults of a column-order loop", file: "gate2023_fn_q57.txt", given: `int D[128][128] row-major; a frame holds 512 elements; 30 frames; LRU; for (i) for (j) D[j][i] *= 10. The number of page faults?`, find: "The faults.", steps: [
      { say: "A page holds 4 rows (512 ÷ 128). The inner loop visits 128 rows: 32 pages in order.", result: "32 pages per column" },
      { say: "32 pages visited in a cycle with 30 frames: LRU faults on every new page, in each of the 128 columns.", result: "128 × 32" },
    ], answer: "4096", check: "The program prints 4096." },
    { type: "example", id: "s6-e6", level: "gate", title: "GATE CS 2025 (afternoon), Q47 · 2 marks · MSQ: which policies produce this trace", file: "gate2025_an_q47.txt", given: `Three frames; references 1 2 3 4 5 4 1 6 4 5 1 3 2. The frames after each reference replace: 2 (at 4), 3 (at 5), 1 (at 6), 4 (at 1), 5 (at 3), 6 (at 2). Which policy could be in use? A) LRU   B) LFU   C) MFU   D) Optimal`, find: "The consistent policies.", steps: [
      { say: "LRU: at reference 4 the least recently used is 1, but the trace replaces 2.", result: "A no" },
      { say: "LFU: at reference 6 the counts are 1: 2, 4: 2, 5: 1, so LFU replaces 5, not 1.", result: "B no" },
      { say: "MFU and optimal replace the page the trace removes at every step.", result: "C, D yes" },
    ], answer: "C, D", check: "A policy must explain every replacement, not most." },
    { type: "example", id: "s6-e7", level: "gate", title: "GATE CS 2017 (forenoon), Q36 · 2 marks · Belady's anomaly", file: "gate2017_fn_q36.txt", given: `S1: random page replacement suffers from Belady's anomaly. S2: LRU suffers from Belady's anomaly.
A) both true   B) S1 true, S2 false   C) S1 false, S2 true   D) both false`, find: "The correct option.", steps: [
      { say: "Random replacement is not a stack algorithm: the pages kept with n and n + 1 frames can be unrelated.", result: "S1 true" },
      { say: "LRU is a stack algorithm.", result: "S2 false" },
    ], answer: "B", check: "FIFO: 9 faults with 3 frames and 10 with 4, in the program of this chapter." },

    { type: "trap", wrong: "More frames always mean fewer page faults.", tempting: "More memory should only help.", whyWrong: "For FIFO (and random replacement) it can hurt: on 1 2 3 4 1 2 5 1 2 3 4 5 FIFO has 9 faults with 3 frames and 10 with 4. Only stack algorithms, LRU and optimal, are guaranteed not to get worse with more frames.", rule: "Belady's anomaly: FIFO yes; LRU and OPT never.", ex: { text: "FIFO: 9 faults at 3 frames, 10 at 4. LRU: 10 then 8." } },

    { type: "gate", text: "Real GATE questions solved in this chapter, seven of them: 2025 FN Q54 · 2025 AN Q47 · 2023 FN Q57 · 2022 FN Q64 · 2020 FN Q37 · 2018 FN Q20 · 2017 FN Q36. Walk the string reference by reference; weigh each branch of an access time by its probability." },
    { type: "recall", cards: [
      { q: "The steps of a page fault?", a: "Check legality, find a frame (victim, write back if dirty), read the page, update the table, restart the instruction." },
      { q: "What does the dirty bit tell the OS?", a: "Whether the page must be written back before its frame is reused." },
      { q: "EAT with fault rate p?", a: "(1 − p) M + p D." },
      { q: "Fault rate from X, M, D?", a: "(X − M) ÷ (D − M)." },
      { q: "What does FIFO evict?", a: "The page that has been in memory longest." },
      { q: "What does OPT evict?", a: "The page whose next use is farthest in the future." },
      { q: "What does LRU evict?", a: "The page unused for the longest time." },
      { q: "What is Belady's anomaly?", a: "More frames giving more faults; FIFO can, LRU and OPT cannot." },
      { q: "What is thrashing?", a: "Constant page faulting because a process has too few frames." },
      { q: "What is a working set?", a: "The pages used in the last Δ references." },
    ] },
    { type: "check", questions: [
      { id: "s6c1", kind: "NAT", marks: 1, q: "FIFO, 3 frames, string 1 2 3 1 2 4 1 2 3 4. The number of page faults is", answer: "8", solution: "Faults at 1, 2, 3, then 4 (evicts 1), 1 (evicts 2), 2 (evicts 3), 3 (evicts 4) and the final 4 (evicts 1): 8." },
      { id: "s6c2", kind: "NAT", marks: 2, q: "A memory access takes 100 ns; a page fault costs 8 ms in all. The page-fault rate that gives an average access time of 200 ns is (as a number times 10⁻⁵, to two decimals)", answer: "1.25", solution: "200 = 100 + p × (8 000 000 − 100): p = 100 ÷ 7 999 900 = 1.25 × 10⁻⁵." },
      { id: "s6c3", kind: "MSQ", marks: 2, q: "Which algorithms cannot show Belady's anomaly?", options: ["LRU", "FIFO", "Optimal", "Random"], answer: "A, C", solution: "LRU and OPT are stack algorithms." },
      { id: "s6c4", kind: "NAT", marks: 2, q: "LRU, 2 frames, string 1 2 1 3 1 2 3. The number of faults is", answer: "5", solution: "1F 2F 1H 3F (evict 2) 1H 2F (evict 3) 3F (evict 1): 5." },
      { id: "s6c5", kind: "MCQ", marks: 1, q: "Which bit tells the OS that a page was written since it was loaded?", options: ["Valid", "Dirty", "Reference", "Present"], answer: "B", solution: "The dirty (modified) bit." },
      { id: "s6c6", kind: "NAT", marks: 2, q: "A TLB hit costs 120 ns and a miss 320 ns (page present). The hit ratio is 90%. The average in ns is", answer: "140", solution: "0.9 × 120 + 0.1 × 320 = 140." },
      { id: "s6c7", kind: "MCQ", marks: 1, q: "Thrashing is caused by", options: ["Too many frames", "Too few frames per process", "Too small a TLB", "A slow disk only"], answer: "B", solution: "Processes that do not have their working set in memory fault constantly." },
      { id: "s6c8", kind: "NAT", marks: 2, q: "int A[64][64] row-major, a page holds 256 ints, scanned row by row (A[i][j], i outer, j inner) with at least 16 frames. The faults are", answer: "16", solution: "4096 ints ÷ 256 per page = 16 pages, each touched once." },
    ] },
    { type: "practice", links: [{ label: "Real GATE questions on virtual memory", sub: "Operating Systems", href: "/topics/operating-system" }, { label: "File systems and disk", sub: "the next chapter", href: "/study/files" }] },
    { type: "links", prereq: ["Memory management (S5)", "Cache memory (O4)"], usedIn: ["File systems (S7)"], cross: ["Computer Organisation: main memory (O5)"] },
  ],
};
