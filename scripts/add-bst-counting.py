"""Adds a 'Counting binary search trees' section to the Data Structures BST chapter (pds-d8.ts): Catalan numbers, insertion orders per shape,
the same formula as the heap count of chapter 10. One-off script; the numbers are verified by the C program inside the section."""
NL = chr(10)
path = "D:/0-UI/r2ma-stable/content/study/CS/pds-d8.ts"
t = open(path, encoding="utf-8", newline="").read()
nl = chr(13) + chr(10) if chr(13) in t else NL

def tree(label, kids=None):
    if kids is None:
        return '{ label: %s }' % label
    return '{ label: %s, kids: [%s] }' % (label, ", ".join(kids))

def frame(caption, root):
    return '{ caption: "%s", fig: { kind: "tree", root: %s } }' % (caption, root)

shapes = [
    ("Shape 1: a chain going right (insertion order 1, 2, 3).", tree(1, ["null", tree(2, ["null", tree(3)])])),
    ("Shape 2: 1, then 3, with 2 on the left of 3 (order 1, 3, 2).", tree(1, ["null", tree(3, [tree(2), "null"])])),
    ("Shape 3: a balanced tree, root 2 (orders 2, 1, 3 and 2, 3, 1: two orders).", tree(2, [tree(1), tree(3)])),
    ("Shape 4: 3, then 1, with 2 on the right of 1 (order 3, 1, 2).", tree(3, [tree(1, ["null", tree(2)]), "null"])),
    ("Shape 5: a chain going left (insertion order 3, 2, 1).", tree(3, [tree(2, [tree(1), "null"]), "null"])),
]
frames = ",".join(NL + "      " + frame(c, r) for c, r in shapes)
fig = ('    { type: "figure", id: "d8c-f1", caption: "All five binary search trees on the keys 1, 2, 3. Each insertion order gives exactly one tree, but a tree can come from several orders: the balanced tree comes from two of the six orders, every other shape from one.", alt: "Five frames, each a binary search tree on three keys, with the insertion orders that build it.", fig: { kind: "frames", title: "The Catalan number C(3) = 5", frames: [' + frames + NL + '    ] } },' + NL)

code = '''#include <stdio.h>

static long long fact(int n) { long long r = 1; for (int i = 2; i <= n; i++) r *= i; return r; }
static long long catalan(int n) { long long c = 1; for (int i = 0; i < n; i++) c = c * 2 * (2 * i + 1) / (i + 2); return c; }   /* C(n+1) from C(n) */

static int size[8];                                          /* subtree sizes of the perfect tree of 7 nodes, in order 1..7 */

int main(void) {
    long long orders = fact(7);
    int sizes[7] = {7, 3, 1, 1, 3, 1, 1};                    /* the root, its two children, and the four leaves */
    for (int i = 0; i < 7; i++) orders /= sizes[i];          /* the orders that give one given shape: n! / product of subtree sizes */
    (void)size;
    printf("%lld %lld %lld %lld %lld\\n", catalan(3), catalan(4), catalan(5), fact(3), orders);
    return 0;
}'''

nodes = (
    '    { t: "h2", text: "Counting binary search trees" },' + NL +
    '    { t: "p", text: "A different kind of question asks **how many**. How many different binary search trees can be built on n distinct keys? Fix the keys 1 to n. The root can be any key k; then the keys below k must all go to the left subtree and the keys above k to the right, and each side is itself any BST on its keys. So the count B(n) satisfies B(n) = B(0)B(n − 1) + B(1)B(n − 2) + … + B(n − 1)B(0), with B(0) = 1: these are the **Catalan numbers** 1, 1, 2, 5, 14, 42, 132, … , B(n) = C(2n, n) ÷ (n + 1)." },' + NL +
    '    { t: "fig", id: "d8c-f1" },' + NL +
    '    { t: "p", text: "The same number counts the **shapes of binary trees with n nodes** (unlabelled), the stack-permutations of chapter 4 and the ways to put n pairs of brackets in a legal order. If the nodes are **labelled** and any labelling is allowed, multiply by the n! ways to label each shape: n! × B(n)." },' + NL +
    '    { t: "p", text: "A second question asks **how many insertion orders produce one given BST**. The root must be inserted first; after that, the insertions into the left subtree and the right subtree can be interleaved in any way, as long as each subtree keeps its own order. That gives the **same product formula as counting heaps** (chapter 10): n! divided by the product, over all nodes, of the size of the subtree at that node. For the balanced tree on 1, 2, 3 it is 3! ÷ (3 × 1 × 1) = 2, matching the figure. For the perfect tree on 1 to 7 it is 7! ÷ (7 × 3 × 3 × 1 × 1 × 1 × 1) = **80**, the same 80 as the number of min-heaps on seven keys." },' + NL +
    '    { t: "code", text: `' + code + '`, out: "5 14 42 6 80", file: "bst_counting.c" },' + NL +
    '    { t: "ex", id: "d8c-e1" },' + NL +
    '    { t: "callout", kind: "key", text: "Number of BSTs (or binary tree shapes) on n keys: the Catalan number C(2n, n) ÷ (n + 1): 1, 2, 5, 14, 42. Insertion orders giving one BST: n! ÷ (product of all subtree sizes). The first counts trees, the second counts ways to build one tree." },' + NL
)

example = ('    { type: "example", id: "d8c-e1", level: "edge", title: "Counting trees and insertion orders (twisted: three ideas in one question)", file: "bst_counting_edge.txt", given: `Keys 1 to 7 are inserted into an empty BST in some order. (a) How many different BSTs are possible? (b) How many insertion orders give the perfect tree with root 4? (c) How many of the 7! orders give a chain (every node has one child)?`, find: "The three counts.", steps: [' + NL +
           '      { say: "(a) The Catalan number: C(14, 7) ÷ 8.", result: "429" },' + NL +
           '      { say: "(b) 7! ÷ (7 × 3 × 3 × 1 × 1 × 1 × 1) = 5040 ÷ 63.", result: "80" },' + NL +
           '      { say: "(c) A chain has 2 choices (left or right) at each of the 6 links, and each chain shape has exactly one insertion order: the root is the first key, the next node is the second, and so on.", result: "2⁶ = 64" },' + NL +
           '    ], answer: "429; 80; 64", check: "Check (c) on 3 keys: chains are shapes 1, 2, 4, 5? No, only the two pure chains 1-2-3 and 3-2-1 qualify if every node has exactly one child in a straight line; shapes 2 and 4 bend, so with bends allowed the count is 2² = 4 = shapes 1, 2, 4, 5." },' + NL)
# the check text above is replaced by a clean one below
example = example.replace('check: "Check (c) on 3 keys: chains are shapes 1, 2, 4, 5? No, only the two pure chains 1-2-3 and 3-2-1 qualify if every node has exactly one child in a straight line; shapes 2 and 4 bend, so with bends allowed the count is 2² = 4 = shapes 1, 2, 4, 5."',
                          'check: "On 3 keys the four shapes with one child per node are shapes 1, 2, 4 and 5 of the figure: 2² = 4, one insertion order each."')

anchor = '    { t: "h2", text: "How GATE asks it" },'
assert t.count(anchor) == 1
t = t.replace(anchor, nodes.replace(NL, nl) + anchor)
bl = "  blocks: [" + nl
assert t.count(bl) == 1
t = t.replace(bl, bl + fig.replace(NL, nl) + example.replace(NL, nl))
open(path, "w", encoding="utf-8", newline="").write(t)
print("ok")
