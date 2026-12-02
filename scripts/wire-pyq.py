"""Wires worked PYQ example maps into chapter files, just before each topic's check block.
Usage: wire-pyq.py FILE CONST MODULE  (e.g. wire-pyq.py cn-layers CN_PYQ_A cn-pyq-a). Topics whose id is not a key of the map get an empty spread.
Handles CRLF and LF files (the repo mixes them)."""
import re, sys
ROOT = "D:/0-UI/r2ma-stable/content/study/CS/"
f, const, mod = sys.argv[1:4]
p = ROOT + f + ".ts"
s = open(p, encoding="utf-8", newline="").read()
assert "PQ[" not in s, f
cr = "\r" if "\r\n" in s else ""
out, topic, n = [], None, 0
for ln in s.split("\n"):
    bare = ln.rstrip("\r")
    m = re.match(r'  id: "(cs\.[a-z0-9]+\.[a-z0-9.]+)",', bare)
    if m:
        topic = m.group(1)
    if bare.startswith('    { type: "check", questions') and topic:
        out.append('    ...(PQ["' + topic + '"] ?? []),' + cr)
        n += 1
    out.append(ln)
assert n >= 1, f
out.insert(1, "import { " + const + ' as PQ } from "./' + mod + '";' + cr)
open(p, "w", encoding="utf-8", newline="").write("\n".join(out))
print(f, "inserted", n, "CRLF" if cr else "LF")
