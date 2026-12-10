"""Builds and verifies the Clock (second-chance) frame sequence for os-v2-s6.ts (idempotent)."""
import json, sys
sys.stdout.reconfigure(encoding="utf-8")
R = [7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1]
F = 3
pg, rb, hand, faults, frames = [None] * F, [0] * F, 0, 0, []
for i, p in enumerate(R):
    note = ""
    if p in pg:
        rb[pg.index(p)] = 1
        cap = f"Reference {i + 1}: page {p} is in a frame, a hit. Its reference bit is set to 1. The hand does not move."
        tone = {f"0,{pg.index(p)}": "ok"}
    else:
        faults += 1
        spins = []
        while pg[hand] is not None and rb[hand] == 1:
            spins.append(pg[hand]); rb[hand] = 0; hand = (hand + 1) % F
        old = pg[hand]; pg[hand] = p; rb[hand] = 1; at = hand; hand = (hand + 1) % F
        cap = f"Reference {i + 1}: page {p} faults."
        if spins: cap += " The hand passes pages " + ", ".join(map(str, spins)) + " and clears their bits (second chance)."
        cap += f" It replaces page {old} in frame {at}." if old is not None else f" It loads into the free frame {at}."
        cap += " The hand moves on."
        tone = {f"0,{at}": "hl"}
    if i == len(R) - 1: cap += f" Total: {faults} faults in {len(R)} references."
    frames.append({"caption": cap, "fig": {"kind": "array", "title": f"Clock, 3 frames, reference {p}", "data": [[x if x is not None else "–" for x in pg], list(rb)], "rowLabels": ["page", "ref bit"], "colLabels": ["frame 0", "frame 1", "frame 2"], "tones": tone, "pointers": [{"name": "hand", "at": [0, hand]}], "note": f"faults: {faults}"}})
assert faults == 14, faults
fig = {"kind": "frames", "title": "Clock (second chance) on the same string with 3 frames", "frames": frames}
p = "content/study/CS/os-v2-s6.ts"
b = open(p, "rb").read(); nl = "\r\n" if b"\r\n" in b else "\n"; s = b.decode("utf-8")
if 'id: "s6-f6"' not in s:
    blk = '    { type: "figure", id: "s6-f6", caption: "Clock gives %d faults here: it is close to FIFO in cost but spares pages that were used since the hand last passed.", alt: "One frame per reference showing three frames, their reference bits and the clock hand.", fig: %s },' % (faults, json.dumps(fig, ensure_ascii=False)) + nl
    a = '    { type: "practice"'; j = s.index(a); s = s[:j] + blk + s[j:]
    h = '    { t: "fig", id: "s6-f5" },'; assert s.count(h) == 1
    s = s.replace(h, h + nl + '    { t: "p", text: "**Clock (second chance)** is the cheap approximation of LRU used in real systems. Each frame has a **reference bit**, set to 1 on every use. A hand sweeps the frames in a circle. To find a victim it looks at the frame under the hand: if the bit is 1 it clears it to 0 and moves on (the page gets a second chance); if the bit is 0 it evicts that page. On the same string the Clock gives 14 faults, between LRU (12) and FIFO (15) here." },' + nl + '    { t: "fig", id: "s6-f6" },')
    open(p, "wb").write(s.encode("utf-8"))
print("ok", faults)
