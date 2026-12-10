"""Builds and verifies FIFO / LRU / OPT frame sequences for os-v2-s6.ts and inserts them (idempotent)."""
import json, sys
sys.stdout.reconfigure(encoding="utf-8")
R = [7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1]
F = 3

def run(policy):
    mem, hist, faults, loaded = [], [], 0, {}   # mem keeps slot order
    last = {}
    for i, p in enumerate(R):
        ev = None
        if p in mem:
            hit = True
        else:
            hit = False; faults += 1
            if len(mem) < F:
                mem.append(p)
            else:
                if policy == "FIFO":
                    v = min(mem, key=lambda q: loaded[q])
                elif policy == "LRU":
                    v = min(mem, key=lambda q: last[q])
                else:
                    def nxt(q):
                        for j in range(i + 1, len(R)):
                            if R[j] == q: return j
                        return 10**9
                    v = max(mem, key=nxt)
                k = mem.index(v); mem[k] = p; ev = v
            loaded[p] = i
        last[p] = i
        hist.append((i, p, hit, list(mem), ev, faults))
    return hist, faults

res = {}
for pol in ("FIFO", "LRU", "OPT"):
    res[pol] = run(pol)
assert [res[k][1] for k in ("FIFO", "LRU", "OPT")] == [15, 12, 9], [res[k][1] for k in res]

def fig(pol):
    hist, total = res[pol]
    frames = []
    for i, p, hit, mem, ev, fa in hist:
        row = mem + ["–"] * (F - len(mem))
        tones = {}
        for c, v in enumerate(row):
            if v == p: tones[f"0,{c}"] = "ok" if hit else "hl"
        if hit: cap = f"Reference {i + 1}: page {p} is already in a frame, a hit. Faults so far: {fa}."
        elif ev is None: cap = f"Reference {i + 1}: page {p} is not in memory and a frame is free, so it faults and loads. Faults so far: {fa}."
        else:
            why = {"FIFO": "it has been in memory the longest", "LRU": "it was used the longest ago", "OPT": "its next use is the farthest away (or never)"}[pol]
            cap = f"Reference {i + 1}: page {p} faults and all frames are full. Evict page {ev}: {why}. Faults so far: {fa}."
        if i == len(R) - 1: cap += f" Total: {total} faults in {len(R)} references."
        frames.append({"caption": cap, "fig": {"kind": "array", "title": f"{pol}, 3 frames, reference {p}", "data": [row], "tones": tones, "note": "faults: %d" % fa}})
    return {"kind": "frames", "title": f"{pol} on 7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1 with 3 frames", "frames": frames}

capt = {"FIFO": "FIFO gives 15 faults: it throws out page 0 right before page 0 is used again.",
        "LRU": "LRU gives 12 faults: it keeps the pages used recently.",
        "OPT": "OPT gives 9 faults, the least possible. It needs the future, so it is only a yardstick."}
alt = "One frame per reference showing the three memory frames, hits and faults, for the same reference string."
p = "content/study/CS/os-v2-s6.ts"
b = open(p, "rb").read(); nl = "\r\n" if b"\r\n" in b else "\n"; s = b.decode("utf-8")
if 'id: "s6-f3"' not in s:
    blk = ""
    for n, pol in ((3, "FIFO"), (4, "LRU"), (5, "OPT")):
        blk += '    { type: "figure", id: "s6-f%d", caption: %s, alt: %s, fig: %s },' % (n, json.dumps(capt[pol]), json.dumps(alt), json.dumps(fig(pol), ensure_ascii=False)) + nl
    a = '    { type: "practice"'; assert s.count(a) == 1
    j = s.index(a); s = s[:j] + blk + s[j:]
    h = '    { t: "ex", id: "s6-e3" },'; assert s.count(h) == 1
    refs = nl.join(['    { t: "p", text: "Here is the whole method on one string, step by step, for three policies with three frames. The string is the classic one: 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1. Watch one frame at a time and see which page each policy throws out, and why." },', '    { t: "fig", id: "s6-f3" },', '    { t: "fig", id: "s6-f4" },', '    { t: "fig", id: "s6-f5" },'])
    s = s.replace(h, h + nl + refs)
    open(p, "wb").write(s.encode("utf-8"))
print("ok", {k: res[k][1] for k in res})
