"""One-off: adds the worked solutions of the 15 Data Structures PYQs that had no explanation in their lessons
(each: a section in the chapter that teaches the idea, an example block, and where it helps a figure)."""
import re

BASE = "D:/0-UI/r2ma-stable/content/study/CS/"

def ex(eid, title, file, given, find, steps, answer, check):
    st = ",\n      ".join('{ say: "%s", result: "%s" }' % (a, b) for a, b in steps)
    return ('    { type: "example", id: "%s", level: "gate", title: "%s", file: "%s", given: `%s`, find: "%s", steps: [\n      %s,\n    ], answer: "%s", check: "%s" },\n'
            % (eid, title, file, given, find, st, answer, check))

CH = {}

# ---------------------------------------------------------------- D10 heaps
CH["pds-d10"] = dict(prefix="d10x", nodes=[
    ('h4', "GATE 2024 (forenoon), Q42: the first three elements of a heapified array"),
    ('p', "An array of ten numbers is **heapified** and the question asks for the first three elements of the result. Heapify here means the bottom-up build of a **max-heap** (the options start with the largest value, 131). Start at the last internal node, index 5 (1-based), and sift each node down, moving to index 1."),
    ('fig', "d10x-f1"),
    ('ex', "d10x-e1"),
    ('p', "**What it tests.** Doing the build in the right order: indices n/2 down to 1, each one sifted down fully before moving to the one before it. Marks are lost by building top-down (inserting one at a time), which gives a different array."),
    ('h4', "Three questions about where the extreme elements sit"),
    ('p', "Three short questions use the same fact: in a heap of n elements the **leaves are the last ⌈n/2⌉ positions** and hold no ordering relative to each other. The **maximum of a min-heap** is therefore at a leaf, and finding it means looking at all ⌈n/2⌉ leaves: Θ(n). In a heap of 1023 elements there are 512 leaves, so the fewest comparisons to find the maximum are 512 − 1 = **511** (GATE 2020). GATE 2021 asks the worst-case time of an optimal algorithm for the maximum of a min-heap: **Θ(n)**."),
    ('ex', "d10x-e2"),
    ('p', "GATE 2019 gives four statements about heaps. **I.** The smallest element of a max-heap is always at a leaf: true (an internal node is at least as big as its children, so it cannot be the smallest unless equal to them). **II.** The second largest is always a child of the root: true (it must be below the largest, and every element other than the root descends from a child of the root, the bigger of which is the second largest). **III.** A max-heap can be built from a BST in Θ(n): true (copy the n keys to an array and build bottom-up in Θ(n)). **IV.** A BST can be built from a max-heap in Θ(n): false, since that would sort the elements in linear time and sorting needs Ω(n log n) comparisons. The true ones are **I, II and III (A)**."),
    ('ex', "d10x-e3"),
],
blocks=[
    '    { type: "figure", id: "d10x-f1", caption: "The heapified array of GATE 2024 FN Q42 drawn as a tree and as an array. The first three elements, 131, 111 and 90, are the root and its two children.", alt: "A heap of ten values drawn as a tree and as an array with the first three highlighted.", fig: { kind: "heap", title: "After the bottom-up build", values: [131, 111, 90, 101, 93, 75, 33, 11, 44, 82], tones: { 1: "hl", 2: "hl", 3: "hl" } } },\n',
    ex("d10x-e1", "GATE CS 2024 (forenoon), Q42 · 2 marks · MCQ: heapify and read the top three", "gate2024_fn_q42.txt",
       "Array [82, 101, 90, 11, 111, 75, 33, 131, 44, 93] is heapified. The first three elements of the heapified array are?\nA) 82, 90, 101   B) 82, 11, 93   C) 131, 11, 93   D) 131, 111, 90",
       "The first three elements.",
       [("Build bottom-up from index 5 (1-based). Index 5 (111) has the child 93: no change.", "[82,101,90,11,111,75,33,131,44,93]"),
        ("Index 4 (11) has children 131 and 44: swap with 131.", "[82,101,90,131,111,75,33,11,44,93]"),
        ("Index 3 (90) has children 75 and 33: no change. Index 2 (101) has children 131 and 111: swap with 131; 101 stays at index 4 (children 11 and 44).", "[82,131,90,101,111,75,33,11,44,93]"),
        ("Index 1 (82): swap with 131; 82 at index 2 swaps with 111 (children 101, 111); 82 at index 5 swaps with 93.", "[131,111,90,101,93,75,33,11,44,82]"),
       ], "D (131, 111, 90)", "Every parent is at least its children in [131,111,90,101,93,75,33,11,44,82]; a program that runs the build confirms it."),
    ex("d10x-e2", "GATE CS 2020 (forenoon), Q36 and 2021 (afternoon), Q21 · where the maximum of a min-heap is", "gate2020_fn_q36.txt",
       "2020: the array form of a binary min-heap with 1023 elements: the minimum number of comparisons to find the maximum? 2021: the worst-case time of an optimal algorithm for the maximum of a min-heap of n elements?\nA) Θ(1)   B) Θ(log n)   C) Θ(n)   D) Θ(n log n)",
       "The comparisons and the time.",
       [("The maximum of a min-heap is at a leaf; a heap of 1023 elements has the last 512 indices as leaves.", "512 candidates"),
        ("Finding the largest of 512 unordered values needs 511 comparisons.", "511"),
        ("In general ⌈n/2⌉ candidates: Θ(n).", "Θ(n)")],
       "511; C", "No leaf can be skipped: any one of them could be the maximum."),
    ex("d10x-e3", "GATE CS 2019 (forenoon), Q38 · 2 marks · MCQ: four statements about heaps and BSTs", "gate2019_fn_q38.txt",
       "I. The smallest element in a max-heap is always at a leaf. II. The second largest element in a max-heap is always a child of the root. III. A max-heap can be constructed from a BST in Θ(n). IV. A BST can be constructed from a max-heap in Θ(n).\nA) I, II and III   B) I, II and IV   C) I, III and IV   D) II, III and IV",
       "The true statements.",
       [("I and II follow from the heap property.", "true"), ("III: copy the keys, run the bottom-up build in Θ(n).", "true"), ("IV would sort in linear time, which cannot be done by comparisons.", "false")],
       "A", "Anything that would sort n keys in Θ(n) is false."),
])

