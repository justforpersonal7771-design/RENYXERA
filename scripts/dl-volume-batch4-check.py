"""Verifies Digital Logic exercise batch 4 answers (Volume 3: Boolean algebra 4.5.1 to 4.5.17)."""
import itertools, sys
from math import comb
sys.stdout.reconfigure(encoding="utf-8")
n_ = lambda v: 1 - v
B2 = list(itertools.product((0, 1), repeat=2)); B3 = list(itertools.product((0, 1), repeat=3)); B4 = list(itertools.product((0, 1), repeat=4))
assert 2 ** (2 ** 4) == 65536
assert all(a ^ b ^ a == b for a, b in B2)                                              # 4.5.2
xnor = lambda a, b: 1 - (a ^ b)
assert all(a == b for a, b in B2 if xnor(a, b) == 1)                                   # 4.5.3
for n in (1, 2, 3):                                                                     # 4.5.4 neutral functions
    cnt = sum(1 for t in itertools.product((0, 1), repeat=2 ** n) if sum(t) == 2 ** n // 2)
    assert cnt == comb(2 ** n, 2 ** (n - 1)), n
print("4.5.4 n=1,2,3:", [comb(2 ** n, 2 ** (n - 1)) for n in (1, 2, 3)])
sol = [(a, b, c) for a, b, c in B3 if (a | b) == 1 and (a & c) == (b & c) and (a | c) == 1 and (a & b) == 0]; print("4.5.5", sol)  # A B C
nand = lambda a, b: 1 - (a & b)                                                         # 4.5.6 / 4.5.11
assoc = lambda f: all(f(f(a, b), c) == f(a, f(b, c)) for a, b, c in B3); comm = lambda f: all(f(a, b) == f(b, a) for a, b in B2)
ops = {"AND": lambda a, b: a & b, "OR": lambda a, b: a | b, "NAND": nand, "XOR": lambda a, b: a ^ b}
print("4.5.6", {k: (comm(f), assoc(f)) for k, f in ops.items()}); assert [k for k, f in ops.items() if comm(f) and not assoc(f)] == ["NAND"]
assert all(xnor(a, a) == 1 for a in (0, 1))                                             # 4.5.7 i
assert all(xnor(xnor(a, b), a) == b for a, b in B2)                                     # 4.5.7 ii: C*A = B
s7 = [(a, b, c) for a, b, c in B3 if ((a & b) | (n_(a) & c)) == 1 and ((a & c) | b) == 0]; print("4.5.7B", s7); assert s7 == [(0, 0, 1)]
s8 = [(a, b, c, d) for a, b, c, d in B4 if (n_(a) | (a & b)) == 0 and (a & b) == (a & c) and ((a & b) | (a & n_(c)) | (c & d)) == n_(c) & d]; print("4.5.8", s8); assert s8 == [(1, 0, 0, 1)]
star9 = lambda x, y: n_(x) | y                                                          # 4.5.9: z = x*y, value of z*x
assert all(star9(star9(x, y), x) == x for x, y in B2)
def xor_chain(b, ops):                                                                  # 4.5.10: n XOR operations on n+1 copies
    r = b
    for _ in range(ops): r ^= b
    return r
print("4.5.10", [(k, xor_chain(1, k)) for k in range(1, 7)])
assert all(xor_chain(1, k) == (1 if k % 2 == 0 else 0) for k in range(1, 9))
f12 = {"A": lambda x: nand(x, x), "B": lambda x: 1 - (x | x), "C": lambda x: nand(x, 1), "D": lambda x: 1 - (x | 1)}
print("4.5.12", [k for k, f in f12.items() if not all(f(x) == n_(x) for x in (0, 1))])
s13 = [(x, y, z, w) for x, y, z, w in B4 if (x | y | z) == 1 and (x & y) == 0 and ((x & z) | w) == 1 and ((x & y) | (z & n_(w))) == 0]; print("4.5.13", s13)
f14 = lambda A, B: n_(A) | B
g = lambda x, y, z: f14(x | y, z)
o14 = {"A": lambda x, y, z: n_(x) | z, "B": lambda x, y, z: x & y & z, "C": lambda x, y, z: (x & n_(y)) | z}
print("4.5.14", [k for k, f in o14.items() if all(f(*v) == g(*v) for v in B3)], "(none means D)"); assert not [k for k, f in o14.items() if all(f(*v) == g(*v) for v in B3)]
assert all((n_(x) & n_(y)) | (x & y) | (n_(x) & y) == (n_(x) | y) for x, y in B2)           # 4.5.15 -> D
ON = {0, 4, 5, 7, 8, 9, 13, 15}                                                         # 4.5.16, variables w x y z, w top bit
fm = lambda v: 1 if (v[0] << 3 | v[1] << 2 | v[2] << 1 | v[3]) in ON else 0
P = lambda w, x, y, z: (n_(x) & n_(y) & n_(z)) | (n_(w) & x & n_(y)) | (w & n_(y) & z) | (x & z)
Q = lambda w, x, y, z: (n_(w) & n_(y) & n_(z)) | (w & n_(x) & n_(y)) | (x & z)
R = lambda w, x, y, z: (n_(w) & n_(y) & n_(z)) | (w & n_(x) & n_(y)) | (x & y & z) | (n_(x) & n_(y) & z)
S = lambda w, x, y, z: (n_(x) & n_(y) & n_(z)) | (w & n_(x) & n_(y)) | (n_(w) & n_(y))
eq = {k: all(f(*v) == fm(v) for v in B4) for k, f in dict(P=P, Q=Q, R=R, S=S).items()}; print("4.5.16", eq)
star = xnor                                                                             # 4.5.17
def valid(pred): return all(pred(X, Y, star(X, Y)) for X, Y in B2)
pP = valid(lambda X, Y, Z: X == star(Y, Z)); pQ = valid(lambda X, Y, Z: Y == star(X, Z)); pR = valid(lambda X, Y, Z: star(star(X, Y), Z) == 1)
print("4.5.17", pP, pQ, pR)
print("done")
