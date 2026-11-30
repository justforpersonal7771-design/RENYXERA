import type { Topic } from "@/lib/study/schema";

/**
 * Databases chapter D7 "File organisation and indexing" (30 Nov 2026). Blocks and records, heap, sorted and hashed files, the cost of a scan and a search, primary, clustering and secondary indexes, dense and
 * sparse indexes, multilevel indexes, B and B+ trees (order, occupancy, search, insertion with splits and the copy-up rule, height), and hash indexes. Real GATE questions (texts from public/data/questions.json,
 * pictures read from public/images), each re-solved here, 10 in all: 2026 AN Q46 (A), 2025 FN Q21 (B, D), 2025 AN Q57 (33), 2024 FN Q11 (A), 2024 AN Q16 (A, B), 2023 FN Q62 (6), 2021 AN Q26 (698),
 * 2020 FN Q51 (4), 2019 FN Q20 (B), 2017 AN Q54 (52). Program compiled and run with gcc: the sizing arithmetic of the paper.
 */
export const chapterD7: Topic = {
  id: "cs.db.v2.idx7",
  title: "File organisation and indexing",
  no: "D7",
  book: [
    { t: "p", text: "A database lives on a disk, and a disk is read in **blocks** of a few kilobytes. Reading a block takes milliseconds, a million times longer than a processor instruction, so the speed of a query is the **number of blocks it reads**. All of file organisation and indexing is the art of answering a question while touching as few blocks as possible: finding one customer among a hundred million without reading them all." },
    { t: "p", text: "Ten real GATE questions come from this part, 15 marks. Half are sizing arithmetic (how many blocks does an index take, what is the order of a B+ tree, how many disk accesses does a search need); the others ask about B+ tree behaviour (splits, occupancy) and about which organisations suit which operations. Everything rests on one idea, the **fan-out** of a block: how many entries it holds." },
    { t: "p", text: "By the end of this chapter you will be able to:" },
    { t: "ul", items: ["compute how many records and index entries fit in a block, and how many blocks a file or an index takes;", "compare heap, sorted and hashed files by the cost of a scan, a search and an insert;", "tell primary, clustering and secondary indexes, and dense and sparse indexes, apart;", "compute the order and height of a B or B+ tree;", "insert into a B+ tree, with the splits, and use the copy-up rule;", "state which parts of a B+ tree are at least half full, and what leaves and internal nodes hold."] },

    { t: "h2", text: "Blocks, records and the cost of access" },
    { t: "p", text: "Records are packed into blocks. With a block of B bytes and fixed-length records of R bytes, the **blocking factor** is bfr = ⌊B ÷ R⌋ records per block (records are not split across blocks in the questions). A file of N records then occupies ⌈N ÷ bfr⌉ blocks. GATE 2023: 25 000 records of 100 bytes in 1024-byte blocks give bfr = 10 and 2500 blocks." },
    { t: "p", text: "The same counting applies to an **index file**: an index entry (a key plus a pointer) is smaller than a record, so many more fit in a block. The number of blocks of an index is ⌈entries ÷ entries per block⌉. The cost of an operation is counted in **block accesses**; the computation inside a block is free." },
    { t: "fig", id: "d7-f1" },
    { t: "h2", text: "File organisations" },
    { t: "p", text: "In a **heap file** records are stored in no particular order, at the end. Inserting is cheap (one block), but a search must scan the file: on average half its blocks, all of them if the key is absent. In a **sorted (ordered) file** the records are in key order. A **binary search** over b blocks takes ⌈log₂ b⌉ block accesses, and a range query reads consecutive blocks. Inserting is costly: records after the insertion point must move." },
    { t: "p", text: "In a **hashed file** a hash function of the key chooses a bucket (a block). An equality search takes about one block access; a range search or an ordered scan is not supported. For a **full scan** of the file, the heap and the sorted file are both efficient: they read the blocks one after another, in order. GATE 2024 asks which file organisations are I/O efficient for the scan operation: **sorted and heap (A and B)**; an unclustered tree or hash index points to records scattered over the file, so scanning through it costs about one block read per record." },
    { t: "ex", id: "d7-e1" },
    { t: "table", head: ["Organisation", "Scan", "Equality search", "Range search", "Insert"], rows: [
      ["Heap", "b blocks", "b ÷ 2 on average", "b", "1 (append)"], ["Sorted", "b", "⌈log₂ b⌉", "log₂ b + the range", "costly (shift)"], ["Hashed", "about b", "about 1", "not supported", "about 1"], ["B+ tree index", "leaf chain", "height + 1", "height + range", "height + 1 (splits rare)"],
    ], caption: "Cost in block accesses of the basic operations." },

    { t: "h2", text: "Indexes: primary, clustering, secondary; dense and sparse" },
    { t: "p", text: "An **index** is a small file of (search key, pointer) entries that lets the system find a record without scanning. A **primary index** is on the ordering key of a sorted data file (the primary key): it has one entry per **block**, holding the key of the block's first record (the **block anchor**) and a pointer to the block. A **clustering index** is on a non-key ordering attribute: one entry per distinct value. A **secondary index** is on an attribute by which the file is **not** ordered: it must have an entry for **every record** (or every value), because the records are scattered." },
    { t: "p", text: "A **dense** index has an index entry for **every search-key value** in the data file; a **sparse** index has entries for only **some** (for example one per block). A sparse index is smaller, but it needs the data file to be sorted on the key, so that the index can lead to the right block and the search can continue inside it. A secondary index must be dense. GATE 2026 gives two statements. 'A hash index must be dense': **true**, because a hash index looks up an exact key value in a bucket, and there is no order to skip along. 'A B+ tree index can be sparse': **true**, as a primary B+ tree index over a sorted file can hold one key per block. The pair is **both true (A)** under the standard textbook definitions; the book flags it for the owner to confirm against the official key." },
    { t: "ex", id: "d7-e2" },
    { t: "p", text: "GATE 2021 sizes a **dense secondary index**: 1 50 000 student records, 4096-byte blocks, a candidate key ANum of 12 bytes and a record pointer of 7 bytes, and an index entry (ANum, pointer) with no splitting across blocks. An entry is 12 + 7 = 19 bytes, so a block holds ⌊4096 ÷ 19⌋ = 215 entries. The index has one entry per record: ⌈150 000 ÷ 215⌉ = ⌈697.67⌉ = **698 blocks**." },
    { t: "ex", id: "d7-e3" },
    { t: "p", text: "GATE 2023 sizes a **primary index** and the search through it. The data file has 2500 blocks of 10 records. The index has one entry per data block: a block anchor (the 15-byte primary key) and a 5-byte block pointer, 20 bytes per entry, so a 1024-byte index block holds ⌊1024 ÷ 20⌋ = 51 entries. The index file has ⌈2500 ÷ 51⌉ = ⌈49.02⌉ = 50 blocks. A binary search over 50 blocks takes ⌈log₂ 50⌉ = **6** block accesses to identify the data block." },
    { t: "ex", id: "d7-e4" },
    { t: "p", text: "A **multilevel index** puts an index on the index: the first-level index is itself a sorted file, so a second-level index with one entry per first-level block can be built, and so on, until the top level fits in one block. A search then reads one block per level plus the data block. This is the idea that the B+ tree improves on, because a multilevel index of a sorted file is hard to keep up to date when records are inserted." },

    { t: "h2", text: "B trees and B+ trees" },
    { t: "p", text: "A **B+ tree** is a balanced search tree designed for disk: each node is a block, and it holds many keys, so the tree is very **shallow** (three or four levels for hundreds of millions of records). It is **height balanced**: all leaves are at the same depth. The keys within a node are kept **sorted**." },
    { t: "p", text: "In a B+ tree the **leaf nodes hold all the keys** with their pointers to the data records, and the leaves are chained together by a **next-leaf pointer** so that a range scan follows the chain. The **internal nodes hold only keys as signposts and pointers to children**; they hold **no pointers to data records**. (In a **B tree**, by contrast, internal nodes also hold keys with record pointers, so a key appears once in the whole tree.) That is the false statement in GATE 2019: 'non-leaf nodes have pointers to data records' is **not correct (B)**; the other three (height balanced, sorted keys, leaves linked) are true." },
    { t: "ex", id: "d7-e5" },
    { t: "trap", i: 0 },
    { t: "p", text: "**Occupancy.** Every node except the root must be **at least half full**, so that the tree stays shallow and space is not wasted. The **root** is the exception: it may hold as little as one key (two children) or, if it is a leaf, a single key. So the requirement of at least 50 percent occupancy is relaxed only for **the root node**: GATE 2024, **option A**." },
    { t: "p", text: "**The order.** The **order** p of a B+ tree is the maximum number of **child pointers** of an internal node. An internal node holds up to p pointers and p − 1 keys. The block must hold them: p × (pointer size) + (p − 1) × (key size) ≤ block size. GATE 2017: key 8 bytes, block pointer 2 bytes, block 512 bytes: 2p + 8(p − 1) ≤ 512, so 10p ≤ 520 and the maximum order is **p = 52**." },
    { t: "ex", id: "d7-e6" },
    { t: "p", text: "**The height.** With fan-out p, a tree of h levels can address about p^h entries at best. GATE 2020: a block of 4 KB, a key of 12 bytes and a pointer of 8 bytes, one million records, each record one block. The order is the largest p with 8p + 12(p − 1) ≤ 4096: 20p ≤ 4108, p = 205. A leaf holds up to 204 keys (each with its record pointer, and a next-leaf pointer). The best case, a full tree: one million entries need ⌈10⁶ ÷ 204⌉ = 4902 leaves; they need ⌈4902 ÷ 205⌉ = 24 nodes above, then one root: **three levels** of tree nodes. A search reads one block per level, three, plus the record's own block: the minimum number of disk accesses is **4**." },
    { t: "code", text: `#include <stdio.h>

int main(void) {
    /* GATE 2023 FN Q62: 25000 records of 100 B in 1024 B blocks; index entries of 15 + 5 B */
    int data_blocks = (25000 + 1024 / 100 - 1) / (1024 / 100);       /* 10 records per block */
    int per_index_block = 1024 / 20;
    int index_blocks = (data_blocks + per_index_block - 1) / per_index_block;
    int steps = 0;
    for (int b = 1; b < index_blocks; b *= 2) steps++;                /* ceil(log2 of the index blocks) */

    /* GATE 2021 AN Q26: dense index, 150000 entries of 12 + 7 bytes in 4096-byte blocks */
    int per = 4096 / 19, blocks = (150000 + per - 1) / per;

    /* GATE 2020 FN Q51: order from 8p + 12(p-1) <= 4096; levels needed for one million records */
    int p = 1;
    while (8 * (p + 1) + 12 * p <= 4096) p++;
    long nodes = (1000000 + (p - 1) - 1) / (p - 1);                   /* leaves, each with p - 1 keys */
    int levels = 1;
    while (nodes > 1) { nodes = (nodes + p - 1) / p; levels++; }

    /* GATE 2017 AN Q54: 2p + 8(p - 1) <= 512 */
    int q = 1;
    while (2 * (q + 1) + 8 * q <= 512) q++;
    printf("%d %d %d %d\\n", steps, blocks, levels + 1, q);            /* the data block adds one access */
    return 0;
}`, out: "6 698 4 52", file: "index_sizes.c" },
    { t: "ex", id: "d7-e7" },
    { t: "fig", id: "d7-f2" },

    { t: "h2", text: "Insertion into a B+ tree" },
    { t: "p", text: "To insert a key: search for the leaf where it belongs; if the leaf has room, insert it in order. If the leaf is **full**, it **splits**: the leaf's keys, with the new one, are divided into two leaves, and a key is sent up to the parent as a new signpost. If the parent is full too, it splits in turn, and the splitting can go all the way to the root, which then splits into two nodes under a **new root**: this is the only way the tree gets **taller**." },
    { t: "p", text: "Two conventions differ in what goes up. When a **leaf** splits, the key sent up is **copied up** (it stays in the leaf: the smallest key of the new right leaf). When an **internal node** splits, its middle key is **pushed up** (it leaves the node, and exists only in the parent). The questions state the convention they use." },
    { t: "p", text: "GATE 2025 has a B+ tree whose root holds the keys 6, 12, 19 (a node holds at most 3 keys) over four full leaves (1, 3, 4), (7, 9, 10), (13, 15, 17), (20, 21, 22), and inserts 23. The key goes to the last leaf, which is full: it splits. A new key is copied up into the root, which is also full: the root splits and a new root is created. Hence: at least one node splits (**B**), the number of nodes increases (C is false), the height increases (**D**), and A is false. The answer is **B and D**." },
    { t: "ex", id: "d7-e8" },
    { t: "p", text: "GATE 2025 AN works the convention in detail. Each node holds at most four keys. A root-to-leaf path is A = (49, 77, 83), B = (7, 19, 33, 44), C = (20*, 22*, 25*, 26*), and a pointer between two keys k₁ and k₂ leads to a subtree of keys in [k₁, k₂). Insert 23. It belongs in the leaf C, which is full: five keys 20, 22, 23, 25, 26 split into (20, 22) and (23, 25, 26), and the smallest key of the new leaf, 23, is copied up into B. B now has five keys 7, 19, 23, 33, 44 and splits: its middle key 23 is pushed up to A, and B becomes (7, 19) and a new node (33, 44) holding the leaf pointers. The leaf with 25* is the one starting at 23, whose parent is now the node whose keys are (33, 44), because the pointer at the start of that node covers [23, 33). The smallest key in that parent is **33**, whichever way the leaf is split, which is why the question can be asked. (The count depends on the copy-up convention.)" },
    { t: "ex", id: "d7-e9" },
    { t: "p", text: "**Deletion** removes the key from its leaf; if the leaf falls below half full, it **borrows** a key from a sibling or **merges** with it, and the change may propagate upward. Insertions and deletions never leave the tree unbalanced, and every operation reads and writes one path of blocks, which is the reason the B+ tree is the standard index." },

    { t: "h2", text: "Hash indexes and choosing an index" },
    { t: "p", text: "A **hash index** maps a key to a bucket by a hash function. It makes equality lookups cost about one block, but it cannot answer range queries or ordered scans, and with **static hashing** the buckets overflow as the file grows (**dynamic** schemes, extendible and linear hashing, grow the directory). Because each key value is looked up exactly, a hash index is a **dense** index." },
    { t: "p", text: "Choose by the query. **Equality only**: hash. **Range or order**: B+ tree. **Few updates, read many**: more indexes. **Many updates**: fewer, since every index must be updated. And remember that an index on an attribute that the file is not sorted on (unclustered) costs one block per matching record, so for a query that matches most of the file a plain scan is cheaper." },

    { t: "h2", text: "Chapter summary" },
    { t: "ul", items: ["Blocking factor = ⌊block ÷ record⌋; blocks = ⌈records ÷ bfr⌉; the cost is counted in block accesses.", "Heap: cheap insert, scan to search. Sorted: ⌈log₂ b⌉ search. Hashed: about 1 for equality, no ranges. Scan is efficient for heap and sorted files.", "Primary index: one entry per block (sparse, anchor keys); secondary index: one entry per record (dense). Hash index is dense; a B+ tree index can be sparse.", "Index blocks = ⌈entries ÷ (block ÷ entry size)⌉; a binary search over b index blocks takes ⌈log₂ b⌉.", "B+ tree: leaves hold the keys and are chained; internal nodes hold signposts and no data pointers; every node but the root is at least half full.", "Order p: p × pointer + (p − 1) × key ≤ block. Height from the fan-out.", "Insert: a full leaf splits (copy up); a full internal node splits (push up); the root splitting makes the tree one level taller."] },
    { t: "gate" },
  ],
  blocks: [
    { type: "figure", id: "d7-f1", caption: "How the numbers of GATE 2023 FN Q62 build up. Every step is a division by what fits in a block.", alt: "A table of the sizing steps from records to index blocks to search accesses.", fig: { kind: "trace", title: "25 000 records of 100 bytes, 1024-byte blocks", cols: ["quantity", "calculation", "value"], rows: [
      { cells: ["records per data block", "⌊1024 ÷ 100⌋", 10] }, { cells: ["data blocks", "25 000 ÷ 10", 2500] }, { cells: ["index entry", "15 + 5 bytes", 20] }, { cells: ["entries per index block", "⌊1024 ÷ 20⌋", 51] }, { cells: ["index blocks", "⌈2500 ÷ 51⌉", 50] }, { cells: ["accesses to find the data block", "⌈log₂ 50⌉", 6], tone: "ok" },
    ] } },
    { type: "figure", id: "d7-f2", caption: "The B+ tree of GATE 2025 FN Q21 before the insertion of 23: a full root over four full leaves. The insertion splits the last leaf, then the root, and the tree grows by a level.", alt: "A tree with a root holding 6, 12 and 19 and four leaves of three keys each.", fig: { kind: "tree", title: "Order 4 (3 keys per node)", root: { label: "6 | 12 | 19", kids: [
      { label: "1 | 3 | 4" }, { label: "7 | 9 | 10" }, { label: "13 | 15 | 17" }, { label: "20 | 21 | 22", tone: "hl" },
    ] } } },

    { type: "example", id: "d7-e1", level: "gate", title: "GATE CS 2024 (afternoon), Q16 · 1 mark · MSQ: file organisations efficient for a scan", file: "gate2024_an_q16.txt", given: `Which file organisations are I/O efficient for the scan operation? A) sorted   B) heap   C) unclustered tree index   D) unclustered hash index`, find: "The efficient organisations.", steps: [
      { say: "A scan reads every record. Sorted and heap files read the blocks in order, once each.", result: "A, B" },
      { say: "An unclustered index points to scattered records: about one block read per record.", result: "C, D inefficient" },
    ], answer: "A, B", check: "Scan cost is the number of blocks of the file for A and B." },
    { type: "example", id: "d7-e2", level: "gate", title: "GATE CS 2026 (afternoon), Q46 · 2 marks · dense and sparse indexes", file: "gate2026_an_q46.txt", given: `S1: a hash index must be a dense index. S2: a B+ tree index can be a sparse index.
A) both true   B) both false   C) S1 true, S2 false   D) S1 false, S2 true`, find: "The correct option.", steps: [
      { say: "A hash index finds an exact key value in a bucket: every key value has an entry.", result: "S1 true" },
      { say: "A B+ tree used as the primary index of a sorted file may hold one key per block.", result: "S2 true" },
    ], answer: "A (flagged for the owner to confirm against the official key)", check: "Dense: an entry for every search-key value. Sparse: entries for some." },
    { type: "example", id: "d7-e3", level: "gate", title: "GATE CS 2021 (afternoon), Q26 · 1 mark · blocks of a dense index", file: "gate2021_an_q26.txt", given: `150 000 student records, blocks of 4096 bytes, sorted on RollNo; a record pointer is 7 bytes; candidate key ANum of 12 bytes. An index file with entries (ANum, record pointer) is built; entries are not split across blocks. The number of blocks in the index file?`, find: "The index blocks.", steps: [
      { say: "Entry = 12 + 7 = 19 bytes; entries per block = ⌊4096 ÷ 19⌋.", result: "215" },
      { say: "One entry per record: ⌈150 000 ÷ 215⌉.", result: "698" },
    ], answer: "698", check: "The program in this chapter prints 698." },
    { type: "example", id: "d7-e4", level: "gate", title: "GATE CS 2023 (forenoon), Q62 · 2 marks · accesses to find the data block", file: "gate2023_fn_q62.txt", given: `25 000 records of 100 bytes (key 15 bytes), block-aligned, in an ordered file; a primary index with entries (key, 5-byte block pointer), blocks of 1024 bytes, binary search on the index file. The worst-case number of block accesses to identify the data block?`, find: "The accesses.", steps: [
      { say: "2500 data blocks; 51 index entries per block; ⌈2500 ÷ 51⌉.", result: "50 index blocks" },
      { say: "⌈log₂ 50⌉.", result: "6" },
    ], answer: "6", check: "The question asks only to identify the data block, so there is no extra data access." },
    { type: "example", id: "d7-e5", level: "gate", title: "GATE CS 2019 (forenoon), Q20 and 2024 (forenoon), Q11 · statements on the B+ tree", file: "gate2019_fn_q20.txt", given: `2019: which is NOT correct about a B+ tree index? A) it is height balanced   B) non-leaf nodes have pointers to data records   C) key values in each node are sorted   D) each leaf has a pointer to the next leaf. 2024: the 50% occupancy requirement of a B+ tree is relaxed for A) only the root   B) all leaf nodes   C) all internal nodes   D) only the leftmost leaf.`, find: "The two answers.", steps: [
      { say: "In a B+ tree the data pointers are in the leaves only; internal nodes are signposts.", result: "2019: B" },
      { say: "Every node except the root must be at least half full.", result: "2024: A" },
    ], answer: "B; A", check: "In a B tree the internal nodes do hold record pointers." },
    { type: "example", id: "d7-e6", level: "gate", title: "GATE CS 2017 (afternoon), Q54 · 2 marks · the order from the block size", file: "gate2017_an_q54.txt", given: `A B+ tree with an 8-byte search key, 512-byte blocks and a 2-byte block pointer. The maximum order?`, find: "The order.", steps: [
      { say: "An internal node has p pointers and p − 1 keys: 2p + 8(p − 1) ≤ 512.", result: "10p ≤ 520" },
    ], answer: "52", check: "The program prints 52." },
    { type: "example", id: "d7-e7", level: "gate", title: "GATE CS 2020 (forenoon), Q51 · 2 marks · accesses to find a record", file: "gate2020_fn_q51.txt", given: `A B+ tree on a 4 KB block disk; key 12 bytes, pointer 8 bytes; one million records, each in one block; nothing in memory. The minimum number of disk accesses to retrieve any record?`, find: "The accesses.", steps: [
      { say: "Order p: 8p + 12(p − 1) ≤ 4096 gives p = 205; a leaf holds 204 keys.", result: "fan-out 205" },
      { say: "Leaves: ⌈10⁶ ÷ 204⌉ = 4902; above them 24 nodes; then the root: 3 levels.", result: "3 block reads" },
      { say: "Add the record's own block.", result: "4" },
    ], answer: "4", check: "The program prints 4: three levels plus the data block." },
    { type: "example", id: "d7-e8", level: "gate", title: "GATE CS 2025 (forenoon), Q21 · 1 mark · MSQ: inserting 23 in a full B+ tree", file: "gate2025_fn_q21.txt", given: `A B+ tree with 5 nodes and at most 3 keys per node: root (6, 12, 19) over leaves (1,3,4), (7,9,10), (13,15,17), (20,21,22). The value 23 is inserted. Which are correct? A) no node splits   B) at least one node splits and redistributes   C) the total number of nodes stays the same   D) the height of the tree increases`, find: "The correct statements.", steps: [
      { say: "23 goes to the last leaf, which is full: it splits; the new leaf's smallest key goes up to the root.", result: "leaf splits" },
      { say: "The root is full too: it splits and a new root is created.", result: "height + 1, more nodes" },
    ], answer: "B, D", check: "A root split is the only way a B+ tree grows taller." },
    { type: "example", id: "d7-e9", level: "gate", title: "GATE CS 2025 (afternoon), Q57 · 2 marks · the key in the parent after a split", file: "gate2025_an_q57.txt", given: `A B+ tree, at most four keys per node; a root-to-leaf path A = (49, 77, 83), B = (7, 19, 33, 44), C = (20*, 22*, 25*, 26*); a pointer between k1 and k2 leads to keys in [k1, k2); a new leaf's smallest key is copied up. Insert 23. The smallest key value in the parent of the leaf containing 25* is?`, find: "The key.", steps: [
      { say: "C splits into (20, 22) and (23, 25, 26); 23 is copied up into B, giving 7, 19, 23, 33, 44.", result: "B overflows" },
      { say: "B splits: 23 is pushed up to A; the right half is (33, 44) and holds the pointer to the leaf starting at 23.", result: "parent = (33, 44)" },
    ], answer: "33", check: "The result is the same whichever way the five-key leaf is divided." },

    { type: "trap", wrong: "A B+ tree's internal nodes point to the data records.", tempting: "They are part of the index, so they should lead to the data.", whyWrong: "Only the leaves hold the pointers to the records. Internal nodes hold keys as signposts and pointers to child nodes. That makes them smaller, so more fit in a block and the tree is shallower. (A B tree stores record pointers in internal nodes too.)", rule: "B+ tree: data pointers in the leaves only; leaves are chained.", ex: { text: "GATE 2019: 'non-leaf nodes have pointers to data records' is the incorrect statement." } },

    { type: "gate", text: "Real GATE questions solved in this chapter, ten of them: 2026 AN Q46 · 2025 FN Q21 · 2025 AN Q57 · 2024 FN Q11 · 2024 AN Q16 · 2023 FN Q62 · 2021 AN Q26 · 2020 FN Q51 · 2019 FN Q20 · 2017 AN Q54. Everything is a division by what fits in a block." },
    { type: "recall", cards: [
      { q: "Blocking factor?", a: "⌊block size ÷ record size⌋." },
      { q: "Cost of a binary search over b blocks?", a: "⌈log₂ b⌉ block accesses." },
      { q: "Primary index entries?", a: "One per data block (the block anchor)." },
      { q: "Dense against sparse?", a: "Dense: an entry for every key value. Sparse: entries for some." },
      { q: "Must a secondary index be dense?", a: "Yes." },
      { q: "What do internal nodes of a B+ tree hold?", a: "Signpost keys and child pointers, no data pointers." },
      { q: "Which node may be under half full?", a: "Only the root." },
      { q: "Order p of a B+ tree?", a: "Largest p with p × pointer + (p − 1) × key ≤ block size." },
      { q: "What makes a B+ tree taller?", a: "A split of the root." },
      { q: "Hash index good for?", a: "Equality lookups; not ranges." },
    ] },
    { type: "check", questions: [
      { id: "d7c1", kind: "NAT", marks: 1, q: "Blocks are 1024 bytes and records 150 bytes. The blocking factor is", answer: "6", solution: "⌊1024 ÷ 150⌋ = 6." },
      { id: "d7c2", kind: "NAT", marks: 2, q: "A file has 10 000 records, 5 per block, and is sorted. A binary search for a key takes at most how many block accesses?", answer: "11", solution: "2000 blocks; ⌈log₂ 2000⌉ = 11." },
      { id: "d7c3", kind: "NAT", marks: 2, q: "A B+ tree with a 4-byte key, 4-byte pointer and 64-byte blocks has an order of", answer: "8", solution: "4p + 4(p − 1) ≤ 64 gives 8p ≤ 68, p = 8." },
      { id: "d7c4", kind: "MSQ", marks: 2, q: "Which are true of a B+ tree?", options: ["Leaves are linked", "All data pointers are in the leaves", "Every node, including the root, is at least half full", "All leaves are at the same depth"], answer: "A, B, D", solution: "The root is exempt from the occupancy rule." },
      { id: "d7c5", kind: "MCQ", marks: 1, q: "Which index suits a range query?", options: ["Hash index", "B+ tree", "Both equally", "Neither"], answer: "B", solution: "Keys in a B+ tree are sorted and leaves are chained." },
      { id: "d7c6", kind: "NAT", marks: 2, q: "A dense index has 100 000 entries of 10 bytes in 1000-byte blocks. The number of index blocks is", answer: "1000", solution: "100 entries per block; 100 000 ÷ 100." },
      { id: "d7c7", kind: "MCQ", marks: 1, q: "A secondary index on a non-ordering attribute is", options: ["Sparse", "Dense", "Always clustered", "Impossible"], answer: "B", solution: "The records are scattered, so every one needs an entry." },
      { id: "d7c8", kind: "NAT", marks: 2, q: "A B+ tree has order 4 (at most 3 keys per node) and all three levels full. The maximum number of keys in its leaves is", answer: "48", solution: "A full tree of three levels has 1 root, 4 nodes below it and 16 leaves; 16 leaves × 3 keys = 48 keys." },
    ] },
    { type: "practice", links: [{ label: "Real GATE questions on indexing", sub: "Databases", href: "/topics/database-management-systems-dbms" }, { label: "Transactions", sub: "the next chapter", href: "/study/transactions" }] },
    { type: "links", prereq: ["Database foundations (D0)", "Memory and disks (Computer Organisation O5)"], usedIn: ["Practice (D10)"], cross: ["Data Structures: balanced trees"] },
  ],
};