# ---------------------------------------------------------------- D8 BST
CH["pds-d8"] = dict(prefix="d8x", nodes=[
    ('h4', "Five questions on what a BST fixes and what it does not"),
    ('p', "A BST's **in-order traversal is the sorted order of its keys, whatever the insertion order**. The shape depends on the insertion order; the sorted sequence does not. GATE 2024 gives a set V of distinct integers inserted in an unknown order and asks which traversal can be determined from V alone: only the **in-order (A)**. The root, the pre-order and the post-order all depend on the order of insertion."),
    ('p', "**Heights.** A BST of 15 nodes has the smallest height when it is as full as possible: 1 + 2 + 4 + 8 = 15, a perfect tree of height 3. It has the largest height when every node has one child: a chain of 15 nodes, height 14. The answer is **3 and 14 (B)** (GATE 2017, with the height of a single node counted as 0)."),
    ('p', "**A smaller element than the maximum.** GATE 2021: pick any element that is smaller than the maximum of a BST of n distinct elements. If the root has a right child, the root is smaller than the maximum, so return it. If it has no right child, the root is the maximum, and the root's left child (it must exist when n ≥ 2) is smaller. Either way it takes **Θ(1)** (option D); no search is needed."),
    ('p', "**A range query.** In a balanced BST with n elements, reporting all keys in [a, b] with k of them: find a in Θ(log n), then walk in-order until b, visiting k nodes and O(log n) extra: **Θ(log n + k) (B)**."),
    ('fig', "d8x-f1"),
    ('ex', "d8x-e1"),
    ('p', "**Rebuilding a BST from a traversal.** GATE 2017 gives the pre-order 12, 8, 6, 2, 7, 9, 10, 16, 15, 19, 17, 20 of a BST and asks for the post-order. The first value is the root, 12. The keys smaller than 12 that follow (8, 6, 2, 7, 9, 10) form the left subtree and the rest (16, 15, 19, 17, 20) the right. Repeat: the left subtree's root is 8, with 6, 2, 7 on its left and 9, 10 on its right; 6 has children 2 and 7; 9 has the right child 10. The right subtree's root is 16 with 15 on the left and 19, 17, 20 on the right; 19 has children 17 and 20. Post-order (left, right, root): **2, 7, 6, 10, 9, 8, 15, 17, 20, 19, 16, 12 (B)**."),
    ('ex', "d8x-e2"),
],
blocks=[
    '    { type: "figure", id: "d8x-f1", caption: "The BST rebuilt from the pre-order of GATE 2017 AN Q63. Reading the tree left to right, bottom to top, gives the post-order.", alt: "A binary search tree with root 12 and the subtrees built from the pre-order sequence.", fig: { kind: "tree", title: "BST from the pre-order 12, 8, 6, 2, 7, 9, 10, 16, 15, 19, 17, 20", root: { label: 12, kids: [ { label: 8, kids: [ { label: 6, kids: [ { label: 2 }, { label: 7 } ] }, { label: 9, kids: [ null, { label: 10 } ] } ] }, { label: 16, kids: [ { label: 15 }, { label: 19, kids: [ { label: 17 }, { label: 20 } ] } ] } ] } } },\n',
    ex("d8x-e1", "GATE CS 2024 (afternoon), Q40, 2021 (forenoon), Q63, 2020 (forenoon), Q47 and 2017 (forenoon), Q33 · what a BST fixes", "gate2024_an_q40.txt",
       "2024: the set V is inserted in an unknown order; which traversal can be determined from V? A) in-order  B) root  C) pre-order  D) post-order. 2021: the time to pick an element smaller than the maximum of a BST with n distinct elements? 2020: the worst case of reporting all k elements in [a, b] in a balanced BST of n elements? 2017: the minimum and maximum height of a BST with 15 nodes (a single node has height 0)?",
       "The four answers.",
       [("The in-order traversal of a BST is sorted, whatever the insertion order.", "A: in-order"), ("The root, or its left child, is smaller than the maximum: no search.", "Θ(1)"), ("Locate a in Θ(log n), then k steps of the in-order walk.", "Θ(log n + k)"), ("A perfect tree of 15 nodes has height 3; a chain has height 14.", "3 and 14")],
       "A; Θ(1); Θ(log n + k); B (3 and 14)", "Shape depends on the insertion order; the sorted sequence does not."),
    ex("d8x-e2", "GATE CS 2017 (afternoon), Q63 · 2 marks · MCQ: post-order from a pre-order", "gate2017_an_q63.txt",
       "The pre-order traversal of a BST is 12, 8, 6, 2, 7, 9, 10, 16, 15, 19, 17, 20. The post-order traversal is?\nA) 2, 6, 7, 8, 9, 10, 12, 15, 16, 17, 19, 20   B) 2, 7, 6, 10, 9, 8, 15, 17, 20, 19, 16, 12   C) 7, 2, 6, 8, 9, 10, 20, 17, 19, 15, 16, 12   D) 7, 6, 2, 10, 9, 8, 15, 16, 17, 20, 19, 12",
       "The post-order sequence.",
       [("The first value is the root; the following smaller values form the left subtree.", "root 12; left 8, 6, 2, 7, 9, 10; right 16, 15, 19, 17, 20"), ("Split each subtree the same way (first value is its root).", "8: 6(2, 7) and 9(–, 10); 16: 15 and 19(17, 20)"), ("Write left, right, root.", "2, 7, 6, 10, 9, 8, 15, 17, 20, 19, 16, 12")],
       "B", "Option A is the in-order (sorted) sequence; the post-order always ends with the root."),
])

