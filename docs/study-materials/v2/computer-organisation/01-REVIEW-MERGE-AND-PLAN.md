# Computer Organisation: review merge and plan v1

Merged: Gemini (`gemini.md`, primary) and ChatGPT (`chatgpt-review-computer-organisation.md`, comparison). Every key and number named below was recomputed by a program on 28 Nov 2026 unless marked "reviewers agree".

## 1. How good were they
Both give the same spine (a foundation chapter, then instructions, ALU and control, pipelining, cache, memory, I/O) and the same top priority (cache, then pipelining, then instruction formats). Differences:
- **ChatGPT** is wrong on one item it calls FACT-DOUBT (2023_FN_Q64, below). It is right about the other wording defects and about the 2020_FN_Q27 dual key. Its plan has the finer lessons (F1 to F4 foundations, 60 to 90 minute lessons) and an I/O chapter.
- **Gemini** miscounts difficulty: it says 6 Easy / 53 Medium / 13 Hard and 37 NAT; the bank has **7 Easy / 53 Medium / 12 Hard and 38 NAT** (recounted from every question). Its marks tables are right (cache 47, pipelining 28, instructions 24 = 99 of 115 = 86%; cache is 41% of the subject).
- **Bank numbers (verified):** 72 questions, 115 marks (7.7% of 1500), 9 figure placeholders.

## 2. Data defects and checks (verified)
| Question | Problem | Status |
|---|---|---|
| 2023_FN_Q64 | ChatGPT says the key 19 needs a one-byte block. **Wrong.** Index plus offset bits always equal log2(64 KB / 8) = 13, so the tag is 32 − 13 = **19 for every block size** (checked at 1, 16, 64 and 256 bytes) | **Key correct, question complete** |
| 2026_FN_Q38 | The stem says K = 2^k but the options use L (L in {1,2,3}). Both reviewers flag it. Tag = 9 for direct mapped, 9 + k for K-way, so key A (N = M + L) holds when K = 2^L | Fix the stem (K = 2^L) |
| 2020_FN_Q27 | Block 256 B = 32 words, miss service 20 + 31 × 5 = 175 ns. AMAT = 3 + 0.06 × 175 = **13.5**, or 0.94 × 3 + 0.06 × 175 = **13.3**. The key accepts both | Keep both; the lesson shows both conventions |
| 2024_FN_Q55 | "Overhead for an additional core is 10 ns". Execution time 10 + 90/N + 10(N−1): N = 3 gives 60 (minimum). If the overhead is 10N the minimum is still N = 3 | Key 3 robust; clarify the wording |
| 2021_AN_Q59 | 16 cycles with forwarding, 30 without: 30/16 = 1.875, inside 1.87 to 1.88 | Key correct; state the write-then-read timing |
| Other numbers re-solved | 2017_FN_Q53 (82 misses = 6 compulsory + 76 conflict), 2026_AN_Q56 (128 KB), 2025_AN_Q32 (13 Booth operations), 2018_FN_Q33 (59.04%), 2017_AN_Q47 (L1 0.111, L2 0.0556), 2025_AN_Q56 (261.04 µs), 2026_AN_Q57 (2.34), 2018_FN_Q60 (219) | All keys correct |
| Figures (29 Nov update) | **Images exist in the app and were checked against the keys: all nine correct.** 2026_FN_Q60 = 95 (stall cycles 15 + 10 + 10 + 10 + 5 + 30 + 15), 2025_FN_Q27 = A, B, C (both muxes accept an immediate), 2025_FN_Q53 = 11.85, 2025_AN_Q61 = 3.0 ns (2.1 × 10^9 cycles in 6.3 s), 2024_AN_Q43 = 34 (opcode 8, unused 6, immediate 12), 2021_FN_Q38 = 50 (the loop stops after R3 reaches 3010 without writing it), 2020_FN_Q30 = 3, 5, 2, 1, 4 (Gemini was right that it is solvable), 2017_AN_Q39 = 4.72, 2017_FN_Q60 = −16. Original list of the nine: 2026_FN_Q60, 2025_FN_Q27, 2025_FN_Q53, 2025_AN_Q61, 2024_AN_Q43, 2021_FN_Q38, 2020_FN_Q30, 2017_AN_Q39, 2017_FN_Q60. Gemini says 2020_FN_Q30 is solvable from text; ChatGPT says path legality needs the figure | **Done** |
| Other keys | Both reviewers agree with the official key on all text-complete questions; we re-solved the ones above only | Keep |

## 3. Syllabus check
Official line: *Instruction set and addressing modes. Design of ALU. Design of control unit: hardwired and microprogrammed. Memory interfacing and hierarchy: performance, cache memory mapping. I/O interface (interrupt and DMA). Instruction pipelining, pipeline hazards.*
- Virtual memory, TLB and secondary storage are **not named**: tag [LEGACY-ASKED] (2026_FN_Q54 asks it) or [BEYOND]. ChatGPT already marks them [SHOULD].
- Floating point belongs to Digital Logic's line, not here.
- Both plans cover hardwired and microprogrammed control and memory interfacing (chip grids, decoders, interleaving, DRAM refresh).

