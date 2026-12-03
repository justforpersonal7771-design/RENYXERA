# Operating Systems: v3 deep pass

Written 3 Dec 2026. Same format as `digital-logic.md`. Sources read for this pass: the Unacademy OS outline (headings only, not every page), the GFG OS outline, the Volume 3 table of contents (counts), and a keyword probe of our book (`content/study/CS/os-v2*.ts`, 262 KB, 9 chapters). I did not yet read the Silberschatz text against our chapters, so textbook depth items are marked pending.

## 1. What Unacademy explains well (to copy the teaching move)

- Scheduling is taught on one running table: arrival, burst, Gantt chart, then "Observations", then the convoy effect named from the Gantt, not defined in the abstract.
- Burst-time prediction is shown as a worked run ("SRTF with previous runs as 8, 7, 4, 16") rather than as a formula alone.
- Mutual exclusion is a ladder of attempts: lock variable, strict alternation, Peterson, mutex lock, disable interrupts, test-and-set, compare-and-swap, then priority inversion as the failure of the lock-based fixes. Each rung exists because the one before fails.
- Memory management goes from address space, linker and loader, address binding and swapping to contiguous allocation, then paging, then TLB and cache, then optimal page size, then multilevel, then segmentation, segmented paging and paged segmentation. Each topic ends with an EMAT or size-calculation question.
- An "IMPORTANT FORMULAE" box closes the memory chapter (multilevel paging with TLB, segmentation).
- The file chapter ends with the inode calculation worked end to end.

## 2. What Unacademy leaves thin (where our book must go deeper)

Not verified against the pages; from the outline only, so treat as "check while writing":
- Deadlock: the outline has Banker's with one worked table and a detection table, but no step-by-step safe-sequence trace with the Available vector shown at every step.
- Page replacement: FIFO and Belady are shown; a frame-by-frame trace for LRU, optimal and clock is not visible in the outline.
- Disk scheduling: SCAN and C-SCAN headings only.

## 3. Volume 3 PYQ map (318 questions, 29 topics)

| Our chapter | Volume topics | Count |
|---|---|---|
| Foundations (modes, syscalls, interrupts) | Interrupts 7, System Call 1, Os Protection 3, Io Handling 6, Runtime Environment 3 | 20 |
| Processes and threads | Process 4, Process And Threads 1, Fork System Call 6, Threads 8, Context Switch 3, Inter Process Communication 1 | 23 |
| Scheduling | Process Scheduling 44, Round Robin Scheduling 1 | 45 |
| Synchronisation | Process Synchronization 52, Semaphore 10, Precedence Graph 3 | 65 |
| Deadlock | Resource Allocation 27, Deadlock Prevention Avoidance Detection 4 | 31 |
| Memory management | Memory Management 9, Paging 1, Multilevel Paging 1, Translation Lookaside Buffer 1 | 12 |
| Virtual memory | Virtual Memory 39, Page Replacement 29, Least Recently Used 1, Demand Paging 1 | 70 |
| Files and disk | Disk 29, Disk Scheduling 14, File System 9 | 52 |

Total 318. Synchronisation (65), virtual memory with page replacement (70) and files and disk (52) are the heavy chapters; memory management proper is only 12, but its formulas feed the 39 virtual-memory questions.

## 4. Verified gaps in our book (corrected)

**Which files are the live book.** The app serves OS from `os-v2.ts` and `os-v2-s0` to `s8` only (`lib/study/chapters-server.ts` lines 18 to 61). The older files (`os-deep-a`, `os-deep-b`, `os-extra`, `os-depth`, `os-fs`, `os-memory`, `os-vm`, `os-sync`, `os-scheduling`, `os-processes*`, `os-deadlock*`, about 450 KB together) import only each other and no route loads them. My first probe covered the live files only; it was right about the live book but I had not said that the older files hold some of the missing topics.

**Probe method.** Count of lines containing the phrase, case-insensitive, in the live files and in the older files. A 0 means the phrase is absent; a variant spelling could hide a hit, so read before writing.

| Topic | Live book | Older files (not shipped) |
|---|---|---|
| DMA, polling | 0, 0 | 22, 12 |
| RAID, parity | 0, 0 | 31, 13 |
| Buddy and slab allocation | 0 | 26 |
| Clock (second-chance) page replacement | 2 | 38 |
| Copy-on-write | 2 | 10 |
| Spooling | 0 | 9 |
| Real-time scheduling | 0 | 5 |
| Multicore, Amdahl | 0 | 5 |
| Processor affinity, load balancing | 0 | 4 |
| Mounting | 0 | 9 |
| Journaling | 0 | 1 |
| Readers-writers | 2 | 43 |
| Memory-mapped files | 2 | 11 |
| Protection, access matrix | 0 | 1 |
| Kernel memory | 0 | 3 |

