"""Second batch of Data Structures PYQ explanations (2025 FN Q62, 2024 FN Q54, 2020 FN Q20, 2020 FN Q15). Run after add-ds-pyqs-apply.py."""
NL = chr(10)
BASE = "D:/0-UI/r2ma-stable/content/study/CS/"

def ex(eid, title, file, given, find, steps, answer, check):
    st = (",".replace(",", ",") + NL + "      ").join('{ say: "%s", result: "%s" }' % (a, b) for a, b in steps)
    return ('    { type: "example", id: "%s", level: "gate", title: "%s", file: "%s", given: `%s`, find: "%s", steps: [' + NL + '      %s,' + NL + '    ], answer: "%s", check: "%s" },' + NL) % (eid, title, file, given, find, st, answer, check)

def linked(values, ptr, gone=None):
    ids = "abcdefghi"
    nodes = []
    for i, v in enumerate(values):
        nxt = '"%s"' % ids[i + 1] if i + 1 < len(values) else "null"
        tone = ', tone: "ok"' if v == ptr else ""
        nodes.append('{ id: "%s", data: %d, next: %s%s }' % (ids[i], v, nxt, tone))
    to = ids[values.index(ptr)]
    return '{ kind: "linked", nodes: [%s], heads: [{ name: "ptr1", to: "%s" }] }' % (", ".join(nodes), to)

frames = [
    ("ptr1 at the head (1): the next node holds 7, which is not in L2: move on.", [1, 7, 12, 3, 9, 5, 11, 15, 8], 1),
    ("ptr1 at 7: the next node holds 12, which is in L2: unlink it.", [1, 7, 3, 9, 5, 11, 15, 8], 7),
    ("ptr1 at 7: the next node holds 3, not in L2: move on.", [1, 7, 3, 9, 5, 11, 15, 8], 3),
    ("ptr1 at 3: the next node holds 9, in L2: unlink it.", [1, 7, 3, 5, 11, 15, 8], 3),
    ("ptr1 at 3: the next node holds 5, not in L2: move on.", [1, 7, 3, 5, 11, 15, 8], 5),
    ("ptr1 at 5: the next node holds 11, in L2: unlink it.", [1, 7, 3, 5, 15, 8], 5),
    ("ptr1 at 5: the next node holds 15, in L2: unlink it.", [1, 7, 3, 5, 8], 5),
    ("ptr1 at 5: the next node holds 8, not in L2: move on. ptr1 is the last node: the loop ends with 5 nodes.", [1, 7, 3, 5, 8], 8),
]
frame_fig = ('    { type: "figure", id: "d3y-f1", caption: "Step by step: the loop of GATE 2025 FN Q62 on L1 = 1, 7, 12, 3, 9, 5, 11, 15, 8 with L2 = 1, 11, 6, 9, 15, 12, 4. The head node is never tested, so it stays even though 1 is in L2.", alt: "Eight frames showing the list L1 after each decision of the loop, ending with five nodes.", fig: { kind: "frames", title: "Removing from L1 the nodes whose value is in L2", frames: [' + NL
             + (",".join(['      { caption: "%s", fig: %s }' % (c, linked(v, p)) for c, v, p in frames]))
             + NL + '    ] } },' + NL)

