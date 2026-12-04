# Computer Organisation and Architecture: v3 contents and upgrade list

Deep pass of 4 Dec 2026. Inputs: the v2 merge and plan (`v2/computer-organisation/01-REVIEW-MERGE-AND-PLAN.md`, 8 chapters), the Unacademy COA outline (247 pp; headings and the analysis in `REFERENCE-MATERIAL-ANALYSIS.md`; bodies not read), PYQ Volume 3 (218 questions, tagged in `computer-organisation-pyq-index.md`), our chapters as built.

**Not used yet:** a COA textbook pass (no OCR text); marked "textbook pass pending".

## 1. Where we stand
- 8 chapters, 0 step-by-step frame sequences. Pipelining, cache and I/O are the heavy PYQ areas (76 questions on memory alone) and need traces.
- Verified gaps: **Flynn's classification, VLIW, horizontal and vertical microprogramming names** have 0 hits; "expanding opcode" exists in another form.

## 2. What the Unacademy notes do, and what to take
- Strong: Flynn (p2), building a large RAM from small chips with the arrangement count (p10 to 24), big and little endian (p25 to 28), addressing modes with the effective address worked per mode (p41 to 66), expanding opcode (p67), Amdahl derivation (p73), CISC against RISC with register windows (p80 to 83), micro-programming (p93 to 103), pipelining speed-up and efficiency (p126 to 160), cache (p162 to 211), I/O with DMA cycle stealing (p212 to 245).
- **Thin (we supply):** pipeline diagrams as a stage-by-cycle grid built column by column, cache mapping as an address split with a hit and miss sequence, a page-table walk with a TLB.

## 3. Volume 3 topics mapped to v3 chapters (218 PYQs)

| v3 chapter | PYQs |
|---|---|
| 1 Foundations, performance and number formats | 10 |
| 2 Instructions and addressing modes | 51 |
| 3 Data path, control unit and microprogramming | 19 |
| 4 Pipelining and hazards | 40 |
| 5 Memory: cache, main memory, virtual memory | 76 |
| 6 I/O: interrupts and DMA | 22 |

Counts are by volume topic name and may shift when mixed topics are reviewed. Some number-representation questions (IEEE 754) sit in chapter 1 here and are also met in Digital Logic.

## 4. The v3 chapter list
### 1 Foundations, performance and number formats
Flynn (new), Von Neumann against Harvard, CPU time = instructions x CPI x cycle time, MIPS and speed-up, **Amdahl's law with derivation**, CISC against RISC and register windows, VLIW (new), endianness, **IEEE 754 single and double as a field-by-field decode** (frame per field), fixed-point and two's complement.

### 2 Instructions and addressing modes
Instruction formats, **expanding opcode as a worked counting table**, addressing modes with the effective address computed for each on one memory picture, stack and subroutine call, PC-relative and displacement, instruction counting. 51 PYQs.

### 3 Data path, control unit and microprogramming
Registers and buses, one-bus and multi-bus datapath, the fetch-decode-execute cycle as a control-signal table per step, hardwired against microprogrammed, **horizontal and vertical microprograms with control-word size arithmetic** (new), nanoprogramming in brief.

### 4 Pipelining and hazards
Stages and the **cycle-by-stage grid built column by column**, speed-up and efficiency, structural, data (RAW, WAR, WAW) and control hazards, forwarding and the stall count, branch prediction, delayed branch. 40 PYQs; every hazard example becomes a frame sequence.

### 5 Memory
Hierarchy and access time, **building a RAM from chips (arrangement count)**, interleaving, **cache: direct, set-associative and fully associative mapping as an address split**, tag, index and offset bit counts, replacement, write policies, AMAT with levels, **virtual memory: page table, TLB, page fault and effective access time**, multi-level paging, secondary storage and disk timing. The heaviest chapter (76 PYQs); frames: address split, hit and miss sequence, a TLB lookup, a two-level walk.

### 6 I/O
Programmed I/O, interrupts (vectored, priority, masking), DMA modes and cycle stealing arithmetic, I/O interface and bus, disk and RAID basics. 22 PYQs.

## 5. Build order
1. Chapter 5 (76 PYQs, cache and virtual memory frames). 2. Chapter 2 (51). 3. Chapter 4 (40, pipeline grids). 4. Chapters 3, 6, 1. Frame sequences needed: about 24.

## 6. Open items
- Textbook pass pending; Unacademy bodies not read.
- Review the first-pass tags; tag our own bank questions; verify every numeric example by a script (the cache-tag and paging answers used in the reels are already checked).
