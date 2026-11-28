import type { Topic } from "@/lib/study/schema";

/**
 * Operating Systems chapter S5 "Memory management" (29 Nov 2026). Logical and physical addresses, contiguous allocation and fragmentation (first, best, worst and next fit), paging and address translation,
 * the page table and its size, the TLB and its reach, multi-level, inverted and hashed page tables, what the MMU does, and memory interfacing. Real GATE questions (texts from public/data/questions.json,
 * pictures read from public/images), each re-solved here, 14 in all: 2026 AN Q54 (1536), Q55 (3), 2025 FN Q14 (A), 2025 AN Q58 (11), 2024 FN Q50 (6596), 2024 AN Q28 (B, C, D), Q47 (1028),
 * 2023 FN Q42 (C), Q58 (5), 2022 FN Q38 (C), 2021 FN Q31 (A, C), 2021 AN Q62 (4108), 2020 FN Q14 (C), 2019 FN Q42 (B).
 * Programs compiled and run with gcc: the page-table and TLB arithmetic of the paper, and a hole allocator.
 */
export const chapterS5: Topic = {
  id: "cs.os.v2.mem5",
  title: "Memory management",
  no: "S5",
  book: [
    { t: "p", text: "Every program needs memory, and the memory of a machine is shared by many programs at once. **Memory management** decides which part of the physical memory each process may use, keeps the processes out of each other's memory, and lets a program be written as if it had a memory of its own. The central idea of modern systems is **paging**, in which memory is cut into equal blocks that can be placed anywhere." },
    { t: "p", text: "This chapter and the next hold 21 real GATE questions, 37 marks, the biggest share of the OS paper. Almost all are arithmetic on a handful of formulas: the number of bits of an address, the size of a page table, the size of a TLB entry, the splitting of an address over several levels. This chapter covers the structure of memory management; the next one covers virtual memory and page replacement." },
    { t: "p", text: "By the end of this chapter you will be able to:" },
    { t: "ul", items: ["place processes in holes with first, best, worst and next fit, and count the holes left;", "split a logical address into page number and offset and translate it to a physical address;", "compute the size of a page table, a multi-level page table and a TLB entry;", "choose the number of levels from the address size;", "compute the TLB reach and the number of addresses it covers;", "describe inverted and hashed page tables and the work of the MMU;", "decode the chip-select lines of a memory built from several blocks."] },

    { t: "h2", text: "Logical and physical addresses" },
    { t: "p", text: "A program uses **logical** (virtual) addresses, numbered from 0 to the size of its **address space**. The memory hardware uses **physical** addresses. The **memory management unit** (MMU) translates every logical address to a physical one while the program runs. A logical address of n bits gives an address space of 2ⁿ bytes (if memory is byte addressable) and a physical address of m bits a memory of 2ᵐ bytes. The two lengths are independent: a 32-bit logical address on a machine with a 20-bit physical address is perfectly normal." },
    { t: "p", text: "Translation gives **protection** (a process cannot name another process's memory, because there is no address that reaches it), **relocation** (a program can be loaded anywhere, since its addresses are translated) and, with paging, the freedom to keep a program's memory in **scattered** pieces." },

    { t: "h2", text: "Contiguous allocation and fragmentation" },
    { t: "p", text: "The simplest scheme gives each process one **contiguous** block of memory, a **partition**. With **variable partitions** the OS keeps a list of the free blocks, called **holes**, and when a process arrives it chooses a hole big enough and splits it: the process takes its size, and the leftover is a smaller hole." },
    { t: "p", text: "Four rules choose the hole. **First fit**: the first hole that is big enough (fast). **Next fit**: like first fit but the search starts where the last one stopped. **Best fit**: the **smallest** hole that is big enough (leaves the smallest leftover). **Worst fit**: the **largest** hole (leaves the largest leftover, hoping it stays useful). When no hole fits exactly, the leftover hole of **best fit is never larger than that of any other rule**, since it picks the tightest hole. That is GATE 2020: 'the hole created by best fit is never larger than the hole created by first fit' is true (option C); worst fit's hole is the largest of all, and first fit and next fit are not ordered between themselves." },
    { t: "ex", id: "s5-e1" },
    { t: "p", text: "Run best fit on GATE 2026: holes 20, 4, 25, 18, 7, 9, 15, 12 KB; P1 = 16 KB, then P2 = 9 KB. For P1 the smallest hole that is at least 16 is 18, leaving a hole of 2. For P2 the smallest hole at least 9 is the 9 KB hole, which fits exactly and disappears. The holes are now 20, 4, 25, 2, 7, 15, 12; those smaller than 8 KB are 4, 2 and 7: **3** holes." },
    { t: "code", text: `#include <stdio.h>

int main(void) {
    int hole[8] = {20, 4, 25, 18, 7, 9, 15, 12}, n = 8;
    int proc[2] = {16, 9};
    for (int k = 0; k < 2; k++) {                       /* best fit: the smallest hole that is big enough */
        int best = -1;
        for (int i = 0; i < n; i++) if (hole[i] >= proc[k] && (best < 0 || hole[i] < hole[best])) best = i;
        hole[best] -= proc[k];                          /* an exact fit leaves a hole of size 0 */
    }
    int small = 0;
    for (int i = 0; i < n; i++) if (hole[i] > 0 && hole[i] < 8) small++;
    printf("%d\\n", small);
    return 0;
}`, out: "3", file: "best_fit.c" },
    { t: "p", text: "Contiguous allocation suffers from **fragmentation**. **External fragmentation**: there is enough free memory in total but in pieces too small to use; the cure is **compaction** (moving processes together) or paging. **Internal fragmentation**: a process is given more than it needs, and the extra inside its block is wasted. Variable partitions have external fragmentation; fixed partitions and paging have internal fragmentation." },

    { t: "h2", text: "Paging and address translation" },
    { t: "p", text: "In **paging** the logical address space is cut into equal **pages** and the physical memory into equal **frames** of the same size. Any page can go into any frame, so there is **no external fragmentation**. A **page table** for each process records, for every page, the **frame number** that holds it (and some control bits: valid, read/write, dirty)." },
    { t: "p", text: "A logical address is split in two: the **page number** (the high bits) and the **offset** (the low bits, which select the byte inside the page). With a page size of 2ᵏ bytes the offset has k bits. To translate, look up the page number in the page table to get the frame number, and form the physical address as **frame number × page size + offset**. The offset is copied unchanged." },
    { t: "p", text: "GATE 2024: page size 2 KB, pages 0, 1, 2, 3 stored in frames 1, 3, 2, 0, and the virtual address 2500. The page number is 2500 ÷ 2048 = 1 and the offset is 2500 − 2048 = 452. Page 1 is in frame 3, so the physical address is 3 × 2048 + 452 = **6596**." },
    { t: "fig", id: "s5-f2" },
    { t: "ex", id: "s5-e2" },
    { t: "p", text: "The **number of entries** in a page table is the number of pages, 2^(logical bits − offset bits). GATE 2025: a 32-bit logical address and a page of 2048 = 2¹¹ bytes: 21 bits of page number, so a page table can have at most **2²¹ entries (A)**. The physical address length (20 bits here) does not change the count; it only fixes how many bits a frame number needs: 20 − 11 = 9." },
    { t: "p", text: "The **size** of the page table is the number of entries times the size of an entry. An entry holds a frame number and some control bits. A 4 KB page and 4-byte entries means a page holds 1024 entries; with 8-byte entries, 512." },
    { t: "p", text: "**Paging has costs.** The page table takes memory (a **memory overhead**); each access seems to need two memory accesses (one for the entry, one for the data), which the **TLB** removes; and the last page of a process is rarely full, so on average **half a page is wasted per process** (internal fragmentation). Page size trades these: bigger pages mean smaller tables but more internal fragmentation. So 'paging solves external fragmentation' and 'paging incurs memory overhead' are true; 'page size has no impact on internal fragmentation' is false (GATE 2021: **A, C**)." },
    { t: "ex", id: "s5-e3" },

    { t: "h2", text: "The TLB and its reach" },
    { t: "p", text: "Looking up the page table costs a memory access. The **translation lookaside buffer** (TLB) is a small, fast, **associative** memory inside the MMU that holds recently used page-table entries. It compares the page number of the incoming address with **all** its entries at once, in parallel. On a **hit** the frame number is ready immediately; on a **miss** the MMU reads the page table in memory and then loads the entry into the TLB." },
    { t: "p", text: "A TLB entry stores the **page number** (the tag), the **frame number**, control bits, and, if the TLB is shared by processes, a **process identifier**. The **TLB reach** is the memory that the entries can map at once: **entries × page size**. GATE 2026: a reach of 1 MB with 4 KB pages needs 1 MB ÷ 4 KB = 256 entries. The virtual space is 64 GB = 2³⁶, so the page number has 36 − 12 = 24 bits; the physical space is 1 GB = 2³⁰, so the frame number has 30 − 12 = 18 bits. An entry holds 4 (process id) + 24 + 18 + 2 = 48 bits = 6 bytes, and the TLB is 256 × 6 = **1536 bytes**." },
    { t: "p", text: "A related count: how many **distinct virtual addresses** can be translated without a TLB miss? The entries cover (entries × page size) addresses. GATE 2019: 64-bit virtual addresses, a **word-addressable** memory with 4-byte words and a page of 8 KB, and 128 entries. A page holds 8 KB ÷ 4 B = 2¹¹ words, so each entry covers 2¹¹ addresses, and 128 entries cover 2⁷ × 2¹¹ = 2¹⁸ = **256 × 2¹⁰ (B)**. The word-addressable detail is the trap: count words, not bytes." },
    { t: "ex", id: "s5-e4" },
    { t: "callout", kind: "key", text: "Pages in the page table = 2^(address bits − offset bits). TLB entry = process id + page number + frame number + control bits. TLB reach = entries × page size." },

    { t: "h2", text: "Multi-level page tables" },
    { t: "p", text: "With a 32-bit address and 4 KB pages, one page table has 2²⁰ entries, about 4 MB per process, and most of it is unused. A **multi-level** page table splits the page number: the first bits index an **outer** table whose entries point to **inner** tables, and only the inner tables that are needed exist. Each table is made the size of **one page**, so it can itself be stored in a frame." },
    { t: "p", text: "The rule is that **one table fits one page**: if a page is P bytes and an entry E bytes, a table has P ÷ E entries and consumes log₂ (P ÷ E) bits of the address. The number of levels is the number of such pieces needed to cover the page number. GATE 2023: 57-bit addresses, 4 KB pages, 8-byte entries. The offset is 12 bits, the page number 45 bits, and each table consumes log₂ (4096 ÷ 8) = 9 bits, so L = 45 ÷ 9 = **5 levels**." },
    { t: "p", text: "GATE 2025: 2³² bytes of logical space, 4096-byte pages, 8-byte entries in the inner table, two levels. The offset is 12 bits, an inner table has 512 entries (9 bits), so the outer index has b = 32 − 12 − 9 = **11 bits**." },
    { t: "ex", id: "s5-e5" },
    { t: "p", text: "How much memory do the tables take for a process? GATE 2024 AN: 32-bit addresses, 4 KB pages, 4-byte entries, two levels (10 + 10 + 12 bits). The outer directory is one page, always allocated. The inner tables exist only if they contain at least one valid entry. A process using 2000 distinct pages needs the **fewest** inner tables when the pages are packed together: each inner table maps 1024 pages, so ⌈2000 ÷ 1024⌉ = 2, and the minimum is X = 1 + 2 = 3 pages. It needs the **most** when the pages are spread, one per inner table, but only 1024 inner tables exist, so the maximum is Y = 1 + 1024 = 1025. The sum is **1028**." },
    { t: "p", text: "GATE 2021 AN: a 39-bit address with three levels of 9 bits and a 12-bit offset, 8-byte entries, a process using 2 GB (2³¹ bytes = 2¹⁹ pages) fully mapped. The lowest level has 2¹⁹ entries in tables of 2⁹ entries: 2¹⁰ tables of 4 KB = 4096 KB. The middle level has 2¹⁰ entries: 2 tables = 8 KB. The top level is one table = 4 KB. The minimum total is 4096 + 8 + 4 = **4108 KB**." },
    { t: "code", text: `#include <stdio.h>

int main(void) {
    long tlb = (1L << 20) / (1L << 12) * ((4 + 24 + 18 + 2) / 8);   /* 256 entries of 48 bits = 6 bytes: GATE 2026 AN Q54 */
    long entries = 1L << (32 - 11);                                   /* 2025 FN Q14: 32-bit address, 2 KB pages */
    int b = 32 - 12 - 9;                                              /* 2025 AN Q58: 4 KB pages, 8-byte entries */
    long phys = 3L * 2048 + (2500 - 2048);                            /* 2024 FN Q50: page 1 in frame 3, offset 452 */
    int levels = (57 - 12 + 8) / 9;                                   /* 2023 FN Q58: 45 bits of page number, 9 per level (rounded up) */
    long xy = (1 + 2) + (1 + 1024);                                   /* 2024 AN Q47: minimum plus maximum pages of the tables */
    long kb = (1L << 19) / 512 * 4 + 2 * 4 + 4;                       /* 2021 AN Q62: level 3, level 2 and level 1 tables in KB */
    printf("%ld %ld %d %ld %d %ld %ld\\n", tlb, entries, b, phys, levels, xy, kb);
    return 0;
}`, out: "1536 2097152 11 6596 5 1028 4108", file: "page_tables.c" },
    { t: "ex", id: "s5-e6" },
    { t: "ex", id: "s5-e7" },
    { t: "fig", id: "s5-f1" },

    { t: "h2", text: "Inverted and hashed page tables, and the work of the MMU" },
    { t: "p", text: "A normal page table has one entry per **page** of every process. An **inverted page table** has one entry per **frame** of physical memory, holding the process and page that occupy it. It is small (its size follows physical memory, not the address space) but the lookup must **search** for the (process, page) pair, which is slow without help. A **hashed page table** hashes the page number into a table whose entries are **chains** of matches, so the lookup is fast on average." },
    { t: "p", text: "In these structures the **time to translate is not the same for every address**: an inverted table may need a long search, and a hashed table needs one more step for each collision in its chain. GATE 2022 asks which statement is false. The TLB searches all valid entries in parallel by page number: **true**. If an address has a TLB hit but then misses the cache, the word is **always in main memory** (a TLB entry exists only for a resident page): **true**. 'The memory access time using an inverted page table is always the same for all addresses': **false**. 'In a hashed page table two addresses with the same hash have different access times': **true**. The false one is **C**." },
    { t: "ex", id: "s5-e8" },
    { t: "p", text: "What is the MMU responsible for, and what is the operating system's job? The **MMU** translates every address using the page table, and **raises a trap** (an exception) when the page is not present (a page fault) or when the access breaks the permissions (a write to a read-only page). The **OS** creates the page table when it creates the process, fills it in, and handles the traps. So in GATE 2024 the MMU does B (translate), C (trap when the page is not in the table) and D (trap on a write to a read-only page); allocating a page table for a new process (A) is the OS's task. The answer is **B, C, D**." },
    { t: "ex", id: "s5-e9" },

    { t: "h2", text: "Segmentation and memory interfacing" },
    { t: "p", text: "**Segmentation** divides the address space by **meaning** rather than by size: a segment for the code, one for the stack, one for each array. A logical address is a pair (segment number, offset), and a **segment table** gives each segment a base and a limit; an offset beyond the limit is a protection trap. Segments have different sizes, so segmentation has external fragmentation; real systems combine it with paging (**segmented paging**)." },
    { t: "p", text: "Memory is built from **chips**, and the address lines are split between the chips. A memory of 4 KB made of four 1 KB blocks needs 12 address lines; 10 go to every block's address port, and the other 2 pass through a **decoder** whose outputs are the chip-select lines. Which two lines go to the decoder decides the addresses the blocks respond to. In GATE 2023 the lines IA4 and IA3 drive the decoder and the other ten lines go to the blocks. Block X1 is selected when IA4 IA3 = 00, X2 when 01, X3 when 10, X4 when 11. The starting location of each block has the other lines 0, so the addresses are 0, 8, 16, 24: **option C**." },
    { t: "ex", id: "s5-e10" },
    { t: "table", head: ["Scheme", "Allocation", "Fragmentation", "Translation"], rows: [
      ["Variable partitions", "contiguous hole", "external", "base + limit"], ["Paging", "equal pages in any frame", "internal (about half a page per process)", "page table, TLB"],
      ["Segmentation", "variable-size segments", "external", "segment table (base, limit)"], ["Inverted table", "one entry per frame", "as paging", "search or hash (slower, small table)"],
    ], caption: "The memory management schemes compared." },
    { t: "trap", i: 0 },

    { t: "h2", text: "Chapter summary" },
    { t: "ul", items: ["Best fit leaves the smallest hole; worst fit the largest. Exact fits remove the hole.", "Paging: page number | offset; physical address = frame × page size + offset; no external fragmentation, about half a page of internal waste.", "Entries in a page table = 2^(logical bits − offset bits); entry size sets the table size.", "TLB entry = process id + page number + frame number + control bits; reach = entries × page size; on a word-addressable memory count words.", "Multi-level: each table fits one page; bits per level = log₂ (page size ÷ entry size); levels = ⌈page-number bits ÷ bits per level⌉.", "Tables for a process: one outer page, plus only the inner tables that hold valid entries.", "Inverted table: one entry per frame, slow search; hashed table: chains. Translation time is not constant.", "MMU translates and traps; the OS builds the tables."] },
    { t: "gate" },
  ],
  blocks: [
    { type: "figure", id: "s5-f1", caption: "The three-level table of GATE 2021 AN Q62 for a process that uses 2 GB. Every table is one 4 KB page of 512 entries; the lowest level needs 1024 tables.", alt: "A table that lists, for each of the three levels, the number of tables, entries covered and memory used in kilobytes.", fig: { kind: "trace", title: "39-bit address: 9 + 9 + 9 + 12 bits; 2 GB = 2¹⁹ pages", cols: ["level", "tables needed", "size of each", "total (KB)"], rows: [
      { cells: ["3 (lowest)", "2¹⁹ ÷ 2⁹ = 1024", "4 KB", 4096] }, { cells: ["2", "1024 ÷ 512 = 2", "4 KB", 8] }, { cells: ["1 (top)", 1, "4 KB", 4] }, { cells: ["total", "", "", 4108], tone: "ok" },
    ] } },

    { type: "figure", id: "s5-f2", caption: "Translating the virtual address 2500 of GATE 2024 FN Q50. The offset passes through unchanged; the page number is replaced by the frame number from the page table.", alt: "A table of the steps that turn the virtual address 2500 into the physical address 6596.", fig: { kind: "trace", title: "Page size 2 KB: pages 0, 1, 2, 3 in frames 1, 3, 2, 0", cols: ["step", "value"], rows: [
      { cells: ["virtual address", 2500] }, { cells: ["page number = 2500 ÷ 2048", 1] }, { cells: ["offset = 2500 mod 2048", 452] }, { cells: ["page table: page 1 is in frame", 3], tone: "hl" }, { cells: ["physical = 3 × 2048 + 452", 6596], tone: "ok" },
    ] } },
    { type: "example", id: "s5-e1", level: "gate", title: "GATE CS 2020 (forenoon), Q14 and 2026 (afternoon), Q55 · fit rules", file: "gate2020_fn_q14.txt", given: `2020: no hole fits exactly, so a smaller hole is created. Which is TRUE? A) the hole made by first fit is always larger than by next fit   B) worst fit's is always larger than first fit's   C) best fit's is never larger than first fit's   D) next fit's is never larger than best fit's. 2026: holes 20, 4, 25, 18, 7, 9, 15, 12 KB; P1 = 16 KB then P2 = 9 KB by best fit: the number of holes smaller than 8 KB?`, find: "The true statement and the count.", steps: [
      { say: "Best fit takes the tightest hole, so its leftover is never larger than another rule's.", result: "C" },
      { say: "P1 goes into 18 (leaves 2); P2 exactly fills the 9 KB hole.", result: "holes 20, 4, 25, 2, 7, 15, 12" },
      { say: "Those under 8: 4, 2, 7.", result: "3" },
    ], answer: "C; 3", check: "The program in this chapter prints 3." },
    { type: "example", id: "s5-e2", level: "gate", title: "GATE CS 2024 (forenoon), Q50 · 2 marks · translating an address", file: "gate2024_fn_q50.txt", given: `Page size 2 KB; pages 0, 1, 2, 3 are in frames 1, 3, 2, 0. The physical address for the virtual address 2500?`, find: "The physical address.", steps: [
      { say: "Page = 2500 ÷ 2048 = 1; offset = 2500 − 2048.", result: "page 1, offset 452" },
      { say: "Page 1 is in frame 3: 3 × 2048 + 452.", result: "6596" },
    ], answer: "6596", check: "Check: 6596 − 6144 = 452, the same offset." },
    { type: "example", id: "s5-e3", level: "gate", title: "GATE CS 2025 (forenoon), Q14 and 2021 (forenoon), Q31 · page table entries, statements on paging", file: "gate2025_fn_q14.txt", given: `2025: demand paging, 32-bit logical address, 20-bit physical address, page of 2048 bytes: the maximum number of page table entries? A) 2²¹  B) 2²⁰  C) 2²²  D) 2²⁴. 2021: which are correct for paging? A) it solves external fragmentation  B) page size has no impact on internal fragmentation  C) it incurs memory overhead  D) multi-level paging is needed for pages of different sizes`, find: "The entries and the correct statements.", steps: [
      { say: "Offset = 11 bits, page number = 32 − 11.", result: "2²¹ entries (A)" },
      { say: "Paging has no external fragmentation and costs table memory; page size changes internal waste.", result: "A, C" },
    ], answer: "A; A, C", check: "The physical address length only sets the frame number width." },
    { type: "example", id: "s5-e4", level: "gate", title: "GATE CS 2026 (afternoon), Q54 and 2019 (forenoon), Q42 · TLB size and TLB coverage", file: "gate2026_an_q54.txt", given: `2026: TLB reach 1 MB, 4 KB pages, 64 GB virtual and 1 GB physical space; each entry has a 4-bit process id, the page number, the frame number and 2 control bits: the TLB size in bytes? 2019: 64-bit virtual, 48-bit physical, word-addressable with 4-byte words, 8 KB pages, 128 valid TLB entries: how many distinct virtual addresses can be translated without a miss? A) 16 × 2¹⁰  B) 256 × 2¹⁰  C) 4 × 2²⁰  D) 8 × 2²⁰`, find: "The two answers.", steps: [
      { say: "2026: 256 entries; 24 + 18 + 4 + 2 = 48 bits = 6 bytes.", result: "1536" },
      { say: "2019: a page has 8 KB ÷ 4 B = 2¹¹ words; 128 × 2¹¹.", result: "2¹⁸ = 256 × 2¹⁰ (B)" },
    ], answer: "1536; B", check: "Word-addressable memory: count words per page." },
    { type: "example", id: "s5-e5", level: "gate", title: "GATE CS 2023 (forenoon), Q58 and 2025 (afternoon), Q58 · the levels and the outer index", file: "gate2023_fn_q58.txt", given: `2023: 57-bit virtual addresses, L-level page tables, 4 KB pages, 8-byte entries: L? 2025: 2³² bytes of logical space, two-level paging, 4096-byte pages, 8-byte inner entries: the bits b of the outer index?`, find: "L and b.", steps: [
      { say: "A table of 4096 ÷ 8 = 512 entries takes 9 bits; page number 57 − 12 = 45 bits.", result: "L = 5" },
      { say: "32 − 12 − 9.", result: "b = 11" },
    ], answer: "5; 11", check: "The program prints 5 and 11." },
    { type: "example", id: "s5-e6", level: "gate", title: "GATE CS 2024 (afternoon), Q47 · 2 marks · fewest and most pages of the table", file: "gate2024_an_q47.txt", given: `32-bit system, 4 KB pages, 4-byte entries, a two-level table; the outer directory is one page; an inner table page exists only if it holds a valid entry. A process accesses 2000 unique pages. X and Y are the minimum and maximum number of pages across both levels. X + Y?`, find: "X + Y.", steps: [
      { say: "An inner table maps 4096 ÷ 4 = 1024 pages. Minimum: 2000 packed pages need 2 inner tables.", result: "X = 1 + 2 = 3" },
      { say: "Maximum: one page per inner table, but only 1024 inner tables exist.", result: "Y = 1 + 1024 = 1025" },
    ], answer: "1028", check: "X + Y = 3 + 1025." },
    { type: "example", id: "s5-e7", level: "gate", title: "GATE CS 2021 (afternoon), Q62 · 2 marks · the memory of a three-level table", file: "gate2021_an_q62.txt", given: `A three-level table for a 39-bit virtual address (9, 9, 9 bits and a 12-bit offset); 4 KB pages; 8-byte entries; a process uses 2 GB, all mapped. The minimum memory for its page table across all levels in KB?`, find: "The size in KB.", steps: [
      { say: "2 GB = 2¹⁹ pages; level 3: 2¹⁹ ÷ 512 = 1024 tables.", result: "4096 KB" },
      { say: "Level 2: 1024 ÷ 512 = 2 tables.", result: "8 KB" },
      { say: "Level 1: one table.", result: "4 KB" },
    ], answer: "4108", check: "The program prints 4108." },
    { type: "example", id: "s5-e8", level: "gate", title: "GATE CS 2022 (forenoon), Q38 · 2 marks · which statement is false", file: "gate2022_fn_q38.txt", given: `Which is FALSE? A) the TLB searches all valid entries in parallel by page number  B) a TLB hit followed by a cache miss means the word is always in main memory  C) the access time with a given inverted page table is always the same for all addresses  D) in a hashed page table two addresses with the same hash have different access times`, find: "The false statement.", steps: [
      { say: "A and B are true: a TLB hit means the page is resident.", result: "A, B true" },
      { say: "An inverted table must be searched, so the time varies; a hash collision adds a step.", result: "C false, D true" },
    ], answer: "C", check: "Inverted and hashed tables do not have constant lookup time." },
    { type: "example", id: "s5-e9", level: "gate", title: "GATE CS 2024 (afternoon), Q28 · 1 mark · MSQ: the MMU's tasks", file: "gate2024_an_q28.txt", given: `Which are the responsibilities of the MMU in a paging system? A) allocate a new page table for a new process  B) translate a virtual address using the page table  C) raise a trap when a virtual address is not in the page table  D) raise a trap on a write to a read-only page`, find: "The MMU's tasks.", steps: [
      { say: "Translation and the two traps are done in hardware, on every access.", result: "B, C, D" },
      { say: "Allocating a page table is done by the OS when the process is created.", result: "A is the OS" },
    ], answer: "B, C, D", check: "Hardware translates and traps; software allocates." },
    { type: "example", id: "s5-e10", level: "gate", title: "GATE CS 2023 (forenoon), Q42 · 2 marks · starting addresses of four 1 KB blocks", file: "gate2023_fn_q42.txt", given: `A 4 KB memory is built from four 1 KB blocks. Address lines IA4 and IA3 drive a decoder whose outputs select X1 to X4; the other ten lines go to every block's address port. The input addresses (IA11 to IA0, in decimal) at the starting location of X1 to X4?
A) 0, 1, 2, 3   B) 0, 1024, 2048, 3072   C) 0, 8, 16, 24   D) 0, 0, 0, 0`, find: "The four starting addresses.", steps: [
      { say: "X1 is selected when IA4 IA3 = 00, X2 = 01, X3 = 10, X4 = 11.", result: "IA3 has weight 8, IA4 weight 16" },
      { say: "All other lines are 0 at the start of a block: address = 8 × (decoder input).", result: "0, 8, 16, 24" },
    ], answer: "C", check: "The decoder lines are bits 3 and 4, not the top bits." },

    { type: "trap", wrong: "The number of page table entries depends on the physical address size.", tempting: "The physical memory is what pages are loaded into.", whyWrong: "A page table has one entry per page of the logical address space: 2^(logical bits − offset bits). The physical address length only sets the number of bits in each entry's frame number.", rule: "Entries from the logical address; bits per entry from the physical address.", ex: { text: "GATE 2025: 32-bit logical, 20-bit physical, 2 KB pages: 2²¹ entries, each with a 9-bit frame number." } },

    { type: "gate", text: "Real GATE questions solved in this chapter, 14 of them: 2026 AN Q54, Q55 · 2025 FN Q14 · 2025 AN Q58 · 2024 FN Q50 · 2024 AN Q28, Q47 · 2023 FN Q42, Q58 · 2022 FN Q38 · 2021 FN Q31 · 2021 AN Q62 · 2020 FN Q14 · 2019 FN Q42. Entries from the logical address, tables of one page each, words not bytes on a word-addressable memory." },
    { type: "recall", cards: [
      { q: "Best fit against worst fit?", a: "Best: the smallest hole that fits. Worst: the largest hole." },
      { q: "External against internal fragmentation?", a: "External: free memory in unusable pieces. Internal: wasted space inside an allocated block." },
      { q: "Physical address from a page translation?", a: "frame number × page size + offset." },
      { q: "Entries in a page table?", a: "2^(logical address bits − offset bits)." },
      { q: "TLB entry contents?", a: "Process id, page number, frame number, control bits." },
      { q: "TLB reach?", a: "Entries × page size." },
      { q: "Bits consumed by one level of a multi-level table?", a: "log₂ (page size ÷ entry size)." },
      { q: "Inverted page table?", a: "One entry per frame; needs a search." },
      { q: "What traps does the MMU raise?", a: "Page not present, and permission violations." },
      { q: "What does the OS do about page tables?", a: "Creates, fills and manages them." },
    ] },
    { type: "check", questions: [
      { id: "s5c1", kind: "NAT", marks: 1, q: "A 32-bit logical address and 4 KB pages: the number of page table entries is 2 to the power", answer: "20", solution: "32 − 12 = 20." },
      { id: "s5c2", kind: "NAT", marks: 2, q: "Holes 10, 5, 12, 8 KB; a process of 7 KB uses best fit. The size of the leftover hole in KB is", answer: "1", solution: "The smallest hole that fits 7 is 8: leftover 1." },
      { id: "s5c3", kind: "NAT", marks: 2, q: "Pages of 1 KB, 16-bit logical address; page 5 is in frame 9. The physical address of logical address 5300 is", answer: "9396", solution: "5300 = 5 × 1024 + 180; frame 9: 9 × 1024 + 180 = 9396." },
      { id: "s5c4", kind: "NAT", marks: 2, q: "A TLB has 64 entries and 8 KB pages. Its reach in KB is", answer: "512", solution: "64 × 8 KB = 512 KB." },
      { id: "s5c5", kind: "NAT", marks: 2, q: "A 48-bit virtual address, 4 KB pages, 8-byte entries, multi-level paging: the number of levels is", answer: "4", solution: "Page number 36 bits; 9 bits per level: 4 levels." },
      { id: "s5c6", kind: "MSQ", marks: 2, q: "Which are true?", options: ["Paging has no external fragmentation", "Paging wastes about half a page per process on average", "An inverted page table has an entry per page", "The MMU translates addresses"], answer: "A, B, D", solution: "An inverted table has one entry per frame." },
      { id: "s5c7", kind: "MCQ", marks: 1, q: "Larger pages generally give", options: ["Smaller page tables, more internal fragmentation", "Larger tables, less internal waste", "No change", "Smaller tables and less internal waste"], answer: "A", solution: "The trade-off of page size." },
      { id: "s5c8", kind: "NAT", marks: 2, q: "A word-addressable memory with 8-byte words and 4 KB pages; a TLB of 32 entries. The number of distinct addresses covered is", answer: "16384", solution: "A page holds 4096 ÷ 8 = 512 words; 32 × 512 = 16384." },
    ] },
    { type: "practice", links: [{ label: "Real GATE questions on memory management", sub: "Operating Systems", href: "/topics/operating-system" }, { label: "Virtual memory", sub: "the next chapter", href: "/study/virtual-memory" }] },
    { type: "links", prereq: ["What an OS does (S0)", "Cache memory (O4)"], usedIn: ["Virtual memory (S6)"], cross: ["Computer Organisation: main memory (O5)"] },
  ],
};