spec = {
    "pds-d3": dict(nodes=[
        ('h4', "GATE 2025 (forenoon), Q62: removing the nodes that also occur in another list"),
        ('p', "The loop keeps a pointer ptr1 and always looks at the node **after** it: it reads that node's value, searches the second list for it, and either unlinks the node (when the value is found) or moves ptr1 forward. Two details decide the count. The **head node is never examined**, because only `ptr1->next` is ever tested, so the first node stays even though its value 1 is in L2. And after an unlink, ptr1 does **not** move, so the node that has just taken the removed node's place is tested next."),
        ('fig', "d3y-f1"),
        ('p', "The values after the head are 7, 12, 3, 9, 5, 11, 15, 8. Those that occur in L2 (1, 11, 6, 9, 15, 12, 4) are 12, 9, 11 and 15: four nodes are removed from the nine, leaving **5**."),
        ('ex', "d3y-e1"),
        ('h4', "GATE 2020 (forenoon), Q15: keeping a linked list sorted"),
        ('p', "Inserting into a **sorted** linked list means walking from the head to the place where the new element belongs, which can take n steps in the worst case, because there is no way to jump into the middle of a list (no binary search). For n insertions the worst case is 1 + 2 + … + n = Θ(n²): **option C**. An array would allow a binary search for the place but would then need Θ(n) moves, with the same total."),
        ('ex', "d3y-e2"),
    ], blocks=[
        frame_fig,
        ex("d3y-e1", "GATE CS 2025 (forenoon), Q62 · 2 marks · NAT: the length of L1 after the loop", "gate2025_fn_q62.txt",
           "L1 = 1, 7, 12, 3, 9, 5, 11, 15, 8 (9 nodes) and L2 = 1, 11, 6, 9, 15, 12, 4. The loop: ptr1 = L1; while (ptr1->next != NULL) { query = ptr1->next->data; if (find(query, L2)) ptr1->next = ptr1->next->next; else ptr1 = ptr1->next; }. The number of nodes of L1 afterwards?",
           "The remaining nodes.",
           [("Only the nodes after the head are tested; the head stays.", "7, 12, 3, 9, 5, 11, 15, 8 are tested"), ("The tested values found in L2: 12, 9, 11, 15.", "4 removed"), ("9 − 4.", "5")],
           "5", "Do not remove the head, and do not advance ptr1 after an unlink."),
        ex("d3y-e2", "GATE CS 2020 (forenoon), Q15 · 1 mark · MCQ: n insertions into a sorted list", "gate2020_fn_q15.txt",
           "The worst-case time of inserting n elements into an empty linked list that must stay sorted?\nA) Θ(n)   B) Θ(n log n)   C) Θ(n²)   D) Θ(1)",
           "The total time.",
           [("Insertion k walks up to k nodes to find the place.", "up to k steps"), ("1 + 2 + … + n.", "Θ(n²)")],
           "C", "A linked list has no random access, so there is no binary search."),
    ]),
    "pds-d10": dict(nodes=[
        ('h4', "GATE 2024 (forenoon), Q54: where the maximum of a min-heap can be"),
        ('p', "The maximum of a min-heap is never an internal node, because an internal node is smaller than its children. So it is at a **leaf**. In a heap of n = 105 elements stored in an array from index 1, the nodes with a child are the indices 1 to ⌊105 ÷ 2⌋ = 52, and the leaves are the indices 53 to 105: that is 105 − 52 = **53** possible values of k (**option A**)."),
        ('ex', "d10y-e1"),
    ], blocks=[
        ex("d10y-e1", "GATE CS 2024 (forenoon), Q54 · 2 marks · MCQ: the index of the maximum of a min-heap", "gate2024_fn_q54.txt",
           "A binary min-heap has 105 distinct elements. k is the array index of the maximum element. The number of possible values of k?\nA) 53   B) 52   C) 27   D) 1",
           "The number of possible indices.",
           [("The maximum is not smaller than any child, so it has no children: it is a leaf.", "a leaf"), ("The last internal node has index ⌊105 ÷ 2⌋.", "52"), ("Leaves are indices 53 to 105.", "53 values")],
           "A", "The leaves of a heap of n elements are the last ⌈n ÷ 2⌉ positions."),
    ]),
    "pds-d8": dict(nodes=[
        ('h4', "GATE 2020 (forenoon), Q20: post-order from a pre-order"),
        ('p', "Same method as the 2017 question: the first value is the root (15); the following values smaller than 15 (10, 12, 11) form the left subtree and the larger ones (20, 18, 16, 19) the right. In the left subtree the root is 10, and 12, 11 are larger so they go to its right, with 11 below 12 on the left. In the right subtree the root is 20, its left subtree holds 18, 16, 19 with 18 as the root and 16 and 19 as its children. Post-order (left, right, root): **11, 12, 10, 16, 19, 18, 20, 15 (B)**."),
        ('ex', "d8y-e1"),
    ], blocks=[
        ex("d8y-e1", "GATE CS 2020 (forenoon), Q20 · 1 mark · MCQ: post-order from a pre-order", "gate2020_fn_q20.txt",
           "The pre-order traversal of a BST is 15, 10, 12, 11, 20, 18, 16, 19. The post-order traversal?\nA) 10, 11, 12, 15, 16, 18, 19, 20   B) 11, 12, 10, 16, 19, 18, 20, 15   C) 20, 19, 18, 16, 15, 12, 11, 10   D) 19, 16, 18, 20, 11, 12, 10, 15",
           "The post-order sequence.",
           [("Root 15; left subtree 10, 12, 11; right subtree 20, 18, 16, 19.", "split"), ("Left: 10 with right child 12, which has left child 11. Right: 20 with left child 18, which has children 16 and 19.", "shapes"), ("Left, right, root throughout.", "11, 12, 10, 16, 19, 18, 20, 15")],
           "B", "Option A is the in-order (sorted) sequence."),
    ]),
}

def node_ts(n):
    kind, val = n
    if kind in ("h4", "p"):
        return '    { t: "%s", text: "%s" },' % (kind, val) + NL
    return '    { t: "%s", id: "%s" },' % (kind, val) + NL

for fname, sp in spec.items():
    path = BASE + fname + ".ts"
    t = open(path, encoding="utf-8", newline="").read()
    nl = chr(13) + chr(10) if chr(13) in t else NL
    anchor = '    { t: "h2", text: "Chapter summary" },'
    assert t.count(anchor) == 1
    # extend the section made by the first batch when it exists, else add one
    sect = '    { t: "h2", text: "More real GATE questions, each explained" },'
    body = "".join(node_ts(n) for n in sp["nodes"])
    if sect in t:
        t = t.replace(anchor, body.replace(NL, nl) + anchor)
    else:
        t = t.replace(anchor, (sect + NL + body).replace(NL, nl) + anchor)
    bl = "  blocks: [" + nl
    assert t.count(bl) == 1
    t = t.replace(bl, bl + "".join(sp["blocks"]).replace(NL, nl))
    open(path, "w", encoding="utf-8", newline="").write(t)
    print("updated", fname)
