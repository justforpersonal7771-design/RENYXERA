"""Inserts Algorithms chapter 1 exercise batch 4 (Volume 2: Time Complexity, 28 questions) into algo-v2-a1.ts. Numbers are re-computed below. Idempotent."""
import math, sys
sys.path.insert(0, "scripts")
sys.stdout.reconfigure(encoding="utf-8")
from _exlib import ex, patch

# ---------- computed checks ----------
def j2006(n):
    i, j = n, 0
    while i > 0:
        i //= 2; j += i
    return j
assert all(j2006(n) in (n - 1, n - 2) or abs(j2006(n) - n) <= math.log2(n) + 1 for n in (2**k for k in range(3, 20)))    # 2006-15: j is about n
assert all(j2006(2**k) == 2**k - 1 for k in range(1, 20))
def cmp2007(n):
    j, c = 1, 0
    while True:
        c += 1                                  # one comparison j <= n each time the test runs
        if not (j <= n): break
        j *= 2
    return c
assert all(cmp2007(n) == math.floor(math.log2(n)) + 2 for n in range(1, 2000))           # 2007-15: floor (log2 n) + 2, no option
def f1(n): return n if n in (0, 1) else 2 * f1(n - 1) + 3 * f1(n - 2)
def f2(n):
    X = [0] * (n + 1); Y = [0] * (n + 1); Z = [0] * (n + 1)
    X[0] = Y[0] = Z[0] = 0; X[1] = 1; Y[1] = 2; Z[1] = 3
    for i in range(2, n + 1):
        X[i] = Y[i - 1] + Z[i - 2]; Y[i] = 2 * X[i]; Z[i] = 3 * X[i]
    return X[n]
assert f1(8) == f2(8) == 1640 and [f1(i) for i in range(2, 6)] == [2, 7, 20, 61]       # 2008-74/75
k = next(k for k in range(1, 30) if 0.0001 * 10**(2 * k) > 10 * 10**k * k)
assert k == 6                                                                  # 2010-12
for n in range(1, 30):
    cnt = sum(1 for i in range(1, n + 1) for j in range(i, n + 1) for kk in range(j + 1, n + 1))
    assert cnt == (n - 1) * n * (n + 1) // 6                                  # 2014 set 1-42
def fun(n):
    c = 0
    for i in range(1, n + 1):
        j = 1
        while j < n: c += 1; j += i
    return c
H = lambda n: sum(1 / i for i in range(1, n + 1))
assert abs(fun(2000) / (2000 * H(2000)) - 1) < 0.1                            # 2017 set 2-38: n H_n
def counter_total(bits):
    cost, c = 0, 0
    for b in bits:
        if b == 1: c += 1
        else: cost += c; c = 0
    return cost
import random
random.seed(5)
assert all(counter_total([random.randint(0, 1) for _ in range(n)]) <= n for n in range(1, 300))   # 2004-82: total f-cost at most n
def modpow(b, n, m):
    r, mults = 1, 0
    while n:
        if n & 1: r = r * b % m; mults += 1
        b = b * b % m; mults += 1; n >>= 1
    return r, mults
r, mu = modpow(7, 10**6, 1009); assert r == pow(7, 10**6, 1009) and mu <= 2 * 20     # IT 2007-17: about 2 log2 n multiplications
def hm(n): return sum(1 / i for i in range(1, n + 1))
assert abs(hm(10**5) - math.log(10**5)) < 1                                    # 1999-11a: T(n) = T(n-1) + 1/n, a harmonic sum

def q(i, title, given, find, steps, answer, check=None):
    return ex("a1-v%d" % i, title, given, find, steps, answer, check)

