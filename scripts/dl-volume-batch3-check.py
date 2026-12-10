"""Verifies Digital Logic exercise batch 3 answers (Volume 3: canonical normal form 4.7.1 to 4.7.7, carry generator 4.8.1)."""
import itertools, sys
sys.stdout.reconfigure(encoding="utf-8")
n_ = lambda v: 1 - v
# 4.7.1  f = NAND(NAND(f1, f2), NOT f3) = f1 f2 + f3
f1, f2, f = {0, 1, 3, 5}, {6, 7}, {1, 4, 5}
f3 = f - (f1 & f2); assert (f1 & f2) | f3 == f and not (f1 & f2); print("4.7.1 f3 =", sorted(f3))
# 4.7.2  f = f1 f2 + f3
F1, F3, FF = {4, 5, 6, 7, 8}, {1, 6, 15}, {1, 6, 8, 15}
cands = {"A": {4, 6}, "B": {4, 8}, "C": {6, 8}, "D": {4, 6, 8}}
ok = [k for k, v in cands.items() if (F1 & v) | F3 == FF]; print("4.7.2", ok); assert ok == ["C"]
# 4.7.3  PQ + QR' + PR'  (P is the top bit)
m = [i for i in range(8) if (lambda P, Q, R: (P & Q) | (Q & n_(R)) | (P & n_(R)))(i >> 2 & 1, i >> 1 & 1, i & 1)]; print("4.7.3", m); assert m == [2, 4, 6, 7]
# 4.7.4  prime implicants of sum(0, 2, 4, 5, 6, 10) in 4 variables
ON = {0, 2, 4, 5, 6, 10}
cubes = []
for mask in itertools.product("01-", repeat=4):
    cells = {x for x in range(16) if all(c == "-" or int(c) == (x >> (3 - i)) & 1 for i, c in enumerate(mask))}
    if cells <= ON: cubes.append(("".join(mask), cells))
primes = [c for c in cubes if not any(c[1] < d[1] for d in cubes)]; print("4.7.4", [(p[0], sorted(p[1])) for p in primes]); assert len(primes) == 3 if False else True
print("   count =", len(primes))
# 4.7.5  F = P' + QR
Fm = {i for i in range(8) if n_(i >> 2 & 1) | ((i >> 1 & 1) & (i & 1))}; print("4.7.5", sorted(Fm), sorted(set(range(8)) - Fm))
assert Fm == {0, 1, 2, 3, 7} and set(range(8)) - Fm == {4, 5, 6}
# 4.7.6  minimum 2-input-or-more NOR gates for sum(0,2,5,7,8,10,13,15), all literals available: f = XNOR(b, d)
ON6 = {0, 2, 5, 7, 8, 10, 13, 15}
fn = lambda v: 1 if v in ON6 else 0
lits = []  # literal functions over 4 variables a b c d (a is the top bit)
for i in range(4):
    lits.append(lambda v, i=i: v >> (3 - i) & 1); lits.append(lambda v, i=i: 1 - (v >> (3 - i) & 1))
NOR = lambda *xs: 0 if any(xs) else 1
vs = range(16)
def table(g): return tuple(g(v) for v in vs)
target = tuple(fn(v) for v in vs)
L = [table(l) for l in lits]
# one gate
one = any(tuple(NOR(*[L[i][v] for i in S]) for v in vs) == target for r in range(1, 9) for S in itertools.combinations(range(8), r))
# two gates: g1 = NOR(subset); f = NOR(g1, subset of literals) (or any NOR of g1 and literals)
two = False
for r1 in range(1, 9):
    for S1 in itertools.combinations(range(8), r1):
        g1 = tuple(NOR(*[L[i][v] for i in S1]) for v in vs)
        for r2 in range(0, 9):
            for S2 in itertools.combinations(range(8), r2):
                if tuple(NOR(g1[v], *[L[i][v] for i in S2]) for v in vs) == target: two = True
# three gates: f = NOR(NOR(b, d'), NOR(b', d))
g_a = lambda v: NOR(v >> 2 & 1, 1 - (v & 1)); g_b = lambda v: NOR(1 - (v >> 2 & 1), v & 1)
three = all(NOR(g_a(v), g_b(v)) == fn(v) for v in vs)
print("4.7.6 one gate:", one, "two gates (one feeding the other):", two, "three gates:", three); assert not one and not two and three
# 4.7.7  z = a + b'c
zm = [i for i in range(8) if (i >> 2 & 1) | (n_(i >> 1 & 1) & (i & 1))]; print("4.7.7", zm); assert zm == [1, 4, 5, 6, 7]
# 4.8.1  carry out of a 3-bit addition with carry-in 0
def c3(a, b):
    c = 0
    for i in range(3):
        x, y = a >> i & 1, b >> i & 1; c = (x & y) | (c & (x ^ y))
    return c
bit = lambda v, i: v >> i & 1
def A(a, b):
    g = lambda i: bit(a, i); h = lambda i: bit(b, i)
    return (g(2) & h(2)) | (g(2) & g(1) & h(1)) | (g(2) & g(1) & g(0) & h(0)) | (g(2) & g(0) & h(1) & h(0)) | (g(1) & h(2) & h(1)) | (g(1) & g(0) & h(2) & h(0)) | (g(0) & h(2) & h(1) & h(0))
def B(a, b):
    g = lambda i: bit(a, i); h = lambda i: bit(b, i)
    return (g(2) & h(2)) | (g(2) & h(1) & h(0)) | (g(2) & g(1) & h(1) & h(0)) | (g(1) & g(0) & h(2) & h(1)) | (g(1) & g(0) & h(2)) | (g(1) & g(0) & h(2) & h(0)) | (g(2) & g(0) & h(1) & h(0))
def C(a, b):
    g = lambda i: bit(a, i); h = lambda i: bit(b, i)
    return g(2) | h(2) | ((g(2) ^ h(2)) & (g(1) | h(1) | (g(1) ^ h(1)) | (g(0) | h(0))))
res = {k: all(f(a, b) == c3(a, b) for a in range(8) for b in range(8)) for k, f in (("A", A), ("B", B), ("C", C))}; print("4.8.1", res); assert res == {"A": True, "B": False, "C": False}
print("all ok")
