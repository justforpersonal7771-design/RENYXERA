"""Working-set frame sequence (window of 4 references) for os-v2-s6.ts. Idempotent."""
import json, sys
sys.stdout.reconfigure(encoding="utf-8")
R = [1, 2, 1, 3, 2, 4, 4, 4, 5, 1, 5, 3, 3, 3, 2]; D = 4
frames = []; sizes = []
for t in range(len(R)):
    lo = max(0, t - D + 1); ws = sorted(set(R[lo:t + 1])); sizes.append(len(ws))
    tones = {f"0,{k}": "hl" for k in range(lo, t + 1)}
    cap = f"Time {t + 1}: the last {min(D, t + 1)} references are {R[lo:t + 1]}, so the working set is {{{', '.join(map(str, ws))}}} and its size is {len(ws)}."
    if t == len(R) - 1: cap += f" Sizes over time: {sizes}. The largest is {max(sizes)}; the total demand of all processes is the sum of their sizes at that time. If it is more than the frames available, the OS suspends a process instead of letting every one thrash."
    frames.append({"caption": cap, "fig": {"kind": "array", "title": f"Window Δ = {D}, time {t + 1}", "data": [R], "colLabels": [str(i + 1) for i in range(len(R))], "tones": tones}})
assert max(sizes) == 4 and sizes[7] == 2 and sizes[-1] == 2, sizes
fig = {"kind": "frames", "title": "Working set with a window of 4 references", "frames": frames}
p = "content/study/CS/os-v2-s6.ts"
b = open(p, "rb").read(); nl = "\r\n" if b"\r\n" in b else "\n"; s = b.decode("utf-8")
if 'id: "s6-f8"' not in s:
    blk = '    { type: "figure", id: "s6-f8", caption: "The working set slides along the reference string: the shaded cells are the window, and the set of distinct pages in it is the working set.", alt: "One frame per time step showing the last four references shaded.", fig: %s },' % json.dumps(fig, ensure_ascii=False) + nl
    a = '    { type: "practice"'; j = s.index(a); s = s[:j] + blk + s[j:]
    k = s.index('    { t: "p", text: "A process that has **too few frames**'); e = s.index(nl, k) + len(nl)
    s = s[:e] + '    { t: "fig", id: "s6-f8" },' + nl + s[e:]
    open(p, "wb").write(s.encode("utf-8"))
print("ok", sizes)
