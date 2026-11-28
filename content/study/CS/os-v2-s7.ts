import type { Topic } from "@/lib/study/schema";

/**
 * Operating Systems chapter S7 "File systems and disk" (29 Nov 2026). Files, metadata and directories (the linear list), allocation methods (contiguous, linked, indexed, the Unix inode), free-space
 * management (bitmap and linked list), the disk (geometry, capacity, access time) and disk-head scheduling (FCFS, SSTF, SCAN, LOOK). Real GATE questions (texts from public/data/questions.json), each
 * re-solved here, 11 in all: 2026 FN Q59 (77.3), 2026 AN Q53 (16417), 2025 FN Q51 (65468), 2024 FN Q39 (4096), 2024 AN Q61 (30.06), 2022 FN Q63 (153), 2021 FN Q34 (A, C), 2020 FN Q40 (B),
 * 2019 FN Q63 (4.0), 2018 FN Q63 (85), 2017 AN Q21 (D).
 * Programs compiled and run with gcc: the disk and file-system arithmetic of the paper, and a shortest-seek-time-first scheduler.
 */
export const chapterS7: Topic = {
  id: "cs.os.v2.fs7",
  title: "File systems and disk",
  no: "S7",
  book: [
    { t: "p", text: "Memory vanishes when the power goes off. The **file system** is the part of the OS that keeps information permanently, on a disk, in named units called **files** organised into **directories**. It also has to decide where on the disk each file's blocks go, how to find them again, and which blocks are free. The disk itself, a mechanical device, sets the time cost of everything the file system does." },
    { t: "p", text: "Eleven real GATE questions, 20 marks, come from this chapter. Most are numerical: the capacity of a disk, the time to read a file, the maximum size of a file, the number of blocks needed to track the free space, the movement of the head. They all rest on a few formulas, and the chapter ends with the head-scheduling algorithms." },
    { t: "p", text: "By the end of this chapter you will be able to:" },
    { t: "ul", items: ["describe files, metadata and directories, and say which directory operations need a full scan;", "compare contiguous, linked and indexed allocation, and compute the maximum file size of an inode;", "compute internal fragmentation of a linked file;", "compute the space needed to track free blocks with a bitmap or a linked list;", "compute the capacity and the access time of a disk;", "run SSTF, SCAN and LOOK on a request queue and count the head movement."] },

    { t: "h2", text: "Files and directories" },
    { t: "p", text: "A **file** is a named collection of related bytes. Besides its data it has **metadata**: its size, owner, permissions, times, and, above all, **where its blocks are on the disk**. The OS keeps the metadata in a **file control block** (in Unix, an **inode**). Programs use a file through a few operations: **create**, **open** (find it and load its control block), **read**, **write**, **seek**, **close**, **delete**, **rename**." },
    { t: "p", text: "A **directory** is a file that maps names to file control blocks. The simplest implementation is a **linear list** of entries (name plus metadata or a pointer to it). Searching a list takes time proportional to its length, and the question is always: which operations must look at **every** entry?" },
    { t: "p", text: "**Creating** a file needs a full scan, to check that the name does not already exist (names in a directory are unique). **Renaming** also needs a full scan, to check that the new name is not taken, and to find the old one. **Deleting** and **opening** need to find the file, which can stop as soon as the entry is found, so they do not necessarily scan the whole list. GATE 2021 asks which operations **necessarily** require a full scan: **creation (A) and renaming (C)**." },
    { t: "ex", id: "s7-e1" },

    { t: "h2", text: "Allocation methods" },
    { t: "p", text: "A file is stored in **blocks** (the unit of disk transfer). The allocation method says which blocks belong to which file." },
    { t: "p", text: "**Contiguous allocation** puts the blocks of a file one after another. Access is fast (one seek, sequential reads) and direct access is simple. But files cannot grow without space after them, and free space breaks into holes: **external fragmentation**. **Linked allocation** chains the blocks: each block holds a **pointer** to the next. There is no external fragmentation and files grow freely, but access is **sequential only** (to reach block k you read k blocks), the pointers cost space, and one lost pointer loses the rest of the file. **Indexed allocation** keeps all the pointers of a file in an **index block**: direct access, no external fragmentation, at the cost of the index block." },
    { t: "p", text: "Which schemes can be used if **no external fragmentation** is allowed? Not contiguous. **Linked and indexed** can: **II and III, option D** (GATE 2017)." },
    { t: "ex", id: "s7-e2" },
    { t: "table", head: ["Method", "Direct access", "External fragmentation", "Weakness"], rows: [
      ["Contiguous", "yes", "yes", "files cannot grow; holes"], ["Linked", "no (sequential)", "no", "slow access; pointers cost space; fragile"], ["Indexed", "yes", "no", "index block overhead; large files need several levels"],
    ], caption: "The three allocation methods." },
    { t: "p", text: "**Linked allocation and internal fragmentation.** GATE 2025: a disk of 512 MB with blocks of 64 KB, a file of 1 MB stored by linked allocation, and each block reserving 4 bytes for the pointer. A block holds 65 536 − 4 = 65 532 bytes of data. The file needs ⌈1 048 576 ÷ 65 532⌉ = 17 blocks (16 blocks hold 1 048 512 bytes, leaving 64 bytes for the 17th). The last block uses 64 of its 65 532 data bytes: the wasted space is **65 468 bytes**." },
    { t: "ex", id: "s7-e3" },
    { t: "p", text: "**Inserting a block in the middle.** GATE 2022 compares contiguous and linked allocation for inserting a new block between the 50th and 51st block of a 100-block file, when there is free space at the end of the file and the file control block is in memory. In **contiguous** allocation blocks 51 to 100 must each move one place: a read and a write for each of the 50 blocks, 100 accesses, plus 1 to write the new block: **101**. In **linked** allocation the 50 blocks before the insertion point must be read to follow the chain (50 reads), then the new block is written (1) and the 50th block's pointer is updated (1 write): **52**. The sum is **153**." },
    { t: "ex", id: "s7-e4" },

    { t: "h2", text: "The Unix inode" },
    { t: "p", text: "A Unix **inode** holds the metadata and a fixed number of block pointers: some **direct** pointers to data blocks, a **single indirect** pointer to a block full of pointers to data blocks, a **double indirect** pointer to a block of pointers to blocks of pointers, and sometimes a triple. Small files (the most common) need no extra blocks, and the structure still reaches very large files." },
    { t: "p", text: "With a block of B bytes and an address of A bytes, an indirect block holds **B ÷ A** pointers. GATE 2019: 12 direct pointers, one single indirect and one double indirect, 4 KB blocks and 4-byte addresses. An indirect block holds 4096 ÷ 4 = 1024 pointers. The file can have 12 + 1024 + 1024² = 1 049 612 data blocks, which is 1 049 612 × 4 KB = 4 198 448 KB, about **4.0 GB**." },
    { t: "fig", id: "s7-f1" },
    { t: "ex", id: "s7-e5" },

    { t: "h2", text: "Free-space management" },
    { t: "p", text: "The file system must know which blocks are free. A **bitmap** (bit vector) uses one bit per block: 1 for free, 0 for used. It is compact and finds a run of free blocks easily. A **linked list** of free blocks chains the free blocks together, each holding the numbers of other free blocks and a pointer to the next such block. It uses the free blocks themselves, so it costs no extra space when the disk is full." },
    { t: "p", text: "GATE 2026: a 16 GB disk, 2 KB blocks, 32-bit block numbers, and a 4-byte next-pointer in each list block. The disk has 2³⁴ ÷ 2¹¹ = 2²³ blocks, so 2²³ block numbers must be recorded. A list block of 2048 bytes holds (2048 − 4) ÷ 4 = **511** block numbers after its pointer. The number of blocks needed is ⌈2²³ ÷ 511⌉ = ⌈16 416.06⌉ = **16 417**. (A bitmap for the same disk would use 2²³ bits = 1 MB = 512 blocks.)" },
    { t: "ex", id: "s7-e6" },

    { t: "h2", text: "The disk and its access time" },
    { t: "p", text: "A hard disk has **platters**, each with two **surfaces**; each surface has a **head**. A surface is divided into **tracks** (concentric circles), each track into **sectors**. The tracks at the same distance on all surfaces form a **cylinder**, which can be read without moving the arm. The **capacity** is surfaces × tracks per surface × sectors per track × bytes per sector, and the number of **cylinders** equals the number of tracks per surface." },
    { t: "p", text: "GATE 2024: a 512 GB disk with 32 surfaces, 4096 sectors per track and 1024-byte sectors. A track holds 4096 × 1 KB = 4 MB; a cylinder is 32 tracks = 128 MB; so the number of cylinders is 512 GB ÷ 128 MB = **4096**." },
    { t: "p", text: "The time to read a sector is **seek + rotational latency + transfer**. Seek: moving the arm to the track. Rotational latency: waiting for the sector, on average **half a rotation**. Transfer: one rotation divided by the sectors per track. GATE 2024 AN: 6000 rpm (one rotation = 10 ms), average seek 5 ms, 500 sectors per track, a file in 3000 sectors placed at random. Each sector costs 5 (seek) + 5 (half a rotation) + 10 ÷ 500 = 0.02 (transfer) = 10.02 ms; for 3000 sectors the total is 30 060 ms = **30.06 s**." },
    { t: "p", text: "GATE 2026 FN: 15 000 rpm (a rotation takes 4 ms, so the average latency is 2 ms), 1 ms to move to an adjacent track, 400 sectors of 1 KB per track, and 10 random sectors in each of the tracks 5, 12 and 7, visited in that order, starting from track 0. The head moves 5 + 7 + 5 = 17 tracks, so **17 ms** of seeks. Each sector costs 2 + 4 ÷ 400 = 2.01 ms, so 30 sectors cost 60.3 ms. The total is 17 + 60.3 = **77.3 ms**." },
    { t: "ex", id: "s7-e7" },
    { t: "ex", id: "s7-e8" },
    { t: "code", text: `#include <stdio.h>

int main(void) {
    double g26 = 17 + 3 * 10 * (2.0 + 4.0 / 400);          /* GATE 2026 FN Q59: seeks 17 ms, 30 sectors at 2.01 ms */
    long long blocks = (1LL << 34) / (1LL << 11);                  /* GATE 2026 AN Q53: 16 GB in 2 KB blocks */
    long long per = (2048 - 4) / 4;                              /* block numbers in one list block */
    long long list = (blocks + per - 1) / per;
    long data = 65536 - 4;                                  /* GATE 2025 FN Q51: data bytes in a 64 KB linked block */
    long nblk = (1048576 + data - 1) / data;
    long wasted = nblk * data - 1048576;
    long long cyl = (512LL << 30) / (32LL * 4096 * 1024);          /* GATE 2024 FN Q39 */
    double t = 3000 * (5 + 5 + 10.0 / 500) / 1000;          /* GATE 2024 AN Q61: seconds */
    double gb = (12 + 1024.0 + 1024.0 * 1024) * 4096 / (1 << 30);   /* GATE 2019 FN Q63 */
    printf("%.1f %lld %ld %lld %.2f %.1f\\n", g26, list, wasted, cyl, t, gb);
    return 0;
}`, out: "77.3 16417 65468 4096 30.06 4.0", file: "disk_arithmetic.c" },

    { t: "h2", text: "Disk-head scheduling" },
    { t: "p", text: "The seek is the slowest part of a disk access, so the order in which pending requests are served matters. The scheduler looks at the **cylinder numbers** of the requests and the current head position. **FCFS** serves them in arrival order: fair, with long swings. **SSTF** (shortest seek time first) serves the request **nearest** the head: less movement, but far requests can **starve**. **SCAN** (the elevator) sweeps in one direction serving everything on the way, goes to the end of the disk, and reverses. **LOOK** is SCAN that reverses at the **last request** instead of the disk's end. **C-SCAN** and **C-LOOK** serve in one direction only and jump back to the start, which gives a more uniform wait." },
    { t: "p", text: "SSTF, step by step. GATE 2020: requests P 155, Q 85, R 110, S 30, T 115, with the head at 100. The nearest is R at 110 (distance 10); from 110, T at 115 (5); from 115, Q at 85 (30) is nearer than P at 155 (40); from 85, S at 30 (55) is nearer than P (70); last P. The order is **R, T, Q, S, P**. So T is served before P (true), Q is served **after** T and before S, so 'Q is served after S but before T' is **false (B)**; the head reverses between Q and P, at S (true); R is before P (true)." },
    { t: "fig", id: "s7-f2" },
    { t: "ex", id: "s7-e9" },
    { t: "p", text: "GATE 2018 adds a **cost of movement**: a disk with 200 cylinders, the head at cylinder 80 moving up, requests on cylinders 72, 134, 20, 86, 116 and 16, and SSTF. The order is 86 (distance 6), 72 (14, a reversal), 116 (44, a reversal), 134 (18), 20 (114, a reversal), 16 (4). The total movement is 6 + 14 + 44 + 18 + 114 + 4 = 200 cylinders, which dissipates 200 ÷ 100 × 20 = 40 mW; there are three reversals, 3 × 15 = 45 mW. The total is **85 mW**." },
    { t: "ex", id: "s7-e10" },
    { t: "code", text: `#include <stdio.h>
#include <stdlib.h>

/* shortest seek time first; dir is the initial direction (+1 up, -1 down, 0 none) */
static void sstf(int head, int dir, const int *c, const char *names, int n, char *order, int *moved, int *rev) {
    int done[16] = {0};
    *moved = 0; *rev = 0;
    for (int k = 0; k < n; k++) {
        int best = -1;
        for (int i = 0; i < n; i++)
            if (!done[i] && (best < 0 || abs(c[i] - head) < abs(c[best] - head))) best = i;
        int d = c[best] > head ? 1 : -1;
        if (dir != 0 && d != dir) (*rev)++;
        dir = d;
        *moved += abs(c[best] - head); head = c[best]; done[best] = 1; order[k] = names[best];
    }
    order[n] = 0;
}

int main(void) {
    char order[16]; int moved, rev;
    int g20[5] = {155, 85, 110, 30, 115};
    sstf(100, 0, g20, "PQRST", 5, order, &moved, &rev);          /* GATE 2020 FN Q40 */
    printf("%s ", order);
    int g18[6] = {72, 134, 20, 86, 116, 16};
    sstf(80, 1, g18, "abcdef", 6, order, &moved, &rev);          /* GATE 2018 FN Q63: head at 80, moving up */
    printf("%d\\n", moved / 100 * 20 + rev * 15);                 /* power in milliwatts */
    return 0;
}`, out: "RTQSP 85", file: "sstf.c" },
    { t: "trap", i: 0 },

    { t: "h2", text: "Chapter summary" },
    { t: "ul", items: ["Directory as a linear list: creation and renaming need a full scan (unique names); deletion and opening stop when found.", "Contiguous: fast, fragmentation. Linked: sequential only, pointers cost space. Indexed: direct access, no external fragmentation.", "No external fragmentation allowed: linked and indexed.", "Linked file: data per block = block − pointer; wasted = last block's unused data bytes.", "Inode: direct + single + double indirect; a pointer block holds block ÷ address entries; maximum file size is the sum of blocks times the block size.", "Free list: block numbers per list block = (block − pointer) ÷ number size; bitmap: one bit per block.", "Disk: capacity = surfaces × tracks × sectors × bytes; access = seek + half a rotation + transfer.", "SSTF: nearest first (may starve). SCAN/LOOK: elevator. Count movement and reversals from the order."] },
    { t: "gate" },
  ],
  blocks: [
    { type: "figure", id: "s7-f1", caption: "The reach of the inode of GATE 2019 FN Q63. The double-indirect pointer reaches a million blocks by itself; the total is about 4.0 GB.", alt: "A table of the pointer kinds of the inode with the number of data blocks each reaches.", fig: { kind: "trace", title: "4 KB blocks, 4-byte addresses: 1024 pointers per indirect block", cols: ["pointer kind", "data blocks reached"], rows: [
      { cells: ["12 direct", 12] }, { cells: ["1 single indirect", 1024] }, { cells: ["1 double indirect", "1024 × 1024 = 1 048 576"] }, { cells: ["total", "1 049 612 blocks ≈ 4.0 GB"], tone: "ok" },
    ] } },
    { type: "figure", id: "s7-f2", caption: "SSTF on the requests of GATE 2020 FN Q40 with the head at 100. Each step goes to the nearest pending cylinder; the head turns round twice.", alt: "A table of the steps of shortest seek time first with the head position and the distance moved.", fig: { kind: "trace", title: "P 155, Q 85, R 110, S 30, T 115", cols: ["step", "serves", "cylinder", "moved"], rows: [
      { cells: [1, "R", 110, 10] }, { cells: [2, "T", 115, 5] }, { cells: [3, "Q", 85, 30], tone: "bad" }, { cells: [4, "S", 30, 55] }, { cells: [5, "P", 155, 125], tone: "bad" },
    ] } },
    { type: "example", id: "s7-e1", level: "gate", title: "GATE CS 2021 (forenoon), Q34 · 1 mark · MSQ: operations that need a full scan of a linear directory", file: "gate2021_fn_q34.txt", given: `A directory is a linear list of nodes (file name and metadata). Which operations on directory foo necessarily require a full scan for successful completion?
A) creation of a new file   B) deletion of an existing file   C) renaming of an existing file   D) opening of an existing file`, find: "The operations that need the whole list.", steps: [
      { say: "Creation must check that the name is not already there.", result: "A full scan" },
      { say: "Renaming must find the old entry and check that the new name is unused.", result: "C full scan" },
      { say: "Deleting and opening stop when the entry is found.", result: "B, D not necessarily" },
    ], answer: "A, C", check: "Unique names force a scan in the operations that introduce a name." },
    { type: "example", id: "s7-e2", level: "gate", title: "GATE CS 2017 (afternoon), Q21 · 1 mark · allocation without external fragmentation", file: "gate2017_an_q21.txt", given: `Which allocation scheme(s) can be used if no external fragmentation is allowed? I. contiguous  II. linked  III. indexed
A) I and III only   B) II only   C) III only   D) II and III only`, find: "The schemes.", steps: [
      { say: "Contiguous allocation needs a run of free blocks and leaves holes.", result: "I no" },
      { say: "Linked and indexed place blocks anywhere.", result: "II, III yes" },
    ], answer: "D", check: "External fragmentation comes from the need for contiguous space." },
    { type: "example", id: "s7-e3", level: "gate", title: "GATE CS 2025 (forenoon), Q51 · 2 marks · internal fragmentation of a linked file", file: "gate2025_fn_q51.txt", given: `A 512 MB disk with 64 KB blocks; linked allocation reserves 4 bytes in each block for the pointer. A file of 1 MB is stored. The space in bytes wasted by internal fragmentation?`, find: "The wasted bytes.", steps: [
      { say: "Data per block = 65 536 − 4 = 65 532.", result: "65 532" },
      { say: "Blocks = ⌈1 048 576 ÷ 65 532⌉; 16 blocks hold 1 048 512.", result: "17 blocks, 64 bytes in the last" },
      { say: "Unused data bytes in the last block: 65 532 − 64.", result: "65 468" },
    ], answer: "65468", check: "The program in this chapter prints 65468." },
    { type: "example", id: "s7-e4", level: "gate", title: "GATE CS 2022 (forenoon), Q63 · 2 marks · inserting a block in the middle of a file", file: "gate2022_fn_q63.txt", given: `File systems A (contiguous) and B (linked) each hold a file of 100 blocks. A new block is inserted between the 50th and 51st; the data is in memory; free blocks exist at the end; file control blocks are in memory. n_A and n_B are the disk accesses. n_A + n_B?`, find: "The sum.", steps: [
      { say: "A: shift blocks 51 to 100 down: 50 reads and 50 writes, then write the new block.", result: "101" },
      { say: "B: read blocks 1 to 50 to follow the chain, write the new block, update block 50's pointer.", result: "52" },
    ], answer: "153", check: "Contiguous pays for moving data; linked pays for finding the place." },
    { type: "example", id: "s7-e5", level: "gate", title: "GATE CS 2019 (forenoon), Q63 · 2 marks · the largest file of an inode", file: "gate2019_fn_q63.txt", given: `An inode has 12 direct, one single-indirect and one double-indirect pointer. Blocks are 4 KB and addresses 32 bits. The maximum file size in GB (one decimal)?`, find: "The size.", steps: [
      { say: "An indirect block holds 4096 ÷ 4 = 1024 pointers.", result: "1024" },
      { say: "Blocks: 12 + 1024 + 1024².", result: "1 049 612" },
      { say: "× 4 KB = 4 198 448 KB.", result: "4.0 GB" },
    ], answer: "4.0", check: "The program prints 4.0." },
    { type: "example", id: "s7-e6", level: "gate", title: "GATE CS 2026 (afternoon), Q53 · 2 marks · blocks to hold the free-list numbers", file: "gate2026_an_q53.txt", given: `A 16 GB disk, 2 KB blocks, 32-bit block numbers, a 4-byte next-pointer in each list block. The number of blocks needed to hold the free disk block numbers?`, find: "The number of list blocks.", steps: [
      { say: "Blocks on the disk: 2³⁴ ÷ 2¹¹.", result: "2²³ = 8 388 608" },
      { say: "Numbers per list block: (2048 − 4) ÷ 4.", result: "511" },
      { say: "⌈8 388 608 ÷ 511⌉.", result: "16 417" },
    ], answer: "16417", check: "The program prints 16417." },
    { type: "example", id: "s7-e7", level: "gate", title: "GATE CS 2024 (forenoon), Q39 · 2 marks · the number of cylinders", file: "gate2024_fn_q39.txt", given: `A 512 GB disk with 32 surfaces, 4096 sectors per track and 1024 bytes per sector. The number of cylinders?`, find: "The cylinders.", steps: [
      { say: "Track = 4096 × 1 KB = 4 MB; cylinder = 32 tracks.", result: "128 MB" },
      { say: "512 GB ÷ 128 MB.", result: "4096" },
    ], answer: "4096", check: "Cylinders = tracks per surface." },
    { type: "example", id: "s7-e8", level: "gate", title: "GATE CS 2024 (afternoon), Q61 and 2026 (forenoon), Q59 · 2 marks each · disk access times", file: "gate2024_an_q61.txt", given: `2024: 6000 rpm, average seek 5 ms, 500 sectors per track; a file of 3000 randomly placed sectors: the total time in seconds? 2026: 15 000 rpm, 1 ms per track moved, 400 sectors of 1 KB per track; 10 random sectors in each of tracks 5, 12 and 7, in that order, from track 0: the total time in ms?`, find: "The two times.", steps: [
      { say: "2024: per sector 5 + 5 + 0.02 = 10.02 ms; × 3000.", result: "30.06 s" },
      { say: "2026: seeks (5 + 7 + 5) = 17 ms; 30 sectors × (2 + 0.01) = 60.3 ms.", result: "77.3 ms" },
    ], answer: "30.06; 77.3", check: "The program prints 30.06 and 77.3." },
    { type: "example", id: "s7-e9", level: "gate", title: "GATE CS 2020 (forenoon), Q40 · 2 marks · SSTF: which statement is false", file: "gate2020_fn_q40.txt", given: `Requests (P, 155), (Q, 85), (R, 110), (S, 30), (T, 115); the head at 100; SSTF. Which is FALSE?
A) T is serviced before P   B) Q is serviced after S but before T   C) the head reverses its direction between servicing Q and P   D) R is serviced before P`, find: "The false statement.", steps: [
      { say: "SSTF order: R (10), T (5), Q (30), S (55), P (125).", result: "R, T, Q, S, P" },
      { say: "Q is after T and before S, so B is false.", result: "B" },
    ], answer: "B", check: "The program prints RTQSP." },
    { type: "example", id: "s7-e10", level: "gate", title: "GATE CS 2018 (forenoon), Q63 · 2 marks · power of SSTF head movement", file: "gate2018_fn_q63.txt", given: `200 cylinders; the head at cylinder 80 moving up; requests on cylinders 72, 134, 20, 86, 116, 16; SSTF. 100 cylinders of movement dissipate 20 mW; one reversal 15 mW. The total power in mW?`, find: "The power.", steps: [
      { say: "Order 86, 72, 116, 134, 20, 16: movement 6 + 14 + 44 + 18 + 114 + 4 = 200 cylinders.", result: "40 mW" },
      { say: "Reversals at 86 → 72, 72 → 116 and 134 → 20.", result: "3 × 15 = 45 mW" },
    ], answer: "85", check: "The program prints 85." },

    { type: "trap", wrong: "Rotational latency is a full rotation.", tempting: "The sector can be anywhere on the track.", whyWrong: "On average the sector is half a turn away, so the average rotational latency is half a rotation. The transfer time is a different quantity: one rotation divided by the sectors per track. The access time adds seek, half a rotation and the transfer.", rule: "Latency = ½ rotation (average); transfer = rotation ÷ sectors per track.", ex: { text: "6000 rpm: rotation 10 ms, latency 5 ms, transfer of one of 500 sectors 0.02 ms." } },

    { type: "gate", text: "Real GATE questions solved in this chapter, 11 of them: 2026 FN Q59 · 2026 AN Q53 · 2025 FN Q51 · 2024 FN Q39 · 2024 AN Q61 · 2022 FN Q63 · 2021 FN Q34 · 2020 FN Q40 · 2019 FN Q63 · 2018 FN Q63 · 2017 AN Q21. Keep the three parts of the disk time apart; write the SSTF order before counting." },
    { type: "recall", cards: [
      { q: "Which directory operations need a full scan in a linear list?", a: "Creation and renaming (names must stay unique)." },
      { q: "Which allocation has no external fragmentation?", a: "Linked and indexed." },
      { q: "Weakness of linked allocation?", a: "Sequential access only; pointers cost space." },
      { q: "Pointers in an indirect block?", a: "Block size ÷ address size." },
      { q: "Maximum file size of an inode?", a: "(direct + single + double …) blocks × block size." },
      { q: "Disk capacity?", a: "Surfaces × tracks × sectors × bytes per sector." },
      { q: "Average rotational latency?", a: "Half a rotation." },
      { q: "Disk access time?", a: "Seek + half a rotation + transfer." },
      { q: "What can starve under SSTF?", a: "Requests far from the head." },
      { q: "LOOK against SCAN?", a: "LOOK reverses at the last request, SCAN at the disk's end." },
    ] },
    { type: "check", questions: [
      { id: "s7c1", kind: "NAT", marks: 1, q: "An inode has 10 direct pointers and one single indirect pointer; blocks are 1 KB and addresses 4 bytes. The maximum file size in KB is", answer: "266", solution: "10 + 256 = 266 blocks of 1 KB." },
      { id: "s7c2", kind: "NAT", marks: 2, q: "A disk spins at 7200 rpm with 120 sectors per track. The transfer time of one sector in ms (two decimals) is", answer: "0.07", solution: "Rotation 8.33 ms ÷ 120 = 0.069 ≈ 0.07." },
      { id: "s7c3", kind: "MCQ", marks: 1, q: "Which allocation method gives direct access with no external fragmentation?", options: ["Contiguous", "Linked", "Indexed", "None"], answer: "C", solution: "The index block gives direct access." },
      { id: "s7c4", kind: "NAT", marks: 2, q: "SSTF, head at 50 moving up, requests 10, 45, 60, 90. The total head movement in cylinders is", answer: "130", solution: "50→45 (5), 45→60 (15), 60→90 (30), 90→10 (80): 5 + 15 + 30 + 80 = 130." },
      { id: "s7c5", kind: "MSQ", marks: 2, q: "Which are true of linked allocation?", options: ["No external fragmentation", "Direct access to block k is fast", "Pointers use part of each block", "A lost pointer loses the rest of the file"], answer: "A, C, D", solution: "Reaching block k needs k reads." },
      { id: "s7c6", kind: "NAT", marks: 2, q: "A free list: 1 TB disk, 4 KB blocks, 4-byte block numbers, 4-byte next pointer. The number of list blocks is", answer: "262401", solution: "2²⁸ = 268 435 456 blocks; a list block holds (4096 − 4) ÷ 4 = 1023 numbers; 268 435 456 ÷ 1023 = 262 400.25, rounded up: 262 401." },
      { id: "s7c7", kind: "MCQ", marks: 1, q: "The scheduling algorithm that serves the nearest request first is", options: ["FCFS", "SSTF", "SCAN", "C-LOOK"], answer: "B", solution: "Shortest seek time first." },
      { id: "s7c8", kind: "NAT", marks: 2, q: "A disk has 16 surfaces, 2000 tracks per surface, 100 sectors per track, 512 bytes per sector. Its capacity in MB (decimal 10⁶) is", answer: "1638.4", solution: "16 × 2000 × 100 × 512 = 1 638 400 000 bytes = 1638.4 MB." },
    ] },
    { type: "practice", links: [{ label: "Real GATE questions on file systems and disk", sub: "Operating Systems", href: "/topics/operating-system" }, { label: "Previous-year patterns", sub: "the last chapter", href: "/study/files" }] },
    { type: "links", prereq: ["Memory management (S5)", "Main memory and disks (O5)"], usedIn: ["Previous-year patterns (S8)"], cross: ["Databases: file organisation and indexing"] },
  ],
};
