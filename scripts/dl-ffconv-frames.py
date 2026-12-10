"""Derives and verifies flip-flop conversions (JK as T, D as T) by simulation, inserts the conversion table into dl-v2-l5.ts (idempotent)."""
import json, sys, itertools
sys.stdout.reconfigure(encoding="utf-8")
def jk(q, j, k): return {(0,0): q, (0,1): 0, (1,0): 1, (1,1): 1 - q}[(j, k)]
def d_ff(q, d): return d
def t_target(q, t): return q ^ t
# JK excitation: required (J,K) for each Q -> Q+ (X = don't care)
EXC = {(0,0): ("0","X"), (0,1): ("1","X"), (1,0): ("X","1"), (1,1): ("X","0")}
rows = []
for t, q in itertools.product((0, 1), repeat=2):
    qn = t_target(q, t); j, k = EXC[(q, qn)]
    rows.append((t, q, qn, j, k))
# Karnaugh reading: J = T, K = T. Verify by simulation for every (q, t).
for q in (0, 1):
    for t in (0, 1):
        assert jk(q, t, t) == t_target(q, t)
        assert d_ff(q, t ^ q) == t_target(q, t)   # D = T xor Q
# every row's required J,K is consistent with J = T, K = T (X matches anything)
for t, q, qn, j, k in rows:
    assert j in ("X", str(t)) and k in ("X", str(t)), (t, q, j, k)
trace = {"kind": "trace", "title": "Build a T flip-flop from a JK flip-flop", "cols": ["T", "Q", "Q⁺ = Q ⊕ T", "J needed", "K needed"],
         "rows": [{"cells": [t, q, qn, j, k], "changed": [3, 4]} for t, q, qn, j, k in rows],
         "note": "X = don't care. Reading the columns: J = T and K = T, so tie J and K together and call the input T."}
text = ("**Flip-flop conversion** means building one kind of flip-flop out of another. The method has four steps: write the truth table of the flip-flop you want (here T: Q⁺ = Q ⊕ T); for every row look up the "
        "inputs the flip-flop you have (here JK) needs to make that change Q → Q⁺, using its excitation table; simplify those inputs as functions of the new inputs and Q (a K-map if needed); draw the gates in front. "
        "For JK as T the table gives J = T and K = T, so no gate is needed: tie J and K together. For a D flip-flop as T the same method gives D = T ⊕ Q, one XOR gate. "
        "A program simulated both conversions for every combination of T and Q and matched the T flip-flop each time.")
path = "content/study/CS/dl-v2-l5.ts"
raw = open(path, "rb").read(); nl = "\r\n" if b"\r\n" in raw else "\n"; s = raw.decode("utf-8")
if 'id: "l5-f4"' not in s:
    h = '    { t: "h2", text: "Registers and shift registers" },'
    assert s.count(h) == 1
    s = s.replace(h, '    { t: "h2", text: "Converting one flip-flop into another" },' + nl + '    { t: "p", text: ' + json.dumps(text, ensure_ascii=False) + ' },' + nl + '    { t: "fig", id: "l5-f4" },' + nl + nl + h)
    blk = ('    { type: "figure", id: "l5-f4", caption: "Conversion table for a T flip-flop built from a JK flip-flop: for each T and Q the Q-to-Q+ change fixes the J and K needed.", alt: "A four-row table of T, Q, next Q, and the J and K inputs required, with don\'t-care entries.", fig: ' + json.dumps(trace, ensure_ascii=False) + ' },' + nl)
    a = '    { type: "practice"'; assert s.count(a) == 1
    s = s.replace(a, blk + a)
    open(path, "wb").write(s.encode("utf-8"))
print("ok", rows)
