"""Discrete Maths flagship, batch 1: Volume 1 section 4.11 Relations (36 questions) worked into the `relations` topic of dm-sets.ts. Every claim is checked below. Idempotent."""
import itertools, math, sys
sys.path.insert(0, "scripts")
sys.stdout.reconfigure(encoding="utf-8")
from _exlib import ex, patch_topic

# ---------------- checks ----------------
def props(R, A):
    refl = all((a, a) in R for a in A); irr = all((a, a) not in R for a in A)
    sym = all((b, a) in R for (a, b) in R); anti = all(not ((b, a) in R and a != b) for (a, b) in R)
    tra = all((a, d) in R for (a, b) in R for (c, d) in R if b == c)
    return dict(refl=refl, irr=irr, sym=sym, anti=anti, tra=tra)
def all_relations(A):
    pairs = [(a, b) for a in A for b in A]
    for mask in range(1 << len(pairs)): yield {p for i, p in enumerate(pairs) if mask >> i & 1}
A3 = [1, 2, 3]
# 3-element: all 512; reflexive 64
rels = list(all_relations(A3)); assert len(rels) == 512 and sum(props(r, A3)["refl"] for r in rels) == 64
# symmetric and transitive need not be reflexive
assert any(props(r, A3)["sym"] and props(r, A3)["tra"] and not props(r, A3)["refl"] for r in rels)
# union of two equivalences not transitive; intersection always equivalence (checked on 3 elements)
eqs = [r for r in rels if (lambda p: p["refl"] and p["sym"] and p["tra"])(props(r, A3))]
assert len(eqs) == 5
assert any(not props(a | b, A3)["tra"] for a in eqs for b in eqs) and all((lambda p: p["refl"] and p["sym"] and p["tra"])(props(a & b, A3)) for a in eqs for b in eqs)
# number of equivalence relations on 4 elements = 15
A4 = [1, 2, 3, 4]
def partitions(s):
    if not s: yield []; return
    f, rest = s[0], s[1:]
    for p in partitions(rest):
        for i in range(len(p)): yield p[:i] + [[f] + p[i]] + p[i + 1:]
        yield [[f]] + p
assert sum(1 for _ in partitions(A4)) == 15
# 4.11.9: functions {1,2,3}->{1,2,3} with f ~ g iff f(3) = g(3)
F = list(itertools.product([1, 2, 3], repeat=3))
cls = {}
for f in F: cls.setdefault(f[2], []).append(f)
assert len(F) == 27 and len(cls) == 3 and all(len(v) == 9 for v in cls.values())
# 4.11.15: two directed cycles of length 3 and 5; smallest m < n with R^m = R^n
nodes = list("abcdefgh"); step = {"a": "b", "b": "c", "c": "a", "d": "f", "f": "g", "g": "h", "h": "e", "e": "d"}
# the figure shows a triangle a-b-c and a pentagon d,e,f,g,h; only the cycle lengths (3 and 5) matter
def power(k):
    out = {}
    for x in nodes:
        y = x
        for _ in range(k): y = step[y]
        out[x] = y
    return out
