# Digital Logic: v3 contents and upgrade list

Deep pass of 3 Dec 2026. Inputs: Unacademy Digital Logic (199 pp, outline plus the Booth, carry-look-ahead and number-system pages read in full), GFG Digital Logic short notes (58 pp, outline), GATE-O-Pedia Digital Logic (75 pp, outline), PYQ Volume 3 (281 questions, 37 topics), our seven chapters as built, and the v2 merge doc `v2/digital-logic/01-REVIEW-MERGE-AND-PLAN.md`.

**Not used yet:** the Digital Logic textbook in `NOTES/Textbooks` is a scan with no text layer (title not checked). Textbook-depth items below are therefore marked "textbook pass pending (OCR)"; they come from the syllabus and the other sources, not from that book.

## 1. Where we stand

Seven chapters, 14 figures in total (2 per chapter), 0 step-by-step sequences, 8 recall-level check questions per chapter averaging 67 characters. Unacademy's Digital Logic has 148 figure captions in 199 pages; a circuit, waveform or table is on almost every page. This book has the biggest figure gap of the ten.

## 2. What Unacademy does well here (adopt the move, write our own text)

- **Question first.** "Why is the overflow condition crucial in computers?" and "Why do we need Booth's algorithm?" come before the answer (p166, p177).
- **The one idea that makes a method easy.** Booth's: a block of ones is a difference of two powers of two (011110 is 2^5 − 2^1), so only the two ends of a block cost an operation; the recoding pattern then gives the value and the counts of additions, subtractions and shifts directly (p177 to 183). A student who gets this idea can answer "which multiplier is cheapest" at a glance (their example 4: 00011111 beats 10101010).
- **Carry look-ahead by back-substitution.** Write each carry in terms of the previous one, define generate G = A·B and propagate P = A⊕B, substitute until every carry depends only on C0, then discuss the fan-in problem and the depth Θ(log_k(n + 1)) (p68 to 71). This is a derivation, not a formula to memorise.
- **Propagation delay and cascaded inverters** (two inverters in series behave as a buffer with delay 2·t_pd) as the entry to timing and hazards (p5).
- **Switch representations of gates** (p55 to 57) and the implication and inhibition gates (p21).
- **Flip-flops through four artefacts:** function table, characteristic table, excitation table and state diagram, for each flip-flop (p106 to 111).

## 3. Where Unacademy is thin (and so would we be if we copied it)

- Booth's algorithm is shown as recoding and counting. The register-level run (A, Q, Q−1 and the right shift, step by step) is only one example (p183). Volume 3 has 6 Booth questions; I have not extracted them to see how many need the register-level run.
- From the outline, the sequential chapter reaches flip-flops, counters and shift-register counters; I did not read it to confirm whether a counter-design walkthrough from the excitation table, one figure per step, exists. If it does not, we add it.
- The text under a circuit is short; students must read the picture.

## 4. Volume 3 topics mapped to chapters (281 PYQs)

| Chapter (v3) | Volumes topics and counts | PYQs |
|---|---|---|
| 0 Number representation and codes | Number representation 51, number system 2, binary codes 2, fixed point 2, little/big endian 1 | 58 |
| 1 Gates and Boolean algebra | Boolean algebra 31, digital circuits 7, canonical normal form 7, functional completeness 4, minimum number of gates 4, conjunctive normal form 1, dual function 1 | 55 |
| 2 Minimisation | K-map 19, minimum SOP 13, minimum POS 2, prime implicants 2 | 36 |
| 3 Combinational building blocks | multiplexer 13, adder 10 (moves to chapter 6), ROM 4, memory interfacing 3, decoder 2, carry generator 2, PLA 1, static hazard 1, combinational circuit 1, 8085 microprocessor 1 | 38 |
| 4 Sequential circuits | digital counter 16, flip-flop 6, synchronous/asynchronous circuits 4, shift registers 2, sequential circuit 1, finite automata 1 | 30 |
| 5 IEEE 754 and floating point | floating point representation 9, IEEE representation 7 | 16 |
| 6 (new) Arithmetic circuits | Booth's algorithm 6, array multiplier 2 (plus the adder questions) | 8 and 10 |
| 7 (new) Reading a circuit | circuit output 40, spread across chapters 1, 3 and 4 | 40 |

Counts add to 281. The three heaviest areas are number representation (58), Boolean algebra with canonical forms (55) and the "what is the output of this circuit" family (40).

## 5. The v3 chapter list

Keep chapters 0 to 5 (they cover the topic lists in section 4), rebuild them to the standard in `00-BOOKS-V3-SPEC-AND-BUILD-PLAN.md`, and add two chapters. Existing section lists are in section 9 of the v2 merge doc.

### 0 Number representation and codes (extend)
Add: weighted and self-complementing codes (2421, excess-3, 8421) with excess-3 addition, r's and (r−1)'s complement as one rule (9's and 10's complement for decimal), base-finding problems ("determine the base of the system", Unacademy p148 to 150), sign extension, and an overflow chapter-opening question. Figures needed: conversion ladders (division and multiplication tables with arrows), the number circle for 3-bit and 4-bit two's complement, a Gray code reflection figure. Traces: decimal to binary by repeated division, subtraction by 2's complement with the carry-out rule, overflow detection by sign bits. Textbook pass pending (OCR).

