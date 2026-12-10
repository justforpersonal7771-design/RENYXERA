"""Builds and verifies the Belady-anomaly frame sequence (FIFO, 3 frames against 4 frames) for os-v2-s6.ts. Idempotent."""
import json, sys
sys.stdout.reconfigure(encoding="utf-8")
R = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5]
def fifo(F):
    mem, hist, faults = [], [], 0
    for p in R:
        hit = p in mem
        if not hit:
            faults += 1
            if len(mem) == F: mem.pop(0)
            mem.append(p)
        hist.append((p, hit, list(mem), faults))
    return hist, faults
h3, f3 = fifo(3); h4, f4 = fifo(4)
assert (f3, f4) == (9, 10)
frames = []
for i in range(len(R)):
    p = R[i]
    row3 = h3[i][2] + ["–"] * (4 - len(h3[i][2])); row4 = h4[i][2] + ["–"] * (4 - len(h4[i][2]))
    tones = {}
    for r, (row, h) in enumerate(((row3, h3[i]), (row4, h4[i]))):
        for c, v in enumerate(row):
            if v == p and c < (3 if r == 0 else 4): tones[f"{r},{c}"] = "ok" if h[1] else "hl"
    row3[3] = "×"
    cap = f"Reference {p}: with 3 frames it is a {'hit' if h3[i][1] else 'fault'} (faults so far {h3[i][3]}); with 4 frames it is a {'hit' if h4[i][1] else 'fault'} (faults so far {h4[i][3]})."
    if i == len(R) - 1: cap += " Final count: 9 faults with 3 frames, 10 with 4. More memory made FIFO worse."
    frames.append({"caption": cap, "fig": {"kind": "array", "title": f"FIFO, reference {p}", "data": [row3, row4], "rowLabels": ["3 frames", "4 frames"], "colLabels": ["oldest", "", "", "newest"], "tones": tones}})
fig = {"kind": "frames", "title": "Belady's anomaly: FIFO on 1 2 3 4 1 2 5 1 2 3 4 5", "frames": frames}
p = "content/study/CS/os-v2-s6.ts"
b = open(p, "rb").read(); nl = "\r\n" if b"\r\n" in b else "\n"; s = b.decode("utf-8")
if 'id: "s6-f7"' not in s:
    blk = '    { type: "figure", id: "s6-f7", caption: "FIFO on the Belady string with 3 and 4 frames, one reference at a time. The page just before each frame row is the oldest; a cross marks a frame that does not exist.", alt: "One frame per reference showing the frames with three and with four frames.", fig: %s },' % json.dumps(fig, ensure_ascii=False) + nl
    a = '    { type: "practice"'; j = s.index(a); s = s[:j] + blk + s[j:]
    h = "    { t: \"h2\", text: \"Belady's anomaly and stack algorithms\" },"; assert s.count(h) == 1
    s = s.replace(h, h + nl + '    { t: "fig", id: "s6-f7" },')
    open(p, "wb").write(s.encode("utf-8"))
print("ok", f3, f4)
