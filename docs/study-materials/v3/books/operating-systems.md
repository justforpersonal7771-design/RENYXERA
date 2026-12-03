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

## 4. Verified gaps in our book

Keyword probe of `os-v2*.ts` (case-insensitive substrings; a 0 means the phrase is absent, a variant spelling could still hide a hit, so confirm by reading before writing):

- Zero hits: lock variable, strict alternation, dispatch latency, priority inversion, HRRN / response ratio, DMA, FAT, spooling, RAID, rate monotonic / EDF, linker / loader, booting, real-time systems, optimal page size, frame allocation (equal and proportional), hard and symbolic links, bakery algorithm, Dekker.
- One hit each, so probably a passing mention: compare-and-swap, C-SCAN, segmented paging, multilevel feedback queue.
- Present: convoy, Belady, thrashing, working set, inode, Banker, Peterson, Mutex, starvation, copy-on-write, zombie / orphan, inverted page table.
- Structural: the book has no frame sequences at all (0 across all ten OS files), so no figure-per-step for any trace.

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

## 8. Sources and pending checks

- Unacademy OS outline, 258 pages (headings only read).
- GFG OS short notes: outline shows threads, process states, schedulers, dispatcher, scheduling algorithms including HRRN and multilevel queue, synchronisation, deadlock, memory, virtual memory, file systems, disk scheduling.
- Silberschatz, Galvin and Gagne, 10th edition: text-readable, not yet compared chapter by chapter. Pending.
- Not yet extracted: the individual Volume 3 OS questions (only counts used here).