# ---------------------------------------------------------------- D9 AVL
CH["pds-d9"] = dict(prefix="d9x", nodes=[
    ('h4', "GATE 2020 (forenoon), Q23: inserting n² elements into an AVL tree of n elements"),
    ('p', "Each insertion into an AVL tree costs Θ(log m) where m is the current size (the height is Θ(log m), and the rebalancing after an insert needs at most one or two rotations). The size grows from n to n + n², so every insertion costs Θ(log n²) = Θ(log n). For n² insertions the total is **Θ(n² log n) (C)**."),
    ('ex', "d9x-e1"),
    ('p', "**What it tests.** Using log(n + n²) = Θ(log n), and not multiplying n² by n. The common slip is to say Θ(n²) by forgetting the log factor, or Θ(n³) by thinking an insertion costs n."),
],
blocks=[
    ex("d9x-e1", "GATE CS 2020 (forenoon), Q23 · 1 mark · MCQ: the cost of n² AVL insertions", "gate2020_fn_q23.txt",
       "The worst-case time of inserting n² elements into an AVL tree with n elements initially?\nA) Θ(n⁴)   B) Θ(n²)   C) Θ(n² log n)   D) Θ(n³)",
       "The total time.",
       [("One insertion into an AVL tree of size m costs Θ(log m).", "Θ(log m)"), ("The size is between n and n + n², so log m is Θ(log n).", "Θ(log n) each"), ("n² insertions.", "Θ(n² log n)")],
       "C", "The height of a balanced tree of n² elements is only twice that of n elements."),
])

