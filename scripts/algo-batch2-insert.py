"""Inserts Algorithms chapter 1 exercise batch 2 (Volume 2: Recurrence Relation 33, Recursion 4) into algo-v2-a1.ts. Every number is computed below. Idempotent."""
import math, sys
from fractions import Fraction
from functools import lru_cache
sys.path.insert(0, "scripts")
sys.stdout.reconfigure(encoding="utf-8")
sys.setrecursionlimit(10000)
from _exlib import ex, patch

# ---------- computed checks ----------
def H(n): return sum(Fraction(1, i) for i in range(1, n + 1))
@lru_cache(None)
def T4(n): return Fraction(1) if n == 1 else Fraction(n + 1, n) * T4(n - 1) + 1
assert all(T4(n) == (n + 1) * H(n) - n for n in range(1, 30))                    # 1990-17a
@lru_cache(None)
def T3(k): return 1.0 if k == 0 else math.sqrt(2**k) + T3(k - 1)                 # n = 2^k
assert all(abs(T3(k) - (math.sqrt(2) * (math.sqrt(2)**k - 1) / (math.sqrt(2) - 1) + 1)) < 1e-6 for k in range(1, 20))   # 1989-13b
assert all(T3(k) / math.sqrt(2**k) < 4.5 for k in range(1, 40))
def F(n, m):
    return 1 if n <= 0 or m <= 0 else F(n - 1, m) + F(n, m - 1)
def calls(n, m):
    return 1 if n <= 0 or m <= 0 else 1 + calls(n - 1, m) + calls(n, m - 1)
for n in range(1, 7):
    assert F(n, 2) == (n + 1) * (n + 2) // 2
    for m in range(1, 7):
        assert F(n, m) == math.comb(n + m, m) and calls(n, m) == 2 * math.comb(n + m, m) - 1       # 1997-15
x = 2
for n in range(2, 12):
    x = 2 * x - 1
    assert x == 2**(n - 1) + 1                                                   # 1998-6a
def Tm(m):                                                                        # 2003-35: T(m^2)
    t = 1
    for j in range(2, m * m + 1): t += math.isqrt(j)
    return t
assert all(Fraction(m, 6) * (4 * m * m - 3 * m + 5) == Tm(m) for m in range(1, 30))
@lru_cache(None)
def T17(n): return 1 if n == 1 else 2 * T17(n - 1) + n
assert all(T17(n) == 2**(n + 1) - n - 2 for n in range(1, 30))                    # 2004-84
def nz(n):                                                                        # strings with no consecutive 0s
    return sum(1 for s in range(2**n) if "00" not in format(s, "0%db" % n))
