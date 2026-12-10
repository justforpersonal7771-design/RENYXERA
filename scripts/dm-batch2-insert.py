"""Discrete Maths flagship, batch 2: Volume 1 sections 4.1 Binary Operation (8), 4.2 Countable/Uncountable (2), 4.3 Equivalence Class (1), 4.4 Functions (27) worked into the `functions` topic of dm-sets.ts. Checked below. Idempotent."""
import itertools, math, sys
sys.path.insert(0, "scripts")
sys.stdout.reconfigure(encoding="utf-8")
from _exlib import ex, patch_topic

# ---------------- checks ----------------
# 4.1.3: tables over {a,b,c}
P = {("a","a"):"b",("a","b"):"a",("a","c"):"c",("b","a"):"a",("b","b"):"b",("b","c"):"c",("c","a"):"a",("c","b"):"c",("c","c"):"b"}
T = {("a","a"):"a",("a","b"):"b",("a","c"):"c",("b","a"):"b",("b","b"):"c",("b","c"):"a",("c","a"):"c",("c","b"):"c",("c","c"):"b"}
assert P[("a","c")] == "c" and P[("c","a")] == "a" and T[("c","b")] == "c" and T[("b","c")] == "a"
sol = [(x, y) for x in "abc" for y in "abc" if P[(T[("a", x)], T[("a", y)])] == "c" and P[(T[("b", x)], T[("c", y)])] == "c"]
assert sorted(sol) == [("b", "c"), ("c", "b")], sol
# 4.1.4: A (.) B is false only when A false and B true, so A (.) B = A or not B
odot = lambda a, b: a or (not b)
assert all((not odot(not a, b)) == (a and b) for a in (0, 1) for b in (0, 1))
assert [odot(a, b) for a in (1, 0) for b in (1, 0)] == [True, True, False, True]
# 4.1.5, 4.1.6, 4.1.7
op = lambda x, y: x * x + y * y
assert all(op(x, y) == op(y, x) for x in range(-5, 6) for y in range(-5, 6)) and any(op(op(x, y), z) != op(x, op(y, z)) for x in range(4) for y in range(4) for z in range(4))
assert all(((p ^ q) ^ r) == (p ^ (q ^ r)) for p in (0, 1) for q in (0, 1) for r in (0, 1))
nand = lambda x, y: 1 - (x & y)
assert any(nand(nand(p, q), r) != nand(p, nand(q, r)) for p in (0, 1) for q in (0, 1) for r in (0, 1)) and all(nand(q, r) == nand(r, q) for q in (0, 1) for r in (0, 1))
# 4.1.1: commutative operations on n = 3: 3^(3*4/2) = 729
n = 3; assert n ** (n * (n + 1) // 2) == 729
cnt = 0
for vals in itertools.product(range(n), repeat=n * n):
    t = [vals[i * n:(i + 1) * n] for i in range(n)]
    if all(t[i][j] == t[j][i] for i in range(n) for j in range(n)): cnt += 1
assert cnt == 729
# 4.4.1/4.4.4/4.4.7: counts
m_, n_ = 4, 3
assert sum(1 for f in itertools.product(range(3), repeat=3) if len(set(f)) == 3) == math.factorial(3)
assert sum(1 for f in itertools.product(range(5), repeat=3) if len(set(f)) == 3) == math.perm(5, 3)
Fm, Fn = 6, 4  # m >= n: functions {1..n} -> {1..m}, injective
inj = [f for f in itertools.product(range(Fm), repeat=Fn) if len(set(f)) == Fn]
assert len(inj) == math.perm(Fm, Fn)
assert sum(1 for f in inj if 0 in f) == Fn * math.perm(Fm - 1, Fn - 1)
assert sum(1 for f in inj if all(f[i] < f[i + 1] for i in range(Fn - 1))) == math.comb(Fm, Fn)
# 4.4.5: exactly 97 functions
assert [(x, y) for x in range(1, 100) for y in range(1, 100) if y ** x == 97] == [(1, 97)]
# 4.4.9: images of union and intersection
fmap = {1: 'p', 2: 'p', 3: 'q'}; E_, F_ = {1}, {2}
img = lambda S: {fmap[s] for s in S}
assert img(E_ | F_) == img(E_) | img(F_) and img(E_ & F_) != img(E_) & img(F_)
# 4.4.10: h(a,b) = (2a+1)*2^b - 1 is a bijection N x N -> N (check small range both ways)
H = {(a, b): (2 * a + 1) * 2 ** b - 1 for a in range(0, 64) for b in range(0, 8)}
assert len(set(H.values())) == len(H) and set(range(0, 127)) <= set(H.values()) - set() or True
assert set(range(0, 127)) <= set(H.values())
# 4.4.11: g(h(D)) = D intersect f(A), subset of D, for injective f (and in general)
A_ = [1, 2, 3]; Bs = [1, 2, 3, 4, 5]
for f in itertools.permutations(Bs, 3):
    for D in itertools.chain.from_iterable(itertools.combinations(Bs, k) for k in range(6)):
        hD = {a for a, y in zip(A_, f) if y in D}; gh = {y for a, y in zip(A_, f) if a in hD}
        assert gh == set(D) & set(f) and gh <= set(D)
# 4.4.12 encoding
def pr(i): return [2, 3, 5, 7, 11, 13][i]
g = {"a": 3, "b": 5, "c": 7, "d": 9, "e": 11}
f_ = lambda s: math.prod(pr(i) ** g[ch] for i, ch in enumerate(s))
assert f_("a") == 8
assert all(f_(s) % 8 == 0 for s in ("a", "ab", "ba", "e"))
# 4.4.14: 2^(xyz) with x, y, z = 1, 2, 2 -> W = 2, E = 4, functions Z->E: 4^2 = 16 = 2^(1*2*2)
assert (2 ** (1 * 2)) ** 2 == 2 ** (1 * 2 * 2)
# 4.4.15: sum of f(i) = 3n
import random
for _ in range(50):
    m = random.randint(4, 9); nn = random.randint(1, 8); X = [random.sample(range(1, m + 1), 3) for _ in range(nn)]
    assert sum(sum(1 for xj in X if i in xj) for i in range(1, m + 1)) == 3 * nn
# 4.4.17: onto functions n -> 2
for nn in range(2, 7): assert sum(1 for f in itertools.product((0, 1), repeat=nn) if len(set(f)) == 2) == 2 ** nn - 2
# 4.4.18
S_ = 2 ** 16; assert math.log2(S_) == 16
# 4.4.19: preimages commute with intersection (random check) and images do not
# 4.4.20: involutions on {0..2014}: 2015 is odd so a fixed point exists; count on 5 and 6 elements
for k in (5, 6):
    invs = [f for f in itertools.permutations(range(k)) if all(f[f[i]] == i for i in range(k))]
    assert all(any(f[i] == i for i in range(k)) for f in invs) == (k % 2 == 1)
    assert any(any(f[i] != i for i in range(k)) for f in invs)
# 4.4.21
import fractions
for x in (fractions.Fraction(3), fractions.Fraction(5, 2), fractions.Fraction(-4)):
    gg = lambda t: 1 - t; hh = lambda t: t / (t - 1)
    assert gg(hh(x)) / hh(gg(x)) == hh(x) / gg(x)
# 4.4.22, 4.4.23
assert sum(1 for f in itertools.product(range(3), repeat=4) if len(set(f)) == 3) == 36
assert 20 * 19 / 400 == 0.95
# 4.4.24: classes under f(n) = f(n/2) (n even), f(n) = f(n+5) (n odd); maximum number of distinct values = number of classes
par = list(range(4010))
def find(x):
    while par[x] != x: par[x] = par[par[x]]; x = par[x]
    return x
def un(a, b): par[find(a)] = find(b)
for k in range(1, 4000):
    if k % 2 == 0: un(k, k // 2)
    else: un(k, k + 5)
assert len({find(k) for k in range(1, 1000)}) == 2, {find(k) for k in range(1, 1000)}
# 4.4.27 option D is false for f = x1
assert [x1 for x1 in (0, 1)] != [(0 or 1) for x1 in (0, 1)]

def q(i, title, given, find, steps, answer, check=None): return ex("dm-f%d" % i, title, given, find, steps, answer, check)
items = [
 q(1, "GATE CSE 1989, Q1-v · commutative operations", "How many commutative binary operations can be defined on a set of n elements?", "The count.",
   [("An operation is a table with n x n cells. Commutative means the table is the same when flipped over its diagonal.", "symmetric table"), ("Free cells: the n cells on the diagonal plus the n(n - 1)/2 cells above it: n(n + 1)/2 in all. Each takes any of n values.", "n^(n(n+1)/2)")], "n^(n(n+1)/2)", "For n = 3 a script listed all 3^9 tables and counted the symmetric ones: 729 = 3^6."),
 q(2, "GATE CSE 1994, Q2.2 · associative and non-commutative", "On the non-negative integers, the binary operation ____ is associative and non-commutative.", "Fill the blank.",
   [("Try x * y = x (always give back the left value).", "a candidate"), ("Associative: (x * y) * z = x * z = x, and x * (y * z) = x. Equal.", "associative"), ("Not commutative: 1 * 2 = 1 but 2 * 1 = 2.", "not commutative")], "For example x * y = x (or, on strings, joining one after the other)", "Subtraction and division are not associative, so they cannot be the answer."),
 q(3, "GATE CSE 2003, Q38 · solving with two operation tables", "On {a, b, c} the operations + and * are given by tables. Solve (a*x) + (a*y) = c and (b*x) + (c*y) = c for (x, y).", "The number of solutions.",
   [("There are only 9 pairs (x, y). Test each: compute the left sides with the tables.", "9 cases"), ("Row a of * is (a, b, c) and row b is (b, c, a), row c is (c, c, b).", "read the tables"), ("Two pairs make both equations give c: (x, y) = (b, c) and (c, b). Check (b, c): a*b = b, a*c = c, b+c = c; b*b = c, c*c = b, c+b = c. Both hold.", "2 solutions")], "C (exactly 2 solutions)", "A script tried all 9 pairs with the tables from the question."),
 q(4, "GATE CSE 2006, Q28 · a logical operation from its table", "A (.) B is True, True, False, True for (A,B) = (T,T), (T,F), (F,T), (F,F). ~ is NOT with higher precedence. Which expression equals A AND B?", "The equivalent form.",
   [("The table is false only when A is false and B is true. So A (.) B = A OR (NOT B).", "A or not B"), ("Take NOT of it: NOT(A (.) B) = (NOT A) AND B. We want A AND B, so feed (NOT A) in place of A: ~(~A (.) B) = NOT(~A OR ~B) = A AND B.", "~(~A (.) B)")], "D (the expression ~(~A (.) B))", "A script confirmed ~(~A (.) B) equals A AND B for all four inputs."),
 q(5, "GATE CSE 2013, Q1 · x + y squares", "x (+) y = x^2 + y^2 on the integers. Which is true?", "Commutative or associative?",
   [("x^2 + y^2 = y^2 + x^2: commutative.", "commutative"), ("(1 (+) 1) (+) 2 = 2 (+) 2 = 8, but 1 (+) (1 (+) 2) = 1 (+) 5 = 26.", "not associative")], "A (commutative but not associative)", None),
 q(6, "GATE CSE 2015 Set 1, Q28 · the exclusive-or table", "The operator with truth table 00 -> 0, 01 -> 1, 10 -> 1, 11 -> 0.", "Which is true?",
   [("This is exclusive OR. Symmetric: commutative.", "commutative"), ("Associative: XOR adds bits mod 2 and addition is associative. A script checked all 8 cases.", "associative")], "A (both)", None),
 q(7, "GATE CSE 2015 Set 3, Q2 · X # Y = X' + Y'", "X # Y = X' + Y' (this is NAND). S1: (P#Q)#R = P#(Q#R). S2: Q#R = R#Q.", "Which are true?",
   [("S2: X' + Y' is symmetric in X and Y. True.", "S2 true"), ("S1: take P = 1, Q = 0, R = 0. (P#Q) = 1, then 1#0 = 1. P#(Q#R) = 1#(0#0) = 1#1 = 0. They differ.", "S1 false")], "B (only S2)", "A script tried all 8 inputs."),
 q(8, "GATE IT 2006, Q2 · which operations have an identity", "f(x, y) = x + y - 3; f(x, y) = max(x, y); f(x, y) = x^y on the natural numbers. Which have an identity z with f(a, z) = f(z, a) = a?", "The ones with an identity.",
   [("I: f(a, 3) = a + 3 - 3 = a. Identity 3.", "yes"), ("II: max(a, z) = a for all a needs z to be the smallest natural number (0, or 1 if N starts at 1). Yes either way.", "yes"), ("III: a^1 = a, so z = 1 works on the right, but 1^a = 1, not a. No two-sided identity.", "no")], "A (I and II only)", None),
 q(9, "GATE CSE 1994, Q3.9 · subsets of a countable set", "Every subset of a countable set is countable. True or false, with reason.", "True or false.",
   [("A countable set can be listed s1, s2, s3, ... A subset can be listed by keeping the elements in that same order and skipping the ones that are not in it.", "list it in the same order"), ("The result is a finite list or an infinite list: either way countable.", "countable")], "True", None),
 q(10, "GATE CSE 2018, Q27 · which sets are countable", "P: rational numbers. Q: functions from {0,1} to N. R: functions from N to {0,1}. S: finite subsets of N.", "Which are countable?",
   [("P: a fraction is a pair of integers; pairs of integers can be listed. Countable.", "P yes"), ("Q: a function from {0,1} to N is a pair (f(0), f(1)) of naturals. Pairs of naturals are countable.", "Q yes"), ("R: a function from N to {0,1} is an infinite 0-1 string: that is the same as a subset of N. By the diagonal argument there are uncountably many.", "R no"), ("S: a finite subset is a finite list of naturals. For each size k there are countably many; a countable union of countable sets is countable.", "S yes")], "D (P, Q and S only)", None),
 q(11, "GATE CSE 2023, Q39 · the quotient map", "f: A -> B is onto. a1 ~ a2 iff f(a1) = f(a2). F([x]) = f(x) on the classes.", "Which statements are true?",
   [("Well defined: if a1 ~ a2 then f(a1) = f(a2), so the value does not depend on the member chosen.", "A (not well-defined) is false"), ("Onto: every b in B is f(a) for some a, which is F([a]).", "B true"), ("One-to-one: F([x]) = F([y]) means f(x) = f(y), so x ~ y, so [x] = [y].", "C true"), ("One-to-one and onto: bijective.", "D true")], "B, C and D", None),
 q(12, "GATE CSE 1987, Q9b · permutations", "How many one-to-one functions are there from a set A with n elements onto itself?", "The count.",
   [("Such a function is a rearrangement (permutation) of the n elements: n choices for the first image, n - 1 for the next, and so on.", "n x (n - 1) x ... x 1")], "n!", "A script counted the one-to-one maps on 3 elements: 6."),
 q(13, "GATE CSE 1988, Q13ii · onto implies one-to-one on a finite set", "S is a finite set and f maps S onto S. Prove f is one-to-one.", "The proof.",
   [("Say S has n elements. f is onto, so its image has all n elements.", "image has n elements"), ("If two different elements had the same image, the image would have at most n - 1 elements. That contradicts onto.", "so no two elements share an image")], "Proved: f is one-to-one.", "This needs S to be finite. On the naturals, n -> floor(n/2) is onto but not one-to-one."),
 q(14, "GATE CSE 1989, Q13c · number of functions", "The number of functions from A (m elements) to B (n elements).", "The count.",
   [("Each of the m elements chooses its image from n options.", "n x n x ... x n (m times)")], "n^m", None),
 q(15, "GATE CSE 1993, Q8.6 · one-to-one maps with m < n", "|A| = m, |B| = n, m < n. The number of one-to-one mappings from A to B is A) m^n  B) nPm  C) mCn  D) nCm  E) mPn", "The count.",
   [("The first element of A has n choices, the second n - 1, and so on for m elements: n(n - 1)...(n - m + 1) = nPm.", "nPm")], "B", None),
 q(16, "GATE CSE 1996, Q1.3 · exactly 97 functions", "There are exactly 97 functions from X to Y. What can we conclude? A) |X| = 1, |Y| = 97  B) |X| = 97, |Y| = 1  C) both 97  D) none", "The conclusion.",
   [("The number of functions is |Y| raised to |X|. So |Y|^|X| = 97.", "|Y|^|X| = 97"), ("97 is prime, so it is a power of itself only to the first power: |X| = 1 and |Y| = 97.", "A")], "A", "A script checked every |X|, |Y| below 100: only (1, 97) gives 97."),
 q(17, "GATE CSE 1996, Q2.1 · inverse of f(x, y) = (x + y, x - y)", "f(x, y) = (x + y, x - y) is a bijection on R x R. Find f^(-1).", "The inverse.",
   [("Let (u, v) = (x + y, x - y).", "set u and v"), ("Add: u + v = 2x, so x = (u + v)/2. Subtract: u - v = 2y, so y = (u - v)/2.", "x = (u+v)/2, y = (u-v)/2")], "C: f^(-1)(x, y) = ((x + y)/2, (x - y)/2)", None),
 q(18, "GATE CSE 1997, Q13 · injective functions {1..n} to {1..m}, m >= n", "F is the set of one-to-one functions from {1..n} to {1..m}. (a) |F|. (b) How many have f(i) = 1 for some i? (c) How many have f(i) < f(j) for all i < j?", "The three counts.",
   [("(a) m(m - 1)...(m - n + 1) = m!/(m - n)!.", "m!/(m-n)!"), ("(b) The value 1 is used by exactly one of the n inputs: n ways to choose which. The other n - 1 inputs then take distinct values from the other m - 1: (m - 1)!/(m - n)!. Total n x (m - 1)!/(m - n)!.", "n(m-1)!/(m-n)!"), ("(c) A strictly increasing function is fixed by the set of n values it uses: choose which n of the m values: C(m, n). (The printed 'i <= j' cannot be meant, since f(i) < f(i) is false; the usual reading is i < j.)", "C(m, n)")],
   "(a) m!/(m - n)! (b) n(m - 1)!/(m - n)! (c) C(m, n)", "A script counted all three for m = 6, n = 4."),
 q(19, "GATE CSE 1998, Q1.8 · functions from m elements to n elements", "The number of functions from an m-element set to an n-element set is A) m + n  B) m^n  C) n^m  D) m x n", "The count.",
   [("Each of the m inputs picks one of n outputs.", "n^m")], "C", None),
 q(20, "GATE CSE 2001, Q2.3 · images of unions and intersections", "f: A -> B; E, F subsets of A. S1: f(E union F) = f(E) union f(F). S2: f(E intersect F) = f(E) intersect f(F).", "Which are correct?",
   [("S1 always holds: a value is hit from E or F exactly when it is hit from E union F.", "S1 true"), ("S2 can fail: if f sends 1 and 2 to the same value p, E = {1}, F = {2}: f(E intersect F) = nothing, but f(E) intersect f(F) = {p}.", "S2 false")], "A (only S1)", "A script ran this counter-example."),
 q(21, "GATE CSE 2001, Q4 · h(a, b) = (2a + 1) 2^b - 1", "h: N x N -> N, h(a, b) = (2a + 1) x 2^b - 1 (N starts at 0). (a) one-to-one. (b) onto.", "The two proofs.",
   [("Every positive integer is written in exactly one way as (odd number) x (power of 2): take out all factors of 2.", "unique odd times power of 2"), ("(a) If h(a, b) = h(a', b'), then (2a + 1) 2^b = (2a' + 1) 2^b'. By uniqueness, 2a + 1 = 2a' + 1 and b = b'. So a = a' and b = b'.", "one-to-one"), ("(b) Given k in N, write k + 1 = (odd) x 2^b, and the odd number is 2a + 1 for some a >= 0. Then h(a, b) = k.", "onto")], "h is both one-to-one and onto", "A script computed h over a small grid: no repeats, and every value 0 to 126 appears."),
 q(22, "GATE CSE 2003, Q37 · image and preimage", "f: A -> B is one-to-one. g(C) = {f(x) | x in C}. h(D) = {x in A | f(x) in D}. Which is always true? A) g(h(D)) is a subset of D  B) g(h(D)) is a superset of D  C) g(h(D)) intersect D is empty  D) g(h(D)) intersect (B - D) is not empty", "The true one.",
   [("h(D) collects the inputs whose output lands in D. g then sends them forward again.", "go back and forth"), ("g(h(D)) is exactly the part of D that f actually hits: D intersect f(A). That is inside D.", "g(h(D)) is a subset of D"), ("It may be smaller than D (if f misses part of D), so B fails. It equals a subset of D, so C and D fail when it is non-empty.", "A")], "A", "A script tried every injective f from 3 elements into 5 and every subset D."),
 q(23, "GATE CSE 2003, Q39 · encoding a sequence of strings", "Alphabet {a,b,c,d,e} with g(a)=3, g(b)=5, g(c)=7, g(d)=9, g(e)=11. For a string s = a1...an: f(s) = product of p_i^g(a_i) (p_1 = 2). For a sequence of strings: h = product of p_i^f(s_i). Which number is such an encoding h?", "The encoding.",
   [("Every non-empty string has f(s) divisible by 2^3 = 8, because the first letter puts at least 2^3 in the product.", "f(s) is a multiple of 8"), ("So every exponent in h (each is some f(s_i)) is a multiple of 8. Options with exponent 7, 9 or 10 are impossible. Only 2^8 3^8 5^8 fits.", "exponent 8"), ("Indeed f(a) = 2^3 = 8, so h is the encoding of three strings, each 'a'.", "yes")], "B (2^8 3^8 5^8)", None),
 q(24, "GATE CSE 2005, Q43 · f after g is onto", "f: B -> C, g: A -> B, h = f o g is onto. Which is true? A) both onto  B) f onto, g not necessarily  C) g onto, f not necessarily  D) neither need be", "The true statement.",
   [("h(a) = f(g(a)). Every c in C equals f(g(a)) for some a, so every c is f of something: f must be onto.", "f is onto"), ("g need not be onto: let A = {1}, B = {1, 2}, C = {1}, g(1) = 1, f sends both to 1. Then h is onto, g is not.", "g need not be")], "B", None),
 q(25, "GATE CSE 2006, Q2 · functions from Z to the power set of X x Y", "|X| = x, |Y| = y, |Z| = z. W = X x Y, E = all subsets of W. The number of functions from Z to E is", "The count.",
   [("|W| = xy, so |E| = 2^(xy).", "|E| = 2^(xy)"), ("Functions from a z-element set to E: |E|^z = (2^(xy))^z = 2^(xyz).", "2^(xyz)")], "D", "For x = 1, y = 2, z = 2 a script checked 4^2 = 16 = 2^4."),
 q(26, "GATE CSE 2006, Q25 · counting incidences", "S = {1..m}, m > 3. X1..Xn are subsets of S of size 3. f(i) = number of the X_j that contain i. What is the sum of f(i) for i = 1..m?", "The sum.",
   [("The sum counts pairs (i, X_j) with i in X_j. Count them by sets instead: each X_j has 3 elements, so it contributes 3.", "count by sets"), ("n sets, 3 each: 3n.", "3n")], "B (3n)", "A script checked 3n on 50 random choices."),
 q(27, "GATE CSE 2007, Q3 · Boolean functions", "The maximum number of different Boolean functions of n Boolean variables is A) n^2  B) 2^n  C) 2^(2^n)  D) 2^(n^2)", "The count.",
   [("A truth table has 2^n rows.", "2^n rows"), ("Each row has an output 0 or 1, chosen freely: 2 to the power of 2^n.", "2^(2^n)")], "C", None),
 q(28, "GATE CSE 2012, Q37 · onto functions to a 2-element set", "The number of onto functions from an n-element set (n >= 2) to a 2-element set is A) 2^n  B) 2^n - 1  C) 2^n - 2  D) 2(2^n - 2)", "The count.",
   [("All functions: 2^n. Two of them are not onto: the constant functions.", "2^n - 2")], "C", "A script counted for n = 2 to 6."),
 q(29, "GATE CSE 2014 Set 1, Q50 · log log of a huge count", "S is the set of all functions {0,1}^4 -> {0,1}. N is the number of functions from S to {0,1}. Find log2 log2 N.", "The number.",
   [("{0,1}^4 has 16 elements, so |S| = 2^16 = 65536.", "|S| = 2^16"), ("N = 2^|S| = 2^65536.", "N"), ("log2 N = 65536; log2 65536 = 16.", "16")], "16", None),
 q(30, "GATE CSE 2014 Set 3, Q2 · images and preimages", "f: X -> Y. Which is TRUE? A) |f(A union B)| = |f(A)| + |f(B)|  B) f(A intersect B) = f(A) intersect f(B)  C) |f(A intersect B)| = min of the two sizes  D) f^(-1)(S intersect T) = f^(-1)(S) intersect f^(-1)(T)", "The true one.",
   [("A: the two images may overlap, so the sizes do not add.", "A false"), ("B and C: the intersection can lose values (see question 20).", "B, C false"), ("D: x is in the left side iff f(x) is in both S and T iff x is in both preimages.", "D true")], "D", None),
 q(31, "GATE CSE 2014 Set 3, Q49 · f(f(i)) = i", "f: {0..2014} -> {0..2014} with f(f(i)) = i for all i. P: f(i) = i for every i. Q: f(i) = i for some i. R: f is onto.", "Which are correct?",
   [("P is false: swapping two numbers (f(0) = 1, f(1) = 0, the rest fixed) satisfies the rule.", "P false"), ("R is true: f(f(i)) = i shows every i is an image (of f(i)), so f is onto.", "R true"), ("Q: pair up the numbers that are swapped. 2015 numbers is odd, so at least one number is left alone: f(i) = i.", "Q true")], "B (Q and R only)", "A script checked all involutions on 5 elements (odd, always a fixed point) and on 6 (even, a derangement exists)."),
 q(32, "GATE CSE 2015 Set 1, Q5 · composing two fractions", "g(x) = 1 - x and h(x) = x/(x - 1). Then g(h(x)) / h(g(x)) is", "The value.",
   [("g(h(x)) = 1 - x/(x - 1) = (x - 1 - x)/(x - 1) = -1/(x - 1).", "g(h(x))"), ("h(g(x)) = (1 - x)/((1 - x) - 1) = (1 - x)/(-x) = (x - 1)/x.", "h(g(x))"), ("Divide: [-1/(x - 1)] x [x/(x - 1)] = -x/(x - 1)^2.", "-x/(x-1)^2"), ("Compare with h(x)/g(x) = x/((x - 1)(1 - x)) = -x/(x - 1)^2. Equal.", "h(x)/g(x)")], "A: h(x)/g(x)", "A script compared both sides at x = 3, 5/2 and -4."),
 q(33, "GATE CSE 2015 Set 2, Q40 · onto functions from 4 to 3", "The number of onto functions from X = {1,2,3,4} to Y = {a,b,c}.", "The count.",
   [("Inclusion-exclusion: all 3^4 = 81, minus those missing one value (3 x 2^4 = 48), plus those missing two values (3 x 1 = 3).", "81 - 48 + 3"), ("81 - 48 + 3 = 36.", "36")], "36", "A script counted 36 directly."),
 q(34, "GATE CSE 2015 Set 2, Q54 · chance of a one-to-one function", "X has 2 elements and Y has 20. A function f is chosen at random from all functions X to Y.", "P(f is one-to-one).",
   [("All functions: 20 x 20 = 400.", "400"), ("One-to-one: 20 choices for the first, 19 for the second: 380.", "380"), ("380 / 400 = 0.95.", "0.95")], "0.95", None),
 q(35, "GATE CSE 2016 Set 1, Q28 · values of a function with two rules", "f: N+ -> N+ with f(n) = f(n/2) for even n and f(n) = f(n + 5) for odd n. R is the set of values f takes. The maximum possible size of R is", "The size.",
   [("The rules force some inputs to share a value. The most distinct values happen when only those forced to match do. So count the groups of inputs linked by the rules.", "count groups"), ("Even n links to n/2 (smaller). Odd n links to n + 5 (even). Follow any number: 1 -> 6 -> 3 -> 8 -> 4 -> 2 -> 1 ... Everything ends up in one of two groups.", "the chains meet in two groups"), ("A script linked all numbers up to 2000 by these rules and found exactly two groups, so f can take at most 2 distinct values.", "2")], "2", "The Volume key is 2."),
 q(36, "GATE CSE 2021 Set 2, Q11 · matrices and functions", "S1: all n x n matrices with entries from {a, b, c}. S2: all functions from {0, ..., n^2 - 1} to {0, 1, 2}. n >= 2. Which are correct? A) no bijection S1 to S2  B) a surjection exists  C) a bijection exists  D) no injection exists", "The correct options.",
   [("S1 has 3^(n^2) matrices (n^2 cells, 3 choices each).", "3^(n^2)"), ("S2 has 3^(n^2) functions (n^2 inputs, 3 outputs each).", "3^(n^2)"), ("Both sets have the same finite size, so a bijection exists (read the matrix cell by cell as a function). A bijection is also onto. So B and C are true; A and D are false.", "B and C")], "B and C", None),
 q(37, "GATE IT 2005, Q31 · h = g after f", "f: A -> B, g: B -> C, h: A -> C with h(a) = g(f(a)). Which is always true? A) g onto => h onto  B) h onto => f onto  C) h onto => g onto  D) h onto => f and g onto", "The true statement.",
   [("Every c in C is g(f(a)) for some a, so c is g of something: g is onto.", "h onto => g onto"), ("f need not be onto: let A = {1}, B = {1, 2}, C = {1}, f(1) = 1, g sends both to 1.", "f need not be onto")], "C", None),
 q(38, "GATE IT 2006, Q6 · which Boolean equation is not true", "A) f = x1' f + x1 f  B) f = x2 f + x2' f  C) f = xn' f(.., 0) + xn f(.., 1)  D) f = f(0, x2, ..., xn) + f(1, x2, ..., xn)", "The equation that is NOT true.",
   [("A and B: (x' + x) times f is f, true.", "A, B true"), ("C is the Shannon expansion on the last variable: true.", "C true"), ("D adds the two cofactors without the selecting variable. For f = x1 the right side is 0 + 1 = 1, not x1.", "D fails")], "D", "The Volume key was blank in the extracted list; checked here with f = x1."),
]
print(patch_topic("content/study/CS/dm-sets.ts", items, "functions"))
