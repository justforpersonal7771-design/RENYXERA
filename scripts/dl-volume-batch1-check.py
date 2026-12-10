"""Verifies the answers worked in Digital Logic exercise batch 1 (Volume 3, topics 8085, Adder, Array multiplier, Binary codes)."""
import itertools, sys
sys.stdout.reconfigure(encoding="utf-8")
# 4.1.1  (342)_8 as an 8-bit two's complement integer
v = int("342", 8); assert v == 226; s = v - 256 if v >= 128 else v; assert s == -30; print("4.1.1", v, s)
# 4.2.2 / 4.2.6  adder with XOR on B: K = switch, Cin = K
def addsub(a, b, k, cin, n=4):
    m = (1 << n) - 1
    bb = (b ^ (m if k else 0)) & m
    return (a + bb + cin) & m
n = 4
for a in range(16):
    for b in range(16):
        assert addsub(a, b, 0, 0) == (a + b) & 15
        assert addsub(a, b, 1, 1) == (a - b) & 15           # switch at 2: K = 1 and Cin = 1 -> A - B
        assert addsub(a, b, 0, 1) == (a + b + 1) & 15       # A + B + 1, not A + 1
        assert addsub(a, b, 1, 0) == (a - b - 1) & 15       # A - B - 1
# A + 1 would need B = 0, but B is a free input: not obtainable by K and C0 alone
print("4.2.2/4.2.6 ok")
# 4.2.3 half adders only: HA(x, y) = (sum = x xor y, carry = x and y); with y = 1: NOT; NAND = NOT(AND)
HA = lambda x, y: (x ^ y, x & y)
NOT = lambda x: HA(x, 1)[0]; AND = lambda x, y: HA(x, y)[1]; NAND = lambda x, y: NOT(AND(x, y))
assert [NAND(x, y) for x, y in itertools.product((0, 1), repeat=2)] == [1, 1, 1, 0]; print("4.2.3 NAND from half adders ok")
# 4.2.5  16-bit addition: 1 half adder (LSB, no carry in) + 15 full adders
print("4.2.5", 1, 15)
# 4.2.8  timing: XOR = 2.4, AND/OR = 1.2 us; FA = two HAs + OR; 4-bit ripple
X, G = 2.4, 1.2
def fa(ta, tb, tc):
    t_s1 = max(ta, tb) + X; t_c1 = max(ta, tb) + G
    t_sum = max(t_s1, tc) + X; t_c2 = max(t_s1, tc) + G
    return t_sum, max(t_c1, t_c2) + G
tc, last = 0.0, 0.0
for i in range(4):
    ts, tc = fa(0.0, 0.0, tc); last = max(last, ts, tc)
assert abs(last - 12.0) < 1e-9; print("4.2.8", round(last, 1))
# 4.2.10 eight-bit ripple adder, A = 1: which B settles slowest (unit delay per full adder, start from all-zero inputs)
def settle(a, b, n=8):
    maj = lambda x, y, z: (x & y) | (x & z) | (y & z)
    ab = [(a >> i) & 1 for i in range(n)]; bb = [(b >> i) & 1 for i in range(n)]
    c = [0] * (n + 1); sm = [0] * n; last = 0
    for t in range(1, 3 * n):
        newc = [0] + [maj(ab[i], bb[i], c[i]) for i in range(n)]
        newsum = [ab[i] ^ bb[i] ^ c[i] for i in range(n)]
        if newc != c or newsum != sm: last = t
        c, sm = newc, newsum
    return last
best = {}
for b in range(-128, 128):
    best[b] = settle(1, b & 255)
mx = max(best.values()); who = [b for b, t in best.items() if t == mx]; assert who == [-1, 127], who; assert 1 + 127 > 127 and 1 + (-1) in range(-128, 128)   # 127 overflows an 8-bit sum, so only -1 is a valid answer
print("4.2.10", who, mx)
# 4.3  array multiplier critical path grows linearly (unit-delay AND, full adder = 2 delays sum / 2 carry, final ripple adder)
def array_delay(n):
    # carry-save array: partial products ready at t = 1. Row r adds into sum/carry vectors; final ripple adder over 2n columns.
    S = [1] * (2 * n); C = [0] * (2 * n + 1)
    S = [[0.0] * (2 * n) for _ in range(n)]
    cs = [[0.0] * (2 * n + 1) for _ in range(n)]
    # cell (r, j): FA of pp(r,j) [t=1], sum from above (r-1, j+1) and carry from above (r-1, j)
    sum_t = [1.0] * (2 * n)   # row 0: partial products
    car_t = [0.0] * (2 * n + 1)
    for r in range(1, n):
        ns = [0.0] * (2 * n); nc = [0.0] * (2 * n + 1)
        for j in range(2 * n):
            ins = [1.0, sum_t[j + 1] if j + 1 < 2 * n else 0.0, car_t[j]]
            m = max(ins); ns[j] = m + 2; nc[j + 1] = m + 2
        sum_t, car_t = ns, nc
    t = 0.0
    for j in range(2 * n):                       # final ripple adder
        t = max(sum_t[j], car_t[j], t) + 2
    return t
d = [array_delay(n) for n in (4, 8, 16, 32)]
diffs = [d[i + 1] - d[i] for i in range(3)]; ratios = [diffs[i + 1] / diffs[i] for i in range(2)]
assert all(abs(r - 2) < 0.3 for r in ratios), (d, ratios); print("4.3 delays", d, "doubling n roughly doubles the delay: linear")
# 4.4.1 Gray code: g = gray((n + 1) mod 16), listed as minterms of h3 h2 h1 h0 (the Gray code of n)
gray = lambda x: x ^ (x >> 1); inv = {gray(x): x for x in range(16)}
mins = {i: [] for i in range(4)}
for h in range(16):
    nxt = gray((inv[h] + 1) % 16)
    for i in range(4):
        if nxt >> i & 1: mins[i].append(h)
for i in range(4): print("4.4.1 g%d =" % i, mins[i])
assert mins[2] == [2, 4, 5, 6, 7, 12, 13, 15]   # option C
# 4.4.2 code distance
code = ["00000", "01011", "10101", "11110"]
dist = lambda a, b: sum(x != y for x, y in zip(a, b))
p = min(dist(a, b) for a, b in itertools.combinations(code, 2)); q = (p - 1) // 2; assert (p, q) == (3, 1); print("4.4.2", p, q)
print("all ok")
