"""Tags the TOC, CN and DM past-year questions to catalog chapter rows by topic label plus keyword rules.
Writes into lib/study/pyq-chapter-map.json. Run with --dry to print the split only."""
import json, re, sys, collections
ROOT = "D:/0-UI/r2ma-stable/"
bank = json.load(open(ROOT + "public/data/questions.json", encoding="utf-8"))
mp_path = ROOT + "lib/study/pyq-chapter-map.json"
data = json.load(open(mp_path, encoding="utf-8"))
tag = data["map"]

def txt(q):
    return (str(q.get('question_text','')) + ' ' + json.dumps(q.get('options',''), ensure_ascii=False)).lower()

def has(t, words):
    return any(re.search(w, t) for w in words)

def rule(q):
    s, tp, t = q["subject"], q["topic"], txt(q)
    if s.startswith("Computer Net"):
        if tp.startswith("OSI"): return "layers"
        if tp.startswith("Data Link"): return "dll"
        if tp.startswith(("Fragmentation", "Routing")): return "ip"
        if tp.startswith("Transport"): return "tcp"
        if tp.startswith("Application"): return "app"
    if s.startswith("Discrete"):
        if tp.startswith("Propositional"):
            return "fol" if has(t, [r"\\forall", "∀", "∃", r"\\exists", "for all", "there exists", "predicate", "quantif"]) else "logic"
        if tp.startswith("Sets"):
            return "poset" if has(t, ["lattice", "partial order", "poset", "hasse", "lub", "glb", "upper bound", "lower bound", "maximal element", "minimal element", "totally ordered"]) else "sets"
        if tp.startswith("Algebraic"): return "groups"
        if tp.startswith(("Graph", "Advanced Graph")): return "graph-t"
        if tp.startswith("Combin"): return "combi"
        if tp.startswith("Recurrence"): return "recur"
    if s.startswith("Theory"):
        if tp.startswith("Regular Expressions"): return "regular"
        if tp.startswith("Regular and Context"):
            if has(t, ["pumping"]) and has(t, ["context-free", "context free", "cfl"]) and not has(t, ["regular language", "regular"]): return "cfl-props"
            if has(t, ["context-free", "context free", "cfl", "pda", "pushdown", "grammar"]) and not has(t, ["regular"]): return "cfl-props"
            return "reg-props"
        if tp.startswith("Context-Free"): return "cfl"
        if tp.startswith("Turing"):
            return "undec" if has(t, ["undecidab", "decidab", "halting", "reduc", "rice", "semi-decid", "recursively enumerable", "r.e"]) else "tm"
    return None

out = collections.Counter()
rows = collections.defaultdict(list)
for e in bank:
    for q in e["questions"]:
        qid = q["question_id"]
        if qid in tag or not qid.startswith("GATE_CS_"): continue
        r = rule(q)
        if r:
            rows[(q["subject"][:6], r)].append(qid)
            out[(q["subject"][:6], r)] += 1
for k, v in sorted(out.items()): print(k, v)
if "--dry" in sys.argv: sys.exit()
for (sub, r), ids in rows.items():
    for i in ids: tag[i] = r
for b in ("toc", "cn", "dm"):
    if b not in data["books"]: data["books"].append(b)
json.dump(data, open(mp_path, "w", encoding="utf-8", newline=""), ensure_ascii=False, indent=1)
print("written", sum(out.values()))