# ---------------------------------------------------------------- D4 stacks
CH["pds-d4"] = dict(prefix="d4x", nodes=[
    ('h4', "GATE 2021 (forenoon), Q43: a stack and a queue trace"),
    ('p', "Run the two sequences separately. Stack: push 54, push 52, pop (removes 52), push 55, push 62, then s = pop gives 62. Queue: enqueue 21, enqueue 24, dequeue (removes 21), enqueue 28, enqueue 32, then q = dequeue gives 24 (the oldest remaining). So s + q = 62 + 24 = **86**."),
    ('ex', "d4x-e1"),
    ('h4', "GATE 2024 (afternoon), Q65: sorting out an output with two stacks"),
    ('p', "S1 holds 100, 200, 300, 400 with 400 on top and has room for 4. S2 is empty and holds 2. The three operations move the top of S1 to S2, the top of S2 back to S1, or output the top of S1. The question is which output sequences are possible. The method is to find the order in which elements can reach the top of S1: an element leaves in the order it is on top, and S2 can park at most two elements at a time (and returns them in reverse order)."),
    ('fig', "d4x-f1"),
    ('p', "Option **A** (100, 200, 400, 300) needs 100 first, so 400, 300 and 200 must all be moved off S1 into S2, which holds only two: impossible. Options **B**, **C** and **D** are possible with the operations in the figure. The answer is **B, C and D**."),
    ('ex', "d4x-e2"),
],
blocks=[
    '    { type: "figure", id: "d4x-f1", caption: "The operation strings that produce the possible outputs of GATE 2024 AN Q65 (2 = PushToS2, 1 = PushToS1, G = GenerateOutput). Option A cannot be produced.", alt: "A table of the output sequences, the operation string that produces each, and the stack contents involved.", fig: { kind: "trace", title: "S1 = 100, 200, 300, 400 (top); S2 holds at most 2", cols: ["output", "operations", "why"], rows: [{ cells: ["400, 200, 100, 300", "G 2 G G 1 G", "output 400; park 300 in S2; output 200, 100; bring 300 back; output it"], tone: "ok" }, { cells: ["300, 200, 400, 100", "2 G G 1 G G", "park 400; output 300, 200; bring 400 back; output 400, 100"], tone: "ok" }, { cells: ["200, 300, 400, 100", "2 2 G 1 G 1 G G", "park 400 and 300; output 200; return 300, output it; return 400, output it; output 100"], tone: "ok" }, { cells: ["100, 200, 400, 300", "impossible", "100 first needs 400, 300 and 200 parked: S2 holds only two"], tone: "bad" }] } },\n',
    ex("d4x-e1", "GATE CS 2021 (forenoon), Q43 · 1 mark · NAT: a stack and a queue", "gate2021_fn_q43.txt",
       "Stack: push(54); push(52); pop(); push(55); push(62); s = pop(). Queue: enqueue(21); enqueue(24); dequeue(); enqueue(28); enqueue(32); q = dequeue(). The value of s + q?",
       "s + q.",
       [("Stack: 54; 54 52; pop removes 52; 54 55; 54 55 62; pop gives 62.", "s = 62"), ("Queue: 21; 21 24; dequeue removes 21; 24 28; 24 28 32; dequeue gives 24.", "q = 24")],
       "86", "A stack gives back the newest, a queue the oldest."),
    ex("d4x-e2", "GATE CS 2024 (afternoon), Q65 · 2 marks · MSQ: output sequences with two stacks", "gate2024_an_q65.txt",
       "S1 (capacity 4) holds 100, 200, 300, 400 (400 on top); S2 (capacity 2) is empty. Operations: PushToS2 (pop S1, push S2), PushToS1 (pop S2, push S1), GenerateOutput (pop S1, output). Which output sequences are possible? A) 100, 200, 400, 300  B) 200, 300, 400, 100  C) 400, 200, 100, 300  D) 300, 200, 400, 100",
       "The possible sequences.",
       [("C: output 400; park 300 in S2; output 200 and 100; bring 300 back and output it.", "possible"), ("D: park 400; output 300, 200; bring 400 back; output 400, 100.", "possible"), ("B: park 400 and 300; output 200; bring 300 back, output it; bring 400 back, output it; output 100.", "possible"), ("A: 100 first needs three elements parked, but S2 holds two.", "impossible")],
       "B, C, D", "A search over all operation sequences (done by program) finds exactly these three."),
])

