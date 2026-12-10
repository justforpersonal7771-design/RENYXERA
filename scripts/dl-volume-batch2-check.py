"""Verifies Digital Logic exercise batch 2 answers (Volume 3: Booth's algorithm 4.6.x, Boolean algebra 4.5.28 to 4.5.31)."""
import itertools, sys
sys.stdout.reconfigure(encoding="utf-8")
def ops(bits):  # Booth: one add or subtract at each place where Q_i differs from Q_{i-1} (Q_-1 = 0)
    q = [int(c) for c in reversed(bits)] ; prev = 0; n = 0
    for b in q:
        if b != prev: n += 1
        prev = b
    return n
def digits(bits):
    q = [int(c) for c in reversed(bits)] + [0]; out = []; prev = 0
    for i, b in enumerate(q[:-1]):
        out.append(prev - b); prev = b
    return list(reversed(out))
# 4.6.2 worst performance among four 16-bit-style patterns
n = 16
pats = {"A 1010...10": "10" * (n // 2), "B 1000...01": "1" + "0" * (n - 2) + "1", "C 1111...1": "1" * n, "D 0111...10": "0" + "1" * (n - 2) + "0"}
res = {k: ops(v) for k, v in pats.items()}; print("4.6.2", res); assert max(res, key=res.get).startswith("A")
# 4.6.3 and 4.6.4: -57 in 8 bits
b = format((-57) & 255, "08b"); d = digits(b); print("4.6.3", b, d); assert d == [0, -1, 0, 0, 1, 0, 0, -1]
assert sum(x << (7 - i) for i, x in enumerate(d)) == -57
# 4.6.5 radix-4 (bit-pair) recoding: partial product multiple of Y for (x_{i+1}, x_i, x_{i-1})
mult = lambda a, b_, c: -2 * a + b_ + c
t = {(a, b_, c): mult(a, b_, c) for a, b_, c in itertools.product((0, 1), repeat=3)}
print("4.6.5", t[(1, 0, 0)], t[(1, 1, 1)]); assert t[(1, 0, 0)] == -2 and t[(1, 1, 1)] == 0 and t[(0, 1, 1)] == 2 and t[(0, 0, 1)] == 1
# 4.6.6 number of additions/subtractions for the 16-bit multiplier 0111 0111 1011 1101
m = "0111011110111101"; print("4.6.6", ops(m)); assert ops(m) == 8
# 4.5.28
xor = lambda a, b_: a ^ b_
V = list(itertools.product((0, 1), repeat=3))
A_ = all(xor(xor(x, y), z) == xor(x, xor(y, z)) for x, y, z in V)
B_ = all(xor(x | y, z) == xor(x, y | z) for x, y, z in V)
C_ = all(xor(x, y) == (x | y) for x, y in itertools.product((0, 1), repeat=2) if x & y == 0)
D_ = all(xor(x, y) == 1 - ((x & y) | ((1 - x) & (1 - y))) for x, y in itertools.product((0, 1), repeat=2))
print("4.5.28", A_, B_, C_, D_); assert (A_, B_, C_, D_) == (True, False, True, True)
# 4.5.29
n_ = lambda v: 1 - v
F = lambda X, Y, Z: (X | Y | Z) & (n_(X) | Y) & (n_(Y) | Z)
opts = {"A": lambda X, Y, Z: (n_(X) | n_(Y) | n_(Z)) & (X | n_(Y)) & (Y | n_(Z)), "B": lambda X, Y, Z: (X & n_(Y)) | n_(Z),
        "C": lambda X, Y, Z: (X | n_(Z)) & (n_(Y) | n_(Z)), "D": lambda X, Y, Z: (X & n_(Y)) | (Y & n_(Z)) | (n_(X) & n_(Y) & n_(Z))}
ok = [k for k, f in opts.items() if all(f(*v) == n_(F(*v)) for v in V)]; print("4.5.29", ok); assert ok == ["B", "C", "D"], ok
print("  F is 1 at", [v for v in V if F(*v)])
# 4.5.30
f = lambda A, B, C: (A & n_(B) & C) | (n_(A) & B & C) | (A & B & n_(C)) | (n_(A) & n_(B) & C) | (A & n_(B) & n_(C))
o30 = {"A": lambda A, B, C: (A & n_(C)) | (A & B) | (n_(A) & C), "B": lambda A, B, C: (A & n_(B)) | (A & n_(C)) | (n_(A) & C),
       "C": lambda A, B, C: (n_(A) & B) | (A & n_(C)) | (A & n_(B)), "D": lambda A, B, C: (n_(A) & B) | (A & C) | (A & n_(B))}
ok = [k for k, g in o30.items() if all(g(*v) == f(*v) for v in V)]; print("4.5.30", ok, "f minterms", [int("".join(map(str, v)), 2) for v in V if f(*v)]); assert ok == ["B"], ok
# 4.5.31
par = lambda A, B, C: A ^ B ^ C
o31 = {"A": lambda A, B, C: (A | B | C) & (n_(A) | n_(B) | n_(C)), "B": lambda A, B, C: (A | B | C) & (n_(A) | n_(B) | C),
       "C": lambda A, B, C: (A & B & C) | (n_(A) & (B ^ C)) | (n_(B) & (A ^ C))}
ok = [k for k, g in o31.items() if all(g(*v) == par(*v) for v in V)]; print("4.5.31", ok); assert ok == ["C"], ok
print("all ok")
