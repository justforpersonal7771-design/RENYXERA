"""Inserts Algorithms chapter 1 exercise batch 1 (Volume 2, Asymptotic Notations, 20 questions) into algo-v2-a1.ts. Orders are checked with logarithms at huge n. Idempotent."""
import math, sys
sys.path.insert(0, "scripts")
sys.stdout.reconfigure(encoding="utf-8")
from _exlib import ex, patch

# natural logs of the functions at huge n (ln n = 300 and 600); crossovers such as n log^9 n against n^(7/4) happen only beyond n about 2^80
def logs(L):
    n = math.exp(L)
    return {
        "2^n": n * math.log(2), "n^(3/2)": 1.5 * L, "n log n": L + math.log(L / math.log(2)), "n^log n": math.log2(n) * L,
        "n!": n * L - n, "n^sqrt n": math.sqrt(n) * L, "3 n^sqrt n": math.log(3) + math.sqrt(n) * L,
        "10^n": n * math.log(10), "n^(1/3)": L / 3, "n log^9 n": L + 9 * math.log(L / math.log(2)), "n^(7/4)": 1.75 * L,
        "1.0000001^n": n * math.log(1.0000001), "e^n": n}
for n in (300, 600):          # ln n, so n is about 10^130 and 10^260
    g = logs(n)
    order = lambda names: all(g[a] < g[b] for a, b in zip(names, names[1:]))
    assert order(["n log n", "n^(3/2)", "n^log n", "2^n"]), n                     # 2011-37: f3 f2 f4 f1
    assert order(["n^log n", "n^sqrt n", "10^n"]), n                             # 2021-3: f2 f3 f1
    assert order(["n^(1/3)", "n log^9 n", "n^(7/4)", "1.0000001^n", "e^n"]), n   # IT 2008-10
    assert order(["n^log n", "2^n", "n!"]), n                                    # 2008-39
    assert abs(g["3 n^sqrt n"] - g["n^sqrt n"]) < 2                              # 2000-2.17: f and g differ by the constant 3
    assert g["n^sqrt n"] < g["n!"]                                               # 2000-2.17: h is far above
# 2023-44: count the executions
def f1(n):
    c = 0
    while n > 1:
        c += n; n //= 2
    return c
