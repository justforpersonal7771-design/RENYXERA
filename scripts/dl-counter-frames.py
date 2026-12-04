"""Builds and verifies the Johnson-counter frame sequence for dl-v2-l5.ts and inserts it (idempotent)."""
import json, sys
sys.stdout.reconfigure(encoding="utf-8")
n = 4
def step(r):  # shift right, feedback = NOT of last bit into first
    return str(1 - int(r[-1])) + r[:-1]
seq, r = [], "0" * n
while True:
    seq.append(r); r = step(r)
    if r == seq[0]: break
assert len(seq) == 2 * n and len(set(seq)) == 2 * n, seq   # Johnson: 2n states
assert seq == ["0000","1000","1100","1110","1111","0111","0011","0001"], seq
frames = []
for k, s in enumerate(seq):
    nxt = step(s)
    cap = (f"Clock {k}: the register holds {s}." if k else f"Start (reset to {s}).") + f" Next clock: shift right and feed back the INVERSE of the last bit ({s[-1]} gives {1 - int(s[-1])}), so the register becomes {nxt}."
    if k == len(seq) - 1: cap = f"Clock {k}: the register holds {s}. The next clock gives {nxt}, which is the start state, so the cycle has {len(seq)} states: 2n for n = {n}."
    frames.append({"caption": cap, "fig": {"kind": "bits", "title": "4-bit Johnson counter (Q3 Q2 Q1 Q0)", "group": 4, "rows": [{"label": f"clock {k}", "bits": s, "hl": [0], "tone": "ok" if k == 0 else "hl"}], "note": f"states seen so far: {k + 1}"}})
fig = {"kind": "frames", "title": "A 4-bit Johnson counter, one clock at a time", "frames": frames}
p = "content/study/CS/dl-v2-l5.ts"
b = open(p, "rb").read(); nl = "\r\n" if b"\r\n" in b else "\n"; s = b.decode("utf-8")
if 'id: "l5-f3"' not in s:
    blk = ('    { type: "figure", id: "l5-f3", caption: "A 4-bit Johnson counter from 0000. The inverse of the last bit is fed back to the first, so the 1s fill in from the left and then the 0s do: 8 states, which is 2n.", alt: "Eight frames of a four-bit register changing one clock at a time through the Johnson sequence.", fig: ' + json.dumps(fig, ensure_ascii=False) + ' },' + nl)
    a = '    { type: "practice"'; j = s.index(a)
    s = s[:j] + blk + s[j:]
    h = '    { t: "h2", text: "State machines: Moore and Mealy" },'
    assert s.count(h) == 1
    s = s.replace(h, '    { t: "fig", id: "l5-f3" },' + nl + h)
    open(p, "wb").write(s.encode("utf-8"))
print("ok", seq)