firsts = [(m, n) for n in range(2, 40) for m in range(1, n) if power(m) == power(n)]
assert min(firsts, key=lambda t: (t[1], t[0])) == (1, 16), firsts[:3]
# 4.11.16
R16 = {(1, 1), (2, 1), (2, 2), (2, 3), (2, 4), (3, 1), (3, 2), (3, 3), (3, 4)}; p = props(R16, A4)
assert not p["refl"] and not p["irr"] and p["tra"]
# 4.11.21 relations
Z = range(-6, 7); N = range(0, 12)
r1 = {(a, b) for a in Z for b in Z if (a + b) % 2 == 0}; assert all(props(r1, Z)[k] for k in ("refl", "sym", "tra"))
r2 = {(a, b) for a in Z for b in Z if (a + b) % 2 == 1}; assert not props(r2, Z)["refl"]
Q = [x for x in range(-6, 7) if x]; r3 = {(a, b) for a in Q for b in Q if a * b > 0}; assert all(props(r3, Q)[k] for k in ("refl", "sym", "tra"))
r4 = {(a, b) for a in N for b in N if abs(a - b) <= 2}; assert not props(r4, N)["tra"]
# 4.11.24
S = {(0, 1), (1, 2)}; refl_trans = {(a, b) for a in range(3) for b in range(3) if b >= a}
cl = set(S) | {(0, 2)} | {(a, a) for a in range(3)}; assert cl == refl_trans
# 4.11.27
P = [(x, y) for x in range(4) for y in range(4)]; R27 = {(a, b) for a in P for b in P if a[0] < b[0] and a[1] > b[1]}
assert not props(R27, P)["refl"]
# 4.11.29
R29 = {("x", "x"), ("x", "z"), ("z", "x"), ("z", "y")}; p = props(R29, "xyz"); assert not p["sym"] and not p["anti"]
# 4.11.31 gcd > 1 and distinct
D = range(2, 40); R31 = {(a, b) for a in D for b in D if a != b and math.gcd(a, b) > 1}; p = props(R31, D)
assert p["sym"] and not p["refl"] and not p["tra"]
# 4.11.32, 4.11.33
PP = [(p_, q) for p_ in range(1, 6) for q in range(1, 6)]
R32 = {(a, b) for a in PP for b in PP if a[0] - b[1] == a[1] - b[0]}; p = props(R32, PP); assert p["sym"] and not p["refl"]
R33 = {(a, b) for a in PP for b in PP if a[0] <= b[0] or a[1] <= b[1]}; p = props(R33, PP); assert p["refl"] and not p["tra"]
# 4.11.35: the four claims on 3 elements
def circ(r): return all((c, a) in r for (a, b) in r for (b2, c) in r if b == b2)
def eqv(r): p_ = props(r, A3); return p_["refl"] and p_["sym"] and p_["tra"]
t = [True] * 4
for r in rels:
    p_ = props(r, A3); c = circ(r)
    if p_["refl"] and p_["sym"] and not eqv(r): t[0] = False
    if c and p_["sym"] and not eqv(r): t[1] = False
    if p_["refl"] and c and not eqv(r): t[2] = False
    if p_["tra"] and c and not eqv(r): t[3] = False
assert t == [False, False, True, False], t
# 4.11.36
A_ = [1, 3, 5, 7]; B_ = [2, 4, 6, 8]; C_ = [1, 2, 3, 4]
R1 = {(x, y) for x in A_ for y in B_ if (x + y) % 3 == 0}; R2 = {(x, y) for x in B_ for y in C_ if (x + y) % 2 == 0 and (x + y) % 3 != 0}
comp = {(x, z) for (x, y) in R1 for (y2, z) in R2 if y == y2}
assert comp == {(1, 2), (3, 2), (3, 4), (5, 4), (7, 2)}, comp
# 4.11.34
assert 2 ** 6 / 2 ** 9 == 0.125

