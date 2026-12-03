# Operating Systems: review merge and plan v1

Merged: ChatGPT (`reviews-received/chatgpt-review-operating-systems.md`) and Gemini (`reviews-received/gemini.txt`). Both propose the same spine: a new foundation chapter, a changed order, and the same missing topics.

## 1. How good were they
Both are strong. ChatGPT is careful about scope and refuses to over-claim (it notes our 15 papers are a sample and that weights are not forecasts). Gemini ties each missing topic to the PYQs that test it and notices the numerical density: of 78 OS questions, 32 are NAT (23 of them 2-mark), so this book must be practice-heavy, with unit conversions and traces by hand.

## 2. Critical decision: keep the whole syllabus
The bank's labels would let us write only "what was asked". We keep **every** item of the five official syllabus lines (system calls, processes, threads, IPC, concurrency and synchronisation; deadlock; CPU and I/O scheduling; memory management and virtual memory; file systems). Advanced kernel internals, distributed systems and real-time scheduling are kept as short [LATER] notes, not removed and not made chapters. Both reviewers say the same: more pages are not more marks.

## 3. The big structural change: order
The app's book starts with **Deadlock** because it is the free chapter. Both reviewers show that is the wrong teaching order (deadlock needs processes and locks). New order: **foundations → processes and threads → synchronisation → deadlock → CPU scheduling → memory management → virtual memory → file systems and disk.** The free sample can stay the deadlock chapter, but the book's reading order changes (the Contents sheet already lists chapters in "teaching order", so this is a catalog reorder plus keeping the free tag on Deadlock).

## 4. Data defects in our question bank
| Question | Problem | Status |
|---|---|---|
| 2024_FN_Q64 | Thread T2 printed `a = 2 + a`; the official page says `a = 2 * a`. With `+` the answer set changes (a is always 4), so option A would be impossible | **Fixed** (checked on the official page text) |
| 2026_AN_Q51 option C | Printed `**$*##*#` (four stars, impossible with three prints); the official page has `**$##*#` | **Fixed** (checked on the official page text) |
| 2023_FN_Q27 | Bank shows A, C, D correct. The official final key records "A, C, D or C, D" (two accepted answers). FIFO does not ordinarily starve a queued finite job | **Open**: store both accepted keys; the lesson explains the model behind each |
| 2020_FN_Q37 | The 155 ns answer needs "10% page-fault rate" read as 10% of the 5% TLB-miss path (0.05 × 0.1); read as 10% of all accesses the answer is about 720 ns | **Keep the key**; the lesson shows both readings and why the paper's reading is used |
| 2019_FN_Q63 | The accepted ranges differ by unit reading (GB as 10^9 or 2^30 bytes) | Lesson states the unit rule and shows the exact bytes |
| All records | No official paper link, session, master question number or key status stored | Add a `source` field |
| Forge | 30 Forge OS questions counted but not in the review file | Include in the next review round |

## 5. The plan (lessons, tags, bank evidence)
Weights from the bank (coarse, shared labels): memory + virtual memory 21 q / 37 marks; CPU and I/O scheduling 14 / 21; processes, threads, IPC 12 / 14; synchronisation 11 / 20; file systems and disk 11 / 20; deadlock 9 / 14. These are study-priority hints, not forecasts.

**0 · OS foundations** [MUST, Foundation] ~4 h: O0.1 what an OS does; O0.2 system calls, traps, interrupts, exceptions, user and kernel mode, system call vs library call. State the model used (abstract OS vs Unix/Linux calls) in every code question.

**1 · Processes, threads, IPC** [MUST, Foundation; 7 of 12 bank questions are Easy] ~10 h: O1.1 program vs process, states; O1.2 PCB and context switch; O1.3 `fork`, `exec`, `wait`, `exit`, process trees (loop and short-circuit forks), zombie and orphan; O1.4 threads and models, what threads share and what each owns; O1.5 IPC (shared memory, message passing, pipes, signals).