## 4. The plan (merged)
**0 · Foundations** [Foundation]: bits and hex, bytes and words, endianness (2021_AN_Q58), registers and buses, time, frequency, CPI.
**1 · Instructions and addressing** [High, 14 q / 24 marks, 8 of 10 years]: instruction formats, expanding opcodes, addressing modes and effective address, assembly offsets.
**2 · ALU, datapath and control** [Foundation / Medium, 4 q / 4 marks but an explicit syllabus line]: arithmetic, Booth, datapath, hardwired and microprogrammed control.
**3 · Pipelining and hazards** [Very High, 16 q / 28 marks]: clock period and latch delay, structural, data and control hazards, forwarding, multi-cycle EX, speedup.
**4 · Cache memory** [Very High, 27 q / 47 marks, every year, 0 Easy]: tag, index, offset, direct, set and fully associative, LRU and conflict misses, write policies, AMAT, multilevel.
**5 · Main memory and interfacing** [Medium]: SRAM and DRAM, refresh, chip organisation, decoders, interleaving; virtual memory [LEGACY-ASKED].
**6 · I/O: interrupts and DMA** [Medium, 9 q / 9 marks, all 1-mark]: interrupt steps, vectored and daisy chain, cycle stealing, rates.
**7 · Previous-year practice** [Must].

## 5. Next steps
1. Fix the 2026_FN_Q38 stem; add the second accepted reading to 2020_FN_Q27.
2. ~~Restore the nine figures~~ Done 29 Nov (checked against the pictures in the app).
3. Correct the difficulty tallies if Gemini's table is reused anywhere.
4. Tag the 72 PYQs to lessons and pilot the cache chapter first (largest mark share).


## 6. Second full pass (3 Dec 2026)
Both reviews were re-read line by line, the book (`coa-a` to `coa-f`, `coa-v2-o0` to `o7`) was searched with loose patterns, and all 72 COA PYQs were listed from the bank.

### 6.1 Reviewer statements checked
| Statement | Verdict |
|---|---|
| ChatGPT: 2023_FN_Q64 "19 needs a zero-byte block, under-specified" | Wrong. Already settled on 29 Nov: key 19 stands, the stem carries the block size. Not a defect. |
| ChatGPT: 2020_FN_Q27 accepted values 13.3 and 13.5 are a FACT-DOUBT | Already recorded: both AMAT readings are accepted by design. Teach both and say which the question uses. |
| Gemini and ChatGPT: 2026_FN_Q38 prints K = 2^k | Already a recorded defect (stem fix queued). |
| Gemini: "Booth, microprogrammed, hardwired, DRAM refresh, cycle stealing are missing" | False for the current book: Booth 37 hits, hardwired 32, microprogrammed 29, refresh 46, cycle stealing 28, daisy chain 39. The reviewers saw only the v0 contents list. |
| Gemini: "Chapter 00 on Hz and ns, hex, endianness, byte against word" | Satisfied by O0; endianness has 19 hits. Only word-addressable wording is thin (see 6.3). |
| ChatGPT: nine figures missing | Done 29 Nov. |
| Gemini: "Cache is 41% of COA marks" | Bank fact (47 of 115), usable as a bank statement only. |