# ---------------------------------------------------------------- D5 queues
CH["pds-d5"] = dict(prefix="d5x", nodes=[
    ('h4', "GATE 2017 (afternoon), Q20: a circular queue on a singly linked list"),
    ('p', "With two external pointers FRONT and REAR on a circular singly linked list, enqueue adds a node after REAR and dequeue removes the node at FRONT, both in O(1), provided the **next pointer of the rear node points to the front node** (statement II): then REAR keeps the list circular and the insertion of a new rear node is a constant-time pointer update. Statement I (the front's next points to the rear) would make the list run the wrong way: after a dequeue there would be no way to find the new front in constant time. The answer is **II only (B)**."),
    ('ex', "d5x-e1"),
],
blocks=[
    ex("d5x-e1", "GATE CS 2017 (afternoon), Q20 · 1 mark · MCQ: which pointer closes the circle", "gate2017_an_q20.txt",
       "A circular queue is a singly linked list with two external pointers FRONT and REAR. For insertion and deletion in O(1): I. next of the front node points to the rear node. II. next of the rear node points to the front node.\nA) I only   B) II only   C) both   D) neither",
       "The needed pointer.",
       [("Enqueue: new node after REAR; its next must be FRONT, REAR moves to it.", "needs rear → front"), ("Dequeue: FRONT moves to front.next, and rear.next must now name the new front.", "II keeps it O(1)")],
       "B", "The circle goes front, ..., rear, then back to front."),
])

# ---------------------------------------------------------------- D3 linked lists
CH["pds-d3"] = dict(prefix="d3x", nodes=[
    ('h4', "GATE 2017 (forenoon), Q35: join two lists by walking to the end of the first"),
    ('p', "The function `join(m, n)` sets p = n and walks p along `next` until the last node of list n, then links `p->next = m`. If n is a **non-empty** list it ends up with the list m appended. If n is the **empty list** (NULL), the very first test `p->next` dereferences a NULL pointer. So the function either appends m to the end of n or causes a null-pointer dereference: **option B**."),
    ('ex', "d3x-e1"),
],
blocks=[
    ex("d3x-e1", "GATE CS 2017 (forenoon), Q35 · 1 mark · MCQ: what join does", "gate2017_fn_q35.txt",
       "void join(node* m, node* n) { node* p = n; while (p->next != NULL) p = p->next; p->next = m; } with m and n pointing to valid NULL-terminated lists. Invoking join will\nA) append m to the end of n for all inputs   B) either cause a null pointer dereference or append m to n   C) cause a null pointer dereference for all inputs   D) append n to the end of m for all inputs",
       "What join does.",
       [("For a non-empty n the loop reaches the last node and links it to m.", "m appended to n"), ("For an empty n, p = NULL and p->next is a NULL dereference.", "crash")],
       "B", "A valid empty list is a NULL pointer; check it before p->next."),
])

