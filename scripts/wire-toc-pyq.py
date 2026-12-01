"""One-off: wires the worked TOC PYQ examples (content/study/CS/toc-pyq-*.ts) into the topic block lists, just before each topic's check block.
Handles both CRLF and LF files (the repo mixes them)."""
import re
ROOT = "D:/0-UI/r2ma-stable/content/study/CS/"
WIRE = {"toc-a": "TOC_PYQ_A", "toc-b": "TOC_PYQ_B", "toc-c": "TOC_PYQ_C", "toc-d": "TOC_PYQ_D", "toc-e": "TOC_PYQ_D", "toc-f": "TOC_PYQ_D"}
FILE = {"TOC_PYQ_A": "toc-pyq-a", "TOC_PYQ_B": "toc-pyq-b", "TOC_PYQ_C": "toc-pyq-c", "TOC_PYQ_D": "toc-pyq-d"}
for f, const in WIRE.items():
    p = ROOT + f + ".ts"
    s = open(p, encoding="utf-8", newline="").read()
    assert "PQ[" not in s, f
    cr = "\r" if "\r\n" in s else ""
    lines = s.split("\n")
    out, topic, n = [], None, 0
    for ln in lines:
        bare = ln.rstrip("\r")
        m = re.match(r'  id: "(cs\.toc\.[a-z]+)",', bare)
        if m: topic = m.group(1)
        if bare.startswith('    { type: "check", questions') and topic:
            out.append('    ...(PQ["' + topic + '"] ?? []),' + cr); n += 1
        out.append(ln)
    assert n >= 1, f
    out.insert(1, 'import { ' + const + ' as PQ } from "./' + FILE[const] + '";' + cr)
    open(p, "w", encoding="utf-8", newline="").write("\n".join(out))
    print(f, "inserted", n, "CRLF" if cr else "LF")
