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
    { t: "p", text: "Here is the whole method on one string, step by step, for three policies with three frames. The string is the classic one: 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1. Watch one frame at a time and see which page each policy throws out, and why." },
    { t: "fig", id: "s6-f3" },
    { t: "fig", id: "s6-f4" },
    { t: "fig", id: "s6-f5" },
    { t: "p", text: "**Clock (second chance)** is the cheap approximation of LRU used in real systems. Each frame has a **reference bit**, set to 1 on every use. A hand sweeps the frames in a circle. To find a victim it looks at the frame under the hand: if the bit is 1 it clears it to 0 and moves on (the page gets a second chance); if the bit is 0 it evicts that page. On the same string the Clock gives 14 faults, between LRU (12) and FIFO (15) here." },
    { t: "fig", id: "s6-f6" },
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
    { t: "fig", id: "s6-f7" },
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

    { t: "h2", text: "More GATE questions: page replacement" },
    { t: "p", text: "These are the Volume 3 page-replacement questions, worked in the same way. Count with a small table of the frames, one reference at a time, and the last line of each worked example says what a script found." },
    { t: "ex", id: "s6-v1" },
    { t: "ex", id: "s6-v2" },
    { t: "ex", id: "s6-v3" },
    { t: "ex", id: "s6-v4" },
    { t: "ex", id: "s6-v5" },
    { t: "ex", id: "s6-v6" },
    { t: "ex", id: "s6-v7" },
    { t: "ex", id: "s6-v8" },
    { t: "ex", id: "s6-v9" },
    { t: "ex", id: "s6-v10" },
    { t: "ex", id: "s6-v11" },
    { t: "ex", id: "s6-v12" },
    { t: "ex", id: "s6-v13" },
    { t: "ex", id: "s6-v14" },
    { t: "ex", id: "s6-v15" },
    { t: "ex", id: "s6-v16" },
    { t: "ex", id: "s6-v17" },
    { t: "ex", id: "s6-v18" },
    { t: "ex", id: "s6-v19" },
    { t: "ex", id: "s6-v20" },
    { t: "ex", id: "s6-v21" },
    { t: "ex", id: "s6-v22" },
    { t: "ex", id: "s6-v23" },
    { t: "ex", id: "s6-v24" },
    { t: "ex", id: "s6-v25" },
    { t: "ex", id: "s6-v26" },
    { t: "ex", id: "s6-v27" },
    { t: "ex", id: "s6-v28" },
    { t: "ex", id: "s6-v29" },

    { t: "h2", text: "More GATE questions: virtual memory and page tables" },
    { t: "p", text: "The Volume 3 virtual-memory questions, worked one by one. The numbers use the formulas of this chapter: the page table size is the number of pages times the entry size, and the effective access time adds each path weighted by its probability." },
    { t: "ex", id: "s6-v30" },
    { t: "ex", id: "s6-v31" },
    { t: "ex", id: "s6-v32" },
    { t: "ex", id: "s6-v33" },
    { t: "ex", id: "s6-v34" },
    { t: "ex", id: "s6-v35" },
    { t: "ex", id: "s6-v36" },
    { t: "ex", id: "s6-v37" },
    { t: "ex", id: "s6-v38" },
    { t: "ex", id: "s6-v39" },
    { t: "ex", id: "s6-v40" },
    { t: "ex", id: "s6-v41" },
    { t: "ex", id: "s6-v42" },
    { t: "ex", id: "s6-v43" },
    { t: "ex", id: "s6-v44" },
    { t: "ex", id: "s6-v45" },
    { t: "ex", id: "s6-v46" },
    { t: "ex", id: "s6-v47" },
    { t: "ex", id: "s6-v48" },
    { t: "ex", id: "s6-v49" },
    { t: "ex", id: "s6-v50" },
    { t: "ex", id: "s6-v51" },
    { t: "ex", id: "s6-v52" },
    { t: "ex", id: "s6-v53" },
    { t: "ex", id: "s6-v54" },
    { t: "ex", id: "s6-v55" },
    { t: "ex", id: "s6-v56" },
    { t: "ex", id: "s6-v57" },
    { t: "ex", id: "s6-v58" },
    { t: "ex", id: "s6-v59" },
    { t: "ex", id: "s6-v60" },
    { t: "ex", id: "s6-v61" },
    { t: "ex", id: "s6-v62" },
    { t: "ex", id: "s6-v63" },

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
    { type: "figure", id: "s6-f3", caption: "FIFO gives 15 faults: it throws out page 0 right before page 0 is used again.", alt: "One frame per reference showing the three memory frames, hits and faults, for the same reference string.", fig: {"kind": "frames", "title": "FIFO on 7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1 with 3 frames", "frames": [{"caption": "Reference 1: page 7 is not in memory and a frame is free, so it faults and loads. Faults so far: 1.", "fig": {"kind": "array", "title": "FIFO, 3 frames, reference 7", "data": [[7, "–", "–"]], "tones": {"0,0": "hl"}, "note": "faults: 1"}}, {"caption": "Reference 2: page 0 is not in memory and a frame is free, so it faults and loads. Faults so far: 2.", "fig": {"kind": "array", "title": "FIFO, 3 frames, reference 0", "data": [[7, 0, "–"]], "tones": {"0,1": "hl"}, "note": "faults: 2"}}, {"caption": "Reference 3: page 1 is not in memory and a frame is free, so it faults and loads. Faults so far: 3.", "fig": {"kind": "array", "title": "FIFO, 3 frames, reference 1", "data": [[7, 0, 1]], "tones": {"0,2": "hl"}, "note": "faults: 3"}}, {"caption": "Reference 4: page 2 faults and all frames are full. Evict page 7: it has been in memory the longest. Faults so far: 4.", "fig": {"kind": "array", "title": "FIFO, 3 frames, reference 2", "data": [[2, 0, 1]], "tones": {"0,0": "hl"}, "note": "faults: 4"}}, {"caption": "Reference 5: page 0 is already in a frame, a hit. Faults so far: 4.", "fig": {"kind": "array", "title": "FIFO, 3 frames, reference 0", "data": [[2, 0, 1]], "tones": {"0,1": "ok"}, "note": "faults: 4"}}, {"caption": "Reference 6: page 3 faults and all frames are full. Evict page 0: it has been in memory the longest. Faults so far: 5.", "fig": {"kind": "array", "title": "FIFO, 3 frames, reference 3", "data": [[2, 3, 1]], "tones": {"0,1": "hl"}, "note": "faults: 5"}}, {"caption": "Reference 7: page 0 faults and all frames are full. Evict page 1: it has been in memory the longest. Faults so far: 6.", "fig": {"kind": "array", "title": "FIFO, 3 frames, reference 0", "data": [[2, 3, 0]], "tones": {"0,2": "hl"}, "note": "faults: 6"}}, {"caption": "Reference 8: page 4 faults and all frames are full. Evict page 2: it has been in memory the longest. Faults so far: 7.", "fig": {"kind": "array", "title": "FIFO, 3 frames, reference 4", "data": [[4, 3, 0]], "tones": {"0,0": "hl"}, "note": "faults: 7"}}, {"caption": "Reference 9: page 2 faults and all frames are full. Evict page 3: it has been in memory the longest. Faults so far: 8.", "fig": {"kind": "array", "title": "FIFO, 3 frames, reference 2", "data": [[4, 2, 0]], "tones": {"0,1": "hl"}, "note": "faults: 8"}}, {"caption": "Reference 10: page 3 faults and all frames are full. Evict page 0: it has been in memory the longest. Faults so far: 9.", "fig": {"kind": "array", "title": "FIFO, 3 frames, reference 3", "data": [[4, 2, 3]], "tones": {"0,2": "hl"}, "note": "faults: 9"}}, {"caption": "Reference 11: page 0 faults and all frames are full. Evict page 4: it has been in memory the longest. Faults so far: 10.", "fig": {"kind": "array", "title": "FIFO, 3 frames, reference 0", "data": [[0, 2, 3]], "tones": {"0,0": "hl"}, "note": "faults: 10"}}, {"caption": "Reference 12: page 3 is already in a frame, a hit. Faults so far: 10.", "fig": {"kind": "array", "title": "FIFO, 3 frames, reference 3", "data": [[0, 2, 3]], "tones": {"0,2": "ok"}, "note": "faults: 10"}}, {"caption": "Reference 13: page 2 is already in a frame, a hit. Faults so far: 10.", "fig": {"kind": "array", "title": "FIFO, 3 frames, reference 2", "data": [[0, 2, 3]], "tones": {"0,1": "ok"}, "note": "faults: 10"}}, {"caption": "Reference 14: page 1 faults and all frames are full. Evict page 2: it has been in memory the longest. Faults so far: 11.", "fig": {"kind": "array", "title": "FIFO, 3 frames, reference 1", "data": [[0, 1, 3]], "tones": {"0,1": "hl"}, "note": "faults: 11"}}, {"caption": "Reference 15: page 2 faults and all frames are full. Evict page 3: it has been in memory the longest. Faults so far: 12.", "fig": {"kind": "array", "title": "FIFO, 3 frames, reference 2", "data": [[0, 1, 2]], "tones": {"0,2": "hl"}, "note": "faults: 12"}}, {"caption": "Reference 16: page 0 is already in a frame, a hit. Faults so far: 12.", "fig": {"kind": "array", "title": "FIFO, 3 frames, reference 0", "data": [[0, 1, 2]], "tones": {"0,0": "ok"}, "note": "faults: 12"}}, {"caption": "Reference 17: page 1 is already in a frame, a hit. Faults so far: 12.", "fig": {"kind": "array", "title": "FIFO, 3 frames, reference 1", "data": [[0, 1, 2]], "tones": {"0,1": "ok"}, "note": "faults: 12"}}, {"caption": "Reference 18: page 7 faults and all frames are full. Evict page 0: it has been in memory the longest. Faults so far: 13.", "fig": {"kind": "array", "title": "FIFO, 3 frames, reference 7", "data": [[7, 1, 2]], "tones": {"0,0": "hl"}, "note": "faults: 13"}}, {"caption": "Reference 19: page 0 faults and all frames are full. Evict page 1: it has been in memory the longest. Faults so far: 14.", "fig": {"kind": "array", "title": "FIFO, 3 frames, reference 0", "data": [[7, 0, 2]], "tones": {"0,1": "hl"}, "note": "faults: 14"}}, {"caption": "Reference 20: page 1 faults and all frames are full. Evict page 2: it has been in memory the longest. Faults so far: 15. Total: 15 faults in 20 references.", "fig": {"kind": "array", "title": "FIFO, 3 frames, reference 1", "data": [[7, 0, 1]], "tones": {"0,2": "hl"}, "note": "faults: 15"}}]} },
    { type: "figure", id: "s6-f4", caption: "LRU gives 12 faults: it keeps the pages used recently.", alt: "One frame per reference showing the three memory frames, hits and faults, for the same reference string.", fig: {"kind": "frames", "title": "LRU on 7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1 with 3 frames", "frames": [{"caption": "Reference 1: page 7 is not in memory and a frame is free, so it faults and loads. Faults so far: 1.", "fig": {"kind": "array", "title": "LRU, 3 frames, reference 7", "data": [[7, "–", "–"]], "tones": {"0,0": "hl"}, "note": "faults: 1"}}, {"caption": "Reference 2: page 0 is not in memory and a frame is free, so it faults and loads. Faults so far: 2.", "fig": {"kind": "array", "title": "LRU, 3 frames, reference 0", "data": [[7, 0, "–"]], "tones": {"0,1": "hl"}, "note": "faults: 2"}}, {"caption": "Reference 3: page 1 is not in memory and a frame is free, so it faults and loads. Faults so far: 3.", "fig": {"kind": "array", "title": "LRU, 3 frames, reference 1", "data": [[7, 0, 1]], "tones": {"0,2": "hl"}, "note": "faults: 3"}}, {"caption": "Reference 4: page 2 faults and all frames are full. Evict page 7: it was used the longest ago. Faults so far: 4.", "fig": {"kind": "array", "title": "LRU, 3 frames, reference 2", "data": [[2, 0, 1]], "tones": {"0,0": "hl"}, "note": "faults: 4"}}, {"caption": "Reference 5: page 0 is already in a frame, a hit. Faults so far: 4.", "fig": {"kind": "array", "title": "LRU, 3 frames, reference 0", "data": [[2, 0, 1]], "tones": {"0,1": "ok"}, "note": "faults: 4"}}, {"caption": "Reference 6: page 3 faults and all frames are full. Evict page 1: it was used the longest ago. Faults so far: 5.", "fig": {"kind": "array", "title": "LRU, 3 frames, reference 3", "data": [[2, 0, 3]], "tones": {"0,2": "hl"}, "note": "faults: 5"}}, {"caption": "Reference 7: page 0 is already in a frame, a hit. Faults so far: 5.", "fig": {"kind": "array", "title": "LRU, 3 frames, reference 0", "data": [[2, 0, 3]], "tones": {"0,1": "ok"}, "note": "faults: 5"}}, {"caption": "Reference 8: page 4 faults and all frames are full. Evict page 2: it was used the longest ago. Faults so far: 6.", "fig": {"kind": "array", "title": "LRU, 3 frames, reference 4", "data": [[4, 0, 3]], "tones": {"0,0": "hl"}, "note": "faults: 6"}}, {"caption": "Reference 9: page 2 faults and all frames are full. Evict page 3: it was used the longest ago. Faults so far: 7.", "fig": {"kind": "array", "title": "LRU, 3 frames, reference 2", "data": [[4, 0, 2]], "tones": {"0,2": "hl"}, "note": "faults: 7"}}, {"caption": "Reference 10: page 3 faults and all frames are full. Evict page 0: it was used the longest ago. Faults so far: 8.", "fig": {"kind": "array", "title": "LRU, 3 frames, reference 3", "data": [[4, 3, 2]], "tones": {"0,1": "hl"}, "note": "faults: 8"}}, {"caption": "Reference 11: page 0 faults and all frames are full. Evict page 4: it was used the longest ago. Faults so far: 9.", "fig": {"kind": "array", "title": "LRU, 3 frames, reference 0", "data": [[0, 3, 2]], "tones": {"0,0": "hl"}, "note": "faults: 9"}}, {"caption": "Reference 12: page 3 is already in a frame, a hit. Faults so far: 9.", "fig": {"kind": "array", "title": "LRU, 3 frames, reference 3", "data": [[0, 3, 2]], "tones": {"0,1": "ok"}, "note": "faults: 9"}}, {"caption": "Reference 13: page 2 is already in a frame, a hit. Faults so far: 9.", "fig": {"kind": "array", "title": "LRU, 3 frames, reference 2", "data": [[0, 3, 2]], "tones": {"0,2": "ok"}, "note": "faults: 9"}}, {"caption": "Reference 14: page 1 faults and all frames are full. Evict page 0: it was used the longest ago. Faults so far: 10.", "fig": {"kind": "array", "title": "LRU, 3 frames, reference 1", "data": [[1, 3, 2]], "tones": {"0,0": "hl"}, "note": "faults: 10"}}, {"caption": "Reference 15: page 2 is already in a frame, a hit. Faults so far: 10.", "fig": {"kind": "array", "title": "LRU, 3 frames, reference 2", "data": [[1, 3, 2]], "tones": {"0,2": "ok"}, "note": "faults: 10"}}, {"caption": "Reference 16: page 0 faults and all frames are full. Evict page 3: it was used the longest ago. Faults so far: 11.", "fig": {"kind": "array", "title": "LRU, 3 frames, reference 0", "data": [[1, 0, 2]], "tones": {"0,1": "hl"}, "note": "faults: 11"}}, {"caption": "Reference 17: page 1 is already in a frame, a hit. Faults so far: 11.", "fig": {"kind": "array", "title": "LRU, 3 frames, reference 1", "data": [[1, 0, 2]], "tones": {"0,0": "ok"}, "note": "faults: 11"}}, {"caption": "Reference 18: page 7 faults and all frames are full. Evict page 2: it was used the longest ago. Faults so far: 12.", "fig": {"kind": "array", "title": "LRU, 3 frames, reference 7", "data": [[1, 0, 7]], "tones": {"0,2": "hl"}, "note": "faults: 12"}}, {"caption": "Reference 19: page 0 is already in a frame, a hit. Faults so far: 12.", "fig": {"kind": "array", "title": "LRU, 3 frames, reference 0", "data": [[1, 0, 7]], "tones": {"0,1": "ok"}, "note": "faults: 12"}}, {"caption": "Reference 20: page 1 is already in a frame, a hit. Faults so far: 12. Total: 12 faults in 20 references.", "fig": {"kind": "array", "title": "LRU, 3 frames, reference 1", "data": [[1, 0, 7]], "tones": {"0,0": "ok"}, "note": "faults: 12"}}]} },
    { type: "figure", id: "s6-f5", caption: "OPT gives 9 faults, the least possible. It needs the future, so it is only a yardstick.", alt: "One frame per reference showing the three memory frames, hits and faults, for the same reference string.", fig: {"kind": "frames", "title": "OPT on 7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1 with 3 frames", "frames": [{"caption": "Reference 1: page 7 is not in memory and a frame is free, so it faults and loads. Faults so far: 1.", "fig": {"kind": "array", "title": "OPT, 3 frames, reference 7", "data": [[7, "–", "–"]], "tones": {"0,0": "hl"}, "note": "faults: 1"}}, {"caption": "Reference 2: page 0 is not in memory and a frame is free, so it faults and loads. Faults so far: 2.", "fig": {"kind": "array", "title": "OPT, 3 frames, reference 0", "data": [[7, 0, "–"]], "tones": {"0,1": "hl"}, "note": "faults: 2"}}, {"caption": "Reference 3: page 1 is not in memory and a frame is free, so it faults and loads. Faults so far: 3.", "fig": {"kind": "array", "title": "OPT, 3 frames, reference 1", "data": [[7, 0, 1]], "tones": {"0,2": "hl"}, "note": "faults: 3"}}, {"caption": "Reference 4: page 2 faults and all frames are full. Evict page 7: its next use is the farthest away (or never). Faults so far: 4.", "fig": {"kind": "array", "title": "OPT, 3 frames, reference 2", "data": [[2, 0, 1]], "tones": {"0,0": "hl"}, "note": "faults: 4"}}, {"caption": "Reference 5: page 0 is already in a frame, a hit. Faults so far: 4.", "fig": {"kind": "array", "title": "OPT, 3 frames, reference 0", "data": [[2, 0, 1]], "tones": {"0,1": "ok"}, "note": "faults: 4"}}, {"caption": "Reference 6: page 3 faults and all frames are full. Evict page 1: its next use is the farthest away (or never). Faults so far: 5.", "fig": {"kind": "array", "title": "OPT, 3 frames, reference 3", "data": [[2, 0, 3]], "tones": {"0,2": "hl"}, "note": "faults: 5"}}, {"caption": "Reference 7: page 0 is already in a frame, a hit. Faults so far: 5.", "fig": {"kind": "array", "title": "OPT, 3 frames, reference 0", "data": [[2, 0, 3]], "tones": {"0,1": "ok"}, "note": "faults: 5"}}, {"caption": "Reference 8: page 4 faults and all frames are full. Evict page 0: its next use is the farthest away (or never). Faults so far: 6.", "fig": {"kind": "array", "title": "OPT, 3 frames, reference 4", "data": [[2, 4, 3]], "tones": {"0,1": "hl"}, "note": "faults: 6"}}, {"caption": "Reference 9: page 2 is already in a frame, a hit. Faults so far: 6.", "fig": {"kind": "array", "title": "OPT, 3 frames, reference 2", "data": [[2, 4, 3]], "tones": {"0,0": "ok"}, "note": "faults: 6"}}, {"caption": "Reference 10: page 3 is already in a frame, a hit. Faults so far: 6.", "fig": {"kind": "array", "title": "OPT, 3 frames, reference 3", "data": [[2, 4, 3]], "tones": {"0,2": "ok"}, "note": "faults: 6"}}, {"caption": "Reference 11: page 0 faults and all frames are full. Evict page 4: its next use is the farthest away (or never). Faults so far: 7.", "fig": {"kind": "array", "title": "OPT, 3 frames, reference 0", "data": [[2, 0, 3]], "tones": {"0,1": "hl"}, "note": "faults: 7"}}, {"caption": "Reference 12: page 3 is already in a frame, a hit. Faults so far: 7.", "fig": {"kind": "array", "title": "OPT, 3 frames, reference 3", "data": [[2, 0, 3]], "tones": {"0,2": "ok"}, "note": "faults: 7"}}, {"caption": "Reference 13: page 2 is already in a frame, a hit. Faults so far: 7.", "fig": {"kind": "array", "title": "OPT, 3 frames, reference 2", "data": [[2, 0, 3]], "tones": {"0,0": "ok"}, "note": "faults: 7"}}, {"caption": "Reference 14: page 1 faults and all frames are full. Evict page 3: its next use is the farthest away (or never). Faults so far: 8.", "fig": {"kind": "array", "title": "OPT, 3 frames, reference 1", "data": [[2, 0, 1]], "tones": {"0,2": "hl"}, "note": "faults: 8"}}, {"caption": "Reference 15: page 2 is already in a frame, a hit. Faults so far: 8.", "fig": {"kind": "array", "title": "OPT, 3 frames, reference 2", "data": [[2, 0, 1]], "tones": {"0,0": "ok"}, "note": "faults: 8"}}, {"caption": "Reference 16: page 0 is already in a frame, a hit. Faults so far: 8.", "fig": {"kind": "array", "title": "OPT, 3 frames, reference 0", "data": [[2, 0, 1]], "tones": {"0,1": "ok"}, "note": "faults: 8"}}, {"caption": "Reference 17: page 1 is already in a frame, a hit. Faults so far: 8.", "fig": {"kind": "array", "title": "OPT, 3 frames, reference 1", "data": [[2, 0, 1]], "tones": {"0,2": "ok"}, "note": "faults: 8"}}, {"caption": "Reference 18: page 7 faults and all frames are full. Evict page 2: its next use is the farthest away (or never). Faults so far: 9.", "fig": {"kind": "array", "title": "OPT, 3 frames, reference 7", "data": [[7, 0, 1]], "tones": {"0,0": "hl"}, "note": "faults: 9"}}, {"caption": "Reference 19: page 0 is already in a frame, a hit. Faults so far: 9.", "fig": {"kind": "array", "title": "OPT, 3 frames, reference 0", "data": [[7, 0, 1]], "tones": {"0,1": "ok"}, "note": "faults: 9"}}, {"caption": "Reference 20: page 1 is already in a frame, a hit. Faults so far: 9. Total: 9 faults in 20 references.", "fig": {"kind": "array", "title": "OPT, 3 frames, reference 1", "data": [[7, 0, 1]], "tones": {"0,2": "ok"}, "note": "faults: 9"}}]} },
    { type: "figure", id: "s6-f6", caption: "Clock gives 14 faults here: it is close to FIFO in cost but spares pages that were used since the hand last passed.", alt: "One frame per reference showing three frames, their reference bits and the clock hand.", fig: {"kind": "frames", "title": "Clock (second chance) on the same string with 3 frames", "frames": [{"caption": "Reference 1: page 7 faults. It loads into the free frame 0. The hand moves on.", "fig": {"kind": "array", "title": "Clock, 3 frames, reference 7", "data": [[7, "–", "–"], [1, 0, 0]], "rowLabels": ["page", "ref bit"], "colLabels": ["frame 0", "frame 1", "frame 2"], "tones": {"0,0": "hl"}, "pointers": [{"name": "hand", "at": [0, 1]}], "note": "faults: 1"}}, {"caption": "Reference 2: page 0 faults. It loads into the free frame 1. The hand moves on.", "fig": {"kind": "array", "title": "Clock, 3 frames, reference 0", "data": [[7, 0, "–"], [1, 1, 0]], "rowLabels": ["page", "ref bit"], "colLabels": ["frame 0", "frame 1", "frame 2"], "tones": {"0,1": "hl"}, "pointers": [{"name": "hand", "at": [0, 2]}], "note": "faults: 2"}}, {"caption": "Reference 3: page 1 faults. It loads into the free frame 2. The hand moves on.", "fig": {"kind": "array", "title": "Clock, 3 frames, reference 1", "data": [[7, 0, 1], [1, 1, 1]], "rowLabels": ["page", "ref bit"], "colLabels": ["frame 0", "frame 1", "frame 2"], "tones": {"0,2": "hl"}, "pointers": [{"name": "hand", "at": [0, 0]}], "note": "faults: 3"}}, {"caption": "Reference 4: page 2 faults. The hand passes pages 7, 0, 1 and clears their bits (second chance). It replaces page 7 in frame 0. The hand moves on.", "fig": {"kind": "array", "title": "Clock, 3 frames, reference 2", "data": [[2, 0, 1], [1, 0, 0]], "rowLabels": ["page", "ref bit"], "colLabels": ["frame 0", "frame 1", "frame 2"], "tones": {"0,0": "hl"}, "pointers": [{"name": "hand", "at": [0, 1]}], "note": "faults: 4"}}, {"caption": "Reference 5: page 0 is in a frame, a hit. Its reference bit is set to 1. The hand does not move.", "fig": {"kind": "array", "title": "Clock, 3 frames, reference 0", "data": [[2, 0, 1], [1, 1, 0]], "rowLabels": ["page", "ref bit"], "colLabels": ["frame 0", "frame 1", "frame 2"], "tones": {"0,1": "ok"}, "pointers": [{"name": "hand", "at": [0, 1]}], "note": "faults: 4"}}, {"caption": "Reference 6: page 3 faults. The hand passes pages 0 and clears their bits (second chance). It replaces page 1 in frame 2. The hand moves on.", "fig": {"kind": "array", "title": "Clock, 3 frames, reference 3", "data": [[2, 0, 3], [1, 0, 1]], "rowLabels": ["page", "ref bit"], "colLabels": ["frame 0", "frame 1", "frame 2"], "tones": {"0,2": "hl"}, "pointers": [{"name": "hand", "at": [0, 0]}], "note": "faults: 5"}}, {"caption": "Reference 7: page 0 is in a frame, a hit. Its reference bit is set to 1. The hand does not move.", "fig": {"kind": "array", "title": "Clock, 3 frames, reference 0", "data": [[2, 0, 3], [1, 1, 1]], "rowLabels": ["page", "ref bit"], "colLabels": ["frame 0", "frame 1", "frame 2"], "tones": {"0,1": "ok"}, "pointers": [{"name": "hand", "at": [0, 0]}], "note": "faults: 5"}}, {"caption": "Reference 8: page 4 faults. The hand passes pages 2, 0, 3 and clears their bits (second chance). It replaces page 2 in frame 0. The hand moves on.", "fig": {"kind": "array", "title": "Clock, 3 frames, reference 4", "data": [[4, 0, 3], [1, 0, 0]], "rowLabels": ["page", "ref bit"], "colLabels": ["frame 0", "frame 1", "frame 2"], "tones": {"0,0": "hl"}, "pointers": [{"name": "hand", "at": [0, 1]}], "note": "faults: 6"}}, {"caption": "Reference 9: page 2 faults. It replaces page 0 in frame 1. The hand moves on.", "fig": {"kind": "array", "title": "Clock, 3 frames, reference 2", "data": [[4, 2, 3], [1, 1, 0]], "rowLabels": ["page", "ref bit"], "colLabels": ["frame 0", "frame 1", "frame 2"], "tones": {"0,1": "hl"}, "pointers": [{"name": "hand", "at": [0, 2]}], "note": "faults: 7"}}, {"caption": "Reference 10: page 3 is in a frame, a hit. Its reference bit is set to 1. The hand does not move.", "fig": {"kind": "array", "title": "Clock, 3 frames, reference 3", "data": [[4, 2, 3], [1, 1, 1]], "rowLabels": ["page", "ref bit"], "colLabels": ["frame 0", "frame 1", "frame 2"], "tones": {"0,2": "ok"}, "pointers": [{"name": "hand", "at": [0, 2]}], "note": "faults: 7"}}, {"caption": "Reference 11: page 0 faults. The hand passes pages 3, 4, 2 and clears their bits (second chance). It replaces page 3 in frame 2. The hand moves on.", "fig": {"kind": "array", "title": "Clock, 3 frames, reference 0", "data": [[4, 2, 0], [0, 0, 1]], "rowLabels": ["page", "ref bit"], "colLabels": ["frame 0", "frame 1", "frame 2"], "tones": {"0,2": "hl"}, "pointers": [{"name": "hand", "at": [0, 0]}], "note": "faults: 8"}}, {"caption": "Reference 12: page 3 faults. It replaces page 4 in frame 0. The hand moves on.", "fig": {"kind": "array", "title": "Clock, 3 frames, reference 3", "data": [[3, 2, 0], [1, 0, 1]], "rowLabels": ["page", "ref bit"], "colLabels": ["frame 0", "frame 1", "frame 2"], "tones": {"0,0": "hl"}, "pointers": [{"name": "hand", "at": [0, 1]}], "note": "faults: 9"}}, {"caption": "Reference 13: page 2 is in a frame, a hit. Its reference bit is set to 1. The hand does not move.", "fig": {"kind": "array", "title": "Clock, 3 frames, reference 2", "data": [[3, 2, 0], [1, 1, 1]], "rowLabels": ["page", "ref bit"], "colLabels": ["frame 0", "frame 1", "frame 2"], "tones": {"0,1": "ok"}, "pointers": [{"name": "hand", "at": [0, 1]}], "note": "faults: 9"}}, {"caption": "Reference 14: page 1 faults. The hand passes pages 2, 0, 3 and clears their bits (second chance). It replaces page 2 in frame 1. The hand moves on.", "fig": {"kind": "array", "title": "Clock, 3 frames, reference 1", "data": [[3, 1, 0], [0, 1, 0]], "rowLabels": ["page", "ref bit"], "colLabels": ["frame 0", "frame 1", "frame 2"], "tones": {"0,1": "hl"}, "pointers": [{"name": "hand", "at": [0, 2]}], "note": "faults: 10"}}, {"caption": "Reference 15: page 2 faults. It replaces page 0 in frame 2. The hand moves on.", "fig": {"kind": "array", "title": "Clock, 3 frames, reference 2", "data": [[3, 1, 2], [0, 1, 1]], "rowLabels": ["page", "ref bit"], "colLabels": ["frame 0", "frame 1", "frame 2"], "tones": {"0,2": "hl"}, "pointers": [{"name": "hand", "at": [0, 0]}], "note": "faults: 11"}}, {"caption": "Reference 16: page 0 faults. It replaces page 3 in frame 0. The hand moves on.", "fig": {"kind": "array", "title": "Clock, 3 frames, reference 0", "data": [[0, 1, 2], [1, 1, 1]], "rowLabels": ["page", "ref bit"], "colLabels": ["frame 0", "frame 1", "frame 2"], "tones": {"0,0": "hl"}, "pointers": [{"name": "hand", "at": [0, 1]}], "note": "faults: 12"}}, {"caption": "Reference 17: page 1 is in a frame, a hit. Its reference bit is set to 1. The hand does not move.", "fig": {"kind": "array", "title": "Clock, 3 frames, reference 1", "data": [[0, 1, 2], [1, 1, 1]], "rowLabels": ["page", "ref bit"], "colLabels": ["frame 0", "frame 1", "frame 2"], "tones": {"0,1": "ok"}, "pointers": [{"name": "hand", "at": [0, 1]}], "note": "faults: 12"}}, {"caption": "Reference 18: page 7 faults. The hand passes pages 1, 2, 0 and clears their bits (second chance). It replaces page 1 in frame 1. The hand moves on.", "fig": {"kind": "array", "title": "Clock, 3 frames, reference 7", "data": [[0, 7, 2], [0, 1, 0]], "rowLabels": ["page", "ref bit"], "colLabels": ["frame 0", "frame 1", "frame 2"], "tones": {"0,1": "hl"}, "pointers": [{"name": "hand", "at": [0, 2]}], "note": "faults: 13"}}, {"caption": "Reference 19: page 0 is in a frame, a hit. Its reference bit is set to 1. The hand does not move.", "fig": {"kind": "array", "title": "Clock, 3 frames, reference 0", "data": [[0, 7, 2], [1, 1, 0]], "rowLabels": ["page", "ref bit"], "colLabels": ["frame 0", "frame 1", "frame 2"], "tones": {"0,0": "ok"}, "pointers": [{"name": "hand", "at": [0, 2]}], "note": "faults: 13"}}, {"caption": "Reference 20: page 1 faults. It replaces page 2 in frame 2. The hand moves on. Total: 14 faults in 20 references.", "fig": {"kind": "array", "title": "Clock, 3 frames, reference 1", "data": [[0, 7, 1], [1, 1, 1]], "rowLabels": ["page", "ref bit"], "colLabels": ["frame 0", "frame 1", "frame 2"], "tones": {"0,2": "hl"}, "pointers": [{"name": "hand", "at": [0, 0]}], "note": "faults: 14"}}]} },
    { type: "example", id: "s6-v1", level: "gate", title: "GATE CSE 1993, Q21 · LRU and FIFO fault positions", given: "The page references 1 2 3 4 1 3 5 2 1 5 4 3 2 3 come from a program on a demand-paged system with 4 frames, initially empty. Mark the references that fault under (A) LRU and (B) FIFO.", find: "The faulting references for each policy.", steps: [
      {"say": "The first four references 1, 2, 3, 4 fault under every policy (the frames are empty). References 1 and 3 then hit.", "result": "frames: 1 2 3 4"},
      {"say": "LRU. Reference 5 faults; the least recently used page is 2, so 2 leaves. Reference 2 faults and the least recently used is 4. References 1 and 5 hit. Reference 4 faults (evict 3), reference 3 faults (evict 2), reference 2 faults (evict 1), and the last 3 hits.", "result": "LRU faults: 1 2 3 4 5 2 4 3 2 (9)"},
      {"say": "FIFO. Reference 5 faults and removes 1 (the oldest). Reference 2 hits. Reference 1 faults and removes 2. References 5, 4 and 3 hit. Reference 2 faults and removes 3, then reference 3 faults and removes 4. Counting from the start: 1, 2, 3, 4, 5, 1, 2, 3.", "result": "FIFO faults: 1 2 3 4 5 1 2 3 (8)"}
    ], answer: "LRU faults at 1, 2, 3, 4, 5, 2, 4, 3, 2 (9 faults). FIFO faults at 1, 2, 3, 4, 5, 1, 2, 3 (8 faults).", check: "FIFO beats LRU on this string. That is allowed: only OPT is never beaten." },
    { type: "example", id: "s6-v2", level: "gate", title: "GATE CSE 1994, Q1.13 · the heavily used page that disappeared", given: "A memory page holding a heavily used variable, initialised very early and in constant use, is removed. Which policy was in use? A) LRU  B) FIFO  C) LFU  D) none of the above", find: "The policy that evicts by age of arrival alone.", steps: [
      {"say": "A page in constant use has been used very recently, so LRU would keep it.", "result": "not LRU"},
      {"say": "It is also used very often, so LFU (least frequently used) would keep it.", "result": "not LFU"},
      {"say": "FIFO looks only at when a page came in. The variable was loaded very early, so it is the oldest page and FIFO removes it however busy it is.", "result": "FIFO"}
    ], answer: "B", check: "This is the standard weakness of FIFO." },
    { type: "example", id: "s6-v3", level: "gate", title: "GATE CSE 1994, Q1.24 · which allocation policy can satisfy the requests", given: "A heap has free holes of 150 and 350 (the used blocks are 50, 300 and 600). The requests 300, 25, 125, 50 arrive in this order. They can all be satisfied if we use: A) first fit or best fit  B) first fit but not best fit  C) best fit but not first fit  D) neither", find: "Run both policies.", steps: [
      {"say": "First fit takes the first hole that is big enough. 300 does not fit in 150, so it goes in 350 (leaving 50). 25 goes in the 150 hole (leaving 125). 125 takes the 125 hole exactly. 50 takes the 50 hole exactly. All four are served.", "result": "first fit: success"},
      {"say": "Best fit takes the smallest hole that is big enough. 300 goes in 350 (leaving 50). 25 goes in the smallest fit, the 50 hole (leaving 25). 125 goes in 150 (leaving 25). 50 now finds holes of 25 and 25, which are too small.", "result": "best fit: fails on 50"}
    ], answer: "B", check: "Best fit leaves many tiny holes; here it spent the 50 hole on a request of 25." },
    { type: "example", id: "s6-v4", level: "gate", title: "GATE CSE 1995, Q1.8 · who suffers Belady's anomaly", given: "Which of these page replacement algorithms suffers from Belady's anomaly? A) optimal  B) LRU  C) FIFO  D) both A and C", find: "The algorithm that is not a stack algorithm.", steps: [
      {"say": "Optimal and LRU are stack algorithms: the set of pages kept with k frames is always inside the set kept with k + 1 frames. So more frames can never mean more faults.", "result": "OPT, LRU: safe"},
      {"say": "FIFO is not a stack algorithm. On 1 2 3 4 1 2 5 1 2 3 4 5 it gives 9 faults with 3 frames and 10 with 4.", "result": "FIFO: anomaly"}
    ], answer: "C" },
    { type: "example", id: "s6-v5", level: "gate", title: "GATE CSE 1995, Q2.7 · faults with 100 records per page and one frame", given: "A program in a pure demand-paging system with 100 records per page and 1 free frame generates the addresses 0100, 0200, 0430, 0499, 0510, 0530, 0560, 0120, 0220, 0240, 0260, 0320, 0370. How many page faults? A) 13  B) 8  C) 7  D) 10", find: "The number of times the page changes.", steps: [
      {"say": "Page number = address divided by 100: 1, 2, 4, 4, 5, 5, 5, 1, 2, 2, 2, 3, 3.", "result": "page string"},
      {"say": "With one frame, every change of page is a fault: 1, 2, 4, 5, 1, 2, 3.", "result": "7 changes"}
    ], answer: "C (7)" },
    { type: "example", id: "s6-v6", level: "gate", title: "GATE CSE 1997, Q3.5 · locality of reference", given: "Locality of reference implies that the page reference being made by a process A) will always be to the page used in the previous reference  B) is likely to be to one of the pages used in the last few references  C) will always be to a page in memory  D) will always lead to a page fault", find: "The meaning of locality.", steps: [
      {"say": "Locality is a tendency, not a rule: recent pages are likely to be used again. So 'always' in A, C and D is wrong.", "result": "B"}
    ], answer: "B" },
    { type: "example", id: "s6-v7", level: "gate", title: "GATE CSE 1997, Q3.9 · thrashing", given: "Thrashing: A) reduces page I/O  B) decreases the degree of multiprogramming  C) implies excessive page I/O  D) improves system performance", find: "What thrashing means.", steps: [
      {"say": "A thrashing system spends its time swapping pages in and out, so there is a great deal of page I/O and little useful work.", "result": "excessive page I/O"}
    ], answer: "C", check: "The cure is to reduce the degree of multiprogramming; thrashing does not do that by itself." },
    { type: "example", id: "s6-v8", level: "gate", title: "GATE CSE 2001, Q1.21 · FIFO with more frames", given: "With a FIFO page replacement policy and an arbitrary page access pattern, increasing the number of page frames will A) always decrease the faults  B) always increase them  C) sometimes increase the faults  D) never affect them", find: "The effect of Belady's anomaly.", steps: [
      {"say": "FIFO can show Belady's anomaly, so more frames can give more faults on some strings.", "result": "sometimes more"},
      {"say": "On other strings, more frames give fewer faults. So neither 'always' option is right.", "result": "not always"}
    ], answer: "C" },
    { type: "example", id: "s6-v9", level: "gate", title: "GATE CSE 2002, Q1.23 · what OPT selects", given: "The optimal page replacement algorithm will select the page that A) has not been used for the longest time in the past  B) will not be used for the longest time in the future  C) has been used the fewest times  D) has been used the most times", find: "The OPT rule.", steps: [
      {"say": "OPT looks forward. It evicts the page whose next use is farthest away (or never). Option A describes LRU.", "result": "B"}
    ], answer: "B" },
    { type: "example", id: "s6-v10", level: "gate", title: "GATE CSE 2004, Q21 · the least number of frames a process needs", given: "The minimum number of page frames that must be allocated to a running process in a virtual memory environment is determined by A) the instruction set architecture  B) page size  C) number of processes in memory  D) physical memory size", find: "What fixes the lower limit.", steps: [
      {"say": "One instruction may touch several pages (the instruction itself, and each operand, with indirect addressing adding more). All of them must be in memory at once or the instruction can never finish.", "result": "worst case instruction"},
      {"say": "That worst case depends on the instruction set architecture.", "result": "A"}
    ], answer: "A" },
    { type: "example", id: "s6-v11", level: "gate", title: "GATE CSE 2005, Q22 · why more RAM helps", given: "Increasing the RAM of a computer typically improves performance because A) virtual memory increases  B) larger RAMs are faster  C) fewer page faults occur  D) fewer segmentation faults occur", find: "The reason.", steps: [
      {"say": "More RAM means more frames, so more of the working set stays in memory and fewer references fault.", "result": "C"}
    ], answer: "C" },
    { type: "example", id: "s6-v12", level: "gate", title: "GATE CSE 2007, Q56 · FIFO and locality", given: "A virtual memory system uses FIFO with a fixed number of frames per process. P: increasing the frames sometimes increases the page fault rate. Q: some programs do not exhibit locality of reference. Which is TRUE? A) both true, and Q is the reason for P  B) both true, but Q is not the reason for P  C) P false, Q true  D) both false", find: "Whether Q explains P.", steps: [
      {"say": "P is true: Belady's anomaly with FIFO.", "result": "P true"},
      {"say": "Q is true: a program that walks over a large array once has little locality.", "result": "Q true"},
      {"say": "The anomaly comes from the way FIFO orders pages, not from locality. A string with perfect locality can still show it. So Q is not the reason.", "result": "Q is not the reason"}
    ], answer: "B" },
    { type: "example", id: "s6-v13", level: "gate", title: "GATE CSE 2007, Q82 · optimal with three frames", given: "A process has 3 frames, initially empty, and the reference string 1, 2, 1, 3, 7, 4, 5, 6, 3, 1. How many faults with optimal replacement? A) 7  B) 8  C) 9  D) 10", find: "The OPT fault count.", steps: [
      {"say": "1, 2 and 3 fault into the empty frames (the second 1 hits): frames 1 2 3.", "result": "3 faults"},
      {"say": "Reference 7 faults. The next uses are 1 at position 10, 2 never, 3 at position 9. Evict 2: frames 1 3 7.", "result": "4 faults"},
      {"say": "Reference 4 faults. Next uses: 1 at position 10, 3 at 9, 7 never. Evict 7: frames 1 3 4.", "result": "5 faults"},
      {"say": "Reference 5 faults. Next uses: 1 at 10, 3 at 9, 4 never. Evict 4: frames 1 3 5.", "result": "6 faults"},
      {"say": "Reference 6 faults. Next uses: 1 at 10, 3 at 9, 5 never. Evict 5: frames 1 3 6. The last 3 and 1 hit.", "result": "7 faults"}
    ], answer: "A (7)", check: "A script gave 7 as well." },
    { type: "example", id: "s6-v14", level: "gate", title: "GATE CSE 2007, Q83 · LRU against optimal", given: "Same string 1, 2, 1, 3, 7, 4, 5, 6, 3, 1, 3 frames. How many more faults does LRU give than optimal? A) 0  B) 1  C) 2  D) 3", find: "LRU faults minus OPT faults (7).", steps: [
      {"say": "1, 2 fault, 1 hits, 3 faults: frames 1 2 3, with last uses 1 at position 3, 2 at position 2, 3 at position 4.", "result": "3 faults"},
      {"say": "7 faults. The least recently used page is 2. Frames 1 7 3.", "result": "4 faults"},
      {"say": "4 faults. The least recently used is 1 (position 3). Frames 4 7 3.", "result": "5 faults"},
      {"say": "5 faults. The least recently used is 3 (position 4). Frames 4 7 5.", "result": "6 faults"},
      {"say": "6 faults. The least recently used is 7 (position 5). Frames 4 6 5.", "result": "7 faults"},
      {"say": "3 faults. The least recently used is 4 (position 6). Frames 3 6 5.", "result": "8 faults"},
      {"say": "1 faults. The least recently used is 5 (position 7). Frames 3 6 1.", "result": "9 faults"}
    ], answer: "C (9 - 7 = 2)", check: "A script gave LRU 9 and OPT 7." },
    { type: "example", id: "s6-v15", level: "gate", title: "GATE CSE 2009, Q9 · where Belady's anomaly can occur", given: "In which policy may Belady's anomaly occur? A) FIFO  B) optimal  C) LRU  D) MRU", find: "The policy that is not a stack algorithm.", steps: [
      {"say": "OPT and LRU are stack algorithms, so they are safe. FIFO is the textbook case.", "result": "FIFO"}
    ], answer: "A", check: "MRU is also a stack algorithm: the set of pages it keeps is nested as frames grow." },
    { type: "example", id: "s6-v16", level: "gate", title: "GATE CSE 2010, Q24 · 100 pages up and 100 pages down with FIFO", given: "FIFO, 4 frames, empty at the start. The system accesses 100 distinct pages in some order and then the same 100 pages in reverse order. How many faults? A) 196  B) 192  C) 197  D) 195", find: "The total number of faults.", steps: [
      {"say": "Going up, all 100 pages are new: 100 faults. At the end the frames hold the last four, pages 97 to 100.", "result": "100 faults"},
      {"say": "Coming down, 100, 99, 98 and 97 hit, since they are still in memory.", "result": "4 hits"},
      {"say": "Page 96 faults and (FIFO) removes 97, the oldest. Then 95, 94, 93 and every page after it faults too, because FIFO's queue always removes the page that is about to come. So the remaining 96 references all fault.", "result": "96 faults"}
    ], answer: "A (196)", check: "A script gave 196." },
    { type: "example", id: "s6-v17", level: "gate", title: "GATE CSE 2012, Q42 · the three policies compared", given: "The string 1, 2, 3, 2, 4, 1, 3, 2, 4, 1 runs on 3 initially empty frames. Compare the faults under LRU, FIFO and optimal. A) OPT < LRU < FIFO  B) OPT < FIFO < LRU  C) OPT = LRU  D) OPT = FIFO", find: "The ordering.", steps: [
      {"say": "Optimal: 1, 2, 3 fault, 2 hits. Reference 4 faults and evicts 2 (used farthest ahead). Then 1 and 3 hit, 2 faults and evicts 3 (never used again), and 4 and 1 hit. That is 5 faults.", "result": "OPT = 5"},
      {"say": "FIFO: 1, 2, 3 fault, 2 hits. 4 faults and removes 1; 1 faults and removes 2; 3 hits; 2 faults and removes 3; 4 and 1 hit. That is 6 faults.", "result": "FIFO = 6"},
      {"say": "LRU: 1, 2, 3 fault, 2 hits. From reference 4 onwards every reference asks for the page evicted just before, so each one faults: 4, 1, 3, 2, 4, 1. That is 9 faults.", "result": "LRU = 9"}
    ], answer: "B (5 < 6 < 9)", check: "A script gave 5, 6 and 9." },
    { type: "example", id: "s6-v18", level: "gate", title: "GATE CSE 2014 Set 1, Q33 · optimal with three frames", given: "Three empty frames and the string 1, 2, 3, 4, 2, 1, 5, 3, 2, 4, 6. Number of faults with optimal replacement?", find: "The OPT fault count.", steps: [
      {"say": "1, 2, 3 fault into the empty frames.", "result": "3 faults"},
      {"say": "4 faults. Next uses: 1 at position 6, 2 at 5, 3 at 8. Evict 3: frames 1 2 4.", "result": "4 faults"},
      {"say": "2 and 1 hit. Then 5 faults. Next uses: 1 never, 2 at 9, 4 at 10. Evict 1: frames 5 2 4.", "result": "5 faults"},
      {"say": "3 faults. Next uses: 5 never, 2 at 9, 4 at 10. Evict 5: frames 3 2 4.", "result": "6 faults"},
      {"say": "2 and 4 hit. 6 faults: evict any page that is not used again.", "result": "7 faults"}
    ], answer: "7", check: "A script gave 7." },
    { type: "example", id: "s6-v19", level: "gate", title: "GATE CSE 2014 Set 2, Q33 · which policy matches OPT on three cycles", given: "A computer has 20 frames. A program touches pages 1, 2, ..., 100 in order and repeats the sequence three times. Which policy gives the same number of faults as optimal? A) LRU  B) FIFO  C) LIFO  D) MRU", find: "The policy that equals OPT.", steps: [
      {"say": "The pages 101 to 120 that sit in the frames are never used by the program. Treat them as free frames (they leave first under any sensible rule).", "result": "20 free frames"},
      {"say": "LRU and FIFO evict the page that was used earliest, which is exactly the page needed next in a cycle of 100 over 20 frames. Every reference faults: 300 faults.", "result": "LRU = FIFO = 300"},
      {"say": "MRU evicts the page just loaded, so pages 1 to 19 stay in memory for good. In each later cycle only pages 20 to 100 fault. Total 100 + 80 + 80 = 260, which is the same as OPT.", "result": "MRU = OPT = 260"},
      {"say": "LIFO does 262, close but not equal.", "result": "LIFO = 262"}
    ], answer: "D (MRU)", check: "The tag in the Volume says the question is ambiguous. Read this way, with the unused pages treated as free, MRU is the only exact match; a script gave 260, 300, 300, 262 and 260." },
    { type: "example", id: "s6-v20", level: "gate", title: "GATE CSE 2014 Set 3, Q20 · LRU with three frames", given: "Three empty frames, LRU, string 4, 7, 6, 1, 7, 6, 1, 2, 7, 2. Number of faults?", find: "The LRU fault count.", steps: [
      {"say": "4, 7, 6 fault: frames 4 7 6.", "result": "3 faults"},
      {"say": "Reference 1 faults and the least recently used page is 4, so 4 leaves: frames 1 7 6.", "result": "4 faults"},
      {"say": "References 7, 6 and 1 hit. Their last uses are 5, 6 and 7, so 7 is now the least recently used.", "result": "hits"},
      {"say": "Reference 2 faults and evicts 7: frames 1 2 6.", "result": "5 faults"},
      {"say": "Reference 7 faults and evicts 6, whose last use (position 6) is the oldest: frames 1 2 7.", "result": "6 faults"},
      {"say": "The final 2 hits.", "result": "total 6"}
    ], answer: "6", check: "A script gave 6." },
    { type: "example", id: "s6-v21", level: "gate", title: "GATE CSE 2015 Set 1, Q47 · FIFO against LRU with five frames", given: "Five frames and the references 3, 8, 2, 3, 9, 1, 6, 3, 8, 9, 3, 6, 2, 1, 3. Which is true? A) both incur the same number of faults  B) FIFO incurs 2 more  C) LRU incurs 2 more  D) FIFO incurs 1 more", find: "Count both.", steps: [
      {"say": "FIFO: 3, 8, 2, 9, 1 fault (the repeated 3 hits). 6 faults and removes 3; 3 faults and removes 8; 8 faults and removes 2; 9, 3 and 6 hit; 2 faults and removes 9; 1 and 3 hit. That is 9 faults.", "result": "FIFO = 9"},
      {"say": "LRU: 3, 8, 2, 9, 1 fault. 6 faults and removes 8 (the least recently used); 3 hits; 8 faults and removes 2; 9, 3 and 6 hit; 2 faults and removes 1; 1 faults and removes 8; the last 3 hits. In all 9 faults.", "result": "LRU = 9"}
    ], answer: "A", check: "A script gave 9 and 9." },
    { type: "example", id: "s6-v22", level: "gate", title: "GATE CSE 2016 Set 1, Q49 · LIFO against optimal", given: "Ten frames; the references are a1, a2, ..., a20, then a1, a2, ..., a20 again, all distinct pages. What is the difference between the faults of LIFO and of optimal?", find: "LIFO faults minus OPT faults.", steps: [
      {"say": "Both fault on all 20 pages of the first pass: 20 faults each.", "result": "20 and 20"},
      {"say": "LIFO evicts the page that came in last. From a11 on, each new page replaces the previous one, so after the first pass the frames hold a1 to a9 and a20.", "result": "frames: a1..a9, a20"},
      {"say": "Second pass: a1 to a9 hit. Then a10 to a20 all fault, 11 faults. LIFO total 31.", "result": "LIFO = 31"},
      {"say": "Optimal keeps pages that will be used soonest, so in the second pass only 10 references fault. Total 30.", "result": "OPT = 30"}
    ], answer: "1", check: "A script gave 31 and 30." },
    { type: "example", id: "s6-v23", level: "gate", title: "GATE CSE 2016 Set 2, Q20 · the policy with a rising fault rate", given: "In which policy can the fault rate rise when the frames increase? A) LRU  B) OPT  C) MRU  D) FIFO", find: "The anomaly.", steps: [
      {"say": "FIFO is the only one here that is not a stack algorithm.", "result": "FIFO"}
    ], answer: "D" },
    { type: "example", id: "s6-v24", level: "gate", title: "GATE CSE 2017 Set 1, Q40 · random replacement and Belady", given: "S1: random replacement suffers from Belady's anomaly. S2: LRU suffers from it. Which is correct? A) both true  B) S1 true, S2 false  C) S1 false, S2 true  D) both false", find: "Which statements hold.", steps: [
      {"say": "Random replacement is not a stack algorithm: with more frames, a random choice can throw out a page that the smaller memory happened to keep. So the fault count can go up. S1 is true.", "result": "S1 true"},
      {"say": "LRU is a stack algorithm, so more frames never hurt. S2 is false.", "result": "S2 false"}
    ], answer: "B" },
    { type: "example", id: "s6-v25", level: "gate", title: "GATE CSE 2021 Set 1, Q11 · statements about paging", given: "Which statements about paging are correct? A) paging solves external fragmentation  B) page size has no effect on internal fragmentation  C) paging incurs memory overhead  D) multi-level paging is necessary to support pages of different sizes", find: "Choose all that are true.", steps: [
      {"say": "A is true: any free frame can hold any page, so no hole is left between frames.", "result": "A true"},
      {"say": "B is false: the last page of a process is part empty, on average half a page, so a bigger page wastes more.", "result": "B false"},
      {"say": "C is true: the page tables take memory.", "result": "C true"},
      {"say": "D is false: multi-level paging splits a large table; it does not support mixed page sizes.", "result": "D false"}
    ], answer: "A and C" },
    { type: "example", id: "s6-v26", level: "gate", title: "GATE CSE 2021 Set 2, Q48 · memory for a three-level page table", given: "A 39-bit virtual address uses 9 + 9 + 9 bits for the three levels and a 12-bit offset. The page size is 4 KB and the entry size is 8 bytes at every level. A process uses 2 GB of virtual memory. What is the least memory needed for its page tables, in KB?", find: "The total size of the tables.", steps: [
      {"say": "2 GB / 4 KB = 2^19 pages. Each last-level table has 2^9 entries, so 2^19 / 2^9 = 2^10 tables at level 3.", "result": "1024 tables"},
      {"say": "Each level-2 table maps 2^9 of those, so 2^10 / 2^9 = 2 tables at level 2, and 1 table at level 1.", "result": "2 + 1 tables"},
      {"say": "Every table has 512 entries of 8 bytes: 4 KB. The total is (1024 + 2 + 1) x 4 KB.", "result": "1027 x 4 = 4108"}
    ], answer: "4108 KB" },
    { type: "example", id: "s6-v27", level: "gate", title: "GATE IT 2007, Q12 · faults when a miss loads 100 bytes from the address", given: "A pure demand-paging system holds one page. When address x faults, the bytes x to x + 99 are loaded. The references are 0100, 0200, 0430, 0499, 0510, 0530, 0560, 0120, 0220, 0240, 0260, 0320, 0410. How many faults? A) 0  B) 4  C) 7  D) 8", find: "Count the loads.", steps: [
      {"say": "Here the block starts at the faulting address, not at a multiple of 100. 0100 faults and loads 100 to 199. 0200 faults and loads 200 to 299. 0430 faults and loads 430 to 529; 0499 and 0510 are inside it.", "result": "3 faults"},
      {"say": "0530 faults and loads 530 to 629; 0560 hits. 0120 faults (loads 120 to 219). 0220 faults (220 to 319); 0240 and 0260 hit.", "result": "6 faults"},
      {"say": "0320 faults and loads 320 to 419; 0410 hits.", "result": "7 faults"}
    ], answer: "C (7)", check: "A script gave 7." },
    { type: "example", id: "s6-v28", level: "gate", title: "GATE IT 2007, Q58 · the page-fault probability from the average access time", given: "A fault takes 100 time units to service and 300 to replace a dirty page. A memory access takes 1 unit. The fault probability is p, and the chance that the page is dirty is also p. The average access time is 3 units. Find p. (Options A 0.194, B 0.233, C 0.514, D 0.981)", find: "The value of p.", steps: [
      {"say": "A reference with no fault costs 1, with probability 1 - p. With a fault it costs 100 for a clean page (probability 1 - p) or 300 for a dirty one (probability p).", "result": "paths"},
      {"say": "(1 - p) x 1 + p x [(1 - p) x 100 + p x 300] = 3, which simplifies to 200 p^2 + 99 p - 2 = 0.", "result": "quadratic"},
      {"say": "The positive root is p = (-99 + sqrt(99^2 + 1600)) / 400 = 0.0194.", "result": "p = 0.0194"}
    ], answer: "A", check: "The printed option A reads 0.194; the computed value is 0.0194, so the decimal point is misplaced in the print. A is the only option near the answer and the key is A." },
    { type: "example", id: "s6-v29", level: "gate", title: "GATE IT 2008, Q41 · LRU with 16-byte pages", given: "Four empty frames, pages of 16 bytes, LRU. The addresses are 0, 4, 8, 20, 24, 36, 44, 12, 68, 72, 80, 84, 28, 32, 88, 92. How many faults, and which pages are in memory at the end? A) 6, pages 1 2 3 4  B) 7, pages 1 2 4 5  C) 8, pages 1 2 4 5  D) 9, pages 1 2 3 5", find: "Faults and final pages.", steps: [
      {"say": "Divide by 16: the page string is 0, 0, 0, 1, 1, 2, 2, 0, 4, 4, 5, 5, 1, 2, 5, 5.", "result": "page string"},
      {"say": "0, 1, 2 fault (3). 0 hits. 4 faults (4): frames 0 1 2 4.", "result": "4 faults"},
      {"say": "5 faults (5): the least recently used is 1, so frames 0 2 4 5. 1 faults (6) and evicts 2 (last used before 0 was refreshed). 2 faults (7) and evicts 0.", "result": "7 faults"},
      {"say": "The last 5, 5 hit. The frames hold 1, 2, 4 and 5.", "result": "pages 1 2 4 5"}
    ], answer: "B (7 faults; pages 1, 2, 4, 5)", check: "A script gave 7 and pages 1, 2, 4, 5." },
    { type: "example", id: "s6-v30", level: "gate", title: "GATE CSE 1990, Q7-b · the hit ratio for 80 percent efficiency", given: "A two-level memory has a main memory access time of 10^-8 s and a secondary memory access time of 10^-3 s. What hit ratio H keeps the access efficiency within 80 percent of its maximum?", find: "H.", steps: [
      {"say": "Efficiency is the best possible time divided by the average time: t_M / t_avg. Within 80 percent means t_M / t_avg is at least 0.8, so t_avg is at most 1.25 t_M = 1.25 x 10^-8 s.", "result": "t_avg <= 1.25 x 10^-8"},
      {"say": "t_avg = H t_M + (1 - H) t_D. Subtract: (1 - H)(t_D - t_M) <= 0.25 t_M, so 1 - H <= 2.5 x 10^-9 / (10^-3 - 10^-8).", "result": "1 - H <= 2.5 x 10^-6"},
      {"say": "So H >= 0.9999975, about 99.99 percent.", "result": "H >= 99.99975 %"}
    ], answer: "H >= 0.9999975 (the Volume's key rounds it to 99.99 percent)" },
    { type: "example", id: "s6-v31", level: "gate", title: "GATE CSE 1991, Q3-xi · find the false statements", given: "Which statements are false? A) the amount of virtual memory is limited by the secondary memory available  B) any critical section needs an indivisible instruction such as test-and-set  C) the use of monitors ensures no deadlock  D) LRU may cause thrashing for some programs  E) best fit ensures that memory is never fragmented", find: "The false ones.", steps: [
      {"say": "A is true: virtual memory is limited by the address space and by the disk space for the pages.", "result": "A true"},
      {"say": "B is false: Peterson's algorithm needs only ordinary loads and stores.", "result": "B false"},
      {"say": "C is false: monitors give mutual exclusion; processes can still wait for each other.", "result": "C false"},
      {"say": "D is true: a loop over more pages than frames makes LRU fault on every reference.", "result": "D true"},
      {"say": "E is false: best fit leaves many tiny holes.", "result": "E false"}
    ], answer: "B, C and E" },
    { type: "example", id: "s6-v32", level: "gate", title: "GATE CSE 1995, Q1.7 · why the segment table needs a page table", given: "In a paged segmented scheme, the segment table itself must have a page table because A) the segment table is often too large to fit in one page  B) each segment is spread over a number of pages  C) segment tables point to page tables and not to the physical locations of the segment  D) the processor's description base register points to a page table", find: "The reason.", steps: [
      {"say": "A program can have many segments, so its segment table can be larger than a page. Then the segment table is itself placed in pages and needs a page table.", "result": "A"}
    ], answer: "A" },
    { type: "example", id: "s6-v33", level: "gate", title: "GATE CSE 1995, Q2.16 · the size of the address space", given: "In a virtual memory system the address space specified by the address lines of the CPU must be ____ than the physical memory size and ____ than the secondary storage size. A) smaller, smaller  B) smaller, larger  C) larger, smaller  D) larger, larger", find: "Fill the two blanks.", steps: [
      {"say": "Virtual memory exists so that programs can be bigger than RAM: the address space is larger than the physical memory.", "result": "larger than RAM"},
      {"say": "But the pages must live somewhere. The address space cannot exceed the disk space that backs it, so it is smaller than the secondary storage.", "result": "smaller than disk"}
    ], answer: "C" },
    { type: "example", id: "s6-v34", level: "gate", title: "GATE CSE 1996, Q7 · the LRU list with four frames", given: "16-bit virtual addresses, 256-byte pages and 1 KB of main memory give 4 frames. The LRU list, least recently used first, is 17, 1, 63. For the addresses 00FF, 010D, 10FF, 11B0 (hexadecimal) give the new list, the faults and the replacements.", find: "The list after each address.", steps: [
      {"say": "The page number is the top byte of the address: 00FF is page 0, 010D is page 1, 10FF is page 16, 11B0 is page 17. 1 KB / 256 B = 4 frames, and three are in use.", "result": "pages 0, 1, 16, 17"},
      {"say": "Page 0: not in the list, a frame is free. Fault, no replacement. List 17, 1, 63, 0.", "result": "fault"},
      {"say": "Page 1: in the list, a hit. It moves to the most recent end: 17, 63, 0, 1.", "result": "hit"},
      {"say": "Page 16: a fault and memory is full. Replace the least recently used page, 17. List 63, 0, 1, 16.", "result": "fault, 17 replaced"},
      {"say": "Page 17: a fault again. Replace 63. List 0, 1, 16, 17.", "result": "fault, 63 replaced"}
    ], answer: "Final list 0, 1, 16, 17. Faults on 00FF, 10FF and 11B0. Replacements: 17 then 63." },
    { type: "example", id: "s6-v35", level: "gate", title: "GATE CSE 1998, Q2.18 · the effective instruction time", given: "An instruction takes i microseconds and a page fault takes an extra j microseconds. If on average a page fault occurs every k instructions, the effective instruction time is A) i + j/k  B) i + j x k  C) (i + j)/k  D) (i + j) x k", find: "The average.", steps: [
      {"say": "In k instructions we pay k x i for the work and j once for the fault.", "result": "k i + j"},
      {"say": "Divide by k: the average per instruction is i + j/k.", "result": "i + j/k"}
    ], answer: "A" },
    { type: "example", id: "s6-v36", level: "gate", title: "GATE CSE 1999, Q19 · segmented paging", given: "Virtual and physical addresses are 2^16 bytes. The virtual space is divided into 8 equal segments. A hardware segment table gives the address of the page table of each segment; page table entries are 2 bytes. (a) The minimum page size so that a segment's page table fits in one page. (b) With 512-byte pages and a 16-entry direct-mapped TLB, the number of tag bits per entry. (c) Each entry has 1 valid bit, 3 protection bits and 1 dirty bit; how many bits remain for ageing, with 512-byte pages?", find: "The three values.", steps: [
      {"say": "(a) A segment is 2^16 / 8 = 2^13 bytes. With page size p it has 2^13 / p pages, so its page table is 2 x 2^13 / p bytes. This must be at most p: p^2 >= 2^14, so p >= 128.", "result": "128 bytes"},
      {"say": "(b) With 512-byte pages (9 bits) the virtual page number is 16 - 9 = 7 bits (3 segment bits and 4 page bits). A 16-entry direct-mapped TLB uses 4 bits as the index, so the tag is 7 - 4 = 3 bits.", "result": "3 bits"},
      {"say": "(c) The physical memory has 2^16 / 512 = 2^7 frames, so the frame number takes 7 bits. An entry has 16 bits: 16 - (1 + 3 + 1 + 7) = 4 bits left for ageing.", "result": "4 bits"}
    ], answer: "(a) 128 bytes  (b) 3 bits  (c) 4 bits" },
    { type: "example", id: "s6-v37", level: "gate", title: "GATE CSE 1999, Q2.10 · hardware a multi-user system needs", given: "A multi-user, multi-processing operating system cannot be implemented on hardware that does not support A) address translation  B) DMA for disk transfer  C) at least two modes of CPU execution (privileged and non-privileged)  D) demand paging", find: "The required hardware.", steps: [
      {"say": "Without address translation, one user's program could read or write another's memory. Without two modes, any user program could run privileged instructions and take over the machine. Both are needed.", "result": "A and C"},
      {"say": "DMA is only an efficiency feature, and demand paging is a memory-use feature; the system works without either.", "result": "B, D optional"}
    ], answer: "A and C" },
    { type: "example", id: "s6-v38", level: "gate", title: "GATE CSE 2000, Q2.22 · the effective access time with a 99.99 percent hit ratio", given: "A page fault takes 10 ms on average and a memory access takes 1 microsecond. With a 99.99 percent hit ratio the average access time is A) 1.9999 ms  B) 1 ms  C) 9.999 microseconds  D) 1.9999 microseconds", find: "The EAT.", steps: [
      {"say": "A fault happens on 0.01 percent of references: 0.0001 x 10 ms = 0.0001 x 10 000 microseconds = 1 microsecond.", "result": "fault part: 1 microsecond"},
      {"say": "Add the memory access: 0.9999 x 1 + 1 = 1.9999 microseconds.", "result": "1.9999 microseconds"}
    ], answer: "D" },
    { type: "example", id: "s6-v39", level: "gate", title: "GATE CSE 2001, Q1.20 · where the swap space lives", given: "Where does the swap space reside? A) RAM  B) disk  C) ROM  D) on-chip cache", find: "The place.", steps: [
      {"say": "Swap space holds the pages that do not fit in RAM, so it must be larger and slower than RAM: a disk.", "result": "disk"}
    ], answer: "B" },
    { type: "example", id: "s6-v40", level: "gate", title: "GATE CSE 2001, Q1.8 · the false statement about virtual memory", given: "Which statement is false? A) virtual memory translates a program's address space into the physical address space  B) it lets a program exceed the size of primary memory  C) it increases the degree of multiprogramming  D) it reduces the context-switching overhead", find: "The false one.", steps: [
      {"say": "A, B and C describe what virtual memory does: translation, programs bigger than RAM, and more processes fitting in RAM since only part of each is loaded.", "result": "A, B, C true"},
      {"say": "D is false: with virtual memory, a context switch may even cost more (the TLB is flushed, and pages must be fetched), so it does not reduce the overhead.", "result": "D false"}
    ], answer: "D" },
    { type: "example", id: "s6-v41", level: "gate", title: "GATE CSE 2001, Q2.21 · the page table of a 64 MB machine", given: "A machine has 64 MB of physical memory and a 32-bit virtual address space with 4 KB pages. What is the approximate size of the page table? A) 16 MB  B) 8 MB  C) 2 MB  D) 24 MB", find: "The table size.", steps: [
      {"say": "The number of entries is the number of virtual pages: 2^32 / 2^12 = 2^20.", "result": "2^20 entries"},
      {"say": "An entry needs the frame number: 64 MB / 4 KB = 2^14 frames, so 14 bits plus a few control bits, about 2 bytes.", "result": "about 2 bytes"},
      {"say": "2^20 x 2 bytes = 2 MB.", "result": "2 MB"}
    ], answer: "C" },
    { type: "example", id: "s6-v42", level: "gate", title: "GATE CSE 2002, Q19 · two-level translation with 4-byte entries", given: "32-bit virtual and physical addresses, byte-addressable, 4 KB pages, two-level page tables with the same number of index bits at each level, 4-byte entries. (A) The translation diagram. (B) The number of entries in each page. (C) The bits left for protection and other information in each entry.", find: "The bit split, entries per page, spare bits.", steps: [
      {"say": "The offset is 12 bits, leaving 20 bits for the two indexes: 10 bits each. The diagram is the virtual address split 10 | 10 | 12; the page table base register gives the first-level table, its entry gives the second-level table, and its entry gives the frame, to which the 12-bit offset is appended.", "result": "10 | 10 | 12"},
      {"say": "A page of 4096 bytes holds 4096 / 4 = 1024 entries: this matches the 10-bit index.", "result": "1024 entries"},
      {"say": "The physical frame number needs 32 - 12 = 20 bits. The entry has 32 bits, so 12 bits are left for protection and other information.", "result": "12 bits"}
    ], answer: "(B) 1024 entries  (C) 12 bits" },
    { type: "example", id: "s6-v43", level: "gate", title: "GATE CSE 2003, Q26 · why a one-level table is not practical", given: "With 32-bit virtual addresses and 1 KB pages, a one-level page table is not practical because of A) internal fragmentation  B) external fragmentation  C) the large memory overhead in maintaining page tables  D) the large computation overhead in translation", find: "The reason.", steps: [
      {"say": "There are 2^32 / 2^10 = 2^22 pages, about four million entries per process. The table alone would take megabytes for each process.", "result": "memory overhead"}
    ], answer: "C" },
    { type: "example", id: "s6-v44", level: "gate", title: "GATE CSE 2003, Q78 · the average time to access a virtual address", given: "Two-level page tables in main memory; 32-bit addresses; TLB hit ratio 96 percent; a physically addressed cache with hit ratio 90 percent. Main memory takes 10 ns, the cache 1 ns, the TLB 1 ns. There are no page faults. The average time to access a virtual address is about (to the nearest 0.5 ns) A) 1.5  B) 2  C) 3  D) 4", find: "The average time.", steps: [
      {"say": "Reading a word through the cache: 0.9 x 1 + 0.1 x (1 + 10) = 2.0 ns (a miss pays the cache check and then memory).", "result": "word read = 2.0 ns"},
      {"say": "TLB hit: 1 (TLB) + 2.0 = 3.0 ns.", "result": "3.0"},
      {"say": "TLB miss: 1 (TLB) + two page table reads from main memory (10 + 10) + 2.0 = 23.0 ns.", "result": "23.0"},
      {"say": "Average = 0.96 x 3.0 + 0.04 x 23.0 = 3.8 ns, which is 4 to the nearest 0.5.", "result": "3.8 ns"}
    ], answer: "D (4 ns)", check: "The Volume's key is D. Taking the page-table reads through the cache instead would give about 3 ns, so the answer depends on the stated model; the key follows the main-memory reading." },
    { type: "example", id: "s6-v45", level: "gate", title: "GATE CSE 2003, Q79 · the page tables of a small process", given: "Same machine: 10 + 10 + 12 split, 4-byte entries. A process has two code pages from 0x00000000, two data pages from 0x00400000 and one stack page at 0xFFFFF000. How much memory do its page tables need? A) 8 KB  B) 12 KB  C) 16 KB  D) 20 KB", find: "The memory for page tables.", steps: [
      {"say": "The first-level index is the top 10 bits. Code at 0x00000000 has index 0. Data at 0x00400000 has index 1 (0x00400000 / 2^22 = 1). The stack at 0xFFFFF000 has index 1023.", "result": "three different first-level slots"},
      {"say": "So three second-level tables are needed, plus the one first-level table.", "result": "4 tables"},
      {"say": "Each table has 1024 entries of 4 bytes = 4 KB. Total 4 x 4 KB = 16 KB.", "result": "16 KB"}
    ], answer: "C" },
    { type: "example", id: "s6-v46", level: "gate", title: "GATE CSE 2006, Q62 · the minimum TLB tag", given: "32-bit virtual addresses, 4 KB pages, a 128-entry TLB, 4-way set associative. The minimum size of the TLB tag is A) 11  B) 13  C) 15  D) 20 bits", find: "The tag size.", steps: [
      {"say": "The virtual page number is 32 - 12 = 20 bits.", "result": "20 bits"},
      {"say": "128 entries in 4 ways make 32 sets: 5 index bits.", "result": "5 index bits"},
      {"say": "The tag is what remains: 20 - 5 = 15 bits.", "result": "15"}
    ], answer: "C" },
    { type: "example", id: "s6-v47", level: "gate", title: "GATE CSE 2006, Q63 · dropping virtual memory when the two spaces are equal", given: "A system has 32-bit virtual and 32-bit physical addresses, so the designers drop virtual memory. Which is true? A) multi-user support becomes impossible  B) the cache can be made more efficient  C) hardware support for memory management is no longer needed  D) CPU scheduling becomes more efficient", find: "What follows.", steps: [
      {"say": "If the virtual space equals the physical space, a program is never bigger than memory, so nothing needs to be paged in or out: the paging and fault-handling hardware has nothing to do.", "result": "no paging needed"},
      {"say": "Cache organisation and CPU scheduling do not depend on virtual memory, so B and D are wrong. A is wrong too: users can still be separated by other means.", "result": "B, D false"}
    ], answer: "C (the Volume's key)", check: "The Volume key is C. The wording is loose: in a real multi-user system some hardware protection (a base and a limit) is still needed." },
    { type: "example", id: "s6-v48", level: "gate", title: "GATE CSE 2008, Q67 · bits needed in each page table entry", given: "36-bit physical address, 32-bit virtual address, 4 KB frames, 4-byte entries. Three levels: bits 30 to 31 index the first, 21 to 29 the second, 12 to 20 the third. How many bits does each entry need to address the next table (or frame) at the first, second and third levels? A) 20, 20, 20  B) 24, 24, 24  C) 24, 24, 20  D) 25, 25, 24", find: "The three widths.", steps: [
      {"say": "A data frame is 4 KB, so the frame number has 36 - 12 = 24 bits. That is the third level.", "result": "third: 24"},
      {"say": "The second-level and third-level tables each have 2^9 entries of 4 bytes = 2 KB: half a frame. They can start at any 2 KB boundary, so the address of one needs 36 - 11 = 25 bits.", "result": "first and second: 25"}
    ], answer: "D (25, 25, 24)" },
    { type: "example", id: "s6-v49", level: "gate", title: "GATE CSE 2009, Q10 · the essential content of a page table entry", given: "The essential content of each page table entry is A) the virtual page number  B) the page frame number  C) both  D) access rights", find: "The essential field.", steps: [
      {"say": "The virtual page number is the index of the entry, so it need not be stored. The frame number is the answer the table must give.", "result": "frame number"}
    ], answer: "B" },
    { type: "example", id: "s6-v50", level: "gate", title: "GATE CSE 2009, Q34 · why a multilevel page table", given: "A multilevel page table is preferred to a single-level one because A) it reduces the memory access time  B) it reduces the size of the page table needed for the address space of a process  C) it is required by the TLB  D) it reduces the faults", find: "The reason.", steps: [
      {"say": "Unused regions of the address space need no second-level tables, so the total table size follows what the process uses. The access time actually grows, since more lookups are needed.", "result": "B"}
    ], answer: "B" },
    { type: "example", id: "s6-v51", level: "gate", title: "GATE CSE 2011, Q20 · EAT with a rare fault", given: "A page fault takes 10 ms; the average memory access time is 20 ns; one fault occurs every 10^6 accesses. The effective access time is A) 21 ns  B) 30 ns  C) 23 ns  D) 35 ns", find: "The EAT.", steps: [
      {"say": "Spread the fault cost over the accesses: 10 ms / 10^6 = 10 000 000 ns / 1 000 000 = 10 ns per access.", "result": "10 ns"},
      {"say": "Add the base time: 20 + 10 = 30 ns.", "result": "30 ns"}
    ], answer: "B" },
    { type: "example", id: "s6-v52", level: "gate", title: "GATE CSE 2013, Q52 · the page size from the table layout", given: "46-bit virtual address, 32-bit physical address, a three-level page table. The first-level table T1 fills exactly one page, each entry of T1 points to a page of T2, each entry of T2 to a page of T3, and each T3 entry is a 32-bit page table entry. What is the page size in KB? A) 2  B) 4  C) 8  D) 16", find: "The page size.", steps: [
      {"say": "Let the page be 2^p bytes. An entry is 4 bytes, so each table has 2^(p-2) entries and each level uses p - 2 index bits.", "result": "p - 2 bits per level"},
      {"say": "The address is 3 (p - 2) + p = 46, so 4p = 52 and p = 13.", "result": "p = 13"},
      {"say": "2^13 bytes = 8 KB.", "result": "8 KB"}
    ], answer: "C" },
    { type: "example", id: "s6-v53", level: "gate", title: "GATE CSE 2013, Q53 · page colours for a virtually indexed cache", given: "The same machine with a 1 MB, 16-way set-associative virtually indexed, physically tagged cache and 64-byte blocks. The minimum number of page colours needed so that synonyms map to the same set is A) 2  B) 4  C) 8  D) 16", find: "The number of colours.", steps: [
      {"say": "The cache has 2^20 / (16 x 64) = 1024 sets: 10 index bits taken from address bits 6 to 15.", "result": "index = bits 6 to 15"},
      {"say": "The page offset is 13 bits (8 KB pages), so bits 0 to 12 are the same in the virtual and physical address. Bits 13 to 15, three bits, come from the page number and may differ.", "result": "3 bits differ"},
      {"say": "The OS must give pages that share a physical frame the same value for those 3 bits: 2^3 = 8 colours.", "result": "8 colours"}
    ], answer: "C" },
    { type: "example", id: "s6-v54", level: "gate", title: "GATE CSE 2014 Set 3, Q33 · TLB with 60 percent hit ratio", given: "The page table and all the pages are in memory. Searching the TLB takes 10 ms and a memory access takes 80 ms. The TLB hit ratio is 0.6. What is the effective memory access time in ms?", find: "The EAT.", steps: [
      {"say": "A hit takes 10 + 80 = 90 ms.", "result": "90"},
      {"say": "A miss takes 10 (TLB) + 80 (page table) + 80 (the word) = 170 ms.", "result": "170"},
      {"say": "0.6 x 90 + 0.4 x 170 = 54 + 68 = 122.", "result": "122 ms"}
    ], answer: "122" },
    { type: "example", id: "s6-v55", level: "gate", title: "GATE CSE 2015 Set 1, Q12 · the size of a one-level page table", given: "Byte-addressable memory, 32-bit logical addresses, 4 KB pages and 4-byte entries. The size of the page table in megabytes?", find: "The size.", steps: [
      {"say": "Pages: 2^32 / 2^12 = 2^20 entries.", "result": "2^20"},
      {"say": "2^20 x 4 bytes = 4 MB.", "result": "4 MB"}
    ], answer: "4" },
    { type: "example", id: "s6-v56", level: "gate", title: "GATE CSE 2015 Set 2, Q25 · the TLB tag", given: "A 40-bit virtual address, 8 KB pages, and a 128-entry TLB in 32 sets of 4 ways. The TLB tag stores no process id. The minimum tag length in bits?", find: "The tag bits.", steps: [
      {"say": "The virtual page number is 40 - 13 = 27 bits.", "result": "27 bits"},
      {"say": "32 sets need 5 index bits.", "result": "5 bits"},
      {"say": "The tag is 27 - 5 = 22 bits.", "result": "22"}
    ], answer: "22" },
    { type: "example", id: "s6-v57", level: "gate", title: "GATE CSE 2015 Set 2, Q47 · the virtual address size from the table size", given: "8 KB pages and a 32-bit physical address. Each page table entry has a valid bit, a dirty bit, three permission bits and the translation. The largest page table of a process is 24 MB. The virtual address has how many bits?", find: "The virtual address length.", steps: [
      {"say": "The frame number has 32 - 13 = 19 bits. The entry has 19 + 5 = 24 bits = 3 bytes.", "result": "3-byte entries"},
      {"say": "24 MB / 3 bytes = 8 M entries = 2^23 pages.", "result": "2^23 pages"},
      {"say": "The virtual address is 23 + 13 = 36 bits.", "result": "36 bits"}
    ], answer: "36" },
    { type: "example", id: "s6-v58", level: "gate", title: "GATE CSE 2016 Set 1, Q47 · a one-level table with wide entries", given: "40-bit virtual addresses, 16 KB pages, a one-level page table and 48-bit entries. The size of the table in megabytes?", find: "The size.", steps: [
      {"say": "Pages: 2^40 / 2^14 = 2^26 entries.", "result": "2^26"},
      {"say": "An entry is 48 bits = 6 bytes: 2^26 x 6 = 402 653 184 bytes.", "result": "6 bytes each"},
      {"say": "Divide by 2^20: 64 x 6 = 384 MB.", "result": "384 MB"}
    ], answer: "384" },
    { type: "example", id: "s6-v59", level: "gate", title: "GATE CSE 2018, Q10 · the page fault rate from the average time", given: "A memory access takes M if the page is in memory and D if it faults. The measured average is X. The fault rate is A) (D - M)/(X - M)  B) (X - M)/(D - M)  C) (D - X)/(D - M)  D) (X - M)/(D - X)", find: "The rate.", steps: [
      {"say": "Let the fault rate be p. Then X = (1 - p) M + p D = M + p (D - M).", "result": "X = M + p (D - M)"},
      {"say": "Solve: p = (X - M) / (D - M).", "result": "p"}
    ], answer: "B" },
    { type: "example", id: "s6-v60", level: "gate", title: "GATE CSE 2019, Q33 · addresses covered by a full TLB", given: "64-bit virtual addresses, 48-bit physical addresses, word-addressable memory with 4-byte words, 8 KB pages, and a TLB with 128 valid entries. At most how many distinct virtual addresses can be translated without a TLB miss? A) 16 x 2^10  B) 256 x 2^10  C) 4 x 2^20  D) 8 x 2^20", find: "The addresses covered.", steps: [
      {"say": "A page of 8 KB holds 8192 / 4 = 2048 = 2^11 words, so it has 2^11 addresses (the memory is word-addressable).", "result": "2^11 addresses per page"},
      {"say": "128 entries x 2^11 = 2^18 = 256 x 2^10 addresses.", "result": "256 x 2^10"}
    ], answer: "B", check: "The word-addressable reading matters: with byte addresses the count would be 128 x 2^13." },
    { type: "example", id: "s6-v61", level: "gate", title: "GATE IT 2004, Q66 · spare bits in a page table entry", given: "32-bit virtual and 30-bit physical addresses, 4 KB pages, 32-bit entries. The most bits that can store protection and other information in an entry? A) 2  B) 10  C) 12  D) 14", find: "The spare bits.", steps: [
      {"say": "The frame number needs 30 - 12 = 18 bits.", "result": "18 bits"},
      {"say": "The entry has 32 bits, so 32 - 18 = 14 are free.", "result": "14"}
    ], answer: "D" },
    { type: "example", id: "s6-v62", level: "gate", title: "GATE IT 2008, Q16 · EAT with a TLB", given: "A TLB access takes 10 ns, a main memory access 50 ns, the TLB hit ratio is 90 percent and there is no page fault. What is the effective access time in ns? A) 54  B) 60  C) 65  D) 75", find: "The EAT.", steps: [
      {"say": "A hit takes 10 + 50 = 60 ns. A miss takes 10 + 50 (page table) + 50 (the word) = 110 ns.", "result": "60 and 110"},
      {"say": "0.9 x 60 + 0.1 x 110 = 54 + 11 = 65.", "result": "65 ns"}
    ], answer: "C" },
    { type: "example", id: "s6-v63", level: "gate", title: "GATE IT 2008, Q56 · match the flag bits", given: "Match the bits I) dirty, II) R/W, III) reference, IV) valid with the purposes a) page initialisation, b) write-back policy, c) page protection, d) page replacement policy.", find: "The matching.", steps: [
      {"say": "Dirty: a page that was written must be written back before its frame is reused. That is the write-back policy.", "result": "I - b"},
      {"say": "R/W: decides whether the page may be written. That is protection.", "result": "II - c"},
      {"say": "Reference: tells the replacement policy (such as Clock) whether the page was used recently.", "result": "III - d"},
      {"say": "Valid: the page is not yet initialised or loaded; the first access makes the system set it up.", "result": "IV - a"}
    ], answer: "I-b, II-c, III-d, IV-a" },
    { type: "figure", id: "s6-f7", caption: "FIFO on the Belady string with 3 and 4 frames, one reference at a time. The page just before each frame row is the oldest; a cross marks a frame that does not exist.", alt: "One frame per reference showing the frames with three and with four frames.", fig: {"kind": "frames", "title": "Belady's anomaly: FIFO on 1 2 3 4 1 2 5 1 2 3 4 5", "frames": [{"caption": "Reference 1: with 3 frames it is a fault (faults so far 1); with 4 frames it is a fault (faults so far 1).", "fig": {"kind": "array", "title": "FIFO, reference 1", "data": [[1, "–", "–", "×"], [1, "–", "–", "–"]], "rowLabels": ["3 frames", "4 frames"], "colLabels": ["oldest", "", "", "newest"], "tones": {"0,0": "hl", "1,0": "hl"}}}, {"caption": "Reference 2: with 3 frames it is a fault (faults so far 2); with 4 frames it is a fault (faults so far 2).", "fig": {"kind": "array", "title": "FIFO, reference 2", "data": [[1, 2, "–", "×"], [1, 2, "–", "–"]], "rowLabels": ["3 frames", "4 frames"], "colLabels": ["oldest", "", "", "newest"], "tones": {"0,1": "hl", "1,1": "hl"}}}, {"caption": "Reference 3: with 3 frames it is a fault (faults so far 3); with 4 frames it is a fault (faults so far 3).", "fig": {"kind": "array", "title": "FIFO, reference 3", "data": [[1, 2, 3, "×"], [1, 2, 3, "–"]], "rowLabels": ["3 frames", "4 frames"], "colLabels": ["oldest", "", "", "newest"], "tones": {"0,2": "hl", "1,2": "hl"}}}, {"caption": "Reference 4: with 3 frames it is a fault (faults so far 4); with 4 frames it is a fault (faults so far 4).", "fig": {"kind": "array", "title": "FIFO, reference 4", "data": [[2, 3, 4, "×"], [1, 2, 3, 4]], "rowLabels": ["3 frames", "4 frames"], "colLabels": ["oldest", "", "", "newest"], "tones": {"0,2": "hl", "1,3": "hl"}}}, {"caption": "Reference 1: with 3 frames it is a fault (faults so far 5); with 4 frames it is a hit (faults so far 4).", "fig": {"kind": "array", "title": "FIFO, reference 1", "data": [[3, 4, 1, "×"], [1, 2, 3, 4]], "rowLabels": ["3 frames", "4 frames"], "colLabels": ["oldest", "", "", "newest"], "tones": {"0,2": "hl", "1,0": "ok"}}}, {"caption": "Reference 2: with 3 frames it is a fault (faults so far 6); with 4 frames it is a hit (faults so far 4).", "fig": {"kind": "array", "title": "FIFO, reference 2", "data": [[4, 1, 2, "×"], [1, 2, 3, 4]], "rowLabels": ["3 frames", "4 frames"], "colLabels": ["oldest", "", "", "newest"], "tones": {"0,2": "hl", "1,1": "ok"}}}, {"caption": "Reference 5: with 3 frames it is a fault (faults so far 7); with 4 frames it is a fault (faults so far 5).", "fig": {"kind": "array", "title": "FIFO, reference 5", "data": [[1, 2, 5, "×"], [2, 3, 4, 5]], "rowLabels": ["3 frames", "4 frames"], "colLabels": ["oldest", "", "", "newest"], "tones": {"0,2": "hl", "1,3": "hl"}}}, {"caption": "Reference 1: with 3 frames it is a hit (faults so far 7); with 4 frames it is a fault (faults so far 6).", "fig": {"kind": "array", "title": "FIFO, reference 1", "data": [[1, 2, 5, "×"], [3, 4, 5, 1]], "rowLabels": ["3 frames", "4 frames"], "colLabels": ["oldest", "", "", "newest"], "tones": {"0,0": "ok", "1,3": "hl"}}}, {"caption": "Reference 2: with 3 frames it is a hit (faults so far 7); with 4 frames it is a fault (faults so far 7).", "fig": {"kind": "array", "title": "FIFO, reference 2", "data": [[1, 2, 5, "×"], [4, 5, 1, 2]], "rowLabels": ["3 frames", "4 frames"], "colLabels": ["oldest", "", "", "newest"], "tones": {"0,1": "ok", "1,3": "hl"}}}, {"caption": "Reference 3: with 3 frames it is a fault (faults so far 8); with 4 frames it is a fault (faults so far 8).", "fig": {"kind": "array", "title": "FIFO, reference 3", "data": [[2, 5, 3, "×"], [5, 1, 2, 3]], "rowLabels": ["3 frames", "4 frames"], "colLabels": ["oldest", "", "", "newest"], "tones": {"0,2": "hl", "1,3": "hl"}}}, {"caption": "Reference 4: with 3 frames it is a fault (faults so far 9); with 4 frames it is a fault (faults so far 9).", "fig": {"kind": "array", "title": "FIFO, reference 4", "data": [[5, 3, 4, "×"], [1, 2, 3, 4]], "rowLabels": ["3 frames", "4 frames"], "colLabels": ["oldest", "", "", "newest"], "tones": {"0,2": "hl", "1,3": "hl"}}}, {"caption": "Reference 5: with 3 frames it is a hit (faults so far 9); with 4 frames it is a fault (faults so far 10). Final count: 9 faults with 3 frames, 10 with 4. More memory made FIFO worse.", "fig": {"kind": "array", "title": "FIFO, reference 5", "data": [[5, 3, 4, "×"], [2, 3, 4, 5]], "rowLabels": ["3 frames", "4 frames"], "colLabels": ["oldest", "", "", "newest"], "tones": {"0,0": "ok", "1,3": "hl"}}}]} },
    { type: "practice", links: [{ label: "Real GATE questions on virtual memory", sub: "Operating Systems", href: "/topics/operating-system" }, { label: "File systems and disk", sub: "the next chapter", href: "/study/files" }] },
    { type: "links", prereq: ["Memory management (S5)", "Cache memory (O4)"], usedIn: ["File systems (S7)"], cross: ["Computer Organisation: main memory (O5)"] },
  ],
};