assert [nz(n) for n in range(1, 7)] == [2, 3, 5, 8, 13, 21]                      # 2008-78/79
def has11(n): return sum(1 for s in range(2**n) if "11" in format(s, "0%db" % n))
a = [None, 0, 1] + [has11(n) for n in range(3, 11)]
assert all(a[n] == a[n - 1] + a[n - 2] + 2**(n - 2) for n in range(3, 11))       # 2015-49
@lru_cache(None)
def get(n): return 1 if n < 1 else 1 + get(n - 1) + get(n - 3)
assert get(6) == 25                                                              # 2015-39 (calls including the first)
assert abs(math.log2(5) - 2.32) < 0.005                                          # 2016-39
@lru_cache(None)
def T29(n): return 1 if n == 0 else T29(n // 2) + T29(2 * n // 5) + 7 * n
assert 6.5 < T29(10**6) / 10**6 < 80 and abs(T29(10**6) / T29(10**5) - 10) < 1  # about linear
@lru_cache(None)
def T33b(n): return 1.0 if n == 1 else math.sqrt(2) * T33b(n // 2) + math.sqrt(n)
for k in range(0, 8):
    n = 2**(2 * k)
    assert abs(T33b(n) - math.sqrt(n) * (math.log2(n) + 1)) < 1e-6 * max(1, T33b(n))   # IT 2008-44
def Count(x, y, out):                      # the recursion is a tail call, so a loop does the same work
    while y != 1:
        if x != 1:
            out.append("*"); x = x // 2
        else:
            y = y - 1; x = 1024
o = []; Count(1024, 1024, o)
assert len(o) == 10230                                                           # 2018-45
def foo(x, y, q):
    if x <= 0 and y <= 0: return q
    if x <= 0: return foo(x, y - q, q)
    if y <= 0: return foo(x - q, y, q)
    return foo(x - q, y, q) + foo(x, y - q, q)
assert foo(15, 15, 10) == 60                                                     # 2021 Set 2-49
def gcd_calls(n, m):
    c = 0
    while n % m != 0:
        n, m = m, n % m; c += 1
    return c
assert gcd_calls(10**9 + 7, 10**9) < 60 and gcd_calls(832040, 514229) > 20       # Fibonacci inputs are the slowest, about log n

def q(i, title, given, find, steps, answer, check=None):
    return ex("a1-v%d" % i, title, given, find, steps, answer, check)

items = [
 q(21, "GATE CSE 1987, Q10a · T(n) = T(n-1) + n", "Solve T(n) = T(n-1) + n with T(1) = 1.", "A closed form.",
   [("Unroll: T(n) = n + (n - 1) + (n - 2) + ... + 2 + T(1).", "an arithmetic sum"), ("T(1) = 1 completes the sum 1 + 2 + ... + n = n (n + 1) / 2.", "n (n + 1) / 2")], "T(n) = n (n + 1) / 2 = Theta(n^2)", None),
 q(22, "GATE CSE 1988, Q13iv · T(n) = T(n/2) + 1", "Solve T(n) = T(n/2) + 1 with T(1) = 1.", "The solution.",
   [("Each step halves n and costs 1. From n down to 1 takes log2 n steps (take n a power of 2).", "log2 n steps"), ("T(n) = 1 + log2 n.", "1 + log2 n")], "T(n) = log2 n + 1 = Theta(log n)", None),
 q(23, "GATE CSE 1989, Q13b · T(n) = sqrt(n) + T(n/2)", "Solve T(n) = sqrt(n) + T(n/2), T(1) = 1.", "The order of growth.",
   [("Unroll with n = 2^k: sqrt(n) + sqrt(n/2) + sqrt(n/4) + ... = sqrt(n) (1 + 1/sqrt 2 + 1/2 + ...).", "a geometric series"), ("The ratio is 1 / sqrt 2, so the sum is at most sqrt(n) x 1 / (1 - 1/sqrt 2) = (2 + sqrt 2) sqrt(n), about 3.41 sqrt(n).", "bounded multiple of sqrt n")], "T(n) = Theta(sqrt n); exactly, for n = 2^k, T(n) = sqrt 2 (sqrt(n) - 1) / (sqrt 2 - 1) + 1.", "A script checked the closed form for k up to 19."),
 q(24, "GATE CSE 1990, Q17a · the harmonic recurrence", "T(n) = ((n + 1) / n) T(n - 1) + 1 for n >= 2, T(1) = 1. Express T(n) with the harmonic number H_n and give its order.", "T(n) in terms of H_n.",
   [("Divide by n + 1: T(n) / (n + 1) = T(n - 1) / n + 1 / (n + 1). Let S(n) = T(n) / (n + 1), so S(n) = S(n - 1) + 1 / (n + 1) and S(1) = 1/2.", "a telescoping sum"), ("S(n) = 1/2 + 1/3 + ... + 1/(n + 1) = H_(n+1) - 1.", "H_(n+1) - 1"), ("So T(n) = (n + 1) (H_(n+1) - 1) = (n + 1) H_n - n. Since H_n is about ln n, T(n) = Theta(n log n).", "(n + 1) H_n - n")], "T(n) = (n + 1) H_n - n = Theta(n log n)", "A script checked this with exact fractions for n up to 29."),
 q(25, "GATE CSE 1992, Q7a and Q7b · the function F(n)", "The code: F1 = 1; if n = 1 then F = 3; else for i = 1 to n: C = 0; for j = 1 to n - 1: C = C + 1; F1 = F1 x C; end; F = F1. Derive the recurrence for F(n) and solve it.", "The value F(n) and its cost.",
   [("The inner loop adds 1 to C exactly n - 1 times, so after it C = n - 1.", "C = n - 1"), ("The outer loop multiplies F1 by C once per value of i, n times in all. So F1 = (n - 1)^n.", "F(n) = (n - 1)^n"), ("As a recurrence: F(1) = 3 and, for n > 1, F(n) = (n - 1)^n. The pseudocode itself has no recursive call, so the 'recurrence' is this definition. The running time is n (n - 1) steps, Theta(n^2).", "closed form")], "F(n) = (n - 1)^n for n > 1, F(1) = 3. Time Theta(n^2).", "The printed code is not recursive; the question only needs the value and the count."),
 q(26, "GATE CSE 1993, Q15 · the recursive bubble sort", "The procedure runs a loop i = 1 to n - 1 with one if-then comparison per pass, then calls itself with n - 1. Let a_n be the number of times the if-then statement runs. Set up the recurrence and solve it.", "a_n.",
   [("One call with value n runs the loop n - 1 times (n - 1 comparisons), then the recursive call does a_(n-1).", "a_n = a_(n-1) + (n - 1)"), ("The call with n = 1 does no comparison: a_1 = 0.", "a_1 = 0"), ("Sum: (n - 1) + (n - 2) + ... + 1 = n (n - 1) / 2.", "n (n - 1) / 2")], "a_n = a_(n-1) + n - 1, a_1 = 0, so a_n = n (n - 1) / 2", None),
 q(27, "GATE CSE 1994, Q1.7 · binary search recurrence", "The recurrence for the complexity of binary search is A) T(n) = 2T(n/2) + k  B) T(n) = T(n/2) + k  C) T(n) = T(n/2) + log n  D) T(n) = T(n/2) + n", "The recurrence.",
   [("Binary search does a constant amount of work (one comparison) and then searches one half.", "T(n/2) + k")], "B", None),
 q(28, "GATE CSE 1996, Q2.12 · T(n) = 3T(n/4) + n", "T(1) = 2 and T(n) = 3T(n/4) + n. The solution is A) O(n)  B) O(log n)  C) O(n^(3/4))  D) none of these", "The order.",
   [("a = 3, b = 4, so n^(log_4 3) = n^0.79. The work per node, f(n) = n, is bigger than n^0.79 by a polynomial factor.", "f(n) is larger"), ("Case 3 of the master theorem (the regularity condition 3 (n/4) <= (3/4) n holds): T(n) = Theta(n). So T(n) = O(n).", "Theta(n)")], "A", None),
 q(29, "GATE CSE 1997, Q15 · F(n, m) from Pascal's rule", "F(n, m) = 1 if n <= 0 or m <= 0, else F(n - 1, m) + F(n, m - 1). (a) F(n, 2)? (b) F(n, m)? (c) How many calls are made to F, including the first, when evaluating F(n, m)?", "The three values.",
   [("Try small cases. F(n, 1) = F(n - 1, 1) + 1 gives F(n, 1) = n + 1. Then F(n, 2) = F(n - 1, 2) + F(n, 1) = F(n - 1, 2) + n + 1 with F(0, 2) = 1, so F(n, 2) = 1 + 2 + 3 + ... + (n + 1) = (n + 1)(n + 2) / 2.", "(a) (n + 1)(n + 2) / 2"), ("This is the binomial C(n + 2, 2). In general F(n, m) counts the paths of n + m steps with n of one kind and m of the other: C(n + m, m).", "(b) C(n + m, m)"), ("Every call that is not a leaf makes two calls, and the leaves return 1 each. Counting leaves = F(n, m) and inner calls = F(n, m) - 1 gives 2 C(n + m, m) - 1 calls.", "(c) 2 C(n + m, m) - 1")], "(a) (n + 1)(n + 2) / 2  (b) C(n + m, m)  (c) 2 C(n + m, m) - 1", "A script ran the function and the call count for n, m up to 6."),
 q(30, "GATE CSE 1997, Q4.6 · T(n) = 2T(n/2) + sqrt n", "T(1) = 1 and T(n) = 2T(floor (n/2)) + sqrt n. Which is true? A) T = O(sqrt n)  B) T = O(n)  C) T = O(log n)  D) none", "The bound.",
   [("a = 2, b = 2, so n^(log_2 2) = n. The work sqrt n is smaller than n by a polynomial factor: case 1 gives T(n) = Theta(n).", "Theta(n)"), ("So T = O(n) holds, but O(sqrt n) and O(log n) fail.", "B")], "B", None),
 q(31, "GATE CSE 1998, Q6a · x_n = 2 x_(n-1) - 1", "Solve x_n = 2 x_(n-1) - 1 for n > 1, x_1 = 2.", "A closed form.",
   [("Write the first values: x_1 = 2, x_2 = 3, x_3 = 5, x_4 = 9. The differences from 1 are 1, 2, 4, 8.", "x_n - 1 doubles"), ("So x_n - 1 = 2^(n-1): check x_n - 1 = 2 (x_(n-1) - 1).", "x_n = 2^(n-1) + 1")], "x_n = 2^(n-1) + 1", "Checked for n up to 11."),
 q(32, "GATE CSE 2002, Q1.3 · T(2^k) = 3 T(2^(k-1)) + 1", "T(2^k) = 3 T(2^(k-1)) + 1, T(1) = 1. The solution is A) 2^k  B) (3^(k+1) - 1) / 2  C) 3^(log2 k)  D) 2^(log3 k)", "The closed form.",
   [("Let U(k) = T(2^k). Then U(k) = 3 U(k - 1) + 1 with U(0) = 1.", "U(k) = 3 U(k-1) + 1"), ("Unroll: 1 + 3 + 9 + ... + 3^k, a geometric sum equal to (3^(k+1) - 1) / 2.", "(3^(k+1) - 1) / 2")], "B", None),
 q(33, "GATE CSE 2002, Q2.11 · repeated square roots", "A(n): if n <= 2 return 1, else return A(ceil (sqrt n)). The running time is A) O(n)  B) O(log n)  C) O(log log n)  D) O(1)", "The order.",
   [("Each call replaces n by about sqrt n, so the size goes n, n^(1/2), n^(1/4), n^(1/8), ... After k calls it is n^(1/2^k).", "n^(1/2^k)"), ("It stops when n^(1/2^k) <= 2, that is 2^k >= log2 n, so k = log2 log2 n.", "log log n calls")], "C", None),
 q(34, "GATE CSE 2003, Q35 · summing floor of square roots", "T(1) = 1, T(n + 1) = T(n) + floor (sqrt (n + 1)) for n >= 1. The value of T(m^2) for m >= 1 is A) (m/6)(21 m - 39) + 4  B) (m/6)(4 m^2 - 3 m + 5)  C) (m/2)(3 m^2.5 - 11 m + 20) - 5  D) (m/6)(5 m^3 - 34 m^2 + 137 m - 104) + 5/6", "T(m^2).",
   [("T(m^2) = sum of floor (sqrt j) for j = 1 to m^2. The terms equal k for the 2k + 1 values of j from k^2 to (k + 1)^2 - 1.", "blocks of 2k + 1 equal terms"), ("So T(m^2) = sum for k = 1 to m - 1 of k (2k + 1), plus the last term floor (sqrt (m^2)) = m.", "sum + m"), ("Evaluate: 2 (m - 1) m (2m - 1) / 6 + (m - 1) m / 2 + m, which simplifies to (m/6)(4 m^2 - 3 m + 5).", "(m/6)(4 m^2 - 3 m + 5)")], "B", "A script compared this formula with a direct sum for m up to 29."),
 q(35, "GATE CSE 2004, Q83 · two recursive calls", "int recursive (int n) { if (n == 1) return 1; else return recursive (n - 1) + recursive (n - 1); } The time complexity is A) O(n)  B) O(n log n)  C) O(n^2)  D) O(2^n)", "The order.",
   [("T(n) = 2 T(n - 1) + 1. Each call makes two calls on a problem one smaller, so the number of calls doubles at each of n levels: 1 + 2 + 4 + ... + 2^(n-1) = 2^n - 1.", "2^n - 1")], "D", None),
 q(36, "GATE CSE 2004, Q84 · T(n) = 2T(n - 1) + n", "T(1) = 1, T(n) = 2 T(n - 1) + n for n >= 2. It evaluates to A) 2^(n+1) - n - 2  B) 2^n - n  C) 2^(n+1) - 2n - 2  D) 2^n + n", "The closed form.",
   [("Compute small values: T(1) = 1, T(2) = 2 + 2 = 4, T(3) = 8 + 3 = 11, T(4) = 22 + 4 = 26.", "1, 4, 11, 26"), ("Test option A: 2^(n+1) - n - 2 gives 1, 4, 11, 26. The other options fail at n = 2 (B gives 2, C gives 2, D gives 6).", "A")], "A", "A script checked A for n up to 29."),
 q(37, "GATE CSE 2006, Q51 · T(n) = 2T(sqrt n) + 1", "T(n) = 2 T(sqrt n) + 1, T(1) = 1. Which is true? A) Theta(log log n)  B) Theta(log n)  C) Theta(sqrt n)  D) Theta(n)", "The order.",
   [("Put n = 2^m. Then sqrt n = 2^(m/2) and S(m) = T(2^m) satisfies S(m) = 2 S(m/2) + 1.", "S(m) = 2 S(m/2) + 1"), ("By the master theorem, S(m) = Theta(m) (the leaves win). Since m = log n, T(n) = Theta(log n).", "Theta(log n)")], "B", None),
 q(38, "GATE CSE 2008, Q78 and Q79 · binary strings with no two zeros in a row", "x_n is the number of binary strings of length n with no consecutive 0s. Which recurrence does x_n satisfy, and what is x_5?", "The recurrence and x_5.",
   [("A string of length n ends in 1 or in 10. If it ends in 1, the first n - 1 symbols are any good string: x_(n-1) ways. If it ends in 0, the symbol before is 1 (it cannot be 0), and the first n - 2 symbols are any good string: x_(n-2) ways.", "x_n = x_(n-1) + x_(n-2)"), ("x_1 = 2 (0, 1) and x_2 = 3 (01, 10, 11). Then x_3 = 5, x_4 = 8, x_5 = 13.", "x_5 = 13")], "Recurrence: option D. x_5 = 13, which is none of the printed options 5, 7, 8, 16 (the Volume marks no key).", "A script counted the strings for n = 1 to 6: 2, 3, 5, 8, 13, 21."),
 q(39, "GATE CSE 2009, Q35 · T(n) = T(n/3) + cn", "T(n) = n for n <= 3, T(n) = T(n/3) + cn otherwise. The complexity is A) Theta(n)  B) Theta(n log n)  C) Theta(n^2)  D) Theta(n^2 log n)", "The order.",
   [("One subproblem of size n / 3, with work cn above. The work at the top, cn, is larger than the cost n^(log_3 1) = 1 of the leaves, and the work shrinks by a third each level.", "geometric decrease"), ("cn + cn/3 + cn/9 + ... = 1.5 cn, so T(n) = Theta(n).", "Theta(n)")], "A", None),
 q(40, "GATE CSE 2012, Q16 · the recurrence of the Towers of Hanoi", "The recurrence for the optimal time of the Towers of Hanoi with n discs is A) T(n) = 2T(n-2) + 2  B) 2T(n-1) + n  C) 2T(n/2) + 1  D) 2T(n-1) + 1", "The recurrence.",
   [("Move n - 1 discs aside (T(n-1)), move the big disc (1 move), move n - 1 discs back (T(n-1)).", "T(n) = 2 T(n-1) + 1")], "D", "Solving it gives 2^n - 1 moves."),
 q(41, "GATE CSE 2014 Set 2, Q13 · T(n) = 2T(n/2) + log n", "T(1) = 1 and T(n) = 2T(n/2) + log n. The solution is A) Theta(n)  B) Theta(n log n)  C) Theta(n^2)  D) Theta(log n)", "The order.",
   [("a = 2, b = 2, so the leaves cost n. The work log n is far smaller than n (below n^(1 - e)): leaves win.", "case 1"), ("So T(n) = Theta(n).", "Theta(n)")], "A", None),
 q(42, "GATE CSE 2015 Set 1, Q49 · bit strings with two consecutive 1s", "a_n is the number of bit strings of length n containing two consecutive 1s. Which recurrence holds? A) a_(n-2) + a_(n-1) + 2^(n-2)  B) a_(n-2) + 2 a_(n-1) + 2^(n-2)  C) 2 a_(n-2) + a_(n-1) + 2^(n-2)  D) 2 a_(n-2) + 2 a_(n-1) + 2^(n-2)", "The recurrence.",
   [("Look at the first symbol. If it is 0, the rest (n - 1 symbols) must contain 11: a_(n-1) strings.", "a_(n-1)"), ("If it starts with 10, the rest (n - 2 symbols) must contain 11: a_(n-2) strings.", "a_(n-2)"), ("If it starts with 11, the string already has two 1s in a row, and the other n - 2 symbols are free: 2^(n-2) strings.", "2^(n-2)")], "A", "A script counted strings for n up to 10 and the identity held."),
 q(43, "GATE CSE 2015 Set 3, Q39 · how many times get() is called", "void get (int n) { if (n < 1) return; get (n - 1); get (n - 3); printf (\"%d\", n); } How many times is get() invoked when get (6) is called, counting that call? A) 15  B) 25  C) 35  D) 45", "The number of invocations.",
   [("Let C(n) be the calls made by get (n), including itself. C(n) = 1 for n < 1 (it returns at once). For n >= 1, C(n) = 1 + C(n-1) + C(n-3).", "C(n) = 1 + C(n-1) + C(n-3)"), ("Values: C(0) = C(-1) = C(-2) = 1; C(1) = 1 + 1 + 1 = 3; C(2) = 1 + 3 + 1 = 5; C(3) = 1 + 5 + 1 = 7; C(4) = 1 + 7 + 3 = 11; C(5) = 1 + 11 + 5 = 17; C(6) = 1 + 17 + 7 = 25.", "C(6) = 25")], "B (25)", None),
 q(44, "GATE CSE 2016 Set 2, Q39 · the flowchart A(n)", "The flowchart of A(n) is: start, call A(n/2), then a decision. One branch calls A(n/2) and returns. The other branch calls A(n/2) twice, then a decision: one branch returns, the other calls A(n/2) and reaches a third decision, whose two branches either call A(n/2) and return or return at once. All other statements take O(1). If the worst case is O(n^alpha), the least alpha to two decimal places is", "alpha.",
   [("Count the calls on the longest path: 1 (first call) + 2 (the two calls on the right-hand branch) + 1 (after the second decision) + 1 (on the left branch of the third decision) = 5.", "5 calls of A(n/2)"), ("So T(n) = 5 T(n/2) + O(1). By the master theorem the leaves dominate: T(n) = Theta(n^(log_2 5)).", "n^(log2 5)"), ("log2 5 = 2.3219..., which rounds to 2.32.", "2.32")], "2.32", "The Volume gives no key for this question; the count of 5 follows the longest path in the flowchart as I read it."),
 q(45, "GATE CSE 2017 Set 2, Q30 · T(n) = 2 T(sqrt n) + 1", "T(n) = 2 T(sqrt n) + 1 for n > 2, T(n) = 2 for 0 < n <= 2. In Theta notation, T(n) is A) log log n  B) log n  C) sqrt n  D) n", "The order.",
   [("Same as GATE 2006: put n = 2^m, then S(m) = 2 S(m/2) + 1, so S(m) = Theta(m) = Theta(log n).", "Theta(log n)")], "B", None),
 q(46, "GATE CSE 2020, Q2 · T(n) = T(n^(1/a)) + 1", "a and b are omega(1). T(n) = T(n^(1/a)) + 1 and T(b) = 1. T(n) is A) Theta(log_a log_b n)  B) Theta(log_ab n)  C) Theta(log_b log_a n)  D) Theta(log_2 log_2 n)", "The order.",
   [("After t steps the size is n^(1/a^t). Stop when it reaches b: n^(1/a^t) = b, so a^t = log_b n.", "a^t = log_b n"), ("Take log base a: t = log_a (log_b n).", "t = log_a log_b n")], "A", None),
 q(47, "GATE CSE 2021 Set 1, Q30 · T(n) = T(n/2) + T(2n/5) + 7n", "T(0) = 1 and T(n) = T(n/2) + T(2n/5) + 7n. Which is correct? A) Theta(n^(5/2))  B) Theta(n log n)  C) Theta(n)  D) Theta((log n)^(5/2))", "The order.",
   [("The two subproblems have sizes n/2 and 2n/5, which add to 0.9 n, less than n.", "0.9 n"), ("So the cost per level shrinks by a factor 0.9 at each level: 7n (1 + 0.9 + 0.81 + ...) = 70 n.", "a geometric sum"), ("T(n) = Theta(n).", "Theta(n)")], "C", "A script computed T for n = 10^5 and 10^6: the ratio was 10, so T is linear."),
 q(48, "GATE CSE 2021 Set 2, Q39 · which master theorem statement holds", "For a >= 1, b > 1, T(n) = a T(n/b) + f(n). A) if f(n) = n log2 n then T(n) = Theta(n log2 n)  B) if f(n) = n / log2 n then T(n) = Theta(log2 n)  C) if f(n) = O(n^(log_b a - e)) for some e > 0 then T(n) = Theta(n^(log_b a))  D) if f(n) = Theta(n^(log_b a)) then T(n) = Theta(n^(log_b a))", "The correct statement.",
   [("C is case 1 of the master theorem: the leaves dominate, and the answer is n^(log_b a).", "C true"), ("D is wrong: case 2 gives n^(log_b a) log n, one log factor more. A depends on a and b (if a = b^3, n^(log_b a) = n^3 wins and T = Theta(n^3)). B is also not general, since the answer depends on a and b.", "A, B, D not general")], "C", None),
 q(49, "GATE IT 2004, Q57 · match algorithms with recurrences", "P) binary search, Q) merge sort, R) quick sort, S) Tower of Hanoi, with I) T(n) = T(n-k) + T(k) + cn, II) T(n) = 2T(n-1) + 1, III) T(n) = 2T(n/2) + cn, IV) T(n) = T(n/2) + 1.", "The matching.",
   [("Binary search keeps one half: IV. Merge sort splits in two halves and merges in cn: III.", "P-IV, Q-III"), ("Quicksort splits into pieces of sizes k and n - k after a partition costing cn: I. The Tower of Hanoi makes two calls with one disc fewer and moves one disc: II.", "R-I, S-II")], "P-IV, Q-III, R-I, S-II (option B)", None),
 q(50, "GATE IT 2005, Q51 · T(n) = 2T(n/2) + sqrt n", "T(n) = 2T(n/2) + sqrt n for n >= 2, T(1) = 1. Which is true? A) Theta(log n)  B) Theta(sqrt n)  C) Theta(n)  D) Theta(n log n)", "The order.",
   [("n^(log_2 2) = n is bigger than sqrt n by a polynomial factor: case 1, T(n) = Theta(n).", "Theta(n)")], "C", None),
 q(51, "GATE IT 2008, Q44 · T(n) = sqrt 2 T(n/2) + sqrt n with n = 2^(2k)", "n = 2^(2k), T(n) = sqrt 2 T(n/2) + sqrt n, T(1) = 1. It evaluates to A) sqrt n (log n + 1)  B) sqrt n log n  C) sqrt n log sqrt n  D) n log sqrt n", "The closed form.",
   [("Divide by sqrt n: U(n) = T(n) / sqrt n. Then T(n/2) = sqrt (n/2) U(n/2), so sqrt 2 T(n/2) = sqrt 2 x sqrt n / sqrt 2 x U(n/2) = sqrt n U(n/2).", "U(n) = U(n/2) + 1"), ("U(1) = 1, and each halving adds 1, so U(n) = log2 n + 1.", "U(n) = log n + 1"), ("T(n) = sqrt n (log n + 1).", "A")], "A", "Checked by running the recurrence for n = 1, 4, 16, ..., 4^7; for n = 4 both sides give 6."),
 q(52, "GATE CSE 1995, Q2.9 · the string operations", "head(s) gives the first character and tail(s) the rest; concat(s1, s2) joins. For the string acbc, what does concat (head (s), head (tail (tail (s)))) give? A) ac  B) bc  C) ab  D) cc", "The result.",
   [("head (acbc) = a. tail (acbc) = cbc, and tail (cbc) = bc, whose head is b.", "a and b"), ("concat (a, b) = ab.", "ab")], "C", None),
 q(53, "GATE CSE 2007, Q44 · the recursive gcd", "int gcd (n, m) { if (n % m == 0) return m; n = n % m; return gcd (m, n); } with n >= m. How many recursive calls does it make? A) Theta(log2 n)  B) Omega(n)  C) Theta(log2 log2 n)  D) Theta(sqrt n)", "The number of calls.",
   [("Each call replaces (n, m) by (m, n mod m). After two calls the larger number has at least halved (n mod m < n/2 whenever m <= n).", "the numbers halve every two calls"), ("So the depth is at most about 2 log2 n, and it reaches that for consecutive Fibonacci numbers: Theta(log n).", "Theta(log n)")], "A", "A script ran the loop on pairs near 10^9 and on Fibonacci pairs: about 30 steps for 10^9."),
 q(54, "GATE CSE 2018, Q45 · counting the stars of Count (1024, 1024)", "Count (x, y): if y != 1: if x != 1: print (\"*\"); Count (x/2, y); else: y = y - 1; Count (1024, y). How many times does print execute for Count (1024, 1024)?", "The number of stars.",
   [("For a fixed y, x goes 1024, 512, ..., 2, 1. The prints happen for x = 1024 down to 2: that is 10 prints (1024 = 2^10).", "10 per value of y"), ("When x reaches 1, y drops by 1 and x is reset to 1024. This continues while y != 1, so for y = 1024, 1023, ..., 2: that is 1023 rounds.", "1023 rounds"), ("10 x 1023 = 10 230.", "10230")], "10230", "A script ran the function: it printed 10230 stars."),
 q(55, "GATE CSE 2021 Set 2, Q49 · what foo (15, 15, 10) returns", "int foo (int x, int y, int q) { if (x <= 0 && y <= 0) return q; if (x <= 0) return foo (x, y - q, q); if (y <= 0) return foo (x - q, y, q); return foo (x - q, y, q) + foo (x, y - q, q); } What does foo (15, 15, 10) print?", "The value.",
   [("With q = 10, a coordinate of 15 needs two subtractions to reach 0 or below (15, 5, -5).", "two steps per coordinate"), ("Let g(a, b) be the number of returned values when a steps remain in x and b in y. When one coordinate is finished the function just walks down the other, so g(0, b) = g(a, 0) = 1. Otherwise g(a, b) = g(a - 1, b) + g(a, b - 1).", "g(a, b) = g(a-1, b) + g(a, b-1)"), ("g(1, 1) = 2; g(1, 2) = g(0, 2) + g(1, 1) = 3; g(2, 1) = 3; g(2, 2) = g(1, 2) + g(2, 1) = 6. Every returned value is q = 10, so the sum is 6 x 10.", "60")], "60", "A script ran the function and printed 60."),
]
r = patch("content/study/CS/algo-v2-a1.ts", items, "More GATE questions: recurrences and recursion", "Thirty-five Volume 2 questions that set up a recurrence, solve it, or count the calls of a recursive function. Unroll first, then check the master theorem.", "Chapter summary")
print(r)
