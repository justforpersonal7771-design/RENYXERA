"""Runs Booth's algorithm, verifies it against Python multiplication for all 4-bit pairs, and inserts the section and trace into dl-v2-l6.ts (idempotent)."""
import json, sys
sys.stdout.reconfigure(encoding="utf-8")
N = 4
MASK = (1 << N) - 1
def sx(v): return v - (1 << N) if v >> (N - 1) else v
def booth(m, q):
    """m, q are N-bit patterns. Returns the 2N-bit product pattern and the step rows."""
    A, Q, qm = 0, q, 0
    rows = [(0, "start", A, Q, qm)]
    for k in range(1, N + 1):
        pair = (Q & 1, qm)
        if pair == (0, 1): A = (A + m) & MASK; act = "A = A + M"
        elif pair == (1, 0): A = (A - m) & MASK; act = "A = A - M"
        else: act = "no add or subtract"
        mid = (A, Q, qm)
        qm = Q & 1
        Q = ((Q >> 1) | ((A & 1) << (N - 1))) & MASK
        sign = A >> (N - 1)
        A = (A >> 1) | (sign << (N - 1))
        rows.append((k, f"{act}, then shift right", A, Q, qm))
    return (A << N) | Q, rows
bad = []
for m in range(16):
    for q in range(16):
        p, _ = booth(m, q)
        want = (sx(m) * sx(q)) & ((1 << 2 * N) - 1)
        if p != want: bad.append((m, q))
# With n-bit registers the algorithm fails only when M = -2^(n-1) (its negation does not fit); every other pair is exact.
assert all(m == 8 for m, q in bad) and bad, bad
M, QQ = 0b0111, 0b1101  # 7 x -3
p, rows = booth(M, QQ)
assert sx(M) * sx(QQ) == -21 and p == (-21 & 255), p
b = lambda v: format(v, "04b")
trace = {"kind": "trace", "title": f"Booth: M = {b(M)} (7), Q = {b(QQ)} (−3)", "cols": ["A", "Q", "Q−1", "what happens"],
         "rows": [{"cells": [b(A), b(Q), qm, act if k == 0 else f"round {k}: {act}"], "changed": [] if k == 0 else [0, 1, 2]} for k, act, A, Q, qm in rows],
         "note": f"Product = A Q = {format(p, '08b')} = −21"}
text = ("Booth's algorithm multiplies two signed numbers in 2's complement without treating the signs separately. The idea: a block of ones in the multiplier is a difference of two powers of two, "
        "for example 0110 = 8 − 2 (that is, 1000 − 0010), so only the two ends of the block cost an operation, and the ones in the middle cost nothing. The registers are A (starts at 0), Q (the multiplier) and one extra bit Q−1 (starts at 0). "
        "Each round looks at the pair Q0 Q−1: 01 means add M to A; 10 means subtract M from A; 00 or 11 mean do nothing. Then shift A, Q and Q−1 right as one unit, copying the sign bit of A into the top place (an arithmetic shift). After n rounds the product is the 2n bits A Q.")
text2 = ("The run below multiplies M = 0111 (7) by Q = 1101 (−3). At the start Q0 = 1 and Q−1 = 0, so the pair is 10: subtract M. Next the pair is 01 (add M), then 10 (subtract M), then 11 (do nothing). "
         "Four rounds, three operations, and the answer 11101011 is −21 in 8 bits, which is 7 × −3. Count the operations from the multiplier alone: one add or subtract for each place where a block of ones starts or ends in Q−1 Q3 Q2 Q1 Q0. Edge case: with n-bit registers the method breaks only when M is the most negative number (1000 for n = 4), because its negation does not fit; every other pair of 4-bit inputs was checked by a program.")
path = "content/study/CS/dl-v2-l6.ts"
raw = open(path, "rb").read(); nl = "\r\n" if b"\r\n" in raw else "\n"; s = raw.decode("utf-8")
if 'id: "l6-f3"' not in s:
    sec = ('    { t: "h2", text: "Booth\'s multiplication" },' + nl + '    { t: "p", text: ' + json.dumps(text, ensure_ascii=False) + ' },' + nl +
           '    { t: "fig", id: "l6-f3" },' + nl + '    { t: "p", text: ' + json.dumps(text2, ensure_ascii=False) + ' },' + nl + nl)
    h = '    { t: "h2", text: "Chapter summary" },'
    assert s.count(h) == 1
    s = s.replace(h, sec + h)
    blk = ('    { type: "figure", id: "l6-f3", caption: "Booth\'s algorithm on 7 x (-3) with 4-bit registers. Each row is one round; the changed cells are in the A, Q and Q-1 columns after the shift.", alt: "A table of four rounds of Booth multiplication showing registers A, Q and Q minus 1 after each step.", fig: ' + json.dumps(trace, ensure_ascii=False) + ' },' + nl)
    a = '    { type: "practice"'; assert s.count(a) == 1
    s = s.replace(a, blk + a)
    open(path, "wb").write(s.encode("utf-8"))
print("ok", [(k, b(A), b(Q), qm) for k, _, A, Q, qm in rows], format(p, "08b"))
