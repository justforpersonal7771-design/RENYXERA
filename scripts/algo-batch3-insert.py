"""Inserts Algorithms chapter 1 exercise batch 3 (Volume 2: Identify Function, 40 questions) into algo-v2-a1.ts. Every program is re-run in Python below. Idempotent."""
import itertools, math, sys
sys.path.insert(0, "scripts")
sys.stdout.reconfigure(encoding="utf-8")
sys.setrecursionlimit(5000)
from _exlib import ex, patch

# ---------- re-run every program ----------
def what(s): return s if len(s) <= 1 else what(s[1:]) + s[0]
assert what("HTGATE") == "ETAGTH"                                              # 1989-8a
def fx(x, n):
    t, y, m = 1.0, 0.0, 1
    while True:
        t *= (-x / m); y += t
        keep = m < n; m += 1
        if not keep: break
    return y
assert abs(fx(0.5, 20) - (math.exp(-0.5) - 1)) < 1e-12 and abs(fx(1.0, 3) - (-1 + 1 / 2 - 1 / 6)) < 1e-12   # 1990-11b: sum of (-x)^m/m!, m = 1..n
def X(M):
    i = 0
    while i * i < M: i += 1
    return i
assert all(X(N) == math.isqrt(N - 1) + 1 for N in range(1, 200))               # 1991-3-viii: ceil sqrt
a, b = 7, 3; a = a + b; b = a - b; a = a - b; assert (a, b) == (3, 7)          # 1993-7.4
def power(x, n):                                                                # 1994-6
    v = 1
    if n > 0:
        if n % 2 == 1: v = v * x
        v = v * power(x * x, n // 2)
    return v
assert all(power(x, n) == x**n for x in range(1, 6) for n in range(0, 12))
def get(A, B):
    if B == 0: return 1
    if A < B: return 0
    return get(A - 1, B) + get(A - 1, B - 1)
assert get(3, 2) == 3 == math.comb(3, 2) and all(get(a, b) == math.comb(a, b) for a in range(1, 9) for b in range(0, 9))   # 1995-4
x, y = 12, 18
while x != y:
    if x > y: x -= y
    else: y -= x
assert x == 6                                                                   # 1995-2.3 and 2004-41
def fun91(x): return x - 10 if x > 100 else fun91(fun91(x + 11))
assert fun91(95) == 91 and all(fun91(v) == 91 for v in range(0, 101))           # 1998-2.12
def Trial(a, b, c):
    if a >= b and c < b: return b
    if a >= b: return Trial(a, c, b)
    return Trial(b, a, c)
assert all(Trial(*p) == sorted(p)[1] for p in itertools.permutations([1, 2, 3])) and Trial(5, 5, 1) == 5   # 1999-2.24: the middle
def rot(s, k):
    s = list(s); s[:k] = s[:k][::-1]; s[k:] = s[k:][::-1]; return "".join(s[::-1])
assert rot("abcdef", 2) == "cdefab"                                             # 2000-2.15: left rotation by k
def f2003(x, y):
    s = p = 1.0
    for i in range(1, y):
        p *= x / i; s += p
    return s
assert abs(f2003(1.5, 40) - math.exp(1.5)) < 1e-12                              # 2003-1
def sieve_like(n):
    A = [0] * (n + 1)
    two = 2 * int(math.log2(n))
    for k in range(2, two + 1):
        for j in range(k + 1, n + 1): A[j] = 1 if (A[j] or (j % k)) else 0
    return [j for j in range(3, n + 1) if not A[j]]
assert all(sieve_like(n) == [] for n in range(3, 200))                          # 2003-88: nothing is printed
def gcd_sub(m, n):
    while m != n:
        if m > n: m -= n
        else: n -= m
    return n
assert gcd_sub(12, 18) == 6
def babylon(m, eps=1e-12):
    x, y = m, 1.0
    while x - y > eps: x = (x + y) / 2; y = m / x
    return x
assert abs(babylon(10.0) - math.sqrt(10)) < 1e-6                                # 2004-42
def foo2005(n, s, out):
    if n == 0: return
    k, j = n % 10, n // 10
    s += k; foo2005(j, s, out); out.append(k)
o = []; foo2005(2048, 0, o); assert o == [2, 0, 4, 8]                           # 2005-31 (then main prints the unchanged sum 0)
def fun2009(n, fp):
    if n <= 1:
        fp[0] = 1; return 1
    t = fun2009(n - 1, fp); f = t + fp[0]; fp[0] = t; return f
assert fun2009(5, [15]) == 8                                                    # 2009-18
def f2010(a, n):
    if n <= 0: return 0
    return a[0] + f2010(a[1:], n - 1) if a[0] % 2 == 0 else a[0] - f2010(a[1:], n - 1)
assert f2010([12, 7, 13, 4, 11, 6], 6) == 15                                    # 2010-35
def foo2011(n, r): return n % r + foo2011(n // r, r) if n > 0 else 0
assert foo2011(345, 10) == 12 and foo2011(513, 2) == 2                          # 2011-48, 49
def unknown(n):
    k = 0
    for i in range(n // 2, n + 1):
        j = 2
        while j <= n: k += n // 2; j *= 2
    return k
assert unknown(64) == (64 // 2 + 1) * 6 * (64 // 2)                             # 2013-31: (n/2+1) * floor(log n) * n/2, Theta(n^2 log n)
def myx(E):
    Y = sum(E)
    for i in range(len(E)):
        for j in range(i, len(E)):
            Z = sum(E[i:j + 1])
            if Z > Y: Y = Z
    return Y
import random
random.seed(1)
for _ in range(200):
    E = [random.randint(-9, 9) for _ in range(random.randint(1, 8))]
    assert myx(E) == max(sum(E[i:j + 1]) for i in range(len(E)) for j in range(i, len(E)))   # 2014-41: maximum sub-array sum
assert (435).bit_length() == 9                                                 # 2014 set 2-10
M = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]; C = 100
M0 = [r[:] for r in M]
for i in range(3):
    for j in range(3):
        T = M[i][j] + C; M[i][j] = M[j][i]; M[j][i] = T - C
assert M == M0                                                                  # 2014 set 3-10: the matrix itself
def fun1(n):
    q = 0
    for i in range(1, n):
        p = 0; j = n
        while j > 1: p += 1; j //= 2
        k = 1
        while k < p: q += 1; k *= 2
    return q
assert abs(fun1(2**16) / (2**16 * math.log2(math.log2(2**16))) - 1) < 1                # roughly n log log n
def fun2015(n):
    x = 1
    if n == 1: return x
    for k in range(1, n): x = x + fun2015(k) * fun2015(n - k)
    return x
assert [fun2015(i) for i in range(1, 6)] == [1, 2, 5, 15, 51]                   # 2015 set 2-11 (Catalan numbers)
def dosomething(c, a, n):
    z = 1
    for ci in c:
        z = (z * z) % n
        if ci == 1: z = (z * a) % n
    return z
assert dosomething([1, 0, 1, 1], 2, 8) == 0 and dosomething([1, 0, 1, 1], 3, 1000) == pow(3, 0b1011, 1000)   # 2015 set 3-49
x = 0; y = x; x = 1; assert (x, y) == (1, 0)                                   # 2017 set 2-14
def jumble(x, y): x = 2 * x + y; return x
x, y = 2, 5; y = jumble(y, x); x = jumble(y, x); assert x == 26                # 2019-18
def tob(b):
    arr = []
    while b > 0: arr.append(1 if b % 2 else 0); b //= 2
    return arr
def pp(a, b):
    arr = tob(b); tot = 1; ex_ = a
    for i in range(len(arr)):
        if arr[i] == 1: tot *= ex_
        ex_ *= ex_
    return tot
assert pp(3, 4) == 81 and pp(3, 5) == 3**5                                      # 2020-48
total = 1
for _ in range(1, 10): total = 2 * total + 1
assert total == 1023                                                            # 2021 set 1-48
def Some(x, y):
    while True:
        if x == 1 or y == 1: return 1
        if x == y: return x
        if x > y: x -= y
        else: y -= x
assert Some(15, 255) == 15                                                      # 2021 set 2-23
def f2005IT(n, k):
    if n == 0: return 0
    return f2005IT(n // 2, 2 * k) + k if n % 2 else f2005IT(n // 2, 2 * k) - k
assert f2005IT(20, 1) == 9                                                      # IT 2005-57
def binstr(n): return str(n) if n <= 1 else binstr(n // 2) + str(n % 2)
assert binstr(173) == "10101101" == format(173, "b")                            # IT 2008-82
def P1(n): return (P1(n // 2) if n // 2 else "") + str(n % 2)
def P2(n): return str(n) if n <= 1 else str(n % 2) + P2(n // 2)
assert P1(173) == "10101101" and P2(173) == "10110101"                          # IT 2008-83

def q(i, title, given, find, steps, answer, check=None):
    return ex("a1-v%d" % i, title, given, find, steps, answer, check)

items = [
 q(56, "GATE CSE 1989, Q8a · what the string function outputs", "what (s): n = length of s; if n <= 1 then what = s else what = concat (what (substring (s, 2, n)), first character of s). What does it output for \"HTGATE\"?", "The output.",
   [("The function removes the first character, handles the rest, and puts the first character last. So it reverses the string.", "reverse"), ("Reverse HTGATE: E T A G T H.", "ETAGTH")], "ETAGTH", None),
 q(57, "GATE CSE 1990, Q11b · the value of the loop", "t = 1; y = 0; m = 1; do { t = t x (-x / m); y = y + t; } while (m++ < n); print y. What function of x is computed?", "f(x).",
   [("After m passes t = (-x)^m / m!, because each pass multiplies by (-x / m).", "t = (-x)^m / m!"), ("y adds t for m = 1, 2, ..., n.", "a sum of n terms"), ("That is the first terms of the series for e^(-x), without the leading 1.", "y = e^(-x) - 1, approximately")], "f(x) = sum of (-x)^m / m! for m = 1 to n, which is about e^(-x) - 1", "A script compared the sum with e^(-0.5) - 1."),
 q(58, "GATE CSE 1991, Q3-viii · the loop i x i < M", "X (M): i = 0; while i x i < M do i = i + 1; X = i. What does X (N) return for positive N? A) floor sqrt N  B) floor sqrt N + 1  C) ceil sqrt N  D) ceil sqrt N + 1  E) none", "The value.",
   [("The loop stops at the first i with i^2 >= N. That is the smallest integer not less than sqrt N: the ceiling.", "ceil sqrt N"), ("Check N = 10: i stops at 4 (16 >= 10): ceil sqrt 10 = 4. For N = 9 it stops at 3, and floor sqrt 9 + 1 = 4 is wrong.", "C")], "C", None),
 q(59, "GATE CSE 1993, Q7.4 · three assignments", "a = a + b; b = a - b; a = a - b. What does the code do? A) exchanges a and b  B) doubles a and stores in b  C) doubles b and stores in a  D) leaves them unchanged", "The effect.",
   [("Try a = 7, b = 3. a = 10. b = 10 - 3 = 7. a = 10 - 7 = 3. Now a = 3, b = 7.", "swapped")], "A", "This swap works without a temporary variable; it can overflow for large values."),
 q(60, "GATE CSE 1994, Q6 · what (x, n)", "what (x, n): value = 1; if n > 0 then { if n mod 2 = 1 then value = value x x; value = value x what (x x x, n div 2) }; what = value. What function of x and n does it compute?", "The function.",
   [("When n is odd, the code takes one factor of x. Then it squares x and halves n.", "x^n = (x^2)^(n/2) (x if odd)"), ("This is exponentiation by repeated squaring: the exponent is halved each time, so only about log2 n multiplications are used.", "x to the power n")], "what (x, n) = x^n, in O(log n) multiplications", "Checked for x up to 5 and n up to 11."),
 q(61, "GATE CSE 1995, Q1.4 · the nested if", "X = -10; Y = 20; if X > Y then if X < 0 then X = abs (X) else X = 2 x X. The value of X afterwards is A) 10  B) -20  C) -10  D) none", "X.",
   [("The outer condition X > Y is -10 > 20, false. Nothing inside runs (and the else belongs to the inner if).", "X stays -10")], "C", None),
 q(62, "GATE CSE 1995, Q2.3 · the subtraction loop", "while X <> Y do if X > Y then X = X - Y else Y = Y - X; write (X). What does it do? A) LCM  B) divide the larger by the smaller  C) GCD  D) none", "The function.",
   [("The larger number is replaced by the difference. gcd (X, Y) = gcd (X - Y, Y) does not change, and the loop stops when the two are equal, at the GCD.", "Euclid with subtraction")], "C", None),
 q(63, "GATE CSE 1995, Q4 · GET (3, 2) and the transpose", "A) GET (A, B): if B = 0 then 1, else if A < B then 0, else GET (A - 1, B) + GET (A - 1, B - 1). What is GET (3, 2)? B) A procedure that transposes an N x N matrix runs for I = 1 to N - 1, for J = 1 to N, swapping A[I, J] and A[J, I]. Find and fix the error.", "The value and the error.",
   [("A) This is the binomial coefficient C (A, B): GET (3, 2) = GET (2, 2) + GET (2, 1) = 1 + 2 = 3.", "3"), ("B) With J running from 1 to N, each pair (I, J) with I != J is swapped twice (once as (I, J) and once as (J, I)), and the diagonal swaps with itself. The matrix returns to its original form.", "every pair swapped twice"), ("Fix: let J run from I + 1 to N, so that each pair above the diagonal is swapped exactly once.", "for J = I + 1 to N")], "A) 3.  B) The inner loop should start at J = I + 1.", "A script checked GET against binomial coefficients."),
 q(64, "GATE CSE 1998, Q2.12 · the 91 function", "fun (x): if x > 100 then x - 10 else fun (fun (x + 11)). What does fun (95) return? A) 89  B) 90  C) 91  D) 92", "The value.",
   [("fun (95) = fun (fun (106)). fun (106) = 96. So fun (96) = fun (fun (107)) = fun (97), and so on: fun (95) = fun (96) = ... = fun (100) = fun (fun (111)) = fun (101) = 91.", "91")], "C", "This is the McCarthy 91 function: it returns 91 for every x <= 101. A script confirmed it for x from 0 to 100."),
 q(65, "GATE CSE 1999, Q2.24 · the function Trial", "int Trial (int a, int b, int c) { if ((a >= b) && (c < b)) return b; else if (a >= b) return Trial (a, c, b); else return Trial (b, a, c); } Trial finds A) the maximum  B) the minimum  C) the middle number  D) none of these", "What it finds.",
   [("Try (3, 2, 1): a >= b and c < b, so it returns b = 2. Try (1, 2, 3): a < b, so Trial (2, 1, 3): a >= b but c >= b, so Trial (2, 3, 1): a < b, so Trial (3, 2, 1): returns 2.", "2 each time")], "C (the middle number)", "A script tried all six orderings of 1, 2, 3."),
 q(66, "GATE CSE 2000, Q2.15 · three reversals", "reverse (s, 1, k); reverse (s, k + 1, n); reverse (s, 1, n). What does the sequence do? A) rotates s left by k  B) leaves s unchanged  C) reverses all of s  D) none", "The effect.",
   [("Take s = abcdef and k = 2. Reverse the first 2: bacdef. Reverse the last 4: bafedc. Reverse all: cdefab.", "cdefab"), ("The first two letters moved to the end: a left rotation by k.", "A")], "A", None),
 q(67, "GATE CSE 2003, Q1 · the series in a loop", "float f (float x, int y) { float p, s; int i; for (s = 1, p = 1, i = 1; i < y; i++) { p = p x x / i; s = s + p; } return s; } For large y the value approximates A) x^y  B) e^x  C) ln (1 + x)  D) x^x", "What it approximates.",
   [("After pass i, p = x^i / i!. The sum is 1 + x + x^2 / 2! + ... + x^(y-1) / (y-1)!.", "the series of e^x")], "B", None),
 q(68, "GATE CSE 2003, Q88 · the prime-sieve look-alike", "For k = 3 to n: A[k] = 0. For k = 2 to TwoLog_n (= 2 floor (log2 n)): for j = k + 1 to n: A[j] = A[j] || (j % k). For j = 3 to n: if (!A[j]) print j. The set printed is A) {m <= n, exists i, m = i!}  B) {m <= n, exists i, m = i^2}  C) the primes up to n  D) { }", "The set.",
   [("In C, j % k is nonzero when k does NOT divide j. So A[j] becomes 1 as soon as one k fails to divide j. (A real sieve would test j % k == 0.)", "the test is inverted"), ("A number j is printed only if every k from 2 up to min (TwoLog_n, j - 1) divides it. For j = 3 the test k = 2 already fails. A larger j would have to be a multiple of 2, 3, 4, ... all at once, and that least common multiple grows far faster than j, so no j up to n qualifies.", "no j survives"), ("Nothing is printed.", "{ }")], "D", "A script ran the fragment for n = 3 to 199: always empty."),
 q(69, "GATE CSE 2004, Q41 · the subtraction loop with m and n", "m = x; n = y; while (m != n) { if (m > n) m = m - n; else n = n - m; } print n. The program computes A) x + y  B) x mod y  C) the GCD of x and y  D) the LCM", "The result.",
   [("Same as 1995 Q2.3: repeated subtraction until equal, which leaves the GCD.", "gcd")], "C", None),
 q(70, "GATE CSE 2004, Q42 · the averaging loop", "x = m; y = 1; while (x - y > e) { x = (x + y) / 2; y = m / x; } print (x). With m > 1 and e > 0, what does it approximate? A) log m  B) m^2  C) m^(1/2)  D) m^(1/3)", "The value.",
   [("x and y are always a number and m divided by that number. Their product stays m. When they get close, x x y = m with x = y gives x = sqrt m.", "x = sqrt m"), ("This is the Babylonian (Newton) method for square roots.", "C")], "C", None),
 q(71, "GATE CSE 2005, Q31 · printing the digits of 2048", "foo (n, sum): k = n % 10; j = n / 10; if n == 0 return; sum = sum + k; foo (j, sum); printf (\"%d,\", k). main: a = 2048, sum = 0; foo (a, sum); printf (\"%d\", sum). What is printed? A) 8,4,0,2,14  B) 8,4,0,2,0  C) 2,0,4,8,14  D) 2,0,4,8,0", "The output.",
   [("The recursion goes all the way down before printing, so the digits print on the way back: the last call prints first. The deepest call is foo (2, ...), which prints 2, then 0, 4, 8.", "2, 0, 4, 8"), ("sum is passed by value, so main's sum is never changed: it prints 0.", "0")], "D (2,0,4,8,0)", None),
 q(72, "GATE CSE 2006, Q50 · bit-array set operation", "Sets are bit arrays. z[i] = (x[i] AND NOT y[i]) OR (NOT x[i] AND y[i]) for all i. Which set Z results? A) X union Y  B) X intersect Y  C) (X - Y) intersect (Y - X)  D) (X - Y) union (Y - X)", "The set.",
   [("The expression is exclusive or. z[i] = 1 when i is in X but not in Y, or in Y but not in X.", "XOR"), ("That is the symmetric difference, (X - Y) union (Y - X).", "D")], "D", None),
 q(73, "GATE CSE 2006, Q53 · the merge loop", "a[n] and b[m] are sorted; c[n + m]. i = j = k = 0; while (i < n && j < m): if a[i] < b[j] then c[k++] = a[i++] else c[k++] = b[j++]. Which hold after the loop? (i) j < m, k = n + j - 1 and a[n-1] < b[j] if i = n. (ii) i < n, k = m + i - 1 and b[m-1] <= a[i] if j = m.", "Which conditions are true.",
   [("Every pass copies one element and moves one of i, j, so k = i + j at all times.", "k = i + j"), ("If the loop ends with i = n, then k = n + j, not n + j - 1. If it ends with j = m, then k = m + i, not m + i - 1. Both statements have an off-by-one error.", "(i) and (ii) both false")], "D (neither)", None),
 q(74, "GATE CSE 2009, Q18 · the pointer that remembers", "fun (n, f_p): if n <= 1 then *f_p = 1, return 1; t = fun (n - 1, f_p); f = t + *f_p; *f_p = t; return f. main: x = 15; print fun (5, &x). The value printed is A) 6  B) 8  C) 14  D) 15", "The value.",
   [("fun (1) sets *f_p = 1 and returns 1. For n = 2: t = 1, f = 1 + 1 = 2, *f_p = 1, return 2.", "fun (2) = 2"), ("n = 3: t = 2, f = 2 + *f_p = 2 + 1 = 3, *f_p = 2, return 3.", "fun (3) = 3"), ("n = 4: t = 3, f = 3 + 2 = 5, *f_p = 3. n = 5: t = 5, f = 5 + 3 = 8.", "fun (5) = 8")], "B (8)", "These are Fibonacci numbers: the pointer holds the value before the last. A script ran it."),
 q(75, "GATE CSE 2010, Q35 · alternate signs by parity", "f (a, n): if n <= 0 return 0; else if *a % 2 == 0 return *a + f (a + 1, n - 1); else return *a - f (a + 1, n - 1). main: a = {12, 7, 13, 4, 11, 6}; print f (a, 6). A) -9  B) 5  C) 15  D) 19", "The output.",
   [("Work from the end: the tail values are f (6) = 6 (even, plus nothing).", "6"), ("11 is odd: 11 - 6 = 5. 4 is even: 4 + 5 = 9. 13 is odd: 13 - 9 = 4. 7 is odd: 7 - 4 = 3. 12 is even: 12 + 3 = 15.", "15")], "C (15)", "A script ran the function and printed 15."),
 q(76, "GATE CSE 2011, Q48 and Q49 · foo (n, r)", "foo (n, r): if n > 0 return (n % r) + foo (n / r, r) else return 0. What does foo (345, 10) return? And foo (513, 2)?", "Both values.",
   [("foo (n, r) adds the digits of n in base r.", "digit sum in base r"), ("345 in base 10: 3 + 4 + 5 = 12.", "12"), ("513 = 1000000001 in base 2: two ones.", "2")], "foo (345, 10) = 12 (option B). foo (513, 2) = 2 (option D).", None),
 q(77, "GATE CSE 2013, Q31 · the return value of unknown (n)", "for (i = n/2; i <= n; i++) for (j = 2; j <= n; j = j x 2) k = k + n/2; return k. The value returned is A) Theta (n^2)  B) Theta (n^2 log n)  C) Theta (n^3)  D) Theta (n^3 log n)", "The order of the result.",
   [("The outer loop runs about n/2 + 1 times.", "about n/2"), ("The inner loop doubles j: floor (log2 n) times.", "log2 n"), ("Each pass adds n/2. Total = (n/2 + 1) x log2 n x n/2 = Theta (n^2 log n).", "Theta (n^2 log n)")], "B", "For n = 64 the exact count (33 x 6 x 32) matched the script."),
 q(78, "GATE CSE 2014 Set 1, Q41 · MyX", "Y = the sum of E. Then for every pair i <= j, Z = the sum of E[i..j]; if Z > Y then Y = Z. return Y. The value returned is the A) maximum possible sum of elements in any sub-array  B) maximum element in any sub-array  C) sum of the maximum elements in all sub-arrays  D) sum of all elements", "What Y is.",
   [("Y starts as the sum of the whole array, which is itself the sum of a sub-array. Every other sub-array sum is compared and the largest kept.", "maximum sub-array sum")], "A", "A script compared it with a brute-force maximum on 200 random arrays."),
 q(79, "GATE CSE 2014 Set 2, Q10 · counting shifts", "func (num): count = 0; while (num) { count++; num >>= 1; } return count. func (435) is", "The value.",
   [("Each shift removes one bit. The loop runs until the number is 0, so it counts the bits of the number.", "bit length"), ("435 = 110110011 in binary: 9 bits (256 + 128 + 32 + 16 + 2 + 1).", "9")], "9", None),
 q(80, "GATE CSE 2014 Set 3, Q10 · the transpose with an offset", "C = 100. For i = 1 to n: for j = 1 to n: Temp = A[i][j] + C; A[i][j] = A[j][i]; A[j][i] = Temp - C. Then print A. The output is A) A itself  B) the transpose  C) +100 above and -100 below the diagonal  D) none", "The output.",
   [("For i = j: Temp = A + C; A[i][i] = A[i][i]; A[i][i] = Temp - C = original value. Unchanged.", "diagonal same"), ("For i != j the pair is visited twice, once as (i, j) and once as (j, i). Each visit swaps the two values (the +C and -C cancel), so after two swaps they are back.", "swapped twice = original")], "A", "A script ran it on a 3 x 3 matrix."),
 q(81, "GATE CSE 2015 Set 1, Q31 · what fun1 returns", "for (i = 1; i < n; i++) { p = 0; for (j = n; j > 1; j = j/2) ++p; for (k = 1; k < p; k = k x 2) ++q; } return q. The value is about A) n^3  B) n (log n)^2  C) n log n  D) n log (log n)", "The order.",
   [("The first inner loop runs log2 n times, so p = log2 n.", "p = log n"), ("The second runs while k < p, doubling: log2 p times.", "log p"), ("The outer loop runs n - 1 times, so q = n log2 (log2 n).", "n log log n")], "D", None),
 q(82, "GATE CSE 2015 Set 2, Q11 · the recursive fun (5)", "fun (n): x = 1; if n == 1 return x; for (k = 1; k < n; ++k) x = x + fun (k) x fun (n - k); return x. What does fun (5) return?", "The value.",
   [("fun (1) = 1. fun (2) = 1 + fun (1) fun (1) = 2.", "1, 2"), ("fun (3) = 1 + fun (1) fun (2) + fun (2) fun (1) = 1 + 2 + 2 = 5. fun (4) = 1 + 1 x 5 + 2 x 2 + 5 x 1 + ... = 15.", "5, 15"), ("fun (5) = 1 + fun (1) fun (4) + fun (2) fun (3) + fun (3) fun (2) + fun (4) fun (1) = 1 + 15 + 10 + 10 + 15 = 51.", "51")], "51", "The sequence 1, 2, 5, 15, 51 is the number of series-parallel compositions; a script computed it."),
 q(83, "GATE CSE 2015 Set 3, Q49 · modular exponentiation", "DOSOMETHING (c, a, n): z = 1; for i = 0 to k - 1: z = z^2 mod n; if c[i] = 1 then z = (z x a) mod n; return z. For k = 4, c = <1, 0, 1, 1>, a = 2, n = 8, the output is", "The output.",
   [("This is square-and-multiply: it builds a^c (c read as a binary number, most significant bit first) modulo n.", "a^1011 (binary) mod n"), ("Trace: z = 1. i = 0: z = 1, c = 1 so z = 2. i = 1: z = 4, c = 0. i = 2: z = 16 mod 8 = 0, c = 1: z = 0. i = 3: z = 0, so z = 0.", "0")], "0", "2^11 = 2048, and 2048 mod 8 = 0."),
 q(84, "GATE CSE 2017 Set 2, Q14 · printxy", "void printxy (int x, int y) { int *ptr; x = 0; ptr = &x; y = *ptr; *ptr = 1; printf (\"%d, %d\", x, y); } The output of printxy (1, 1) is A) 0,0  B) 0,1  C) 1,0  D) 1,1", "The output.",
   [("x = 0. ptr points at x. y = *ptr copies 0 into y. *ptr = 1 changes x to 1 but y stays 0.", "x = 1, y = 0")], "C (1,0)", None),
 q(85, "GATE CSE 2019, Q18 · jumble", "int jumble (int x, int y) { x = 2 x x + y; return x; } main: x = 2, y = 5; y = jumble (y, x); x = jumble (y, x); print x.", "The value.",
   [("First call: jumble (5, 2) = 2 x 5 + 2 = 12, so y = 12. (x is passed by value and does not change.)", "y = 12"), ("Second call: jumble (12, 2) = 2 x 12 + 2 = 26, so x = 26.", "26")], "26", None),
 q(86, "GATE CSE 2019, Q26 · convert (n) for positive n", "void convert (int n) { if (n < 0) printf (\"%d\", n); else { convert (n/2); printf (\"%d\", n % 2); } } What happens with a positive n? A) prints the binary of n and ends  B) prints it in reverse order and ends  C) prints the binary but does not end  D) prints nothing and does not end", "The behaviour.",
   [("The test is n < 0, not n <= 0 or n == 0. The values go n, n/2, ..., 1, 0, 0, 0, ... and never become negative.", "n reaches 0 and stays 0"), ("convert (0) calls convert (0) forever, before any printf runs. So nothing is ever printed (until the stack overflows).", "no output, no end")], "D", None),
 q(87, "GATE CSE 2020, Q48 · pp (3, 4)", "tob (b, arr) stores the bits of b, least significant first, and returns the count. pp (a, b): tot = 1, ex = a, len = tob (b, arr); for i = 0 to len - 1: if arr[i] == 1 then tot = tot x ex; ex = ex x ex. return tot. The value of pp (3, 4) is", "The value.",
   [("4 is 100 in binary, so arr = [0, 0, 1] and len = 3.", "bits 0, 0, 1"), ("i = 0: arr = 0, ex becomes 9. i = 1: arr = 0, ex becomes 81. i = 2: arr = 1, tot = 1 x 81 = 81.", "81")], "81", "pp (a, b) computes a^b by squaring: 3^4 = 81."),
 q(88, "GATE CSE 2021 Set 1, Q48 · Horner's rule", "int total = Y[0]; for (loopIndex = 1; loopIndex <= n - 1; loopIndex++) total = x x total + Y[loopIndex]; return total. Z is an array of 10 ones. What does SimpleFunction (Z, 10, 2) return?", "The value.",
   [("This is Horner's rule for the polynomial Y[0] x^(n-1) + Y[1] x^(n-2) + ... + Y[n-1].", "Horner"), ("With all coefficients 1 and x = 2: 2^9 + 2^8 + ... + 1 = 2^10 - 1 = 1023.", "1023")], "1023", "A script repeated the loop: total = 2 total + 1 nine times starting from 1."),
 q(89, "GATE CSE 2021 Set 2, Q23 · SomeFunction (15, 255)", "SomeFunction (x, y): if x == 1 or y == 1 return 1; if x == y return x; if x > y return SomeFunction (x - y, y); if y > x return SomeFunction (x, y - x). SomeFunction (15, 255) is", "The value.",
   [("This is the subtraction form of Euclid's algorithm, so it returns gcd (x, y) unless a 1 appears first (and then gcd is 1 as well).", "the GCD"), ("255 = 17 x 15, so gcd (15, 255) = 15. The algorithm subtracts 15 repeatedly and ends at (15, 15).", "15")], "15", None),
 q(90, "GATE IT 2005, Q53 · the anagram test", "int anagram (char *a, char *b): count[128] = 0; j = 0; while (a[j] && b[j]) { A; B; } for j = 0 to 127: if (count[j]) return 0; return 1. Choose A and B. A) count[a[j]]++ and count[b[j]]-- B) count[a[j]]++ and count[b[j]]++ C) count[a[j++]]++ and count[b[j]]-- D) count[a[j]]++ and count[b[j++]]--", "The statements.",
   [("The test counts +1 for each letter of a and -1 for each letter of b, so equal multisets leave all counts at 0. That rules out B.", "+1 and -1"), ("j must advance once per pass. In A it never advances (an infinite loop). In C the increment comes after the first statement, so b[j] is read at the wrong index. In D both statements use the old j and j then moves on.", "D")], "D", None),
 q(91, "GATE IT 2005, Q57 · f (20, 1)", "int f (int n, int k): if (n == 0) return 0; else if (n % 2) return f (n/2, 2k) + k; else return f (n/2, 2k) - k. What does main print for f (20, 1)? A) 5  B) 8  C) 9  D) 20", "The value.",
   [("20 is even: f (20, 1) = f (10, 2) - 1. 10 is even: f (10, 2) = f (5, 4) - 2. 5 is odd: f (5, 4) = f (2, 8) + 4. 2 is even: f (2, 8) = f (1, 16) - 8. 1 is odd: f (1, 16) = f (0, 32) + 16 = 16.", "unwind from the bottom"), ("f (2, 8) = 16 - 8 = 8. f (5, 4) = 8 + 4 = 12. f (10, 2) = 12 - 2 = 10. f (20, 1) = 10 - 1 = 9.", "9")], "C (9)", None),
 q(92, "GATE IT 2006, Q52 · the binomial recurrence", "int func (int m, int n): if (E) return 1; else return func (m - 1, n) + func (m - 1, n - 1). It computes C (m, n) for m >= 1, n >= 0, m > n. Which E is right? A) (n == 0) || (m == 1)  B) (n == 0) && (m == 1)  C) (n == 0) || (m == n)  D) (n == 0) && (m == n)", "The base case.",
   [("Pascal's rule C (m, n) = C (m - 1, n) + C (m - 1, n - 1). The base cases are C (m, 0) = 1 and C (m, m) = 1.", "n = 0 or m = n"), ("They are alternatives, so they are joined by OR.", "C")], "C", None),
 q(93, "GATE IT 2008, Q82 · what f (173) prints", "f (n): if (n <= 1) printf (\"%d\", n); else { f (n/2); printf (\"%d\", n % 2); } What does f (173) print?", "The output.",
   [("The recursive call comes before the print, so the remainders print from the most significant end: the binary form of n.", "binary of 173"), ("173 = 128 + 32 + 8 + 4 + 1 = 10101101.", "10101101")], "10101101 (option D)", None),
 q(94, "GATE IT 2008, Q83 · two other versions", "Which implementation prints the same output for f (173)? P1: void f (int n) { if (n/2) { f (n/2); } printf (\"%d\", n % 2); }  P2: void f (int n) { if (n <= 1) { printf (\"%d\", n); } else { printf (\"%d\", n % 2); f (n/2); } }", "Which match.",
   [("P1 recurses first and prints after, like the original, and stops when n/2 is 0 (n = 1), where it prints 1 % 2 = 1. Output 10101101: the same.", "P1 same"), ("P2 prints the remainder before recursing, so it prints the bits from the least significant end: 10110101. Different.", "P2 reversed")], "P1 only (option C)", "A script generated both strings."),
]
r = patch("content/study/CS/algo-v2-a1.ts", items, "More GATE questions: what does this function compute?", "The Volume 2 'identify the function' questions. The method is the same each time: trace a small case by hand, spot the pattern (a sum, a power, a gcd, a binary string), and then confirm it on a second case.", "Chapter summary")
print(r)
