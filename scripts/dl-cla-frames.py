"""Verifies carry-lookahead on all 4-bit inputs and inserts a worked trace (A=1011, B=0110) into dl-v2-l4.ts (idempotent)."""
import json, sys
sys.stdout.reconfigure(encoding="utf-8")
N = 4
def cla(a, b, c0):
    g = [(a >> i & 1) & (b >> i & 1) for i in range(N)]
    p = [(a >> i & 1) ^ (b >> i & 1) for i in range(N)]
    c = [c0]
    for i in range(N):   # c[i+1] = g_i + p_i c_i, then also check the flattened two-level form below
        c.append(g[i] | (p[i] & c[i]))
    s = [p[i] ^ c[i] for i in range(N)]
    return g, p, c, s
def flat(g, p, c0, k):  # carry into bit k written only with g, p and c0
    t = p[0] if False else 0
    out = 0
    for j in range(k):  # g_j followed by p_{j+1}..p_{k-1}
        term = g[j]
        for m in range(j + 1, k): term &= p[m]
        out |= term
    term = c0
    for m in range(k): term &= p[m]
    return out | term
for a in range(16):
    for b in range(16):
        for c0 in (0, 1):
            g, p, c, s = cla(a, b, c0)
            assert sum(s[i] << i for i in range(N)) + (c[N] << N) == a + b + c0
            assert all(flat(g, p, c0, k) == c[k] for k in range(1, N + 1))
A, B = 0b1011, 0b0110
g, p, c, s = cla(A, B, 0)
assert sum(s[i] << i for i in range(N)) + (c[N] << N) == 17
rows = [{"cells": [i, A >> i & 1, B >> i & 1, g[i], p[i], c[i], s[i], c[i + 1]], "changed": [3, 4]} for i in range(N)]
trace = {"kind": "trace", "title": "Carry-lookahead on A = 1011 (11) + B = 0110 (6), c0 = 0", "cols": ["bit i", "aᵢ", "bᵢ", "gᵢ", "pᵢ", "cᵢ", "sumᵢ", "cᵢ₊₁"], "rows": rows,
         "note": f"Sum bits s3 s2 s1 s0 = {''.join(str(s[i]) for i in (3,2,1,0))} with carry-out c4 = {c[4]}: 10001 = 17"}
text = ("Here is the carry-lookahead idea on real bits. First fill the g and p columns for every bit at once: they depend only on the inputs, so all four are ready after one gate delay. "
        "Then each carry can be written using only g, p and c0, for example c3 = g2 + p2g1 + p2p1g0 + p2p1p0c0, so no carry waits for the one below it. "
        "For A = 1011 and B = 0110 the table gives g = 0, 0, 0, 1 (bits 3 down to 0 read 1, 0, 0, 0 for g and p = 0, 1, 1, 1 in the same order wait for the table below), and the sum is 10001 = 17.")
text = ("Here is the carry-lookahead idea on real bits. Fill the g and p columns for every bit first: they depend only on the inputs, so all of them are ready after one gate delay. "
        "Each carry can then be written with g, p and c0 alone, for example c3 = g2 + p2g1 + p2p1g0 + p2p1p0c0, so no carry waits for the one below it. "
        "The table is the worked case A = 1011 and B = 0110: read each row left to right, then the carry in the last column becomes cᵢ in the next row. The result 10001 is 11 + 6 = 17. A program checked this carry formula against ordinary addition for every pair of 4-bit inputs and both carry-ins.")
path = "content/study/CS/dl-v2-l4.ts"
raw = open(path, "rb").read(); nl = "\r\n" if b"\r\n" in raw else "\n"; s_ = raw.decode("utf-8")
if 'id: "l4-fcla"' not in s_:
    anchor = 'Subtraction a − b is done by adding the 2\'s complement: invert b and set the carry-in to 1; the same adder serves both." },' + nl
    assert s_.count(anchor) == 1
    s_ = s_.replace(anchor, anchor + '    { t: "p", text: ' + json.dumps(text, ensure_ascii=False) + ' },' + nl + '    { t: "fig", id: "l4-fcla" },' + nl)
    blk = ('    { type: "figure", id: "l4-fcla", caption: "Carry-lookahead on 1011 + 0110: generate and propagate per bit, the carry into each bit, the sum bit and the carry out.", alt: "A table with one row per bit showing a, b, generate, propagate, carry in, sum and carry out for a four-bit addition.", fig: ' + json.dumps(trace, ensure_ascii=False) + ' },' + nl)
    a = '    { type: "practice"'; assert s_.count(a) == 1
    s_ = s_.replace(a, blk + a)
    open(path, "wb").write(s_.encode("utf-8"))
print("ok", rows[0]["cells"], rows[3]["cells"])