### 1 Gates and Boolean algebra (extend)
Add: functional completeness and the set test (which sets of gates are complete, 4 PYQs), dual and self-dual functions, consensus, absorption and the redundant-literal rule each with a truth-table proof, alternate gate symbols, floating inputs and enable/disable of a gate, the count of Boolean functions of n variables and of those with a property (self-dual, monotone), and minimum-gate questions (4 PYQs). Link: functional completeness is the same idea as the complete connectives in propositional logic (Discrete Maths); Boolean algebra is a lattice (Discrete Maths).

### 2 Minimisation (extend)
Make the K-map a sequence of frames: place the minterms, form the groups (a frame per group, largest first), prime implicants, essential ones, cover, final expression. Add the prime-implicant chart, don't-cares with the choice that minimises literal count, variable-entered maps, and the POS route. Tabular (Quine-McCluskey) as a table-building trace. Check each answer against the 13 SOP and 19 K-map PYQs.

### 3 Combinational building blocks (rebuild)
Multiplexer (13 PYQs): a MUX as a universal gate, building an n-variable function with a smaller MUX (the n−1 variable trick), M×1 from N×1, logic-function generator. Decoder and encoder: decoder with enable and larger decoders from smaller, priority encoder, BCD to 7-segment (0 hits today). ROM and PLA: ROM as an address-expanded decoder-OR array, word and address expansion, PLA product-term counting (5 PYQs together). Memory interfacing and chip select (3 PYQs; also COA). Static hazards with the cover that removes them. Carry generator. Figures: every circuit drawn, with the signal values on the wires for one input.

### 4 Sequential circuits (rebuild)
Latch, flip-flop, master-slave and the race-around condition (0 hits), characteristic and excitation tables, flip-flop conversion (0 hits), registers and shift registers, counters: ripple (with the propagation-delay limit on clock speed), synchronous (design from the excitation table, frame by frame), mod-n, ring and Johnson with the state sequence, state machines Moore and Mealy with minimisation and state assignment. 16 counter and 6 flip-flop PYQs mean a chapter-length counter design walkthrough. Link: Moore and Mealy and state minimisation are the finite-automata topics in TOC.

### 5 IEEE 754 and floating point (keep, check)
Already has seven sections. Add the worked comparison of single and double precision limits and the rounding modes; check against the 16 PYQs. Link to COA (data representation) and to Booth (arithmetic chapter).

### 6 (new) Arithmetic circuits
Half and full adder and subtractor, ripple-carry, carry look-ahead with generate/propagate derived by back-substitution (the Unacademy move, rewritten), delay in gate levels, BCD adder, carry-select, comparator, then multiplication: shift-and-add, array multiplier (gate and adder count, delay), Booth's algorithm with the A, Q, Q−1 trace as frames and the recoding shortcut for counting operations. Figures: the look-ahead network, a 4-bit array multiplier, the Booth table. Link: the ALU datapath in COA; two's complement overflow from chapter 0.

### 7 (new) Reading a circuit
A chapter for the 40 "what does this circuit output" questions: method for tracing a gate network (label every wire, work left to right, simplify by Boolean algebra when the circuit repeats), MUX trees, circuits with feedback and flip-flops (clocked step by step), ring and ripple counters read as sequences, the "which gate set is equivalent" family. Each worked example is a frame sequence with the wire values filled in step by step.

### 8 GATE-level practice (replace the current mixed practice)
Built to the exercise standard (section 3.1 of the v3 spec): the 281 Volume PYQs worked, sorted by the chapter map in section 4, in three levels, with combination items (Booth with IEEE 754; counters with state-machine minimisation; MUX with K-map; ROM with memory interfacing).

## 6. Interlinked concepts (concept map starting points)

| From | To | Why GATE joins them |
|---|---|---|
| Boolean algebra | Propositional logic, lattices (Discrete) | functional completeness, duality, complemented distributive lattice |
| K-map and prime implicants | Set cover idea (Algorithms) | minimum-cover selection |
| MUX, decoder, ROM | Memory interfacing, chip select (COA) | address decoding, memory expansion |
| Adder, carry look-ahead | ALU and datapath (COA); asymptotic depth (Algorithms) | delay in gate levels |
| Booth, two's complement, overflow | Signed arithmetic and ALU flags (COA); data types (C) | range and overflow reasoning |
| IEEE 754 | Floating point in C (casting, precision loss); COA data representation | representation questions |
| Flip-flops, counters, state machines | Finite automata, Moore and Mealy, minimisation (TOC) | the same construction under two names |
| Hazards and propagation delay | Pipeline hazards and clock period (COA) | timing reasoning |

## 7. Exercise targets (to the 3.1 standard)

Per chapter, aim for roughly the PYQ count in section 4 worked in full, plus original variants so that each PYQ has a "change one condition" twin, split about 30 warm-up, 50 core, 20 stretch. Chapter 0 (58 PYQs) and chapter 1 (55) are the largest. Current state: 8 questions per chapter, so the exercise volume rises by about five to eight times.

## 8. Sources to cite while writing (no copying)

Unacademy pages named above for the teaching moves; GFG Digital Logic notes (58 pp) for the quick-reference tables; GATE-O-Pedia for fine-grained topic headings; Volume 3 for the question list; the textbook scan for depth once OCR is done.