**Absent in both.** Lock variable, strict alternation, dispatch latency, priority inversion, HRRN, FAT, linker and loader, booting, optimal page size, frame allocation, hard and symbolic links, bakery, Dekker, memory barriers, liveness, thread pools, RPC, virtual file system, NFS, virtual machines, NUMA, memory compression, log-structured file systems.

**What this means.** Some of the missing topics (the first table) already have written material in the older files. That material was written to the earlier standard, so it must be re-read, checked and rewritten in the v3 style (T15) before it goes in. It is a head start, not a finished chapter.

**Present in the live book:** convoy, Belady, thrashing, working set, inode, Banker, Peterson, mutex, starvation, inverted page table, SSTF, TLB, valid and dirty bits, first/best/worst fit.

**Structural:** no frame sequences anywhere in the OS book.

## 5. v3 chapter list

Keep the nine existing chapters; deepen and extend as follows.

| Ch | Title | v3 change |
|---|---|---|
| 0 | Deadlock | Add a frame sequence for the Banker's algorithm (Available after each process finishes) and for detection on a resource-allocation graph. |
| 1 | Foundations | Add booting, OS types (batch, multiprogramming, multitasking, real-time hard and soft, distributed), DMA and I/O handling. |
| 2 | Processes and threads | Add a fork tree frame sequence (count processes after nested forks), the thread models many-to-one, one-to-one and many-to-many, and user versus kernel threads with a blocking example. |
| 3 | CPU scheduling | Add dispatch latency, HRRN, multilevel feedback queue, burst-time prediction worked on the 8, 7, 4, 16 run, aging, and a Gantt frame sequence for each algorithm on one shared table. |
| 4 | Synchronisation | Rebuild as the ladder: lock variable, strict alternation, Peterson, test-and-set, compare-and-swap, priority inversion, then semaphores, then the classical problems, monitors. Every rung says what breaks it. |
| 5 | Memory management | Add linker and loader, address binding, swapping, allocation policies and compaction, optimal page size derivation, segmented paging and paged segmentation, and an EMAT formulae box. |
| 6 | Virtual memory | Add frame-by-frame traces for FIFO, LRU, optimal and clock; frame allocation; the locality model behind thrashing. |
| 7 | File systems and disk | Add directory structures (single, two-level, tree, acyclic, general graph), hard and symbolic links, FAT, DMA, RAID, SCAN, C-SCAN and LOOK as head-movement frame sequences. |
| 8 | Practice | Replace by the GATE-level bank (section 7). |

## 6. Interlinked concepts that GATE joins

| Joined idea | Where it bites |
|---|---|
| Fork count × process-state counts | Process questions count processes created and ask for output of nested forks. |
| Context switch × scheduling | Quantum and switch cost together decide efficiency in round robin. |
| Mutex ladder × priority inversion | Why spinlocks fail on one CPU and why priority inheritance exists. |
| Semaphore trace × deadlock | A semaphore program that can deadlock is a resource-allocation question in disguise. |
| Banker's × safe sequence count | Questions ask how many safe sequences exist, not only whether one does. |
| Paging × TLB × cache × multilevel | One EMAT question can chain all four. |
| Page size × page-table size | The optimal page size derivation joins fragmentation and table overhead. |
| Page replacement × Belady | FIFO anomaly versus stack algorithms. |
| Disk access time × disk scheduling | Seek, rotation and transfer, then head order. |
| Inode × maximum file size | Direct plus single, double and triple indirect, with block size and pointer size. |

## 7. Exercise targets (standard 3.1)

- At least 60 PYQs worked in full, spread as in section 3, with Synchronisation, Virtual memory and Files and disk carrying the most.
- Fork output and process-count questions with a tree figure each.
- Scheduling: one question per algorithm with a Gantt, plus mixed preemptive and non-preemptive.
- Semaphore programs: predict the output, and "can it deadlock".
- EMAT chains with TLB, cache and multilevel paging.
- Page replacement traces for 3 and 4 frames, including a Belady case.
- Disk: head movement for SCAN, C-SCAN and LOOK, and a full access-time calculation.
- Inode and file-size calculations at three block sizes.
- Coverage appendix: every Volume 3 OS topic mapped to a question number.

## 8. Textbook comparison: Silberschatz, Galvin and Gagne, 10th edition

Read for this pass: the full table of contents (levels 1 to 3) and the section titles of the 15 chapters that matter to GATE. I did not read the section text against our chapters line by line; the match below is by section topic against the probe in section 4. Chapter 16 (Security), 18 (Virtual Machines), 19 (Networks and Distributed Systems), 20 (Linux) and 21 (Windows) are outside the GATE syllabus.

