"""Tags the shared maths and aptitude questions that a CSE account sees from other branches' papers (public/data/shared/CSE.json)
to the same chapter rows as the CS paper's own questions. A question whose topic is outside the CS syllabus (vector calculus, Fourier series,
Green's theorem, vector spaces, SVD, regression...) is NOT tagged: "familiar" means "has a chapter in our books", and only familiar
questions are offered from other branches. Run with --dry to print the split."""
import json, re, sys, collections
ROOT = "D:/0-UI/r2ma-stable/"
shared = json.load(open(ROOT + "public/data/shared/CSE.json", encoding="utf-8"))
mp_path = ROOT + "lib/study/pyq-chapter-map.json"
data = json.load(open(mp_path, encoding="utf-8"))
tag = data["map"]

def txt(q):
    return (str(q.get("question_text", "")) + " " + json.dumps(q.get("options", ""), ensure_ascii=False)).lower()

def has(t, words):
    return any(re.search(w, t) for w in words)

def rule(q):
    s, tp, t = q["subject"], q["topic"].lower(), txt(q)
    if s.startswith("Calculus"):
        if has(tp, ["directional", "divergence", "fourier", "green", "multiple", "double and triple", "gradient", "line, surface", "partial", "taylor"]): return None
        if has(tp, ["mean value"]): return "mvt"
        if has(tp, ["maxima"]): return "maxmin"
        if has(tp, ["integral"]): return "integrals"
        if has(tp, ["limit", "continuity", "single variable"]): return "limits"
        return None
    if s.startswith("Linear"):
        if has(tp, ["vector space", "singular value", "projections"]): return None
        if has(tp, ["eigen"]): return "eigen"
        if has(tp, ["system", "solution of linear", "gaussian"]): return "systems"
        if has(tp, ["matri", "determinant", "rank", "linear dependence"]): return "matrices"
        return None
    if s.startswith("Probab"):
        if has(tp, ["regression", "central limit", "correlation"]): return None
        if has(tp, ["random variable", "pdf", "cumulative", "expectation"]): return "rv"
        if has(tp, ["mean", "median", "mode", "standard deviation", "descriptive"]): return "stats"
        if has(tp, ["distribution", "normal", "uniform"]): return "dist"
        return "prob"
    if s.startswith("Quantitative"):
        if "data interpretation" in tp: return "data"
        if tp.startswith("elementary"): return "qprob" if has(t, ["probab", "dice", "coin", "ball", "card"]) else "qstats"
        if tp.startswith("mensuration"): return "mensur" if has(t, ["area", "volume", "perimeter", "cube", "sphere", "cylinder", "cone", "surface"]) else "geometry"
        if has(t, ["percent", "%"]): return "percent"
        if has(t, ["ratio", "proportion"]): return "ratio"
        if has(t, ["profit", "loss", "interest"]): return "profit"
        if has(t, ["speed", "km", "distance", "train"]): return "time"
        if has(t, [" work", "days", "pipe"]): return "work"
        if has(t, ["log", "exponent", "power", "square root"]): return "powers"
        if has(t, ["estimate", "approximate"]): return "estimate"
        return "numbers"
    if s.startswith("Analytical"):
        if tp.startswith("analogy"): return "analogy"
        if tp.startswith("numerical"): return "numrel"
        if has(t, ["seat", "arrang", "sits", "row", "round table"]): return "arrange"
        if has(t, ["direction", "north", "south", "east", "west", "father", "mother", "brother", "sister", "uncle", "aunt"]): return "blood"
        if has(t, ["argument", "weaken", "strengthen", "assum", "inference"]): return "critical"
        if has(t, ["pattern", "sequence", "next in"]): return "induction"
        return "deduction"
    if s.startswith("Spatial"):
        if tp.startswith("paper"):
            if has(t, ["cut", "punch", "hole"]): return "cutting"
            if has(t, ["fold"]): return "folding"
            return "patterns3" if has(t, ["cube", "dice", "three-dimensional", "3d"]) else "patterns"
        if has(t, ["rotat"]): return "shapes"
        if has(t, ["mirror", "water image", "reflect"]): return "mirror"
        if has(t, ["assembl", "group"]): return "assemble"
        return "transform"
    if s.startswith("Verbal"):
        if tp.startswith("narrative"): return "narrative"
        if tp.startswith("reading"): return "reading"
        if tp.startswith("basic vocabulary"): return "idioms" if has(t, ["idiom", "phrase"]) else "vocab"
        if has(t, ["preposition"]): return "prep"
        if has(t, ["conjunction"]): return "conj"
        if has(t, ["adjective", "adverb"]): return "adj"
        if has(t, ["article"]): return "articles"
        return "agree" if has(t, ["subject", "verb", "agree"]) else "grammar"
    return None

out = collections.Counter(); skipped = collections.Counter(); new = {}
for p in shared["papers"]:
    for q in p["questions"]:
        r = rule(q)
        if r is None: skipped[(q["subject"], q["topic"][:60])] += 1; continue
        new[q["question_id"]] = r; out[(q["subject"][:12], r)] += 1
for k, v in sorted(out.items()): print(k, v)
print("tagged", len(new), "left untagged (outside the CS syllabus)", sum(skipped.values()))
for k, v in skipped.most_common(40): print("  skip", k, v)
if "--dry" in sys.argv: sys.exit()
clash = [k for k in new if k in tag]
assert not clash, clash[:3]
tag.update(new)
json.dump(data, open(mp_path, "w", encoding="utf-8", newline=""), ensure_ascii=False, indent=1)
print("written; map now", len(tag))
