# Figure plan: every book, every concept, the picture it needs (30 Nov 2026)

Rule (owner, 30 Nov): a concept is explained with the picture a textbook would use, drawn step by step, in original artwork built from the standard textbook idea (not copied files). Tables are for data, not for explaining a mechanism. A lesson shows as many figures as the concept needs, usually one per step.

Figure kinds now in the engine: `memory`, `array`, `linked`, `tree`, `calltree`, `heap`, `stackframe`, `trace` (table), `bits`, `ring`, `hashtable`, `frames` (step-by-step player of any kind), **`gantt`** (time lanes, marks), **`diagram`** (free-form nodes and arrows: boxes, rounded states, ellipses, diamonds, double box and double diamond for ER, disk, stack, AND/OR/NOT/NAND/NOR/XOR/XNOR, multiplexer, ALU), `net`, `graph`, `matrix`, `strip`.
Still to build: `kmap` (labelled Gray-code grid with grouping loops), `waveform` (clock, D, Q timing), `table-of-frames` helpers for page tables, `schedule` grid for transactions, `circuit` auto-routing (optional).

## Programming in C and Data Structures
- Memory model: stack frame, heap, globals (memory/stackframe, already); pointer arrows; array decay; 2-D array row-major layout; struct padding map; string as char array with NUL.
- Call stack of a recursive function, step by step (frames of stackframe); recursion tree (calltree).
- Linked list: insert, delete, reverse, step by step (frames of linked); doubly and circular lists; list merge.
- Stack and queue: push and pop frames; circular queue ring; deque; expression evaluation with two stacks.
- Trees: BST insert and delete cases (3 frames), traversals with order numbers, AVL rotations (LL, RR, LR, RL as before/after diagrams), heap sift up and down (frames), Huffman tree build, trie, disjoint-set forest with path compression.
- Hash table: chaining and open addressing probe sequences (hashtable + frames).
- Graph: adjacency list and matrix side by side; BFS and DFS frontier by frame; topological order.

## Algorithms
- Asymptotics: growth-rate curves (line chart kind to add), recursion trees for master theorem.
- Sorting: merge sort split-and-merge tree, quicksort partition frames, heap sort, counting sort array frames, lower-bound decision tree.
- Divide and conquer: Strassen blocks, closest pair strip; DP: table filling frames (LCS, knapsack, matrix chain with split tree), edit distance grid with traceback path.
- Greedy: activity selection timeline (gantt), Huffman tree; MST: Kruskal and Prim frames on a graph; shortest paths: Dijkstra table + graph frames, Bellman-Ford rounds, Floyd-Warshall matrices; flows: residual graph.
- Graph traversals: DFS discovery and finish times, edge classification, SCC condensation.

## Digital Logic
- Number systems: positional weight bars (bits), 2's complement wheel, IEEE 754 field layout (bits) with the value line, fixed point.
- Boolean algebra: truth table with highlighted minterms, Venn-style diagrams, gate symbols (diagram).
- K-maps (kmap kind): 2, 3, 4, 5 variable maps with groups (pairs, quads, octets, wrap-around), prime implicants, don't cares, POS and SOP.
- Combinational: half and full adder circuits, ripple carry chain, carry-lookahead block, multiplexer tree, decoder, encoder, comparator, ALU slice, PLA/ROM matrix, hazards (static-1 glitch waveform).
- Sequential: SR, JK, D, T latch and flip-flop circuits, state diagrams, excitation tables, counters (ripple and synchronous), shift register frames, FSM Mealy and Moore diagrams, timing waveforms (setup and hold).