items = [
 q(95, "GATE CSE 1988, Q6i · the game tree search", "search (B, mode) is the minimax routine: at a leaf it returns payoff (B); otherwise it takes the maximum (mode = MAX) or minimum (mode = MIN) of search (C, other mode) over all children C. Comment on the working principle and suggest a way to reduce the search.", "The idea and an improvement.",
   [("The routine explores the whole game tree. Player 1 picks the child with the largest value, player 2 the child with the smallest, so the value of a board is what it would be with best play by both sides (minimax).", "minimax"), ("The cost is the number of nodes: b^d for branching b and depth d, which is huge.", "exponential"), ("Alpha-beta pruning cuts it: once a branch is shown to be worse than an option already found, the rest of that branch is skipped. With good ordering this searches about b^(d/2) nodes.", "alpha-beta pruning")], "Minimax search of the full tree; reduce it with alpha-beta pruning (and a depth limit with an evaluation function).", None),
 q(96, "GATE CSE 1989, Q2-iii · match the complexities", "Match O (log n), O (n), O (n log n), O (n^2) with p) heapsort, q) depth-first search, r) binary search, s) selecting the k-th smallest of n elements.", "The matching.",
   [("Binary search halves the range each step: O (log n).", "A - r"), ("The k-th smallest can be found in linear time (median of medians or quickselect on average): O (n).", "B - s"), ("Heapsort is O (n log n).", "C - p"), ("Depth-first search on a graph with n vertices stored as an adjacency matrix looks at every cell: O (n^2).", "D - q")], "A-r, B-s, C-p, D-q", None),
 q(97, "GATE CSE 1993, Q8.7 · the sum of n terms of order n", "The sum over 1 <= k <= n of O (n) is A) O (n)  B) O (n^2)  C) O (n^3)  D) O (3 n^2)  E) O (1.5 n^2)", "Which bounds are valid.",
   [("n terms each at most c n add up to at most c n^2. So the sum is O (n^2).", "O (n^2)"), ("An upper bound stays an upper bound when it is loosened: O (n^3), O (3 n^2) and O (1.5 n^2) are also correct statements. O (n) is not.", "B, C, D, E")], "B, C, D and E", None),
 q(98, "GATE CSE 1999, Q1.13 · negatives before positives", "To arrange n numbers in an array so that all negative values come before all positive ones, the minimum number of exchanges needed in the worst case is A) n - 1  B) n  C) n + 1  D) none of the above", "The count.",
   [("Use two pointers, one from each end. Swap only when the left holds a positive and the right holds a negative. Each swap fixes two elements, so at most n/2 swaps are needed.", "n / 2 exchanges"), ("n/2 is smaller than all of n - 1, n and n + 1.", "none of A, B, C")], "D", None),
 q(99, "GATE CSE 1999, Q1.16 · multiplications for a^n", "If n is a power of 2, the minimum number of multiplications to compute a^n is A) log2 n  B) sqrt n  C) n - 1  D) n", "The count.",
   [("Square repeatedly: a, a^2, a^4, a^8, ... Each squaring is one multiplication and doubles the exponent, so a^n needs log2 n of them.", "log2 n")], "A", None),
 q(100, "GATE CSE 1999, Q11a · the time of what (n)", "algorithm what (n): if n = 1 then call A, else begin what (n - 1); call B (n) end. A takes O (1) and B takes O (1/n). Find the time complexity in O notation.", "T(n).",
   [("T(n) = T(n - 1) + 1/n for n > 1 and T(1) = 1.", "the recurrence"), ("Unroll: T(n) = 1 + 1/2 + 1/3 + ... + 1/n = H_n, the harmonic number.", "H_n"), ("H_n is about ln n.", "O (log n)")], "O (log n)", "A script checked that the harmonic sum is within 1 of ln n for n = 10^5."),
 q(101, "GATE CSE 2000, Q1.15 · two elements with a small sum", "S is a sorted array of n integers. The most efficient algorithm to decide whether two elements have sum less than 1000 takes time T(n). A) T = O (1)  B) n <= T <= n log2 n  C) n log2 n <= T(n) < n/2  D) T(n) = C (n, 2)", "The order of T(n).",
   [("If any two elements have a sum below 1000, then the two smallest do. In a sorted array those are S[0] and S[1].", "check S[0] + S[1]"), ("One comparison: constant time.", "O (1)")], "A", None),
 q(102, "GATE CSE 2003, Q66 · the cube root of n", "The cube root of a natural number n is the largest natural m with m^3 <= n. n is in binary. The complexity of computing it is A) O (n) but not O (n^0.5)  B) O (n^0.5) but not O ((log n)^k) for any k  C) O ((log n)^k) for some k, but not O ((log log n)^m) for any m  D) O ((log log n)^k) for some k >= 0.5 but not O ((log log n)^0.5)", "The class.",
   [("Binary search for m between 1 and n: log n steps (the answer has about log n / 3 bits).", "log n steps"), ("Each step cubes a number of log n bits and compares with n: a polylogarithmic cost in the number of bits.", "polylog per step"), ("So the total is O ((log n)^k) for some constant k, and it cannot be as small as (log log n)^m because even reading n takes log n steps.", "C")], "C", None),
 q(103, "GATE CSE 2004, Q39 · matrix product and storage order", "Two matrices are stored in arrays, each in row-major or column-major order. The time complexity of computing M1 x M2 is A) best if A is row-major and B column-major  B) best if both are row-major  C) best if both are column-major  D) independent of the storage scheme", "The effect of storage.",
   [("Time complexity in O notation counts the operations: n^3 multiplications whichever way the matrices are stored. Storage order changes cache behaviour, which only changes the constant.", "the order is the same")], "D", None),
 q(104, "GATE CSE 2004, Q82 · the counter of ones", "A[1..n] is a bit array; f (m) takes Theta (m). counter = 0; for i = 1 to n: if a[i] == 1 then counter++; else { f (counter); counter = 0; }. The complexity of the fragment is A) Omega (n^2)  B) Omega (n log n) and O (n^2)  C) Theta (n)  D) o (n)", "The order.",
   [("f is called with the length of the current run of ones, and then the counter resets to 0. So every 1 contributes to exactly one call of f.", "each 1 is charged once"), ("The total cost of all calls to f is at most the number of 1s, at most n. Add the n iterations of the loop itself: Theta (n).", "Theta (n)")], "C", "A script checked that the total of the call sizes never exceeds n for random bit strings."),
 q(105, "GATE CSE 2006, Q15 · the loop that adds halves", "for (i = n, j = 0; i > 0; i /= 2, j += i); Let val (j) be the value of j after the loop. A) Theta (log n)  B) Theta (sqrt n)  C) Theta (n)  D) Theta (n log n)", "val (j).",
   [("Each pass halves i first, then adds the new i to j. For n = 2^k: j = 2^(k-1) + 2^(k-2) + ... + 1 = 2^k - 1.", "j = n - 1"), ("So j is about n.", "Theta (n)")], "C", "A script ran the loop for n = 2^k, k up to 19: j = n - 1 each time."),
 q(106, "GATE CSE 2007, Q15 · the comparisons of j <= n", "j = 1; while (j <= n) j = j x 2; The number of comparisons made in the execution of the loop for any n > 0 is A) ceil (log2 n) + 1  B) n  C) ceil (log2 n)  D) floor (log2 n) + 1", "The count of comparisons.",
   [("j takes the values 1, 2, 4, ..., 2^m, where 2^m is the largest power of two not above n: m = floor (log2 n). So the body runs m + 1 times.", "floor (log2 n) + 1 passes"), ("The test j <= n runs once more at the end, when it fails: floor (log2 n) + 2 comparisons.", "floor (log2 n) + 2")], "floor (log2 n) + 2. None of the four printed options says this (the Volume marks no key).", "A script counted the comparisons for n up to 2000. Option D (floor (log2 n) + 1) counts the passes of the body, not the comparisons."),
 q(107, "GATE CSE 2007, Q45 · the time of DoSomething", "int DoSomething (int n) { if (n <= 2) return 1; else return (DoSomething (floor (sqrt (n))) + n); } The time complexity is A) Theta (n^2)  B) Theta (n log2 n)  C) Theta (log2 n)  D) Theta (log2 log2 n)", "The running time.",
   [("The question asks for the time, not the value. Each call does a constant amount of work and calls itself on floor (sqrt n).", "T(n) = T(sqrt n) + 1"), ("The size goes n, n^(1/2), n^(1/4), ... until it is at most 2: log2 log2 n calls.", "log log n calls")], "D", None),
 q(108, "GATE CSE 2007, Q50 · the maximum and minimum together", "The maximum and the minimum of n numbers (n even) are to be found. Which is TRUE? A) at least 2n - c comparisons for some constant c  B) at most 1.5 n - 2 comparisons  C) at least n log2 n comparisons  D) none", "The truth.",
   [("Compare the numbers in pairs: n/2 comparisons. Compare the larger of each pair with the running maximum and the smaller with the running minimum: 2 (n/2 - 1) more. Total n/2 + n - 2 = 1.5 n - 2.", "1.5 n - 2 is enough"), ("So at most 1.5 n - 2 are needed; at least 2n - c is false, and so is n log n.", "B")], "B", None),
 q(109, "GATE CSE 2007, Q51 · the loop of IsPrime", "for (i = 2; i <= sqrt (n); i++) if (n % i == 0) { printf (\"Not Prime\"); return 0; } return 1. T(n) is the number of times the for loop executes. Which is TRUE? A) T = O (sqrt n) and Omega (sqrt n)  B) T = O (sqrt n) and Omega (1)  C) T = O (n) and Omega (sqrt n)  D) none", "The bounds.",
   [("The loop never runs more than sqrt n times: O (sqrt n).", "upper bound"), ("It may stop at once: for an even n the first test (i = 2) succeeds and T = 1. So the lower bound in the worst-over-inputs sense is Omega (1), not Omega (sqrt n) (a prime n does take sqrt n passes).", "lower bound is 1")], "B", None),
 q(110, "GATE CSE 2008, Q40 · a majority element in a sorted array", "The minimum number of comparisons to decide whether an integer appears more than n/2 times in a sorted array of n integers is A) Theta (n)  B) Theta (log n)  C) Theta (log* n)  D) Theta (1)", "The order.",
   [("If a value appears more than n/2 times in a sorted array, it must be the middle element A[n/2].", "the candidate is A[n/2]"), ("Find its first occurrence by binary search (log n comparisons) and check that the position n/2 further along holds the same value.", "O (log n)")], "B", None),
 q(111, "GATE CSE 2008, Q47 · n inserts into a heap of n", "A binary heap has n elements and n more elements (not necessarily one after another) are to be inserted. The total time is A) Theta (log n)  B) Theta (n)  C) Theta (n log n)  D) Theta (n^2)", "The time.",
   [("Do not insert one by one (that costs n log n). Put all 2n elements in an array and build the heap bottom-up (Floyd's method), which takes linear time in the size.", "build the heap again"), ("The size is 2n, so Theta (n).", "Theta (n)")], "B", None),
 q(112, "GATE CSE 2008, Q74 · f1 and f2", "f1 (n): if n == 0 or n == 1 return n else return 2 f1 (n - 1) + 3 f1 (n - 2). f2 (n) fills X, Y and Z in a loop from 2 to n with X[i] = Y[i-1] + Z[i-2], Y[i] = 2 X[i], Z[i] = 3 X[i], starting X[0] = Y[0] = Z[0] = 0 and X[1] = 1, Y[1] = 2, Z[1] = 3, and returns X[n]. The running times are A) Theta (n) and Theta (n)  B) Theta (2^n) and Theta (n)  C) Theta (n) and Theta (2^n)  D) Theta (2^n) and Theta (2^n)", "The times.",
   [("f1 makes two recursive calls on n - 1 and n - 2 and recomputes the same values again and again. The number of calls grows like the Fibonacci numbers, about 1.6^n: exponential time (the Volume writes it as 2^n).", "f1: exponential"), ("f2 does one pass of n steps with constant work per step: Theta (n).", "f2: linear")], "B", None),
 q(113, "GATE CSE 2008, Q75 · the values f1 (8) and f2 (8)", "The same functions. f1 (8) and f2 (8) return A) 1661 and 1640  B) 59 and 59  C) 1640 and 1640  D) 1640 and 1661", "The values.",
   [("In f2, X[i] = Y[i-1] + Z[i-2] = 2 X[i-1] + 3 X[i-2]: the same recurrence as f1.", "same recurrence"), ("Compute: 0, 1, 2, 7, 20, 61, 182, 547, 1640.", "f(8) = 1640")], "C (1640 and 1640)", "A script ran both functions."),
 q(114, "GATE CSE 2010, Q12 · where package B beats package A", "Package A needs 0.0001 n^2 and package B needs 10 n log10 n for n records. A database has 10^k records. The smallest k for which B is preferred? A) 12  B) 10  C) 6  D) 5", "The smallest k.",
   [("With n = 10^k: A costs 0.0001 x 10^(2k) = 10^(2k-4). B costs 10 x 10^k x k = k x 10^(k+1).", "10^(2k-4) against k 10^(k+1)"), ("k = 5: A = 10^6, B = 5 x 10^6: A is cheaper. k = 6: A = 10^8, B = 6 x 10^7: B is cheaper.", "k = 6")], "C (6)", "A script searched for the first k."),
 q(115, "GATE CSE 2014 Set 1, Q42 · count the multiplications", "D = 2; for i = 1 to n: for j = i to n: for k = j + 1 to n: D = D x 3. The number of multiplications is A) half the product of 3 consecutive integers  B) one third  C) one sixth  D) none", "The count.",
   [("Fix j. Then i can be any of 1, ..., j (j choices) and k any of j + 1, ..., n (n - j choices). So the count is the sum over j of j (n - j).", "sum of j (n - j)"), ("= n x n (n + 1) / 2 - n (n + 1)(2n + 1) / 6 = n (n + 1)(n - 1) / 6: one sixth of the product of the three consecutive integers n - 1, n, n + 1.", "(n - 1) n (n + 1) / 6")], "C", "A script counted the triples for n up to 29 and the formula agreed every time."),
 q(116, "GATE CSE 2015 Set 1, Q40 · the best structure for a mix of operations", "An algorithm does (log N)^(1/2) finds, N inserts, (log N)^(1/2) deletes and (log N)^(1/2) decrease-keys on N items with keys from a linearly ordered set; a delete or decrease-key has a pointer to its record. Which structure gives the best total? A) unsorted array  B) min-heap  C) sorted array  D) sorted doubly linked list", "The best structure.",
   [("Unsorted array: insert O (1), delete with a pointer O (1) (swap with the last), decrease-key O (1), find O (N). Total: (log N)^(1/2) x N + N + small = Theta (N sqrt (log N)).", "unsorted array: N sqrt (log N)"), ("Min-heap: N inserts cost N log N already, more than the array.", "heap: at least N log N"), ("Sorted array and sorted list: each insert costs O (N), so N^2.", "sorted: N^2")], "A", None),
 q(117, "GATE CSE 2015 Set 2, Q22 · an element that is neither maximum nor minimum", "An unordered list has n distinct elements. How many comparisons are needed to find an element that is neither the maximum nor the minimum? A) Theta (n log n)  B) Theta (n)  C) Theta (log n)  D) Theta (1)", "The order.",
   [("Pick any three elements and compare them: at most 3 comparisons. Call the three a < b < c.", "constant work"), ("b is larger than a and smaller than c, so in the whole list one element is below b and one is above b. Hence b is neither the minimum nor the maximum.", "the middle of three works")], "D", None),
 q(118, "GATE CSE 2017 Set 2, Q3 · match algorithms with complexities", "P) Tower of Hanoi with n disks, Q) binary search on n sorted numbers, R) heap sort worst case, S) adding two n x n matrices; with i) Theta (n^2), ii) Theta (n log n), iii) Theta (2^n), iv) Theta (log n).", "The matching.",
   [("Hanoi makes 2^n - 1 moves: iii. Binary search: log n: iv. Heap sort: n log n: ii. Adding two n x n matrices touches n^2 cells: i.", "P-iii, Q-iv, R-ii, S-i")], "P-iii, Q-iv, R-ii, S-i (option C)", None),
 q(119, "GATE CSE 2017 Set 2, Q38 · the loop that steps by i", "for (i = 1; i <= n; i++) { for (j = 1; j < n; j += i) printf (\"%d %d\", i, j); } The time complexity in Theta notation is A) Theta (n sqrt n)  B) Theta (n^2)  C) Theta (n log n)  D) Theta (n^2 log n)", "The order.",
   [("For a given i, the inner loop jumps by i, so it runs about n / i times.", "n / i"), ("Sum over i: n (1 + 1/2 + 1/3 + ... + 1/n) = n H_n = Theta (n log n).", "Theta (n log n)")], "C", "A script counted the iterations for n = 2000 and compared with n H_n."),
 q(120, "GATE CSE 2019, Q37 · the median of the medians", "n unsorted arrays A1, ..., An, n odd, each with n distinct elements, no element common to two arrays. The worst-case time to compute the median of the medians of the n arrays is A) O (n)  B) O (n log n)  C) O (n^2)  D) Omega (n^2 log n)", "The time.",
   [("The median of one array of n elements takes O (n) time by a linear-time selection. There are n arrays: O (n^2) in all.", "n x O (n) = O (n^2)"), ("The n medians are then in one list of n elements. The median of that list is another O (n) selection, which is smaller than the rest.", "O (n) more")], "C", None),
 q(121, "GATE IT 2007, Q17 · computing b^n mod m", "The tightest upper bound on the number of multiplications needed to compute b^n mod m, with 0 <= b, n <= m, is A) O (log n)  B) O (sqrt n)  C) O (n / log n)  D) O (n)", "The bound.",
   [("Square and multiply: write n in binary; use one squaring per bit and one extra multiplication per 1 bit. That is at most 2 log2 n multiplications, each followed by a reduction mod m.", "at most 2 log2 n"), ("So O (log n).", "O (log n)")], "A", "A script counted 40 multiplications or fewer for n = 10^6."),
 q(122, "GATE IT 2007, Q81 · the steepest line through two of n points", "n points in the plane, no three collinear. L_ij is the line through P_i and P_j. Find the pair with the steepest gradient. The best algorithm takes A) Theta (n)  B) Theta (n log n)  C) Theta (n log^2 n)  D) Theta (n^2)", "The time.",
   [("Sort the points by x. Among all pairs, the steepest line joins two points that are neighbours in this sorted order (a point between them would give a steeper line with one of them).", "check only adjacent pairs"), ("Sorting costs n log n; the scan is linear. Total Theta (n log n).", "Theta (n log n)")], "B", None),
]
r = patch("content/study/CS/algo-v2-a1.ts", items, "More GATE questions: counting the work of a program", "The Volume 2 time-complexity questions. For each loop, count how many times the innermost statement runs as a sum, then identify the sum.", "Chapter summary")
print(r)
