"""Tags the remaining untagged PYQs (Compiler Design, Linear Algebra, Probability, Calculus, aptitude) to catalog chapter rows
by the bank's topic label plus keyword rules on the question text. Run with --dry to print the split only."""
import json, re, sys, collections
ROOT = "D:/0-UI/r2ma-stable/"
bank = json.load(open(ROOT + "public/data/questions.json", encoding="utf-8"))
mp_path = ROOT + "lib/study/pyq-chapter-map.json"
data = json.load(open(mp_path, encoding="utf-8"))
tag = data["map"]

def txt(q):
    return (str(q.get("question_text", "")) + " " + json.dumps(q.get("options", ""), ensure_ascii=False)).lower()

def has(t, words):
    return any(re.search(w, t) for w in words)

BOOKS = {"Compiler": "cd", "Linear A": "la", "Probabi": "prob", "Calculu": "calc", "Quantit": "quant", "Analyti": "analytical", "Spatial": "spatial", "Verbal ": "verbal"}

def rule(q):
    s, tp, t = q["subject"], q["topic"], txt(q)
    if s.startswith("Compiler"):
        if tp.startswith("Lexical"):
            if has(t, ["lexical", "token", "lexeme", "scanner"]): return "lex"
            if has(t, ["slr", "lalr", "lr\\(", "shift", "reduce", "bottom-up", "handle", "canonical"]): return "lr"
            return "parse"
        if tp.startswith("Data Flow"): return "dfa"
        if tp.startswith("Intermediate"):
            return "icg" if has(t, ["three-address", "three address", "quadruple", "triple", "intermediate code", "ir "]) else "codegen"
        if tp.startswith("Syntax-Directed"):
            return "runtime" if has(t, ["activation", "runtime", "run-time", "symbol table", "call by", "parameter passing", "display", "stack frame", "heap", "static link", "scope"]) else "sdt"
    if s.startswith("Linear"):
        if tp.startswith("Eigen"): return "eigen"
        if tp.startswith("Matrix Fact"): return "lu"
        return "systems" if has(t, ["system of", "linear equation", "solution", "consistent", "augmented", "unique", "rank"]) else "matrices"
    if s.startswith("Probab"):
        if tp.startswith("Conditional"): return "prob"
        if tp.startswith("Random"):
            return "stats" if has(t, ["median", "mode of", "standard deviation", "sample mean"]) else "rv"
        return "dist"
    if s.startswith("Calculus"):
        if tp.startswith("Limits"): return "limits"
        if tp.startswith("Maxima"): return "maxmin"
        return "integrals" if has(t, ["∫", "\\\\int", "integral", "integrat"]) else "mvt"
    if s.startswith("Quantitative"):
        if tp.startswith("Averages"): return "avg"
        if tp.startswith("Combinatorics"):
            return "series" if has(t, ["series", "progression", "sum of the first", "term"]) else "pnc"
        if tp.startswith("Data Interp"): return "data"
        if tp.startswith("Graphical"): return "data2"
        if tp.startswith("Elementary"):
            return "qprob" if has(t, ["probab", "dice", "coin", "ball", "card"]) else "qstats"
        if tp.startswith("Mathematical"): return "powers"
        if tp.startswith("Mensuration"):
            return "mensur" if has(t, ["area", "volume", "perimeter", "cube", "sphere", "cylinder", "cone", "surface"]) else "geometry"
        if tp.startswith("Numerical"):
            if has(t, ["percent", "%"]): return "percent"
            if has(t, ["ratio", "proportion"]): return "ratio"
            if has(t, ["profit", "loss", "interest"]): return "profit"
            if has(t, ["speed", "km", "distance", "train"]): return "time"
            if has(t, ["work", "days", "pipe"]): return "work"
            return "numbers"
    if s.startswith("Analytical"):
        if tp.startswith("Analogy"): return "analogy"
        if tp.startswith("Logic Deduction"):
            return "induction" if has(t, ["pattern", "sequence", "next", "series"]) else "deduction"
        if tp.startswith("Numerical"): return "logic"
        if has(t, ["seat", "arrang", "sits", "row", "circular table", "round table"]): return "arrange"
        if has(t, ["direction", "north", "south", "east", "west", "related", "father", "mother", "brother", "sister", "uncle", "aunt"]): return "blood"
        if has(t, ["argument", "weaken", "strengthen", "assum", "inference"]): return "critical"
        return "puzzles"
    if s.startswith("Spatial"):
        if tp.startswith("Paper"): return "cutting" if has(t, ["cut", "punch", "hole"]) else "folding"
        if tp.startswith("Pattern"): return "patterns3" if has(t, ["cube", "dice", "three-dimensional", "3d", "3-d"]) else "patterns"
        if tp.startswith("Shape"): return "shapes" if has(t, ["rotat"]) else "transform"
        return "mirror" if has(t, ["mirror", "water image", "reflect"]) else "assemble"
    if s.startswith("Verbal"):
        if tp.startswith("Narrative"): return "narrative"
        if tp.startswith("Reading"): return "reading"
        if tp.startswith("Vocabulary Mech"): return "vocab"
        if tp.startswith("Basic Vocabulary"): return "idioms" if has(t, ["idiom", "phrase"]) else "vocab"
        if tp.startswith("Basic English"):
            return "adj" if has(t, ["adjective", "adverb"]) else ("articles" if has(t, ["article"]) else "grammar")
        if tp.startswith("Grammar Rules"):
            if has(t, ["preposition"]): return "prep"
            if has(t, ["conjunction"]): return "conj"
            return "agree" if has(t, ["subject", "verb", "agree"]) else "grammar"
    return None

rows = collections.defaultdict(list)
for e in bank:
    for q in e["questions"]:
        qid = q["question_id"]
        if qid in tag or not qid.startswith("GATE_CS_"): continue
        r = rule(q)
        if r: rows[(q["subject"][:7], r)].append(qid)
for k, v in sorted(rows.items()): print(k, len(v))
print("total", sum(len(v) for v in rows.values()))
if "--dry" in sys.argv: sys.exit()
for (sub, r), ids in rows.items():
    for i in ids: tag[i] = r
for b in ("cd", "la", "prob", "calc", "quant", "analytical", "spatial", "verbal"):
    if b not in data["books"]: data["books"].append(b)
json.dump(data, open(mp_path, "w", encoding="utf-8", newline=""), ensure_ascii=False, indent=1)
print("written")