# ---------------------------------------------------------------- D12 hashing
CH["pds-d12"] = dict(prefix="d12x", nodes=[
    ('h4', "GATE 2021 (forenoon), Q49: a dynamic hash table that splits on demand"),
    ('p', "The table has four entries indexed by the two lowest bits of a key. A bucket with a single key is a leaf; when a second key arrives, the bucket splits by the third bit, and a node that still has two keys splits again by the fourth bit. The picture shows: bucket 00 empty; bucket 01 with three keys (a left leaf with the third bit 0, and a right node holding two keys that differ in the fourth bit); bucket 10 with two keys that differ in the third bit; bucket 11 with one key."),
    ('fig', "d12x-f1"),
    ('p', "Test each sequence by replaying the insertions. **A** puts 4 (binary 0100, bucket 00) in the table: bucket 00 must stay empty, so A fails. **B** puts 9, 5, 1 in bucket 01: 9 (1001) and 1 (0001) both have the third bit 0, so the left leaf would hold two keys and split again: the shape differs. **D** puts 6, 10, 14 in bucket 10: 6 (0110) and 14 (1110) share the third bit 1, so the right side would split: the shape differs. **C** (10, 9, 6, 7, 5, 13) gives bucket 10 = {10, 6} (third bits 0 and 1), bucket 01 = {9; 5, 13} with 5 and 13 differing in the fourth bit, bucket 11 = {7}, bucket 00 empty: **exactly the picture**."),
    ('ex', "d12x-e1"),
],
blocks=[
    '    { type: "figure", id: "d12x-f1", caption: "The state of the dynamic hash table of GATE 2021 FN Q49. Each bucket is a small binary tree: 0 is the left branch, 1 the right, and a split uses the next bit of the key.", alt: "Four buckets indexed 00, 01, 10 and 11; bucket 01 has three leaves, bucket 10 two leaves, bucket 11 one leaf and bucket 00 is empty.", fig: { kind: "diagram", title: "Main table indexed by the two lowest bits", w: 640, h: 270, nodes: [{ id: "b0", x: 90, y: 40, w: 100, h: 36, label: "00" }, { id: "b1", x: 240, y: 40, w: 100, h: 36, label: "01" }, { id: "b2", x: 390, y: 40, w: 100, h: 36, label: "10" }, { id: "b3", x: 540, y: 40, w: 100, h: 36, label: "11" }, { id: "e", x: 90, y: 100, shape: "none", label: "empty" }, { id: "n1", x: 240, y: 110, shape: "circle", label: "", w: 26, h: 26 }, { id: "l1", x: 195, y: 180, shape: "circle", label: "9", tone: "ok", w: 32, h: 32 }, { id: "n2", x: 285, y: 180, shape: "circle", label: "", w: 26, h: 26 }, { id: "l2", x: 255, y: 245, shape: "circle", label: "5", tone: "ok", w: 32, h: 32 }, { id: "l3", x: 315, y: 245, shape: "circle", label: "13", tone: "ok", w: 32, h: 32 }, { id: "n3", x: 390, y: 110, shape: "circle", label: "", w: 26, h: 26 }, { id: "l4", x: 360, y: 180, shape: "circle", label: "10", tone: "ok", w: 32, h: 32 }, { id: "l5", x: 420, y: 180, shape: "circle", label: "6", tone: "ok", w: 32, h: 32 }, { id: "l6", x: 540, y: 110, shape: "circle", label: "7", tone: "ok", w: 32, h: 32 }], edges: [{ from: "b0", to: "e", arrow: "none" }, { from: "b1", to: "n1", arrow: "none" }, { from: "n1", to: "l1", label: "0", arrow: "none" }, { from: "n1", to: "n2", label: "1", arrow: "none" }, { from: "n2", to: "l2", label: "0", arrow: "none" }, { from: "n2", to: "l3", label: "1", arrow: "none" }, { from: "b2", to: "n3", arrow: "none" }, { from: "n3", to: "l4", label: "0", arrow: "none" }, { from: "n3", to: "l5", label: "1", arrow: "none" }, { from: "b3", to: "l6", arrow: "none" }], texts: [{ x: 120, y: 215, text: "3rd bit splits first, 4th bit next", size: 10 }] } },\n',
    ex("d12x-e1", "GATE CS 2021 (forenoon), Q49 · 2 marks · MSQ: which insertion sequence gives this state", "gate2021_fn_q49.txt",
       "Dynamic hashing of 4-bit keys: a table of size 4 indexed by the 2 lowest bits; collisions are resolved by a binary tree that splits on the 3rd and then the 4th lowest bit, only when needed. Which sequences produce the pictured state (bucket 00 empty; bucket 01 three keys; bucket 10 two keys; bucket 11 one key)? A) 5, 9, 4, 13, 10, 7   B) 9, 5, 10, 6, 7, 1   C) 10, 9, 6, 7, 5, 13   D) 9, 5, 13, 6, 10, 14",
       "The matching sequences.",
       [("A inserts 4 (bits 0100): bucket 00 would not be empty.", "A fails"), ("B: bucket 01 gets 9, 5, 1; 9 and 1 share the 3rd bit 0, so that leaf would split again.", "B fails"), ("D: bucket 10 gets 6, 10, 14; 6 and 14 share the 3rd bit 1, so that side would split again.", "D fails"), ("C: bucket 10 = {10, 6}; bucket 01 = {9; 5, 13}; bucket 11 = {7}; bucket 00 empty.", "C matches")],
       "C", "A program that replays each sequence and compares the shapes confirms C only."),
])