### 6.2 Verified gaps (each searched with 3 patterns)
| # | Gap | Evidence | Tag | Action |
|---|---|---|---|---|
| 1 | Inclusive and exclusive L1/L2, back-invalidation | "inclusi" 0 hits in the book; 2021_AN_Q39 states an inclusive hierarchy; 2026_FN_Q54 turns on page eviction invalidating cache lines | LEGACY-ASKED | Add a short section to the cache chapter: inclusive, exclusive, NINE; what a write-through L1 over a write-back L2 does; the invalidation wire |
| 2 | Write-policy pairing as a statement trap | 2021_AN_Q39 S2 ("write allocate must go with write-through") and 2022_FN_Q24, 2024_FN_Q41 | CORE | Add a 2 by 2 table plus three false-pairing statements to the write-policy lesson, with the reason each pairing is only customary |
| 3 | Critical-word-first and early restart | 0 hits for critical word; only the burst lesson mentions row buffers; 2020_FN_Q27 and 2019_FN_Q60 use block transfer time | GATE+ | One worked example: miss penalty with and without critical word first |
| 4 | Carry-lookahead gate-delay arithmetic | 2 to 3 hits; the lesson explains the idea but few timing examples | SHOULD | Add G and P definitions, a 4-bit lookahead delay count against ripple, one NAT |
| 5 | Sign extension and zero extension in immediates | 1 hit; 2017_FN_Q60 and 2024_AN_Q43 depend on a signed offset field | GATE+ | Add a boxed rule and one example next to PC-relative |
| 6 | Word-addressable memory in tag and offset splits | "word.addressable" 0 hits (10 for "addressable") | GATE+ | State both conventions in the address-split lesson; 2026_FN_Q38, 2018_FN_Q44 and 2025_FN_Q36 use word or byte units |
| 7 | Status word (PSW) saved in the interrupt sequence | 1 hit; 2025_FN_Q11 and 2018_FN_Q19 list the steps | SHOULD | Add PSW to the ordered interrupt sequence figure |
| 8 | CPI with stalls from an instruction mix | 139 hits, covered | none | Already satisfied (ChatGPT's FACT-DOUBT 49) |

### 6.3 Rejected or narrowed
Division algorithms stay [BEYOND] (no PYQ in 72). Nested-interrupt masking stays [SHOULD] (12 hits already). Disk geometry stays in OS. Cache-coherence and out-of-order stay out of scope.

### 6.4 PYQ coverage
All 72 COA PYQs map to existing lessons except the points in 6.2 rows 1, 2, 3 and 5. No new key defects were found; the 29 Nov key checks stand.

## 9. Complete contents of the book as built (3 Dec 2026)

Generated from the live chapter files, not from memory: every chapter, then its sections in reading order, with the number of figures (of which step-by-step frame sequences), worked examples and check questions. Compare this list with the gap lists above: anything a review asked for that is not here is still to be written.

### 0. Cache memory  (`cs.coa.v2.cache4`)
- Figures 4 (frame sequences 0) · worked examples 18 · check questions 8
  1. Locality and the memory hierarchy
  2. Blocks and the address split
  3. Counting tag, index and offset bits
  4. Set-associative and fully associative caches
  5. Which set does an address map to
  6. Replacement and tracing a sequence
  7. Write policies
  8. Average memory access time
  9. Chapter summary

### 1. Foundations: words, registers, endianness and performance  (`cs.coa.v2.found0`)
- Figures 2 (frame sequences 0) · worked examples 4 · check questions 8
  1. Bits, bytes, words and addresses
  2. Architecture and implementation
  3. RISC and CISC
  4. Byte order: big endian and little endian
  5. The performance equation
  6. Chapter summary

### 2. Machine instructions and addressing modes  (`cs.coa.v2.isa1`)
- Figures 3 (frame sequences 0) · worked examples 9 · check questions 8
  1. What an instruction contains
  2. Counting immediate and opcode bits
  3. Expanding opcodes
  4. Load-store and memory-operand machines
  5. Addressing modes
  6. Branches and PC-relative addressing
  7. Chapter summary

### 3. ALU, data path and control unit  (`cs.coa.v2.datapath2`)
- Figures 3 (frame sequences 0) · worked examples 5 · check questions 8
  1. The ALU and the status flags
  2. Registers, buses and the data path
  3. The instruction cycle on a single bus
  4. The control unit: hardwired and microprogrammed
  5. Multiplication: shift-and-add and Booth's algorithm
  6. Division
  7. Chapter summary

### 4. Instruction pipelining, performance and hazards  (`cs.coa.v2.pipe3`)
- Figures 3 (frame sequences 0) · worked examples 14 · check questions 8
  1. The five-stage pipeline
  2. The time of a pipeline
  3. Speedup and cycles per instruction
  4. Hazards
  5. Dependencies in a sequence
  6. Forwarding and the stalls that remain
  7. Stages of unequal length and stalls from a long stage
  8. The limit of a parallel speedup
  9. Chapter summary

### 5. Main memory and secondary storage  (`cs.coa.v2.mem5`)
- Figures 2 (frame sequences 0) · worked examples 4 · check questions 8
  1. SRAM and DRAM
  2. Building a memory from chips
  3. DRAM refresh and the time it costs
  4. Interleaving and ROM
  5. Secondary storage: the disk
  6. TLB, page table and cache on one reference
  7. Chapter summary

### 6. I/O: polling, interrupts and DMA  (`cs.coa.v2.io6`)
- Figures 2 (frame sequences 0) · worked examples 7 · check questions 8
  1. The I/O interface
  2. Programmed I/O and polling
  3. Interrupt-driven I/O
  4. Direct memory access
  5. Choosing a method, and who owns the bus
  6. Chapter summary

### 7. Previous-year patterns and mixed practice  (`cs.coa.v2.practice7`)
- Figures 2 (frame sequences 0) · worked examples 2 · check questions 8
  1. Where the marks are
  2. Every question, by chapter
  3. The six patterns
  4. A method for each pattern
  5. Mixed practice
  6. Time and the usual slips
  7. Chapter summary

**Totals: 8 chapters, 21 figures, 63 worked examples.**