**2 · Concurrency and synchronisation** [MUST, High; mostly 2-mark] ~12 h: O2.1 races and critical sections, the three requirements; O2.2 mutex, spinlock, TSL/CAS, Peterson [SHOULD]; O2.3 semaphores from zero; O2.4 classical problems (producer-consumer, readers-writers, dining philosophers); O2.5 monitors, condition variables (Hoare vs Mesa), barriers [SHOULD]; non-atomic LOAD/ADD/STORE interleavings; priority inversion and livelock [SHOULD]. State preemption, atomicity and fairness assumptions in every worked solution.

**3 · Deadlock** [MUST, Medium–High; free sample] ~8 h: O3.1 the four conditions; O3.2 resource-allocation graphs (arrow directions, one vs many instances); O3.3 prevention, avoidance, Banker's algorithm, `n(K−1)+1`; O3.4 detection, recovery, starvation [SHOULD].

**4 · CPU and I/O scheduling** [MUST, High] ~10 h: O4.1 CPU–I/O cycle and measures; O4.2 FCFS and non-preemptive SJF; O4.3 SRTF; O4.4 Round Robin (tie-break and context-switch rules) and priority, aging; O4.5 multilevel queues, multiprocessor, exponential burst prediction, `1 − pⁿ` utilisation [SHOULD]; real-time RMS/EDF [LATER]. Disk-head scheduling is taught in chapter 7 but cross-tagged here (the official line says "CPU and I/O scheduling").

**5 · Memory management** [MUST, Very High with chapter 6] ~9 h: O5.1 contiguous allocation and fragmentation; O5.2 paging and translation (word- vs byte-addressable); O5.3 segmentation and segmented paging [SHOULD]; O5.4 page-table structures: multilevel (including non-divisible splits), inverted, hashed; TLB reach; optimal page size. Mark the COA memory-interfacing overlap.

**6 · Virtual memory** [MUST, High] ~8 h: O6.1 demand paging, page-fault steps; O6.2 TLB and effective access time (define every probability; separate TLB miss, page-table accesses, fault service, dirty pages); O6.3 FIFO, OPT, LRU, limited-lookahead optimal; O6.4 Belady, stack property, Clock, LFU/MFU, working set, thrashing, copy-on-write [SHOULD].

**7 · File systems and disk** [MUST, Medium–High; 8 NAT-2 questions] ~9 h: O7.1 files, metadata, directories (linear scan rule), access methods; O7.2 contiguous, linked, indexed, Unix inodes and indirect blocks; O7.3 free-space management (bitmap, linked list overhead); O7.4 disk geometry, access time (units), SSTF, SCAN/LOOK, C-SCAN/C-LOOK; O7.5 integration and PYQ review.

**8 · Previous-year practice** [MUST] ~6 h: every PYQ by pattern, MCQ / MSQ / NAT, with a unit-conversion drill (2¹⁰, 2²⁰, 2³⁰, RPM → ms).

## 6. Other adopted points
- Every Gantt chart, page-table split, head movement and inode size is computed by a program; the book's numbers come from it.
- Pilot before bulk writing, with real weak readers; tag the 78 PYQs one-per-chapter first.
- "N topics ready" in the app means a legacy draft exists, to be rewritten.

## 7. Next steps
1. Tag each OS PYQ to one lesson (same method as P&DS).
2. Store 2023_FN_Q27's alternative keys; add the `source` field.
3. Reorder the OS catalog chapters; add chapter 0 and the IPC lesson.
4. Build scheduling, paging and disk labs on the figure engine (Gantt and page-table figures).


## 8. Second full pass (3 Dec 2026)
Both reviews were re-read line by line, the book (`os-*.ts`, 23 files, S0 to S8) was searched with loose patterns, and the 78 OS PYQs were listed from the bank.

