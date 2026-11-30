"""Applies the data of add-ds-pyqs.py to the chapter files: a new section before 'Chapter summary' and the example and figure blocks at the start of `blocks`."""
exec(open("D:/0-UI/r2ma-stable/scripts/add-ds-pyqs.py", encoding="utf-8").read())

NL = chr(10)

def node_ts(n):
    kind, val = n
    if kind in ("h4", "p"):
        return '    { t: "%s", text: "%s" },' % (kind, val) + NL
    if kind in ("ex", "fig"):
        return '    { t: "%s", id: "%s" },' % (kind, val) + NL
    raise ValueError(kind)

for fname, spec in CH.items():
    path = BASE + fname + ".ts"
    t = open(path, encoding="utf-8", newline="").read()
    nl = chr(13) + chr(10) if chr(13) in t else NL
    summ = '    { t: "h2", text: "Chapter summary" },'
    assert t.count(summ) == 1, (fname, t.count(summ))
    section = '    { t: "h2", text: "More real GATE questions, each explained" },' + NL + "".join(node_ts(n) for n in spec["nodes"])
    t = t.replace(summ, section.replace(NL, nl) + summ)
    bl = "  blocks: [" + nl
    assert t.count(bl) == 1, (fname, "blocks")
    t = t.replace(bl, bl + "".join(spec["blocks"]).replace(NL, nl))
    open(path, "w", encoding="utf-8", newline="").write(t)
    print("updated", fname)