| Textbook chapter | Sections GATE can ask | In our live book | Action |
|---|---|---|---|
| 1 Introduction | OS operations, dual mode, interrupts, kernel data structures | Foundations chapter covers modes, calls, interrupts | Add computer-system organisation, DMA and the interrupt-driven I/O cycle (also asked in COA) |
| 2 OS structures | Services, system calls, linkers and loaders, structure (monolithic, layered, microkernel), booting | System calls yes; structure 3 line-matches; linker, loader and booting absent | Add 2.5 and 2.9 |
| 3 Processes | States, PCB, scheduling queues, fork, IPC (shared memory, message passing, pipes) | Mostly yes | Add fork-tree frame sequence; zombie and orphan with a trace |
| 4 Threads | Models, libraries, implicit threading, threading issues (fork, cancellation, signals) | Models yes; thread pools and cancellation absent | Add 4.2, 4.5 and 4.6 |
| 5 CPU scheduling | FCFS, SJF, RR, priority, MLFQ, multiprocessor scheduling, real-time (rate monotonic, EDF) | FCFS, SJF, RR, priority yes; real-time, HRRN, affinity absent | Add 5.5 and 5.6 and a model-evaluation note |
| 6 Synchronisation tools | Critical section, Peterson, hardware support, mutex, semaphores, monitors, liveness | Peterson, mutex, semaphores yes; liveness, memory barriers, compare-and-swap detail thin | Rebuild as the ladder (section 5) |
| 7 Synchronisation examples | Bounded buffer, readers-writers, dining philosophers | Present | Add the full semaphore solutions with a frame trace each |
| 8 Deadlocks | Characterisation, prevention, avoidance (Banker), detection, recovery | Yes | Add frame sequences |
| 9 Main memory | Contiguous allocation, paging, page-table structures, swapping | Yes | Add linker/loader links, optimal page size, compaction |
| 10 Virtual memory | Demand paging, copy-on-write, replacement, frame allocation, thrashing, kernel memory | Replacement, thrashing yes; frame allocation, kernel memory, compression absent | Add 10.5, 10.8 |
| 11 Mass storage | HDD scheduling, error detection, RAID | HDD scheduling yes; RAID absent | Add 11.4 and 11.8 |
| 12 I/O systems | I/O hardware, polling, interrupts, DMA, kernel I/O subsystem (buffering, caching, spooling) | Absent | Add the chapter section |
| 13 File-system interface | Access methods, directory structures, protection, memory-mapped files | Directories partly | Add the five directory structures, links, protection |
| 14 File-system implementation | Allocation methods, free-space management, journaling | Allocation, free space, inode yes | Add directory implementation, journaling, FAT |
| 15 File-system internals | Mounting, VFS, consistency | Absent | Short section only; low GATE weight |

**Priority.** (1) Topics GATE has asked: I/O and interrupts (Volume 3 has 13), protection (3), threads (8), page replacement variants, directory and inode questions. (2) Topics the textbook teaches and GATE asks rarely: RAID, buddy and slab, real-time scheduling, journaling, VFS. Give them a short, clear section each. (3) Skip: NFS, Linux and Windows case studies, security, virtual machines.

## 9. The Volume 3 question index

All 318 OS questions are listed by topic in `operating-systems-pyq-index.md`, with year, question number, a numerical-answer mark, and keyword shape counts for the six biggest topics. Facts from the extraction:
- 318 questions across 29 topics, 1987 to 2023.
- 39 are numerical-answer questions.
- The volume tags marks on only 39 questions (17 one-mark, 22 two-mark), so the one-mark versus two-mark split cannot be taken from it.
- Difficulty tags: 205 normal, 46 easy, 67 untagged; none hard.
- Keyword shape: in Process Synchronization of 52, 29 mention semaphores and 22 locks, test-and-set or Peterson. In Process Scheduling of 44, 19 are waiting-time or average calculations and 13 mention round robin. In Virtual Memory of 39, 22 are page-table size or bit-count questions. In Resource Allocation of 27, 25 are deadlock or safe-state questions.
- Equations in the volume's text are lost in extraction, so the working file has the stems without their symbols. Worked solutions must come from the source images or the repo's `data/Aggregated_Output.json`, not from this extraction.

## 10. Sources and pending checks

- Unacademy OS outline, 258 pages (headings; pages read: race condition, convoy effect, Peterson).
- GFG OS short notes outline.
- Silberschatz, Galvin and Gagne, 10th edition: table of contents compared (section 8). Section text not yet read line by line.
- Volume 3 OS questions: extracted and indexed (section 9). Not yet solved.
- Pending: read the textbook sections for the "Add" items while writing each chapter.