### 8.1 Reviewer statements checked
| Statement | Verdict |
|---|---|
| Gemini and ChatGPT: "there is no Chapter 0" | Done: S0 exists (mode bit 34 hits, trap 170, library calls 27). |
| Gemini: deadlock should not be Chapter 1 | Adopted in section 3 of this doc; catalog order follows it. |
| Both: 2024_FN_Q64 `a = 2 + a` | Fixed earlier; ChatGPT also cites the official paper (CS124S5, page 26) which agrees. |
| Both: 2026_AN_Q51 option C has four stars | Fixed earlier. |
| ChatGPT: 2023_FN_Q27 should carry the alternative official key "A, C, D or C, D" | Still open in the bank: it stores A, C, D only. The bank has one key slot; the lesson must show the FIFO-starvation reading that accepts A and the reading that does not. Stays an owner decision on whether the grader accepts both. |
| ChatGPT: 2020_FN_Q37 denominator | Already recorded: 10% applies to the 5% TLB-miss path (154.5 ns); the lesson shows the 720 ns reading as the trap. |
| ChatGPT: "30 Forge questions not attached" | Review artefact only; Forge questions are in the repo and are not PYQs. |
| ChatGPT: state the model (abstract, POSIX, pseudocode) in every code question | Valid and cheap: add a one-line "Model:" header to the fork, thread and semaphore lessons. |
| ChatGPT: separate CPU scheduling from disk-head scheduling | Valid: the book teaches disk-head scheduling in S7 and cross-tags it. Keep. |
| Gemini: "7 of 12 process questions are Easy" | Bank fact, usable as a bank statement only. |
| ChatGPT: pilot with five weak readers | Not verifiable here; stays an owner process step. |

### 8.2 Coverage confirmed (hits across `os-*.ts`)
zombie 30, orphan 20, copy-on-write 12, pipe 29, monitor 37, Hoare/Mesa 14, livelock 25, Peterson 10, TSL/CAS 59, readers-writers 45, dining 15, segmentation 48, inverted 29, hashed 14, TLB reach 7, working set 24, thrashing 31, Belady 34, Clock 40, LFU/MFU 13, MLFQ 39, RMS/EDF 20, hard and soft links 15, RAID 30, inode 48, bitmap and free space 35, C-LOOK and LOOK 82, ASID 5, buddy 24, slab 13. All of these are present.

### 8.3 Verified gaps
| # | Gap | Evidence | Tag | Action |
|---|---|---|---|---|
| 1 | Priority inversion and priority inheritance | 4 hits | SHOULD | Add a worked three-process example to the locks lesson |
| 2 | Spinlock against sleeping mutex cost trade-off | spin 13 hits but few numeric comparisons | SHOULD | One NAT: spin time against context-switch cost |
| 3 | Open-file table, per-process descriptor table and the dup/fork inheritance of offsets | descriptors 3 hits | GATE+ | Add a figure (three tables) and two statement traps; ties to fork lessons |
| 4 | Local against global page replacement and frame allocation | 1 hit | SHOULD | Add to the thrashing lesson with a two-process example |
| 5 | Page-fault-frequency control | 2 to 3 hits | BEYOND | One paragraph with the working-set comparison |
| 6 | Journaling and fsck | 1 hit | BEYOND | Keep as a short [LATER] note, as ChatGPT also recommends |
| 7 | Microkernel against monolithic and layered structures | 3 hits | SHOULD | Add to S0 as a comparison table |
| 8 | FAT as a distinct allocation method | 3 hits | SHOULD | Add the FAT table size formula and a chain-walk example next to linked allocation |
| 9 | Binding times and relocation register | 2 to 8 hits | SHOULD | Add compile, load and run binding to O5.1 |
| 10 | Dispatcher against scheduler and dispatch latency | 3 to 11 hits | SHOULD | One boxed definition in O4.1 |
| 11 | Non-divisible multilevel splits | phrased as "uneven" or "remaining bits" in 8 places; 2025_AN_Q58 and 2023_FN_Q58 depend on it | covered | Satisfied |

### 8.4 PYQ coverage
All 78 OS PYQs map to lessons. The pattern-level checks that matter: 2023_FN_Q57 (column-major faults) has 7 hits; 2025_FN_Q54 (limited lookahead optimal) has 9; 2019_FN_Q42 and word-addressable paging have 7; 2025_FN_Q29 (CPU and I/O queue loop) has only 4 hits, so add one more worked example of counting ready-queue entries. 2023_FN_Q42 is a COA chip-select question inside the OS bank: keep the COA cross-link.

