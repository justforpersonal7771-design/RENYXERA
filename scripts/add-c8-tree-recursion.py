"""Adds to pds-c8.ts (recursion): a section on recursion over a linked tree, with GATE 2023 FN Q47 worked (post-order sums printed on the way back up).
One-off script; the printed values are checked by the C program inside the section (run scripts/chapter-check.ts)."""
NL = chr(10)
path = "D:/0-UI/r2ma-stable/content/study/CS/pds-c8.ts"
t = open(path, encoding="utf-8", newline="").read()
nl = chr(13) + chr(10) if chr(13) in t else NL

code = '''#include <stdio.h>
#include <stdlib.h>

typedef struct node { int val; struct node *left, *right; } node;

static node *make(int v, node *l, node *r) {
    node *p = malloc(sizeof *p);
    p->val = v; p->left = l; p->right = r;
    return p;
}

int foo(node *p) {
    int retval;
    if (p == NULL) return 0;
    retval = p->val + foo(p->left) + foo(p->right);   /* the children are finished before this line */
    printf("%d ", retval);                            /* so the print comes after both calls: post-order */
    return retval;
}

int main(void) {
    node *t = make(10, make(5, make(3, NULL, NULL), make(8, NULL, NULL)), make(11, NULL, make(13, NULL, NULL)));
    foo(t);
    printf("\\n");
    return 0;
}'''

def tree(label, kids=None):
    if kids is None:
        return '{ label: %s }' % label
    return '{ label: %s, kids: [%s] }' % (label, ", ".join(kids))

root = tree(10, [tree(5, [tree(3), tree(8)]), tree(11, ["null", tree(13)])])
frames_spec = [
    ("foo(10) starts. It calls foo(5), which calls foo(3). The children of 3 are NULL, so both return 0: the line retval = 3 + 0 + 0 runs and prints 3.",
     tree(10, [tree(5, [tree('"3: prints 3"'), tree(8)]), tree(11, ["null", tree(13)])])),
    ("Back in foo(5): the left call returned 3. Now foo(8) runs the same way and prints 8.",
     tree(10, [tree(5, [tree(3), tree('"8: prints 8"')]), tree(11, ["null", tree(13)])])),
    ("Both children of 5 are done: retval = 5 + 3 + 8 = 16, printed. Only now does 5 print.",
     tree(10, [tree('"5: prints 16"', [tree(3), tree(8)]), tree(11, ["null", tree(13)])])),
    ("foo(11): its left child is NULL (returns 0); the right child 13 prints 13; then 11 prints 11 + 0 + 13 = 24.",
     tree(10, [tree(5, [tree(3), tree(8)]), tree('"11: prints 24"', ["null", tree('"13: prints 13"')])])),
    ("Last, the root: 10 + 16 + 24 = 50 is printed. The output is 3 8 16 13 24 50.",
     tree('"10: prints 50"', [tree(5, [tree(3), tree(8)]), tree(11, ["null", tree(13)])])),
]
frames = ",".join(NL + "      " + '{ caption: "%s", fig: { kind: "tree", root: %s } }' % (c, r) for c, r in frames_spec)
fig = ('    { type: "figure", id: "c8-f8", caption: "GATE 2023 FN Q47: the tree and the order in which foo prints. A value is printed only after the calls on both children have returned, so the leaves print first and the root last.", alt: "Five frames of a binary tree with root 10, showing which node prints at each step.", fig: { kind: "frames", title: "Recursion over a tree: print after the calls", frames: [' + frames + NL + '    ] } },' + NL)

nodes = (
    '    { t: "h2", text: "Recursion on a tree: the print line decides the order" },' + NL +
    '    { t: "p", text: "A function that calls itself on `p->left` and `p->right` visits a binary tree. Where the **print** sits relative to the two calls fixes the order. Before the calls: **pre-order** (node, left, right). Between them: **in-order**. After both: **post-order** (left, right, node), the order in which a node can use the answers of its children. When the function also **returns a value** (a sum, a height, a count) and prints it after the calls, the printed values are the sums of whole subtrees, and the last number printed is the answer for the root." },' + NL +
    '    { t: "fig", id: "c8-f8" },' + NL +
    '    { t: "code", text: `' + code + '`, out: "3 8 16 13 24 50", file: "tree_recursion.c" },' + NL +
    '    { t: "p", text: "Three things to check in such a question. **The picture**: read each node and its children from the figure, and note a missing child (11 has no left child: that call returns 0 at once and prints nothing). **The base case**: `p == NULL` returns before the print, so empty subtrees print nothing and add 0. **The type of the value**: `retval` is the node value plus the two returned sums, so a printed number is the **sum of the whole subtree** (16 = 5 + 3 + 8, not 5 + 8)." },' + NL +
    '    { t: "ex", id: "c8-e13" },' + NL
)
example = ('    { type: "example", id: "c8-e13", level: "gate", title: "GATE CS 2023 (forenoon), Q47 · 2 marks · MCQ: the output of a tree recursion", file: "gate2023_fn_q47.txt", given: `foo returns p->val + foo(p->left) + foo(p->right) and prints that value after the calls. The tree: root 10; left child 5 with children 3 and 8; right child 11 with only a right child 13. The output? A) 3 8 5 13 11 10   B) 3 5 8 10 11 13   C) 3 8 16 13 24 50   D) 3 16 8 50 24 13`, find: "The printed sequence.", steps: [' + NL +
           '      { say: "The print comes after both calls, so the order is post-order: 3, 8, 5, 13, 11, 10.", result: "post-order" },' + NL +
           '      { say: "Each node prints its own value plus the sums of its subtrees: 3; 8; 5 + 3 + 8; 13; 11 + 0 + 13; 10 + 16 + 24.", result: "3, 8, 16, 13, 24, 50" },' + NL +
           '    ], answer: "C", check: "Option A is the plain post-order of the values, which forgets that retval accumulates; option B is the sorted values; option D is a pre-order guess. The program prints 3 8 16 13 24 50." },' + NL)

anchor = '    { t: "h2", text: "How GATE asks it" },'
assert t.count(anchor) == 1
t = t.replace(anchor, nodes.replace(NL, nl) + anchor)
bl = "  blocks: [" + nl
assert t.count(bl) == 1
t = t.replace(bl, bl + fig.replace(NL, nl) + example.replace(NL, nl))
open(path, "w", encoding="utf-8", newline="").write(t)
print("ok")
