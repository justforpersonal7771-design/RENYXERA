"""Shared helpers: ex() builds an example, ts() prints it as TypeScript, patch() inserts a section and the blocks (idempotent)."""
import json, sys
sys.stdout.reconfigure(encoding="utf-8")
def ex(i, title, given, find, steps, answer, check=None):
    d = {"type": "example", "id": i, "level": "gate", "title": title, "given": given, "find": find, "steps": [{"say": a, "result": b} if b else {"say": a} for a, b in steps], "answer": answer}
    if check: d["check"] = check
    return d
def ts(d):
    out = "    { type: \"example\", id: %s, level: \"gate\", title: %s, given: %s, find: %s, steps: [\n" % tuple(json.dumps(d[k], ensure_ascii=False) for k in ("id", "title", "given", "find"))
    out += ",\n".join("      " + json.dumps(s, ensure_ascii=False) for s in d["steps"]) + "\n    ], answer: " + json.dumps(d["answer"], ensure_ascii=False)
    if "check" in d: out += ", check: " + json.dumps(d["check"], ensure_ascii=False)
    return out + " },"
def patch(path, items, heading, intro, before_heading):
    raw = open(path, "rb").read(); nl = "\r\n" if b"\r\n" in raw else "\n"; s = raw.decode("utf-8")
    if items[0]["id"] in s: return "skip"
    refs = nl.join('    { t: "ex", id: "%s" },' % d["id"] for d in items)
    sec = '    { t: "h2", text: ' + json.dumps(heading, ensure_ascii=False) + ' },' + nl + '    { t: "p", text: ' + json.dumps(intro, ensure_ascii=False) + ' },' + nl + refs + nl + nl
    h = '    { t: "h2", text: "%s" },' % before_heading
    assert s.count(h) == 1, (path, before_heading)
    s = s.replace(h, sec + h)
    blocks = nl.join(ts(d).replace("\n", nl) for d in items) + nl
    a = '    { type: "practice"'; assert s.count(a) == 1
    s = s.replace(a, blocks + a)
    open(path, "wb").write(s.encode("utf-8")); return "ok"

def patch_topic(path, items, topic_const, fig_blocks=()):
    """Appends example blocks (and optional figure blocks, as ready TypeScript strings) before the `practice` block of one old-format topic. Idempotent."""
    raw = open(path, "rb").read(); nl = "\r\n" if b"\r\n" in raw else "\n"; s = raw.decode("utf-8")
    if items[0]["id"] in s: return "skip"
    t = s.index("const %s: Topic = {" % topic_const); a = s.index('    { type: "practice"', t)
    blocks = nl.join(ts(d).replace("\n", nl) for d in items) + nl + "".join(f + nl for f in fig_blocks)
    s = s[:a] + blocks + s[a:]
    open(path, "wb").write(s.encode("utf-8")); return "ok"