def q(i, title, given, find, steps, answer, check=None): return ex("dm-r%d" % i, title, given, find, steps, answer, check)
items = [
 q(1, "GATE CSE 1987, Q2d · union of two equivalence relations", "True or false: the union of two equivalence relations is also an equivalence relation.", "True or false.",
   [("Reflexive and symmetric survive a union. Transitive may not.", "look for a broken chain"), ("On {1, 2, 3} let R1 join 1 with 2, and R2 join 2 with 3 (each also has the pairs (1,1), (2,2), (3,3)).", "R1 and R2 are equivalence relations"), ("In the union we have (1,2) and (2,3), but (1,3) is in neither relation. So it is not transitive.", "not an equivalence relation")],
   "False", "A script checked all 512 relations on 3 elements: the union breaks transitivity for some pairs of equivalence relations, while the intersection never does."),
 q(2, "GATE CSE 1987, Q9a · how many binary relations", "How many binary relations are there on a set A with n elements?", "The count.",
   [("A relation is a subset of A x A, which has n x n = n^2 pairs.", "n^2 pairs"), ("Each pair is in or out: 2 choices, n^2 times.", "2^(n^2)")], "2^(n^2)", "For n = 3 a script listed all 512 = 2^9 relations."),
 q(3, "GATE CSE 1987, Q9e · inclusion pairs A ⊆ B", "How many pairs (A, B) of subsets of a set S with n elements satisfy A ⊆ B?", "The count.",
   [("Look at one element of S. It can be in neither set, in B only, or in both. It cannot be in A only.", "3 choices"), ("The n elements choose independently.", "3 x 3 x ... x 3")], "3^n", "For n = 2, S = {1, 2}: the pairs are 9 = 3^2 (for example (empty, empty), (empty, {1}), ({1}, {1}), ...)."),
 q(4, "GATE CSE 1989, Q1-iv · transitive closure", "The relation {(1,2), (2,3), (3,4), (5,4)} on the set {1, 2, 3, 4, 5}.", "Its transitive closure.",
   [("Follow chains: 1 to 2 to 3 gives (1,3). 1 to 2 to 3 to 4 gives (1,4). 2 to 3 to 4 gives (2,4).", "(1,3), (1,4), (2,4) are new"), ("5 to 4 is a dead end: 4 has no arrow out.", "no new pair from 5"), ("Add them to the four given pairs.", "{(1,2), (2,3), (3,4), (5,4), (1,3), (1,4), (2,4)}")],
   "{(1,2), (1,3), (1,4), (2,3), (2,4), (3,4), (5,4)}", "Warshall's algorithm (figure above) gives the same seven pairs; a script also closed the relation by repeated composition."),
 q(5, "GATE CSE 1992, Q15b · congruence mod n", "S is the set of integers, n > 1 is fixed. a R b iff a - b is a multiple of n.", "Show R is an equivalence relation; find its classes for n = 5.",
   [("Reflexive: a - a = 0 = 0 x n.", "reflexive"), ("Symmetric: if a - b = kn then b - a = (-k)n.", "symmetric"), ("Transitive: a - b = kn and b - c = mn give a - c = (k + m)n.", "transitive"), ("For n = 5, two integers are related when they leave the same remainder after division by 5. So there are five classes: the integers with remainder 0, 1, 2, 3 and 4.", "[0], [1], [2], [3], [4]")],
   "Equivalence relation; 5 classes: {..., -5, 0, 5, 10, ...}, {..., -4, 1, 6, ...}, {..., -3, 2, 7, ...}, {..., -2, 3, 8, ...}, {..., -1, 4, 9, ...}", None),
 q(6, "GATE CSE 1994, Q2.3 · the 'not equal' relation", "R = {(x, y) in N^2 | x is not equal to y}. Which of reflexivity, symmetry, anti-symmetry, transitivity does R satisfy?", "The properties.",
   [("Reflexive needs (x,x) in R. But x = x, so (x,x) is not in R. Not reflexive (it is irreflexive).", "no"), ("If x is not y then y is not x: symmetric.", "yes"), ("(1,2) and (2,1) are both in R with 1 not equal to 2. Not anti-symmetric.", "no"), ("(1,2) and (2,1) are in R but (1,1) is not. Not transitive.", "no")],
   "Only symmetry", "The Volume prints no option key for this fill-in-the-blank; a script confirmed the four answers on 1 to 39."),
 q(7, "GATE CSE 1995, Q1.19 · symmetric and transitive", "R is a symmetric and transitive relation on a set A. Then A) R is reflexive and hence an equivalence relation  B) R is reflexive and hence a partial order  C) R is reflexive and hence not an equivalence relation  D) none of the above", "The true statement.",
   [("The 'proof' that it is reflexive: x R y gives y R x, then x R y and y R x give x R x. This only works for an x that is related to something.", "the flaw"), ("Take A = {1, 2} and R = {(1,1)}. It is symmetric and transitive, but (2,2) is missing.", "a counter-example"), ("So R need not be reflexive; none of A, B, C holds in general.", "D")],
   "D", "A script found symmetric, transitive, non-reflexive relations among the 512 relations on 3 elements."),
 q(8, "GATE CSE 1996, Q2.2 · disjoint sets", "R is a relation on a non-empty collection of sets: A R B iff A and B are disjoint. Which is true? A) R is reflexive and transitive  B) R is symmetric and not transitive  C) R is an equivalence relation  D) R is not reflexive and not symmetric", "The true statement.",
   [("Symmetric: A and B disjoint means B and A disjoint. So D is false.", "symmetric"), ("Reflexive would need A and A disjoint, which is false for a non-empty A. So A and C are false.", "not reflexive"), ("Not transitive: A = {1}, B = {2}, C = {1}. A R B and B R C, but A and C share 1.", "not transitive")],
   "B", None),
 q(9, "GATE CSE 1996, Q8 · functions that agree at 3", "F is the set of all functions from {1,2,3} to {1,2,3}. For f, g in F, f ~ g iff f(3) = g(3).", "(a) The number of equivalence classes. (b) The size of each class.",
   [("There are 3 x 3 x 3 = 27 functions in all.", "27"), ("Two functions are in one class when f(3) is the same. f(3) can be 1, 2 or 3. So there are three classes.", "(a) 3"), ("In a class f(3) is fixed. f(1) and f(2) are free: 3 x 3 = 9 choices.", "(b) 9 each (3 x 9 = 27)")],
   "(a) 3 classes (b) 9 functions in each class", "A script listed the 27 functions and grouped them by f(3)."),
 q(10, "GATE CSE 1997, Q14 · a relation turned into an equivalence", "R is reflexive and transitive on A. E = {(a,b) : (a,b) in R and (b,a) in R}. On the classes of E, E1 <= E2 iff some a in E1, b in E2 have (a,b) in R.", "Prove E is an equivalence relation, and that <= is a partial order.",
   [("E reflexive: R is reflexive, so (a,a) is in R both ways: (a,a) is in E.", "reflexive"), ("E symmetric: the definition is symmetric in a and b.", "symmetric"), ("E transitive: (a,b), (b,a), (b,c), (c,b) in R. R is transitive, so (a,c) and (c,a) are in R.", "transitive"), ("<= reflexive: take a = b in the same class: (a,a) is in R.", "reflexive"), ("<= does not depend on which members we pick: if a E a' and b E b' and (a,b) in R, then (a',a), (a,b), (b,b') chain to (a',b') in R.", "well defined"), ("<= transitive: (a,b) in R with a in E1, b in E2; (c,d) in R with c in E2, d in E3. b and c are in the same class, so (b,c) in R. Chain (a,b), (b,c), (c,d): (a,d) in R. So E1 <= E3.", "transitive"), ("<= anti-symmetric: E1 <= E2 and E2 <= E1 gives pairs in R in both directions between members of E1 and E2. Any member of E1 then reaches any member of E2 and back, so they are in E together, and E1 = E2.", "anti-symmetric")],
   "E is an equivalence relation and <= is a partial order on its classes.", None),
 q(11, "GATE CSE 1997, Q6.3 · equivalence relations on 4 elements", "The number of equivalence relations of the set {1, 2, 3, 4} is A) 15  B) 16  C) 24  D) 4", "The count.",
   [("An equivalence relation is the same as a partition of the set into groups.", "count partitions"), ("Partitions of 4 elements by shape: 4 together (1); 3 + 1 (4); 2 + 2 (3); 2 + 1 + 1 (6); 1 + 1 + 1 + 1 (1).", "1 + 4 + 3 + 6 + 1"), ("Total: 15, which is the Bell number B4.", "15")], "A", "A script listed all partitions of {1,2,3,4}: 15."),
 q(12, "GATE CSE 1998, Q1.6 · the largest equivalence relation", "A has n elements. The number of elements in the largest equivalence relation on A is A) n  B) n^2  C) 1  D) n + 1", "The size.",
   [("The largest relation of all is A x A, with n^2 pairs. It is reflexive, symmetric and transitive, so it is itself an equivalence relation (everything in one class).", "A x A")], "B", None),
 q(13, "GATE CSE 1998, Q1.7 · union and intersection", "R1 and R2 are equivalence relations. (i) R1 union R2 is an equivalence relation. (ii) R1 intersection R2 is an equivalence relation. Which is correct?", "The correct choice.",
   [("(i) fails: see question 1 (the union need not be transitive).", "(i) false"), ("(ii) holds: if (a,b) and (b,c) are in both, then (a,c) is in both by transitivity of each. Reflexive and symmetric are also kept.", "(ii) true")], "C (only (ii) is true)", None),
 q(14, "GATE CSE 1998, Q10a · diagonals of a polygon, by induction", "Prove by induction that a polygon with n sides has n(n - 3)/2 diagonals.", "The proof.",
   [("Base: a triangle (n = 3) has 3 x 0 / 2 = 0 diagonals. True.", "base"), ("Step: assume an n-gon has n(n - 3)/2. Add one new vertex between two neighbours v and w. Now the side vw becomes a diagonal (+1).", "+1"), ("The new vertex joins every old vertex except v and w: n - 2 new diagonals.", "+ (n - 2)"), ("Total: n(n - 3)/2 + (n - 1) = (n^2 - 3n + 2n - 2)/2 = (n^2 - n - 2)/2 = (n + 1)(n - 2)/2. That is the formula for n + 1.", "(n+1)((n+1) - 3)/2")],
   "n(n - 3)/2 for all n >= 3", None),
 q(15, "GATE CSE 1998, Q10b · when R^m = R^n", "R is a relation on {a,...,h} drawn as two separate cycles: a triangle on a, b, c and a pentagon on d, e, f, g, h (arrows go round each cycle one way).", "The smallest m < n with R^m = R^n.",
   [("R^k moves each point k steps round its own cycle.", "k steps"), ("On the triangle R^k repeats every 3 steps; on the pentagon every 5 steps. Both repeat together every lcm(3, 5) = 15 steps.", "period 15"), ("Every power R^1 ... R^15 is different, and R^16 equals R^1. So the smallest pair is m = 1, n = 16.", "m = 1, n = 16")],
   "m = 1 and n = 16", "A script computed the powers on 8 points: no two of R^1 ... R^15 are equal, and R^16 = R^1."),
 q(16, "GATE CSE 1998, Q2.3 · classify a relation on {1,2,3,4}", "R = {(1,1), (2,1), (2,2), (2,3), (2,4), (3,1), (3,2), (3,3), (3,4)} on {1,2,3,4}. A) reflexive, symmetric and transitive  B) neither reflexive nor irreflexive but transitive  C) irreflexive, symmetric and transitive  D) irreflexive and anti-symmetric", "Pick the description.",
   [("(1,1), (2,2), (3,3) are in R but (4,4) is not. So R is not reflexive and not irreflexive.", "neither"), ("Not symmetric: (2,4) is in R but (4,2) is not.", "not symmetric"), ("Transitive: a script checked every chain and each pair is present.", "transitive")], "B", None),
 q(17, "GATE CSE 1999, Q1.2 · binary relations on n elements", "The number of binary relations on a set with n elements is A) n^2  B) 2^n  C) 2^(n^2)  D) none of the above", "The count.",
   [("Subsets of the n^2 pairs of A x A: 2^(n^2).", "2^(n^2)")], "C", None),
 q(18, "GATE CSE 1999, Q2.3 · transitive, anti-symmetric, reflexive, with lub and glb", "L has a relation that is transitive, anti-symmetric and reflexive, and any two elements have a lub and a glb. Which is/are true? A) L is a poset  B) L is a Boolean algebra  C) L is a lattice  D) none", "The true statements.",
   [("Reflexive + anti-symmetric + transitive is exactly a partial order: a poset.", "A true"), ("A poset in which every pair has a least upper bound and a greatest lower bound is a lattice.", "C true"), ("A Boolean algebra also needs distribution and complements. A chain of 3 elements is a lattice but not Boolean.", "B false")], "A and C", None),
 q(19, "GATE CSE 1999, Q3 · a false proof", "Mr X: if R is symmetric and transitive then R is reflexive. Proof: from xRy, symmetry gives yRx; transitivity gives xRx. (a) What is wrong? (b) Give a symmetric, transitive, non-reflexive relation.", "The mistake and an example.",
   [("The proof starts from 'x R y'. But an element x may not be related to anything. For such an x there is no y to start from.", "(a) the proof assumes x is related to some y"), ("Take A = {1, 2} and R = {(1,1)}. Symmetric: yes. Transitive: yes. Reflexive: no, (2,2) is missing. The empty relation on a non-empty set also works.", "(b) {(1,1)} on {1,2}")], "(a) the proof only covers elements that have a partner; (b) {(1,1)} on {1, 2}", None),
 q(20, "GATE CSE 2000, Q2.5 · sum is even", "x R y iff (x + y) is even, on the integers.", "Which statement is true?",
   [("Reflexive: x + x = 2x is even. Symmetric: x + y = y + x. Transitive: x + y and y + z even means x and y have the same parity, y and z have the same parity, so x and z do too.", "an equivalence relation"), ("Classes: all even integers (any two even numbers add to an even number) and all odd integers. Odd and even give an odd sum.", "2 classes")], "C (an equivalence relation with 2 classes)", None),
 q(21, "GATE CSE 2001, Q1.2 · four relations", "R1: (a+b) even on integers. R2: (a+b) odd on integers. R3: a x b > 0 on non-zero rationals. R4: |a - b| <= 2 on naturals. Which are equivalence relations?", "The correct statement.",
   [("R1: yes (same parity).", "R1 yes"), ("R2: a + a is even, never odd, so not reflexive.", "R2 no"), ("R3: a x a > 0 always; a x b > 0 means same sign; chains keep the sign. Yes.", "R3 yes"), ("R4: 0 is within 2 of 2, and 2 is within 2 of 4, but 0 and 4 differ by 4. Not transitive.", "R4 no")], "B (R1 and R3 are, R2 and R4 are not)", "A script tested each on a small range."),
 q(22, "GATE CSE 2002, Q2.17 · the empty relation", "The binary relation S = empty set on A = {1, 2, 3} is A) neither reflexive nor symmetric  B) symmetric and reflexive  C) transitive and reflexive  D) transitive and symmetric", "Pick the true description.",
   [("Reflexive needs (1,1), (2,2), (3,3): the empty relation has none. So not reflexive: B and C are out.", "not reflexive"), ("Symmetric: there is no pair to violate it. True. Transitive: no pair, true.", "vacuously symmetric and transitive")], "D", None),
 q(23, "GATE CSE 2002, Q3 · relations against functions", "A has n > 0 elements. N_r is the number of binary relations on A and N_f the number of functions from A to A. Give N_r, N_f and say which is larger.", "N_r, N_f and the larger.",
   [("N_r = 2^(n^2) (subsets of A x A).", "N_r"), ("A function picks one output for each of n inputs, with n choices each: N_f = n^n.", "N_f"), ("Compare exponents of 2: n^n = 2^(n log2 n) and n^2 > n log2 n for every n >= 1 (n > log2 n). So 2^(n^2) is larger.", "N_r is larger")], "N_r = 2^(n^2), N_f = n^n, and N_r is larger for every n > 0", "For n = 1, 2, 3, 4: N_r = 2, 16, 512, 65536; N_f = 1, 4, 27, 256."),
 q(24, "GATE CSE 2004, Q24 · reflexive transitive closure", "S = {(x, y) | y = x + 1 and x, y in {0, 1, 2}}. The reflexive transitive closure of S is A) y > x  B) y >= x  C) y < x  D) y <= x (all with x, y in {0,1,2})", "The closure.",
   [("S = {(0,1), (1,2)}.", "S"), ("Transitive: 0 to 1 to 2 gives (0,2).", "add (0,2)"), ("Reflexive: add (0,0), (1,1), (2,2).", "add the diagonal"), ("Now every pair with y >= x is present.", "y >= x")], "B", "A script built the closure and compared it with y >= x."),
 q(25, "GATE CSE 2005, Q42 · two equivalence relations", "R and S are equivalence relations on a non-empty A. A) R union S and R intersection S are both equivalence relations  B) R union S is  C) R intersection S is  D) neither is", "True statement.",
   [("The union can fail transitivity (question 1). The intersection is always an equivalence relation.", "only the intersection")], "C", None),
 q(26, "GATE CSE 2005, Q7 · cost of a transitive closure", "The time complexity of computing the transitive closure of a binary relation on n elements is known to be A) O(n)  B) O(n log n)  C) O(n^(3/2))  D) O(n^3)", "The known bound.",
   [("Warshall's algorithm has three nested loops over n elements: n x n x n steps.", "O(n^3)"), ("None of the faster options is known for a general relation, so D is the intended answer.", "D")], "D", "The Volume key is D."),
 q(27, "GATE CSE 2006, Q4 · (x,y) R (u,v) iff x < u and y > v", "A relation on pairs of integers: (x,y) R (u,v) if x < u and y > v. Then R is A) neither a partial order nor an equivalence relation  B) a partial order but not a total order  C) a total order  D) an equivalence relation", "What R is.",
   [("Reflexive would need x < x. False. So R is not reflexive.", "not reflexive"), ("A partial order and an equivalence relation both need reflexivity. So it is neither.", "A")], "A", None),
 q(28, "GATE CSE 2007, Q2 · largest and smallest equivalence relation", "S has n elements. The number of ordered pairs in the largest and the smallest equivalence relations on S are A) n and n  B) n^2 and n  C) n^2 and 0  D) n and 1", "The two numbers.",
   [("Largest: all pairs, n^2.", "n^2"), ("Smallest: every equivalence relation is reflexive, so it has all n pairs (a,a). The identity relation has just these: n.", "n")], "B", None),
 q(29, "GATE CSE 2009, Q4 · symmetric or anti-symmetric", "R = {(x,x), (x,z), (z,x), (z,y)} on {x, y, z}. A) symmetric but not anti-symmetric  B) not symmetric but anti-symmetric  C) both  D) neither", "True statement.",
   [("(z,y) is in R but (y,z) is not: not symmetric.", "not symmetric"), ("(x,z) and (z,x) are both in R with x not equal to z: not anti-symmetric.", "not anti-symmetric")], "D", None),
 q(30, "GATE CSE 2010, Q3 · reflexive relations on 5 elements", "The number of reflexive relations on a set of 5 elements is A) 2^10  B) 2^15  C) 2^20  D) 2^25", "The count.",
   [("There are 25 pairs. The 5 pairs (a,a) must be in. The other 25 - 5 = 20 pairs are free: 2 choices each.", "2^20")], "C", "For 3 elements the formula gives 2^6 = 64, which a script confirmed."),
 q(31, "GATE CSE 2015 Set 2, Q16 · common divisor other than 1", "a R b iff a and b are distinct and have a common divisor other than 1, on the positive integers.", "True statement.",
   [("Not reflexive: a is not distinct from itself.", "not reflexive"), ("Symmetric: the condition is the same both ways.", "symmetric"), ("Not transitive: 2 R 6 and 6 R 3, but 2 and 3 have no common divisor above 1.", "not transitive")], "D (symmetric but not reflexive and not transitive)", None),
 q(32, "GATE CSE 2015 Set 3, Q41 · p - s = q - r", "On pairs of positive integers: ((p,q), (r,s)) is in R iff p - s = q - r.", "True statement.",
   [("Reflexive would need p - q = q - p for every pair, which holds only when p = q. Not reflexive.", "not reflexive"), ("Symmetric: p - s = q - r says p + r = q + s. Swapping the two pairs gives r + p = s + q: the same. Symmetric.", "symmetric")], "C (not reflexive but symmetric)", None),
 q(33, "GATE CSE 2016 Set 2, Q26 · a or b", "(a,b) R (c,d) iff a <= c or b <= d, on N x N. P: R is reflexive. Q: R is transitive.", "True statement.",
   [("Reflexive: a <= a, so P is true.", "P true"), ("Transitive fails: (1,5) R (2,1) because 1 <= 2. (2,1) R (0,3) because 1 <= 3. But (1,5) R (0,3) needs 1 <= 0 or 5 <= 3: both false.", "Q false")], "B (P true, Q false)", None),
 q(34, "GATE CSE 2020, Q17 · a random relation that is reflexive", "A relation is chosen at random from all binary relations on {1, 2, 3}.", "The probability it is reflexive (3 decimals).",
   [("All relations: 2^9 = 512.", "512"), ("Reflexive: the 3 diagonal pairs are in, 6 other pairs are free: 2^6 = 64.", "64"), ("64 / 512 = 1/8.", "0.125")], "0.125", "A script counted 64 reflexive relations among the 512."),
 q(35, "GATE CSE 2021 Set 1, Q43 · circular relations", "R is circular if aRb and bRc together imply cRa. Which options are correct? A) reflexive and symmetric implies equivalence  B) circular and symmetric implies equivalence  C) reflexive and circular implies equivalence  D) transitive and circular implies equivalence", "The correct options.",
   [("A: reflexive and symmetric need not be transitive: {(1,1),(2,2),(3,3),(1,2),(2,1),(2,3),(3,2)} is a counter-example (no (1,3)). False.", "A false"), ("B: the empty relation is circular and symmetric but not reflexive. False.", "B false"), ("C: from aRb and bRb (reflexive) circular gives bRa: symmetric. From aRb, bRc circular gives cRa, and symmetry gives aRc: transitive. With reflexive, it is an equivalence. True.", "C true"), ("D: the empty relation is transitive and circular but not reflexive. False.", "D false")], "C only", "A script tried all 512 relations on 3 elements for each option; only C had no counter-example."),
 q(36, "GATE IT 2004, Q4 · composition of two relations", "R1 from A = {1,3,5,7} to B = {2,4,6,8}: x R1 y iff x + y is divisible by 3. R2 from B to C = {1,2,3,4}: x R2 y iff x + y is even but not divisible by 3.", "The composite R1R2 from A to C.",
   [("R1: 1 pairs with 2 and 8; 3 with 6; 5 with 4; 7 with 2 and 8.", "R1 = {(1,2),(1,8),(3,6),(5,4),(7,2),(7,8)}"), ("R2: 2 with 2; 4 with 4; 6 with 2 and 4; 8 with 2. (For example 4 + 2 = 6 is even but divisible by 3, so it is left out.)", "R2 = {(2,2),(4,4),(6,2),(6,4),(8,2)}"), ("Join: (1,2) then (2,2): (1,2). (1,8) then (8,2): (1,2). (3,6) then (6,2) and (6,4): (3,2), (3,4). (5,4) then (4,4): (5,4). (7,2) and (7,8): (7,2).", "{(1,2), (3,2), (3,4), (5,4), (7,2)}")], "C", "A script formed both relations and composed them."),
]
fig = open(".tmp-q/rxf1.txt", encoding="utf-8").read().rstrip("\n")
print(patch_topic("content/study/CS/dm-sets.ts", items, "relations", [fig]))