## Computer Organisation
- Instruction formats (bits with field labels), addressing modes (operand-fetch diagram for each: immediate, direct, indirect, register, register indirect, indexed, base, relative).
- Data path: single bus, 2-bus, 3-bus; fetch-decode-execute control steps; hardwired control block diagram; microprogrammed control (control store, microinstruction word, horizontal vs vertical).
- Booth and division: register trace frames; IEEE multiplication flow.
- Pipeline: 5-stage space-time chart (gantt), stall bubbles, forwarding paths on the pipeline diagram, branch hazard timeline, structural hazard.
- Cache: address split (bits), direct-mapped, set-associative and fully associative organisations as block diagrams, hit/miss trace frames, two-level hierarchy with AMAT tree, write-through vs write-back flows, memory hierarchy pyramid.
- Memory: DRAM cell and array rows/columns, refresh timeline, chip select decoding (diagram), interleaving timeline; disk geometry (platter, track, sector, cylinder), RAID layouts for levels 0, 1, 5, 6.
- I/O: polling loop, interrupt sequence timeline, daisy chain, DMA transfer modes bus timeline.

## Operating Systems
- Structure: layered and microkernel diagrams; system call path (user, trap, kernel, return) as a sequence diagram; interrupt vector.
- Processes: state diagram (diagram), PCB layout, context switch timeline between two processes (gantt), fork tree, zombie and orphan, thread vs process memory layout, user-level vs kernel-level thread mapping diagrams, IPC (shared memory, message passing, pipe) diagrams.
- Scheduling: Gantt chart for every algorithm (FCFS, SJF, SRTF, RR, priority, multilevel queue, MLFQ), ready queue snapshots, convoy effect.
- Synchronisation: race timeline (two lanes), critical section diagram, semaphore state frames, producer-consumer buffer ring with counters, readers-writers, dining philosophers circular table, monitor entry queue, Peterson flow.
- Deadlock: resource allocation graph with cycle highlighted (graph), wait-for graph, Banker's step table frames, resource ordering.
- Memory: contiguous allocation with holes (memory), first/best/worst fit before-after, paging translation (logical address bits to frame, page table lookup), TLB flow chart, multi-level page table tree, inverted table, segmentation table, fragmentation.
- Virtual memory: page-fault handling flow (diagram), reference-string frame tables (FIFO, LRU, OPT as frames), Belady's anomaly plot, working set window, thrashing curve (line chart), copy-on-write.
- Files and disk: directory tree, allocation methods (contiguous, linked, indexed blocks), inode with direct and indirect pointers (diagram), free-space bitmap, disk-arm movement chart for FCFS, SSTF, SCAN, LOOK, C-SCAN (line chart), RAID, journaling timeline.

## Databases
- ER: entity, attribute kinds, relationship cardinalities, weak entity, specialisation triangle, aggregation; ER to tables mapping before/after.
- Relational algebra: operator pictures (selection rows, projection columns, join pairing, division), query tree.
- SQL: evaluation-order pipeline diagram, join types as Venn pictures plus result tables, GROUP BY grouping frames, correlated subquery loop.
- FDs: dependency diagram (arrows between attributes), closure steps frames; normal forms: nested sets of 1NF to BCNF, decomposition before/after, chase tableau frames.
- Indexing: block layout (records per block), primary, clustering and secondary index structures, multilevel index, B+ tree insert with split frames (tree), delete with merge, hash index with buckets.
- Transactions: schedule as swim-lane grid (transactions as lanes, operations in time), precedence graph (diagram with cycle), recoverability timelines, log record sequence and recovery phases (analysis, redo, undo).
- Concurrency control: lock compatibility matrix, 2PL phases curve (locks held over time), wait-die and wound-wait timelines, timestamp ordering read and write checks.

## How figures are authored
1. Concept first: draw what a good textbook draws for that mechanism (we study standard textbook ideas and redraw them with our own layout, colours, labels and numbers; no copied artwork).
2. Step by step: one `frames` figure per mechanism when the picture changes over time.
3. Each figure carries the numbers of a real GATE example from that lesson, so the picture and the solved question explain each other.
4. Check: `scripts/chapter-check.ts` counts diagram-kind figures (not tables) per lesson; target at least 6 diagrams per lesson of a mechanism-heavy topic.
