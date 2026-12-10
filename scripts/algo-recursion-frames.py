"""Builds and verifies three recursion-tree frame sequences (master theorem cases) for algo-v2-a1.ts. Idempotent."""
import json, sys
sys.stdout.reconfigure(encoding="utf-8")
N = 8
CASES = [
  ("a1-f4", "2T(n/2) + n", lambda m: m, "Every level costs 8, and there are 4 levels (sizes 8, 4, 2, 1): 8 x 4 = 32. In general n per level times log n levels: Theta(n log n). The work is spread evenly, so this is the middle case of the master theorem.", 8 * 4),
  ("a1-f5", "2T(n/2) + n^2", lambda m: m * m, "The level costs are 64, 32, 16, 8, halving each time: the root dominates and the sum is about 2 x 64. Theta(n^2). The work sits at the top, so this is the case where f(n) wins.", 64 + 32 + 16 + 8),
  ("a1-f6", "2T(n/2) + 1", lambda m: 1, "The level costs are 1, 2, 4, 8: doubling each time, so the leaves dominate and the sum is 15, close to 2n. Theta(n). The work sits at the bottom, so this is the case where the leaves win.", 15),
]
def build(rec, cost, depth):
    def node(m, d):
        if d == depth or m == 1:
            return {"label": "cost %d" % cost(m), "tone": "ok" if d == depth else None}
        return {"label": "cost %d" % cost(m), "tone": "hl" if d == depth else None, "kids": [node(m // 2, d + 1), node(m // 2, d + 1)]}
    return node(N, 0)
def prune(n):
    if n.get("tone") is None: n.pop("tone", None)
    for k in n.get("kids", []): prune(k)
    return n
def level_sums(cost):
    out, m, cnt = [], N, 1
    while m >= 1:
        out.append(cnt * cost(m)); m //= 2; cnt *= 2
    return out
frag = []
for fid, name, cost, cap, total in CASES:
    sums = level_sums(cost); assert sum(sums) == total, (name, sums)
    frames = []
    for d in range(4):
        root = prune(build(name, cost, d))
        part = ", ".join(str(x) for x in sums[:d + 1])
        c = f"Level {d} is drawn. Its cost is {sums[d]}" + (f" ({2**d} node{'s' if d else ''} of cost {cost(N >> d)} each)." if True else "") + f" Level sums so far: {part}."
        if d == 3: c += " " + cap
        frames.append({"caption": c, "fig": {"kind": "tree", "title": f"T(n) = {name}, n = 8", "root": root, "note": "sum of levels so far: %d" % sum(sums[:d + 1])}})
    frag.append((fid, name, {"kind": "frames", "title": f"Recursion tree of T(n) = {name}, level by level", "frames": frames}))
p = "content/study/CS/algo-v2-a1.ts"
b = open(p, "rb").read(); nl = "\r\n" if b"\r\n" in b else "\n"; s = b.decode("utf-8")
if 'id: "a1-f4"' not in s:
    blk = ""
    caps = {"a1-f4": "Case 2 of the master theorem: equal work at every level.", "a1-f5": "Case 3: the work at the root dominates.", "a1-f6": "Case 1: the work at the leaves dominates."}
    for fid, name, fig in frag:
        blk += '    { type: "figure", id: "%s", caption: %s, alt: "A recursion tree drawn one level at a time with the cost of each level.", fig: %s },' % (fid, json.dumps("The recursion tree of T(n) = %s, one level at a time. %s" % (name, caps[fid]), ensure_ascii=False), json.dumps(fig, ensure_ascii=False)) + nl
    a = '    { type: "practice"'; assert s.count(a) == 1
    j = s.index(a); s = s[:j] + blk + s[j:]
    h = '    { t: "h2", text: "The Master theorem" },'; assert s.count(h) == 1
    s = s.replace(h, h + nl + '    { t: "p", text: "Before the formula, watch the three possible shapes. In each tree below the problem has size 8 and splits in two halves, and only the cost of the work done at a node changes. Step through each tree and add the levels: the sum is dominated by the middle, the top or the bottom." },' + nl + '    { t: "fig", id: "a1-f4" },' + nl + '    { t: "fig", id: "a1-f5" },' + nl + '    { t: "fig", id: "a1-f6" },')
    open(p, "wb").write(s.encode("utf-8"))
print("ok", [level_sums(c[2]) for c in CASES])