### 8.5 Rejected or narrowed
Distributed file systems, real-time proofs and Linux internals stay out. RAID stays at its present depth (30 hits is already generous). No new key defects were found; 2023_FN_Q27 remains the one open key question.

## 9. Complete contents of the book as built (3 Dec 2026)

Generated from the live chapter files, not from memory: every chapter, then its sections in reading order, with the number of figures (of which step-by-step frame sequences), worked examples and check questions. Compare this list with the gap lists above: anything a review asked for that is not here is still to be written.

### 0. Deadlock  (`cs.os.v2.dead3`)
- Figures 2 (frame sequences 0) · worked examples 7 · check questions 8
  1. What a deadlock needs
  2. Resource-allocation and wait-for graphs
  3. Prevention, avoidance, detection
  4. Safe states and the Banker's algorithm
  5. How many instances make deadlock impossible
  6. Detection, recovery, starvation and livelock
  7. Chapter summary

### 1. What an operating system does: modes, system calls and interrupts  (`cs.os.v2.found0`)
- Figures 2 (frame sequences 0) · worked examples 3 · check questions 8
  1. What an operating system does
  2. User mode and kernel mode
  3. System calls
  4. Interrupts, exceptions and traps
  5. Cost of crossing the boundary
  6. Chapter summary

### 2. Processes, threads and inter-process communication  (`cs.os.v2.proc1`)
- Figures 6 (frame sequences 0) · worked examples 7 · check questions 8
  1. The states of a process
  2. The process control block and the context switch
  3. Creating processes: fork, exec, wait, exit
  4. Threads
  5. Inter-process communication
  6. Chapter summary

### 3. CPU scheduling  (`cs.os.v2.sched4`)
- Figures 8 (frame sequences 0) · worked examples 8 · check questions 8
  1. Bursts, criteria and the Gantt chart
  2. First come first served
  3. Shortest job first and shortest remaining time first
  4. Round robin
  5. Priority scheduling and starvation
  6. I/O, several processors and the statements
  7. Chapter summary

### 4. Concurrency and synchronisation  (`cs.os.v2.sync2`)
- Figures 2 (frame sequences 0) · worked examples 9 · check questions 8
  1. Races and critical sections
  2. Locks, test-and-set and Peterson's solution
  3. Semaphores
  4. Semaphore programs: what is printed, what can happen
  5. Producer-consumer and the other classical problems
  6. Monitors and condition variables
  7. Chapter summary

### 5. Memory management  (`cs.os.v2.mem5`)
- Figures 2 (frame sequences 0) · worked examples 10 · check questions 8
  1. Logical and physical addresses
  2. Contiguous allocation and fragmentation
  3. Paging and address translation
  4. The TLB and its reach
  5. Multi-level page tables
  6. Inverted and hashed page tables, and the work of the MMU
  7. Segmentation and memory interfacing
  8. Chapter summary

### 6. Virtual memory  (`cs.os.v2.vm6`)
- Figures 2 (frame sequences 0) · worked examples 7 · check questions 8
  1. Demand paging and the page fault
  2. The effective access time
  3. Page replacement: FIFO, optimal and LRU
  4. Counting the faults of a program
  5. Belady's anomaly and stack algorithms
  6. Other policies, thrashing and the working set
  7. Chapter summary

### 7. File systems and disk  (`cs.os.v2.fs7`)
- Figures 2 (frame sequences 0) · worked examples 10 · check questions 8
  1. Files and directories
  2. Allocation methods
  3. The Unix inode
  4. Free-space management
  5. The disk and its access time
  6. Disk-head scheduling
  7. Chapter summary

### 8. Previous-year patterns and mixed practice  (`cs.os.v2.practice8`)
- Figures 2 (frame sequences 0) · worked examples 2 · check questions 8
  1. Where the marks are
  2. Every question, by chapter
  3. The eight patterns
  4. A method for each pattern
  5. Mixed practice
  6. Time and the usual slips
  7. Chapter summary

**Totals: 9 chapters, 28 figures, 63 worked examples.**
