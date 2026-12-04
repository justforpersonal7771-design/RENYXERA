"""Second batch of per-book PYQ index docs: Compiler (vol 2), Linear Algebra, Calculus,
Probability and the four aptitude books (vol 1). Same output format as volumes-pyq-index.py.
Run:  python -I scripts/volumes-pyq-index-2.py
"""
import sys, re, collections

sys.stdout.reconfigure(encoding="utf-8")
src = open("scripts/volumes-pyq-index.py", encoding="utf-8").read().split("\ndef main")[0]
exec(src)  # reuse VOL, OUT, questions(), write(), fitz

GA = re.compile(r"^([^\n:(]+?): (.+?) top☝$", re.M)


def ga_questions(doc, lo, hi):
    txt = "\n".join(doc[i].get_text() for i in range(lo, hi))
    out = []
    for m in GA.finditer(txt):
        ref = re.sub(r"\s+", " ", m.group(2)).strip()
        ref = ref.replace("GATE CSE ", "").replace(" | Question: ", "-").replace(" | GA Question: ", "-GA")
        out.append((m.group(1).strip(), ref))
    return out


def L(s):
    return [x.strip() for x in s.split(";")]


BOOKS = [
 ("compiler-design", "Compiler Design", 2, "Compiler Design", False, {
   1: ("Phases, lexical analysis, assemblers, linkers and macros", "Compilation Phases;Compiler Tokenization;Lexical Analysis;Assembler;Linker;Macros"),
   2: ("Grammars and parsing (LL, LR, operator precedence)", "Grammar;Parsing;Context Free Grammar;Context Free Language;Lr Parser;Operator Precedence;Viable Prefix"),
   3: ("Syntax-directed translation and intermediate code", "Syntax Directed Translation;Intermediate Code;Abstract Syntax Tree;Directed Acyclic Graph;Static Single Assignment;Expression Evaluation"),
   4: ("Run-time environment, scope and parameter passing", "Runtime Environment;Parameter Passing;Variable Scope"),
   5: ("Code optimisation and code generation", "Code Optimization;Code Transformation;Live Variable;Live Variable Analysis;Register Allocation;Target Code Generation")}),
 ("linear-algebra", "Linear Algebra", 1, "Linear Algebra", False, {
   1: ("Matrices, determinants and rank", "Matrix;Determinant;Rank Of Matrix"),
   2: ("Systems of equations and vector spaces", "System Of Equations;Vector Space;Cartesian Coordinates"),
   3: ("Eigenvalues and eigenvectors", "Eigen Value")}),
 ("calculus", "Calculus", 1, "Calculus", False, {
   1: ("Limits and continuity", "Limits;Continuity"),
   2: ("Differentiation, maxima and minima", "Differentiation;Maxima Minima;Polynomials"),
   3: ("Integration", "Integration;Definite Integral")}),
 ("probability-and-statistics", "Probability and Statistics", 1, "Probability", False, {
   1: ("Basic, conditional probability and independence", "(section start);Conditional Probability;Independent Events"),
   2: ("Random variables, density and expectation", "Random Variable;Expectation;Probability Density Function;Continuous Distribution"),
   3: ("Standard distributions", "Binomial Distribution;Poisson Distribution;Uniform Distribution;Normal Distribution;Exponential Distribution")}),
 ("verbal-aptitude", "Verbal Aptitude", 1, "Verbal Aptitude", True, {
   1: ("Grammar and usage", "English Grammar;Grammatical Error;Tenses;Prepositions;Noun Verb Adjective;Phrasal Verb;Comparative Forms"),
   2: ("Vocabulary: meaning, word choice, pairs", "Meaning;Most Appropriate Word;Most Appropriate Alternative;Opposite;Closest Word;Word Pairs;Word Meaning;Phrase Meaning"),
   3: ("Passages and sentence order", "Passage Reading;Sentence Ordering;Sentence Rearrangement"),
   4: ("Verbal reasoning", "Verbal Reasoning;Statements Follow;Statement Sufficiency")}),
 ("analytical-aptitude", "Analytical Aptitude", 1, "Analytical Aptitude", True, {
   1: ("Logical reasoning and statements", "Logical Reasoning;Statements Follow;Odd One;Passage Reading"),
   2: ("Arrangements, directions and relations", "Seating Arrangements;Round Table Arrangement;Direction Sense;Family Relationship;Age Relation;Number Relations;Code Words"),
   3: ("Sequences and series", "Sequence Series")}),
 ("quantitative-aptitude", "Quantitative Aptitude", 1, "Quantitative Aptitude", True, {
   1: ("Arithmetic: percentage, ratio, profit, interest, averages", "Percentage;Ratio Proportion;Ratio Proportions;Profit Loss;Cost Market Price;Simple Compound Interest;Average;Alligation Mixture;Age Relation;Fraction;Fractions"),
   2: ("Time, speed, work, clocks and calendars", "Speed Time Distance;Work Time;Clock Time;Calendar"),
   3: ("Algebra, numbers and series", "Algebra;Quadratic Equations;Polynomials;Inequality;Absolute Value;Logarithms;Functions;Factors;Lcm Hcf;Number System;Number Theory;Modular Arithmetic;Unit Digit;Arithmetic Series;Sequence Series;Number Series;Summation;System Of Equations;Squares;Numerical Computation"),
   4: ("Geometry and mensuration", "Geometry;Triangle;Triangles;Circle;Area;Cartesian Coordinates;Straight Lines;Curves;Cones;Cube;Volume;Mensuration;Trigonometry;Contour Plots"),
   5: ("Data interpretation and statistics", "Bar Graph;Pie Chart;Data Interpretation;Graphical Data;Tabular Data;Statistics;Probability Density Function"),
   6: ("Counting, probability and sets", "Counting;Counting Figure;Permutation And Combination;Conditional Probability;Venn Diagrams;Maxima Minima"),
   7: ("Mixed and unclassified (verbal, reasoning and spatial items filed here by the volume)", "Quantitative Aptitude;English Grammar;Most Appropriate Word;Passage Reading;Word Pairs;Sentence Rearrangement;Logical Reasoning;Statements Follow;Verbal Reasoning;Round Table Arrangement;Direction Sense;Family Relationships;Assembling Pieces;Figure In Three Dimension;Figure In Three Dimensions;Mirror Image;Paper Folding;Patterns In Two Dimensions;Rotation;Rotation Figure")}),
 ("spatial-aptitude", "Spatial Aptitude", 1, "Spatial Aptitude", True, {
   1: ("Folding, mirror images and rotation", "Paper Folding;Mirror Image;Rotation;Transformation Of Figure"),
   2: ("Patterns, pieces and 3-D figures", "Patterns In Two Dimensions;Assembling Pieces;Three Dimensional Figure")}),
]

for slug, title, vol, key, is_ga, chs in BOOKS:
    d = fitz.open(VOL.format(vol))
    toc = d.get_toc()
    l1 = [(t, p - 1) for l, t, p in toc if l == 1]
    hits = [(i, t, p) for i, (t, p) in enumerate(l1) if key in t and re.match(r"^\d+ ", t)]
    assert len(hits) == 1, (slug, hits)
    i, _, lo = hits[0]
    hi = l1[i + 1][1] if i + 1 < len(l1) else len(d)
    qs = (ga_questions if is_ga else questions)(d, lo, hi)
    lookup = {t: c for c, (_, ts) in chs.items() for t in L(ts)}
    miss, tagged = collections.Counter(), []
    for topic, ref in qs:
        c = lookup.get(topic)
        if c is None:
            miss[topic] += 1
            c = 0
        tagged.append((c, topic, ref))
    names = {c: n for c, (n, _) in chs.items()}
    names[0] = "UNMAPPED (check)"
    tot, counts = write(slug, title, names, tagged)
    print(slug, tot, counts, dict(miss))