def f2(n): return 100 * n
assert all(1.9 * n <= f1(n) + 2 * n and f1(n) <= 2 * n for n in (2**10, 2**16, 2**20))
assert [f2(n) // n for n in (5, 50)] == [100, 100]
# 1996-1.11 option B is false: sqrt(log n) / loglog n grows without bound
assert math.sqrt(math.log(1e30)) / math.log(math.log(1e30)) > math.sqrt(math.log(1e6)) / math.log(math.log(1e6))
# 2003-20 claim III false: 2^(2n+1) / 2^n = 2^(n+1) is unbounded
assert 2**(2 * 40 + 1) // 2**40 == 2**41
# sum of cubes
assert sum(i**3 for i in range(0, 101)) == (100 * 101 // 2) ** 2

def q(i, title, given, find, steps, answer, check=None):
    return ex("a1-v%d" % i, title, given, find, steps, answer, check)

items = [
 q(1, "GATE CSE 1994, Q1.23 · two functions that change shape", "g1(n) = n^3 for 0 <= n <= 10 000 and n^2 for n > 10 000. g2(n) = n for 0 <= n <= 100 and n^3 for n > 100. Which are true? A) g1(n) is O(g2(n))  B) g1(n) is O(n^3)  C) g2(n) is O(g1(n))  D) g2(n) is O(n)", "Judge each claim for large n.",
   [("Big-O only cares about large n, so ignore where each function starts. For large n, g1 is n^2 and g2 is n^3.", "g1 = n^2, g2 = n^3"), ("A: n^2 is O(n^3). True. B: n^2 is O(n^3). True (g1 is at most n^3 everywhere). C: n^3 is not O(n^2). False. D: n^3 is not O(n). False.", "A and B")], "A and B", None),
 q(2, "GATE CSE 1996, Q1.11 · the false statement", "Which is false? A) 100 n log n = O(n log n / 100)  B) sqrt(log n) = O(log log n)  C) if 0 < x < y then n^x = O(n^y)  D) 2^n is not O(n^k)", "The false claim.",
   [("A: constants do not matter, so 100 n log n and n log n / 100 are in the same class. True.", "A true"), ("B: log log n is much smaller than sqrt(log n). Put m = log n: sqrt(m) against log m. A square root beats a logarithm. So sqrt(log n) is not O(log log n). False.", "B false"), ("C: a smaller power is O of a larger power. True. D: exponentials beat every fixed power. True.", "C, D true")], "B", "The same test works for C: n^x / n^y = n^(x-y) tends to 0."),
 q(3, "GATE CSE 1999, Q2.21 · match the recurrences with their solutions", "With T1 = O(1), match M) T_n = T_(n-1) + n, N) T_n = T_(n/2) + n, O) T_n = T_(n/2) + n log n, P) T_n = T_(n-1) + log n to U) O(n), V) O(n log n), W) O(n^2), X) O(log^2 n).", "The four solutions.",
   [("M: add n, n - 1, ..., 1: about n^2 / 2, so O(n^2). That is W.", "M - W"), ("N: n + n/2 + n/4 + ... = 2n, so O(n). That is U.", "N - U"), ("O: n log n + (n/2) log (n/2) + ... is below 2 n log n, so O(n log n). That is V.", "O - V"), ("P: add log n, log (n - 1), ... = log (n!), which is Theta(n log n). That is V as well, not X (X would be T_(n/2) + log n).", "P - V")], "M-W, N-U, O-V, P-V. None of the four printed options says this; the Volume marks no valid option.", None),
 q(4, "GATE CSE 2000, Q2.17 · three fast functions", "f(n) = 3 n^(sqrt n), g(n) = 2^(sqrt n log2 n), h(n) = n!. Which is true? A) h is O(f)  B) h is O(g)  C) g is not O(f)  D) f is O(g)", "The relation among them.",
   [("Simplify g: 2^(sqrt n log2 n) = (2^(log2 n))^(sqrt n) = n^(sqrt n). So f = 3 g: they differ only by the constant 3.", "f = 3 g"), ("So f is O(g) and g is O(f). D is true and C is false.", "D"), ("h = n! is about (n/e)^n, which beats n^(sqrt n) by far. So A and B are false.", "h is bigger")], "D", None),
 q(5, "GATE CSE 2001, Q1.16 · n squared log n against n log^10 n", "f(n) = n^2 log n and g(n) = n (log n)^10. Which is correct? A) f = O(g) and g is not O(f)  B) g = O(f) and f is not O(g)  C) neither  D) both", "The relation.",
   [("Divide: g / f = (log n)^9 / n. A power of n beats any power of log n, so this tends to 0.", "g / f -> 0"), ("So g grows more slowly: g = O(f), and f is not O(g).", "B")], "B", "The Volume's answer key has no entry here; the working above settles it."),
 q(6, "GATE CSE 2003, Q20 · three claims", "I) (n + k)^m = Theta(n^m) with constants k and m. II) 2^(n+1) = O(2^n). III) 2^(2n+1) = O(2^n). Which are correct?", "The true claims.",
   [("I: for large n, n + k is about n, so (n + k)^m is about n^m. True.", "I true"), ("II: 2^(n+1) = 2 x 2^n, a constant multiple. True.", "II true"), ("III: 2^(2n+1) = 2 x 4^n, and 4^n / 2^n = 2^n grows without limit. False.", "III false")], "I and II", None),
 q(7, "GATE CSE 2004, Q29 · the sorting lower bound", "The tightest lower bound on the number of comparisons, in the worst case, for comparison-based sorting is of the order of A) n  B) n^2  C) n log n  D) n log^2 n", "The order.",
   [("A comparison sort is a decision tree with n! leaves. A binary tree with n! leaves has height at least log2 (n!), which is Theta(n log n).", "log2 (n!) = Theta(n log n)")], "C", None),
 q(8, "GATE CSE 2005, Q37 · the false bound on a recurrence", "T(n) = 2T(n/2) + n with T(0) = T(1) = 1. Which is false? A) T = O(n^2)  B) T = Theta(n log n)  C) T = Omega(n^2)  D) T = O(n log n)", "The false claim.",
   [("The solution is Theta(n log n) (see the recursion tree above).", "Theta(n log n)"), ("O(n^2) and O(n log n) are true upper bounds. Omega(n^2) is not: n log n is below n^2.", "C is false")], "C", None),
 q(9, "GATE CSE 2008, Q39 · 2^n, n! and n^(log n)", "f(n) = 2^n, g(n) = n!, h(n) = n^(log n). Which is true? A) f = O(g), g = O(h)  B) f = Omega(g), g = O(h)  C) g = O(f), h = O(f)  D) h = O(f), g = Omega(f)", "The ordering.",
   [("Take logarithms. log f = n log 2, log g = n log n - n, log h = (log n)^2.", "n, n log n, (log n)^2"), ("(log n)^2 < n < n log n, so h < f < g in growth.", "h < f < g")], "D", "A script comparing the logarithms at n of about 10^130 and 10^260 agreed."),
 q(10, "GATE CSE 2011, Q37 · the increasing order of four functions", "f1 = 2^n, f2 = n^(3/2), f3 = n log2 n, f4 = n^(log2 n). Which option lists them in increasing order? A) f3, f2, f4, f1  B) f3, f2, f1, f4  C) f2, f3, f1, f4  D) f2, f3, f4, f1", "The order.",
   [("n log n is below n^(3/2) because log n is below sqrt n.", "f3 < f2"), ("n^(log n) = 2^((log n)^2) grows faster than any polynomial but slower than 2^n (since (log n)^2 < n).", "f2 < f4 < f1")], "A (f3, f2, f4, f1)", None),
 q(11, "GATE CSE 2012, Q18 · worst case and average case", "W(n) and A(n) are the worst-case and average-case times of an algorithm on inputs of size n. Which is always true? A) A = Omega(W)  B) A = Theta(W)  C) A = O(W)  D) A = o(W)", "The safe relation.",
   [("The average over inputs of a size can never exceed the worst input of that size, so A(n) <= W(n). That is A = O(W).", "A <= W"), ("A and W may be equal (Theta) but need not be, so B and A are not always true. o(W) is too strong: it fails when A = W.", "only C")], "C", None),
 q(12, "GATE CSE 2015 Set 3, Q4 · replacing the answer of a sum", "The sum of i^3 for i = 0 to n equals X. The equality stays correct if X is replaced by I) Theta(n^4)  II) Theta(n^5)  III) O(n^5)  IV) Omega(n^3).", "Which replacements are valid?",
   [("The sum is (n (n + 1) / 2)^2, which is Theta(n^4).", "Theta(n^4)"), ("I is true. II is false (the sum is not of order n^5). III is true (n^4 is below n^5). IV is true (n^4 is above n^3).", "I, III, IV")], "I or III or IV but not II", None),
 q(13, "GATE CSE 2015 Set 3, Q42 · a function that oscillates", "f(n) = n and g(n) = n^(1 + sin n). Which is correct? I) f = O(g)  II) f = Omega(g)", "The relations.",
   [("sin n moves between -1 and 1 forever, so g(n) moves between about n^0 = 1 and n^2.", "g swings from 1 to n^2"), ("When sin n is near 1, g is about n^2 and f is not Omega(g). When sin n is near -1, g is about 1 and f is not O(g). Neither holds.", "neither I nor II")], "Neither I nor II", None),
 q(14, "GATE CSE 2017 Set 1, Q4 · order of 10, sqrt n, n, log2 n and 100/n", "Arrange 10, sqrt n, n, log2 n, 100/n in increasing order of asymptotic growth.", "The order.",
   [("100/n shrinks to 0, so it is the smallest. 10 is a constant. log n grows, but slower than sqrt n, which is slower than n.", "100/n < 10 < log n < sqrt n < n")], "100/n, 10, log2 n, sqrt n, n (option B)", "The Volume's key line for this question was not read cleanly; the order above is certain."),
 q(15, "GATE CSE 2021 Set 1, Q3 · 10^n, n^(log n) and n^(sqrt n)", "f1 = 10^n, f2 = n^(log n), f3 = n^(sqrt n). Which is the increasing order? A) f3, f2, f1  B) f2, f1, f3  C) f1, f2, f3  D) f2, f3, f1", "The order.",
   [("Take logarithms: log f1 = n log 10, log f2 = (log n)^2, log f3 = sqrt n log n.", "n, (log n)^2, sqrt n log n"), ("(log n)^2 < sqrt n log n < n for large n, so f2 < f3 < f1.", "f2, f3, f1")], "D", "Checked with logarithms at n of about 10^130 and 10^260."),
 q(16, "GATE CSE 2022, Q1 · the true statement for all functions", "Which is TRUE for all positive functions f(n)? A) f(n^2) = Theta((f(n))^2) when f is a polynomial  B) f(n^2) = o((f(n))^2)  C) f(n^2) = O((f(n))^2) when f is exponential  D) f(n^2) = Omega((f(n))^2)", "The statement that always holds.",
   [("If f(n) = n^k, then f(n^2) = n^(2k) = (n^k)^2 = (f(n))^2 exactly. So A is true for polynomials.", "A"), ("B, C and D need only one counterexample each: for f(n) = 2^n, f(n^2) = 2^(n^2) is far bigger than (2^n)^2 = 2^(2n), so B and C fail; for f(n) = log n, f(n^2) = 2 log n is much smaller than (log n)^2, so D fails.", "the rest fail")], "A", None),
 q(17, "GATE CSE 2023, Q19 · f = n and g = n^2", "Which of these are true? A) f in O(g)  B) f in Omega(g)  C) f in o(g)  D) f in Theta(g)", "The true relations.",
   [("n grows slower than n^2. So n is O(n^2) and, strictly, o(n^2). It is not Omega or Theta of n^2.", "A and C")], "A and C", None),
 q(18, "GATE CSE 2023, Q44 · two pseudocode functions", "Function_1: while n > 1: for i = 1 to n: x = x + 1; then n = floor (n/2). Function_2: for i = 1 to 100 n: x = x + 1. f1(n) and f2(n) count the executions of x = x + 1. Which are true? A) f1 in Theta(f2)  B) f1 in o(f2)  C) f1 in omega(f2)  D) f1 in O(n)", "The relation of the counts.",
   [("Function_1 runs the inner loop n times, then n/2, then n/4, and so on: n + n/2 + n/4 + ... < 2n. So f1 = Theta(n).", "f1 = Theta(n)"), ("Function_2 runs exactly 100 n times: f2 = Theta(n).", "f2 = Theta(n)"), ("So f1 in Theta(f2) (A) and f1 in O(n) (D); o and omega need a strict gap, which is not there.", "A and D")], "A and D", "A script counted f1 = 2n - 1 style sums for n = 2^10, 2^16, 2^20."),
 q(19, "GATE IT 2004, Q55 · the false statement among four", "f = O(g), g is not O(f), g = O(h) and h = O(g). Which is false? A) f + g = O(h + h)  B) f = O(h)  C) h is not O(f)  D) f h is not O(g h)", "The false one.",
   [("g and h are in the same class (each is O of the other), and f is strictly smaller than g. So f is below h too.", "f < g = h"), ("A is true, B is true, C is true (h is bigger than f). D claims f h is not O(g h), but f = O(g) gives f h = O(g h): false.", "D false")], "D", None),
 q(20, "GATE IT 2008, Q10 · five functions in order", "Arrange in increasing order: a) n^(1/3), b) e^n, c) n^(7/4), d) n log^9 n, e) 1.0000001^n.", "The order.",
   [("Polynomials first: n^(1/3), then n log^9 n (almost n), then n^(7/4). The last step uses that n^(3/4) beats (log n)^9 for large n, although only beyond n of about 2^80.", "a, d, c"), ("Exponentials after every polynomial, and a smaller base is slower: 1.0000001^n before e^n.", "e, b")], "a, d, c, e, b (option A)", "Checked with logarithms at n of about 10^130 and 10^260. Both crossovers (log^9 n against n^(3/4), and 1.0000001^n against a polynomial) happen only at very large n, but the order is an order of limits."),
]
r = patch("content/study/CS/algo-v2-a1.ts", items, "More GATE questions: the growth notation", "The twenty Volume 2 questions on asymptotic notation. For each, take logarithms or divide the two functions and ask whether the ratio tends to 0, to a constant, or to infinity.", "Chapter summary")
print(r)
