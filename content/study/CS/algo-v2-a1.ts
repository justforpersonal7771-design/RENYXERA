import type { Topic } from "@/lib/study/schema";

/**
 * Algorithms chapter A1 "Asymptotics and recurrences" (28 Nov 2026), written to the textbook standard. The Data Structures chapter D1 is the gentle on-ramp;
 * this chapter goes deeper: the notation with its constants, the growth ladder, reading loops, writing and solving recurrences (recursion tree, substitution,
 * Master theorem, unequal splits, change of variable). Real GATE questions (texts from public/data/questions.json), each re-solved here:
 * 2026 AN Q24 (order of four functions), 2018 FN Q42 (double log loop, answer 5), 2017 AN Q61 (harmonic loop, Theta(n log n)), 2018 FN Q55 (10230 prints),
 * 2024 FN Q57 (sqrt recurrence, Theta(n log log n)), 2021 FN Q50 (unequal split, Theta(n)), 2025 FN Q20 (T(n-1) with n 2^n), 2026 FN Q17 (two coupled recurrences, Theta(n^2)),
 * 2021 FN Q61 (10^n, n^(log n), n^(sqrt n)), 2017 AN Q50 (T(sqrt n) with +1), 2020 FN Q34 (T(n^(1/a)) + 1), 2023 FN Q29 and Q54, 2022 FN Q11, 2021 AN Q55.
 * Programs compiled and run with gcc: 2046 (halving loop), 5 (double log), 22 (harmonic loop at n = 8), 10230 (Count).
 */
export const chapterA1: Topic = {
  id: "cs.algo.v2.asym1",
  title: "Asymptotics and recurrences",
  no: "A1",
  book: [
    { t: "p", text: "Every algorithm question in GATE eventually asks the same thing in different clothes: **how much work does this do when the input gets large?** A loop, a recursion, a sorting routine and a graph search are all answered by the same three tools: counting the work, naming its growth with a notation, and, when the algorithm calls itself, solving a recurrence. This chapter builds those three tools carefully, because the next ten chapters use them on every page." },
    { t: "p", text: "The chapter is about one fifth of the marks the Algorithms subject carries in the question bank, and it is the fastest early win, because almost no question here needs more than a pencil and the five facts in the boxes. Read the boxes first, then the worked questions, which are real GATE questions solved line by line." },
    { t: "p", text: "By the end of this chapter you will be able to:" },
    { t: "ul", items: ["count the basic steps of a loop nest and name the growth of the count;", "use O, Ω, Θ, o and ω correctly and decide which of them is true for a pair of functions;", "put any set of the usual functions (logarithms, powers, n log n, factorials, exponentials) in order of growth;", "write the recurrence of a recursive routine and solve it by the recursion tree, by substitution or by the Master theorem;", "handle the tricky shapes the paper loves: unequal splits, T(n − 1), T(√n) and double logarithms."] },

    { t: "h2", text: "Counting work, not seconds" },
    { t: "p", text: "A running time in seconds depends on the machine, the language and the weather. An algorithm's cost is therefore counted in **basic steps**: a comparison, an addition, an assignment, each taken as one unit. What matters is how the count grows with the **input size n**, the number of elements, the number of vertices, the number of bits, whichever the problem names as its size." },
    { t: "p", text: "Two inputs of the same size can cost different amounts. Searching for a key in an array costs one step if the key is first and n steps if it is last. We therefore name the case: the **worst case** (the largest cost over all inputs of size n), the **best case** (the smallest) and the **average case** (the mean over some stated distribution). GATE almost always asks for the worst case unless it says otherwise; the phrase is part of the question, so read it." },
    { t: "code", text: `#include <stdio.h>

int main(void) {
    long count = 0;
    for (int n = 1024; n > 1; n = n / 2)        /* n takes the values 1024, 512, ..., 2 */
        for (int i = 1; i <= n; i++)
            count++;                              /* the basic step */
    printf("%ld\\n", count);
    return 0;
}`, out: "2046", file: "halving_work.c" },
    { t: "p", text: "The outer loop runs with n = 1024, 512, …, 2, and the inner loop does n steps each time, so the count is 1024 + 512 + … + 2 = 2046. That is a geometric series: each term is half the one before, so the whole sum is less than twice its largest term. The loop is therefore Θ(n), not Θ(n log n), although it has a loop that runs log n times. Remember this picture: **the work shrinks as fast as the loop count grows**." },
    { t: "callout", kind: "key", text: "Count the basic step, not the lines. A loop that runs k times around a body of cost c costs k · c. A nest multiplies, unless the inner bound depends on the outer variable; then you add the inner costs." },

    { t: "h2", text: "The growth notation: O, Ω, Θ, o and ω" },
    { t: "p", text: "Exact counts such as 3n² + 7n + 2 hide what we care about. For large n the 3n² term dominates, the constant 3 depends on the machine, and the rest is noise. Asymptotic notation keeps only the shape. Write f and g for positive functions of n." },
    { t: "table", head: ["Notation", "Reads as", "Formal meaning (for all large n)", "Think"], rows: [
      ["f = O(g)", "f is at most g", "f(n) ≤ c · g(n) for some constant c > 0", "f ≤ g"],
      ["f = Ω(g)", "f is at least g", "f(n) ≥ c · g(n) for some constant c > 0", "f ≥ g"],
      ["f = Θ(g)", "f is the same order as g", "both O(g) and Ω(g)", "f = g"],
      ["f = o(g)", "f is strictly smaller", "f(n) / g(n) → 0", "f < g"],
      ["f = ω(g)", "f is strictly larger", "f(n) / g(n) → ∞", "f > g"],
    ], caption: "Five notations. The last two are strict: o and ω never hold when the two functions are of the same order." },
    { t: "p", text: "The easiest honest test is the **limit of the ratio** f(n) / g(n). If it tends to 0, then f = o(g) and so also O(g). If it tends to a positive constant, f = Θ(g). If it tends to infinity, f = ω(g). Take f(n) = n and g(n) = n²: the ratio is 1/n, which tends to 0, so n = o(n²), n = O(n²), and n is **not** Ω(n²) and not Θ(n²). That is exactly the GATE 2023 question, and the answers are the two statements A and C." },
    { t: "p", text: "Two beginner mistakes are worth killing now. First, O is an **upper** bound only: saying the running time is O(n²) is true of an algorithm that takes n steps, because n steps is at most n². It is not wrong, merely weak. Second, O, Θ and Ω describe functions, not cases: the worst case, best case and average case each have their own function, and each can be given its own O, Ω and Θ. GATE 2024 asks about an array-sorted check that makes one pass; its worst case is Θ(N), so it is both O(N) and Ω(N)." },
    { t: "ex", id: "a1-e1" },
    { t: "callout", kind: "trap", title: "Trap: Θ is not a synonym for 'tight enough'", text: "A function can be O(g) without being Θ(g). To claim Θ you need the matching lower bound as well. 'f is O(n²)' and 'f is Ω(n²)' together give Θ(n²); neither alone does." },

    { t: "h2", text: "The growth ladder" },
    { t: "p", text: "Almost every comparison in the paper is between functions from one short ladder. Memorise the ladder, from slowest to fastest: a constant; then log log n; then log n; then powers of log n; then n^(1/3) and √n (any power below 1); then n; then n log n; then n², n³ and every fixed power; then 2ⁿ; then n!; then nⁿ. Each rung beats every rung below it eventually, however large the constants on the lower rungs." },
    { t: "fig", id: "a1-f1" },
    { t: "p", text: "Look at the table in the figure. At n = 64, log n is 6 and n is 64, but 2ⁿ already exceeds 10¹⁹. An exponential does not merely grow faster than a polynomial; it leaves it behind permanently. That is why an algorithm of cost 2ⁿ is hopeless beyond n = 50 and one of cost n² is usable for n = 10⁵." },
    { t: "p", text: "Three facts settle most of the awkward items. **log(n!) = Θ(n log n)**: the product n! has n factors, half of them at least n/2, so log(n!) ≥ (n/2) log(n/2), and trivially log(n!) ≤ n log n. **2^(log₂ n) = n** exactly, because raising 2 to a base-2 logarithm undoes it. And **nᵏ for any fixed k is below 2ⁿ, but n^(log n) is above every fixed power and below 2ⁿ**." },
    { t: "p", text: "To compare two functions that are not obviously ordered, **take logarithms of both** and compare the logs. If log f is smaller by more than a constant factor, then f is smaller. For f = n^(log n) the log is (log n)², for g = n^(√n) the log is √n · log n, and for h = 10ⁿ the log is n log 10. Now (log n)² < √n · log n < n · log 10, so the order is f, g, h. This is GATE 2021 and the method works every time." },
    { t: "ex", id: "a1-e2" },
    { t: "callout", kind: "key", text: "To rank messy functions: (1) simplify (2^log n = n, log n! = n log n), (2) place each on the ladder, (3) for ties on the same rung, take logs of both." },

    { t: "h2", text: "Reading a loop" },
    { t: "p", text: "A single loop is easy; a nest needs one question: **how many times does the inner body run, in total?** If the inner bound is fixed, multiply. If the inner bound depends on the outer variable, write the total as a sum over the outer variable and evaluate the sum with the standard series: 1 + 2 + … + n = n(n + 1)/2 = Θ(n²); 1 + 2 + 4 + … + n = Θ(n) (a geometric series is dominated by its last term); and 1 + 1/2 + 1/3 + … + 1/n = Θ(log n), the **harmonic series**." },
    { t: "p", text: "Loops that change the variable by multiplication or division run **logarithmically many** times. A loop that sets i = i / 2 starting from n runs about log₂ n times; one that sets i = i * 2 up to n does the same. A loop that sets j = j + i runs about n/i times when j starts at 1 and stops at n. The last shape is the one GATE 2017 asked, and it hides the harmonic series." },
    { t: "code", text: `#include <stdio.h>

int main(void) {
    int n = 8, count = 0;
    for (int i = 1; i <= n; i++)
        for (int j = 1; j < n; j += i)
            count++;
    printf("%d\\n", count);
    return 0;
}`, out: "22", file: "harmonic_loop.c" },
    { t: "p", text: "For a given i the inner loop runs about n/i times. The total is therefore n/1 + n/2 + … + n/n = n(1 + 1/2 + … + 1/n) = n · Hₙ = Θ(n log n). The program shows the count 22 for n = 8; the formula gives 8 · H₈ ≈ 21.7, close, and the gap closes in relative terms as n grows. The answer to the GATE question is Θ(n log n), not Θ(n²) as the two nested loops suggest." },
    { t: "ex", id: "a1-e3" },
    { t: "p", text: "A loop that halves a variable **twice** is one more trap. In GATE 2018 the first loop halves i from n down to 1 and counts the halvings in j, so j = log₂ n; the second loop halves j down to 1 and counts in sum, so sum = log₂ j = log₂ log₂ n. For n = 2⁴⁰ this is: j = 40, then 40 → 20 → 10 → 5 → 2 → 1, which is five steps. The returned value is 5." },
    { t: "ex", id: "a1-e4" },
    { t: "trap", i: 0 },

    { t: "h2", text: "From a recursive routine to a recurrence" },
    { t: "p", text: "A recursive algorithm calls itself on smaller inputs, so its cost T(n) is described by itself: T(n) = (cost of the calls on smaller inputs) + (cost of the work done in this call). That equation, together with the cost of the smallest input, is a **recurrence**. Three shapes cover nearly every question." },
    { t: "ul", items: ["**Shrink by one:** T(n) = T(n − 1) + f(n), as in a loop written recursively;", "**Divide:** T(n) = a · T(n / b) + f(n): a calls, each on a piece of size n / b, plus f(n) to split and combine (merge sort has a = 2, b = 2, f = n);", "**Square root:** T(n) = a · T(√n) + f(n), which arises in some algorithms on numbers and in the paper's trickier questions."] },
    { t: "p", text: "Writing the recurrence correctly is half the work. Count **calls** (the multiplier a), **size of each call** (the divisor b or the subtraction) and **work outside the calls** (the function f). Binary search calls itself once, on half the array, and does one comparison: T(n) = T(n / 2) + 1, so it costs Θ(log n). A recursive Fibonacci calls itself twice on sizes n − 1 and n − 2 with constant work: T(n) = T(n − 1) + T(n − 2) + 1, which grows like the Fibonacci numbers themselves, exponentially." },
    { t: "p", text: "Look at what 'Θ(n)' means in GATE 2026's question on which recurrences give a linear algorithm. T(n) = T(n − 1) + 1 unrolls to n ones: Θ(n). T(n) = 2T(n/2) + 1 has n leaves each costing 1 and n − 1 internal nodes costing 1: Θ(n). T(n) = 2T(n/2) + n costs n at each of log n levels: Θ(n log n). T(n) = T(n − 1) + n sums 1 + 2 + … + n: Θ(n²). The answers are the first two." },
    { t: "ex", id: "a1-e5" },

    { t: "h2", text: "Solving recurrences: the recursion tree" },
    { t: "p", text: "The **recursion tree** turns the recurrence into a picture: each node is one call, labelled with the work it does outside its own calls. The total cost is the sum over all nodes. You add level by level, then add the levels. For T(n) = 2T(n/2) + n, the root costs n, its two children cost n/2 each (together n), the four grandchildren n/4 each (together n), and so on for log₂ n levels. So each level costs n and there are log n levels: Θ(n log n)." },
    { t: "fig", id: "a1-f2" },
    { t: "p", text: "The tree tells you which of two forces wins. If the work per level **grows** as you go down (many small calls with more total work), the **leaves** dominate and the answer is the number of leaves, n^(log_b a). If the work per level **shrinks**, the **root** dominates and the answer is f(n). If the work per level is **the same**, every level counts and you multiply by the number of levels. This single idea is the Master theorem in disguise, and it also handles the cases the Master theorem refuses." },
    { t: "p", text: "Take T(n) = T(n/2) + T(2n/5) + 7n, from GATE 2021. The two children have sizes n/2 and 2n/5, which sum to 0.9n, **less than n**. So the total work per level is at most 7n · 0.9ᵏ at depth k: a decreasing geometric series dominated by the root, 7n. The answer is Θ(n). The floors and ceilings in the printed recurrence do not matter, and neither does the base case, since the sizes shrink to the base geometrically." },
    { t: "fig", id: "a1-f3" },
    { t: "ex", id: "a1-e6" },
    { t: "callout", kind: "shortcut", text: "Unequal split T(n) = T(αn) + T(βn) + cn: if α + β < 1 the answer is Θ(n); if α + β = 1 it is Θ(n log n); if α + β > 1 the tree has more than n worth of work per level and the answer is polynomially larger than n. Quicksort's average case is the α + β = 1 case." },

    { t: "h2", text: "The Master theorem" },
    { t: "p", text: "Before the formula, watch the three possible shapes. In each tree below the problem has size 8 and splits in two halves, and only the cost of the work done at a node changes. Step through each tree and add the levels: the sum is dominated by the middle, the top or the bottom." },
    { t: "fig", id: "a1-f4" },
    { t: "fig", id: "a1-f5" },
    { t: "fig", id: "a1-f6" },
    { t: "p", text: "For recurrences of the divide shape T(n) = a · T(n/b) + f(n), with constants a ≥ 1 and b > 1, compare f(n) with the **critical function** n^(log_b a), the number of leaves of the tree. There are three cases." },
    { t: "table", head: ["Case", "Condition", "Result", "Who wins"], rows: [
      ["1", "f(n) = O(n^(log_b a − ε)) for some ε > 0", "Θ(n^(log_b a))", "leaves"],
      ["2", "f(n) = Θ(n^(log_b a) · log^k n), k ≥ 0", "Θ(n^(log_b a) · log^(k+1) n)", "every level"],
      ["3", "f(n) = Ω(n^(log_b a + ε)) and a·f(n/b) ≤ c·f(n) for some c < 1", "Θ(f(n))", "root"],
    ], caption: "Master theorem. In case 2 with k = 0 the result is Θ(n^(log_b a) · log n)." },
    { t: "p", text: "Always start by computing **log_b a**. For T(n) = 4T(n/2) + n the critical function is n^(log₂ 4) = n², which is polynomially larger than f(n) = n: case 1, Θ(n²). For T(n) = 2T(n/2) + n it is n¹ = f: case 2, Θ(n log n). For T(n) = 2T(n/2) + n² the critical function is n and f = n² beats it by a polynomial factor: case 3, Θ(n²), since 2 · (n/2)² = n²/2 ≤ ½ n². For T(n) = 8T(n/2) + n³, f equals n³: case 2, Θ(n³ log n)." },
    { t: "p", text: "The theorem has **gaps**, and GATE tests the gaps. If f(n) is only logarithmically smaller or larger than the critical function, no case applies. For T(n) = 2T(n/2) + n/log n, f is smaller than n but not by a polynomial factor, so case 1 fails; the recursion tree gives n · (1/log n + 1/(log n − 1) + … ) = Θ(n log log n). For T(n) = 2T(n/2) + n log n, the extended case 2 with k = 1 gives Θ(n log² n). In GATE 2021 the option 'if f(n) = n log n then T(n) = Θ(n log n)' is therefore false, and so are the option claiming Θ(log n) for f = n/log n and the option claiming that f = Θ(n^(log_b a)) gives Θ(n^(log_b a)): that last one is case 2 and has an extra log. Only the case 1 option is correct." },
    { t: "ex", id: "a1-e7" },
    { t: "p", text: "The theorem also applies to **coupled** recurrences if you solve them in order. GATE 2026 gave T₂(n) = 5T₂(n/4) + Θ(log n) and T₁(n) = 4T₁(n/2) + T₂(n). The first is case 1 with critical function n^(log₄ 5) ≈ n^1.16, so T₂ = Θ(n^(log₄ 5)). Feed that into the second: the critical function is n², and f = T₂ = n^1.16 is polynomially smaller than n², so case 1 again: T₁ = Θ(n²)." },
    { t: "ex", id: "a1-e8" },
    { t: "callout", kind: "gate", text: "Before using the Master theorem check three things: the recurrence really is a · T(n/b) + f(n) with constant a and b (not T(n − 1)); f is polynomially larger or smaller than n^(log_b a), not just by a log; and in case 3 the regularity condition holds." },

    { t: "h2", text: "Subtraction and substitution" },
    { t: "p", text: "Recurrences that **subtract** (T(n − 1), T(n − 2)) are outside the Master theorem. Unroll them. T(n) = T(n − 1) + n gives n + (n − 1) + … + 1 = Θ(n²). T(n) = 2T(n − 1) + 1 doubles at each step: 2ⁿ − 1 steps in total, as in the towers of Hanoi, Θ(2ⁿ). T(n) = T(n − 1) + T(n − 2) is Fibonacci, exponential with base the golden ratio." },
    { t: "p", text: "When the extra work is itself exponential, **divide through by the exponential**. In GATE 2025 the recurrence is T(n) = 2T(n − 1) + n·2ⁿ with T(0) = 1. Put T(n) = 2ⁿ · U(n). Then 2ⁿU(n) = 2 · 2ⁿ⁻¹ U(n − 1) + n · 2ⁿ, and dividing by 2ⁿ gives U(n) = U(n − 1) + n, so U(n) = Θ(n²) and T(n) = Θ(n² 2ⁿ). The tempting answers Θ(n 2ⁿ) and Θ(4ⁿ) both fail: the first forgets that n is added n times, the second is the wrong exponential base." },
    { t: "ex", id: "a1-e9" },
    { t: "p", text: "**Substitution** (guess and verify by induction) is the formal tool. Guess T(n) ≤ c · g(n), substitute into the recurrence, and see whether the inequality closes. It is slow in the exam, so use it only to confirm a guess from the tree. The common slip is guessing a bound that is **correct in order but too tight in form**: T(n) = 2T(n/2) + n is Θ(n log n), but the induction hypothesis T(n) ≤ cn log n needs a lower-order term to close, so the proof must prove T(n) ≤ c(n log n) − dn." },

    { t: "h2", text: "Square roots and double logarithms" },
    { t: "p", text: "A recurrence that shrinks the input to its square root, T(n) = a·T(√n) + f(n), is solved by a **change of variable**: put n = 2ᵐ, so m = log₂ n and √n = 2^(m/2). Define S(m) = T(2ᵐ). The recurrence becomes S(m) = a·S(m/2) + f(2ᵐ), an ordinary divide recurrence in m, which the Master theorem or the tree solves. Then convert back with m = log n." },
    { t: "p", text: "GATE 2017 gave T(n) = 2T(√n) + 1. With n = 2ᵐ this is S(m) = 2S(m/2) + 1, which is case 1 (critical function m, f = 1): S(m) = Θ(m) = Θ(log n). The tempting answer Θ(log log n) is the answer for T(n) = T(√n) + 1, which has **one** call; with two calls the leaves multiply and the bound becomes logarithmic." },
    { t: "p", text: "GATE 2024 gave T(n) = √n · T(√n) + n. Write T(n) = n · U(n). Then n·U(n) = √n · √n · U(√n) + n, that is U(n) = U(√n) + 1, which is Θ(log log n), since the exponent halves each time. So T(n) = Θ(n log log n). Dividing by n turned a recurrence with a multiplier into the simplest square-root recurrence." },
    { t: "ex", id: "a1-e10" },
    { t: "p", text: "The same idea gives the general rule asked in GATE 2020: for T(n) = T(n^(1/a)) + 1 with T(b) = 1, each step replaces n by its a-th root, so after k steps the size is n^(1/aᵏ). The recursion stops when that equals b, that is when aᵏ = log_b n, so k = log_a(log_b n). The number of steps is Θ(log_a log_b n)." },
    { t: "trap", i: 1 },
    { t: "callout", kind: "key", text: "One call on √n, constant work: Θ(log log n). Two calls on √n, constant work: Θ(log n). Divide by the multiplier first if the recurrence has √n · T(√n)." },

    { t: "h2", text: "More GATE questions: the growth notation" },
    { t: "p", text: "The twenty Volume 2 questions on asymptotic notation. For each, take logarithms or divide the two functions and ask whether the ratio tends to 0, to a constant, or to infinity." },
    { t: "ex", id: "a1-v1" },
    { t: "ex", id: "a1-v2" },
    { t: "ex", id: "a1-v3" },
    { t: "ex", id: "a1-v4" },
    { t: "ex", id: "a1-v5" },
    { t: "ex", id: "a1-v6" },
    { t: "ex", id: "a1-v7" },
    { t: "ex", id: "a1-v8" },
    { t: "ex", id: "a1-v9" },
    { t: "ex", id: "a1-v10" },
    { t: "ex", id: "a1-v11" },
    { t: "ex", id: "a1-v12" },
    { t: "ex", id: "a1-v13" },
    { t: "ex", id: "a1-v14" },
    { t: "ex", id: "a1-v15" },
    { t: "ex", id: "a1-v16" },
    { t: "ex", id: "a1-v17" },
    { t: "ex", id: "a1-v18" },
    { t: "ex", id: "a1-v19" },
    { t: "ex", id: "a1-v20" },

    { t: "h2", text: "More GATE questions: recurrences and recursion" },
    { t: "p", text: "Thirty-five Volume 2 questions that set up a recurrence, solve it, or count the calls of a recursive function. Unroll first, then check the master theorem." },
    { t: "ex", id: "a1-v21" },
    { t: "ex", id: "a1-v22" },
    { t: "ex", id: "a1-v23" },
    { t: "ex", id: "a1-v24" },
    { t: "ex", id: "a1-v25" },
    { t: "ex", id: "a1-v26" },
    { t: "ex", id: "a1-v27" },
    { t: "ex", id: "a1-v28" },
    { t: "ex", id: "a1-v29" },
    { t: "ex", id: "a1-v30" },
    { t: "ex", id: "a1-v31" },
    { t: "ex", id: "a1-v32" },
    { t: "ex", id: "a1-v33" },
    { t: "ex", id: "a1-v34" },
    { t: "ex", id: "a1-v35" },
    { t: "ex", id: "a1-v36" },
    { t: "ex", id: "a1-v37" },
    { t: "ex", id: "a1-v38" },
    { t: "ex", id: "a1-v39" },
    { t: "ex", id: "a1-v40" },
    { t: "ex", id: "a1-v41" },
    { t: "ex", id: "a1-v42" },
    { t: "ex", id: "a1-v43" },
    { t: "ex", id: "a1-v44" },
    { t: "ex", id: "a1-v45" },
    { t: "ex", id: "a1-v46" },
    { t: "ex", id: "a1-v47" },
    { t: "ex", id: "a1-v48" },
    { t: "ex", id: "a1-v49" },
    { t: "ex", id: "a1-v50" },
    { t: "ex", id: "a1-v51" },
    { t: "ex", id: "a1-v52" },
    { t: "ex", id: "a1-v53" },
    { t: "ex", id: "a1-v54" },
    { t: "ex", id: "a1-v55" },

    { t: "h2", text: "More GATE questions: what does this function compute?" },
    { t: "p", text: "The Volume 2 'identify the function' questions. The method is the same each time: trace a small case by hand, spot the pattern (a sum, a power, a gcd, a binary string), and then confirm it on a second case." },
    { t: "ex", id: "a1-v56" },
    { t: "ex", id: "a1-v57" },
    { t: "ex", id: "a1-v58" },
    { t: "ex", id: "a1-v59" },
    { t: "ex", id: "a1-v60" },
    { t: "ex", id: "a1-v61" },
    { t: "ex", id: "a1-v62" },
    { t: "ex", id: "a1-v63" },
    { t: "ex", id: "a1-v64" },
    { t: "ex", id: "a1-v65" },
    { t: "ex", id: "a1-v66" },
    { t: "ex", id: "a1-v67" },
    { t: "ex", id: "a1-v68" },
    { t: "ex", id: "a1-v69" },
    { t: "ex", id: "a1-v70" },
    { t: "ex", id: "a1-v71" },
    { t: "ex", id: "a1-v72" },
    { t: "ex", id: "a1-v73" },
    { t: "ex", id: "a1-v74" },
    { t: "ex", id: "a1-v75" },
    { t: "ex", id: "a1-v76" },
    { t: "ex", id: "a1-v77" },
    { t: "ex", id: "a1-v78" },
    { t: "ex", id: "a1-v79" },
    { t: "ex", id: "a1-v80" },
    { t: "ex", id: "a1-v81" },
    { t: "ex", id: "a1-v82" },
    { t: "ex", id: "a1-v83" },
    { t: "ex", id: "a1-v84" },
    { t: "ex", id: "a1-v85" },
    { t: "ex", id: "a1-v86" },
    { t: "ex", id: "a1-v87" },
    { t: "ex", id: "a1-v88" },
    { t: "ex", id: "a1-v89" },
    { t: "ex", id: "a1-v90" },
    { t: "ex", id: "a1-v91" },
    { t: "ex", id: "a1-v92" },
    { t: "ex", id: "a1-v93" },
    { t: "ex", id: "a1-v94" },

    { t: "h2", text: "More GATE questions: counting the work of a program" },
    { t: "p", text: "The Volume 2 time-complexity questions. For each loop, count how many times the innermost statement runs as a sum, then identify the sum." },
    { t: "ex", id: "a1-v95" },
    { t: "ex", id: "a1-v96" },
    { t: "ex", id: "a1-v97" },
    { t: "ex", id: "a1-v98" },
    { t: "ex", id: "a1-v99" },
    { t: "ex", id: "a1-v100" },
    { t: "ex", id: "a1-v101" },
    { t: "ex", id: "a1-v102" },
    { t: "ex", id: "a1-v103" },
    { t: "ex", id: "a1-v104" },
    { t: "ex", id: "a1-v105" },
    { t: "ex", id: "a1-v106" },
    { t: "ex", id: "a1-v107" },
    { t: "ex", id: "a1-v108" },
    { t: "ex", id: "a1-v109" },
    { t: "ex", id: "a1-v110" },
    { t: "ex", id: "a1-v111" },
    { t: "ex", id: "a1-v112" },
    { t: "ex", id: "a1-v113" },
    { t: "ex", id: "a1-v114" },
    { t: "ex", id: "a1-v115" },
    { t: "ex", id: "a1-v116" },
    { t: "ex", id: "a1-v117" },
    { t: "ex", id: "a1-v118" },
    { t: "ex", id: "a1-v119" },
    { t: "ex", id: "a1-v120" },
    { t: "ex", id: "a1-v121" },
    { t: "ex", id: "a1-v122" },

    { t: "h2", text: "More GATE questions: space used by recursion" },
    { t: "p", text: "The one Volume 2 space-complexity question. Space is the deepest stack, not the number of calls." },
    { t: "ex", id: "a1-v123" },

    { t: "h2", text: "Chapter summary" },
    { t: "ul", items: ["Count basic steps against the input size; GATE usually means the worst case.", "O is at most, Ω at least, Θ both; o and ω are strict; the limit of f/g decides.", "Ladder: constant, log log n, log n, powers of log, n^(1/k), n, n log n, n², 2ⁿ, n!; log(n!) = Θ(n log n) and 2^(log n) = n.", "Nested loops: sum the inner count over the outer variable (harmonic, geometric and arithmetic series).", "Divide recurrences: compare f(n) with n^(log_b a); watch the log-gaps. Unequal splits: add the fractions.", "Subtraction recurrences: unroll, or divide out an exponential. Square-root recurrences: n = 2ᵐ, or divide by the multiplier."] },
    { t: "gate" },
  ],
  blocks: [
    { type: "figure", id: "a1-f1", caption: "Growth of the common functions: values for n = 8, 16, 32, 64. The exponential column leaves every other column behind.", alt: "A table of log n, n, n log n, n squared and 2 to the n for four sizes of n.", fig: { kind: "trace", title: "Values of the common functions", cols: ["n", "log₂ n", "n log₂ n", "n²", "2ⁿ"], rows: [
      { cells: [8, 3, 24, 64, 256] },
      { cells: [16, 4, 64, 256, 65536] },
      { cells: [32, 5, 160, 1024, "4.3 × 10⁹"] },
      { cells: [64, 6, 384, 4096, "1.8 × 10¹⁹"], changed: [4], tone: "bad" },
    ] } },
    { type: "figure", id: "a1-f2", caption: "The recursion tree of T(n) = 2T(n/2) + n. Every level costs n, and there are log₂ n levels.", alt: "A binary tree whose root costs n, the next level two nodes of n over 2, then four nodes of n over 4.", fig: { kind: "calltree", title: "T(n) = 2T(n/2) + n: each level adds up to n", root: { label: "n", ret: "level cost n", kids: [
      { label: "n/2", kids: [{ label: "n/4" }, { label: "n/4" }] },
      { label: "n/2", kids: [{ label: "n/4" }, { label: "n/4" }] },
    ] } } },
    { type: "figure", id: "a1-f3", caption: "The tree of T(n) = T(n/2) + T(2n/5) + 7n. The two children carry 0.9 of the parent's size, so each level costs less than the one above.", alt: "A tree whose root n has two children n over 2 and 2n over 5, each with two further children.", fig: { kind: "calltree", title: "Sizes shrink: n, then 0.9n, then 0.81n", root: { label: "n", ret: "7n", kids: [
      { label: "n/2", ret: "3.5n", kids: [{ label: "n/4" }, { label: "n/5" }] },
      { label: "2n/5", ret: "2.8n", kids: [{ label: "n/5" }, { label: "4n/25" }] },
    ] } } },

    { type: "example", id: "a1-e1", level: "gate", title: "GATE CS 2023 (forenoon), Q29 · 1 mark · MSQ: f(n) = n against g(n) = n²", file: "gate2023_fn_q29.txt", given: `f(n) = n and g(n) = n². Which statements are true?
A) f ∈ O(g)   B) f ∈ Ω(g)   C) f ∈ o(g)   D) f ∈ Θ(g)`, find: "The true statements.", steps: [
      { say: "The ratio f/g = n / n² = 1/n, which tends to 0 as n grows.", result: "ratio → 0" },
      { say: "A ratio tending to 0 gives f = o(g), and therefore also f = O(g).", result: "A and C" },
      { say: "f = Ω(g) would need f ≥ c·n² for large n, but n < c·n² once n > 1/c. And Θ needs both bounds.", result: "B and D are false" },
    ], answer: "A, C", check: "o implies O, and o excludes Θ and Ω." },
    { type: "example", id: "a1-e2", level: "gate", title: "GATE CS 2021 (forenoon), Q61 · 1 mark · order f₁ = 10ⁿ, f₂ = n^(log n), f₃ = n^(√n)", file: "gate2021_fn_q61.txt", given: `f1 = 10^n, f2 = n^(log n), f3 = n^(sqrt n).
Which option arranges them in increasing order of asymptotic growth?
A) f3, f2, f1   B) f2, f1, f3   C) f1, f2, f3   D) f2, f3, f1`, find: "The increasing order.", steps: [
      { say: "Take the logarithm (base 2) of each: log f₁ = n·log 10 ≈ 3.32n; log f₂ = (log n)²; log f₃ = √n · log n.", result: "3.32n, (log n)², √n log n" },
      { say: "Compare the logs: (log n)² is below √n · log n (divide both by log n: log n against √n), and √n · log n is below 3.32n (divide by √n: log n against 3.32√n).", result: "f₂ < f₃ < f₁" },
    ], answer: "D", check: "At n = 2¹⁰⁰ the logs are (log n)² = 10⁴, √n · log n = 100 · 2⁵⁰ and 3.32n = 3.32 · 2¹⁰⁰: strictly increasing." },
    { type: "example", id: "a1-e3", level: "gate", title: "GATE CS 2017 (afternoon), Q61 · 2 marks · the loop j += i", file: "gate2017_an_q61.txt", given: `for (i = 1; i <= n; i++)
    for (j = 1; j < n; j += i)
        printf("%d %d", i, j);
Time complexity of fun in Θ notation?
A) Θ(n√n)   B) Θ(n²)   C) Θ(n log n)   D) Θ(n² log n)`, find: "The complexity.", steps: [
      { say: "For a fixed i the inner loop starts at 1 and steps by i up to n: about n/i iterations.", result: "n/i" },
      { say: "Total = n/1 + n/2 + … + n/n = n · (1 + 1/2 + … + 1/n) = n · Hₙ.", result: "n · Hₙ" },
      { say: "The harmonic number Hₙ is Θ(log n).", result: "Θ(n log n)" },
    ], answer: "C", check: "The program in this chapter counts 22 iterations at n = 8; 8 · H₈ ≈ 21.7." },
    { type: "example", id: "a1-e4", level: "gate", title: "GATE CS 2018 (forenoon), Q42 · 2 marks · the double halving loop", file: "gate2018_fn_q42.txt", given: `unsigned long fun(unsigned long n) {
    unsigned long i, j = 0, sum = 0;
    for (i = n; i > 1; i = i/2) j++;
    for ( ; j > 1; j = j/2) sum++;
    return sum;
}
fun(2^40) returns?   A) 4   B) 5   C) 6   D) 40`, find: "The value returned.", steps: [
      { say: "First loop: i = 2⁴⁰, 2³⁹, …, 2 stays above 1 for 40 steps, so j = 40.", result: "j = 40" },
      { say: "Second loop on j = 40: the values with j > 1 are 40, 20, 10, 5, 2. At j = 1 it stops.", result: "5 passes" },
    ], answer: "B", check: "⌊log₂ 40⌋ = 5. In general the value is ⌊log₂ log₂ n⌋." },
    { type: "example", id: "a1-e5", level: "gate", title: "GATE CS 2026 (afternoon), Q25 · 1 mark · MSQ: which recurrences are Θ(n)", file: "gate2026_an_q25.txt", given: `A) T(n) = T(n−1) + 1, T(1) = 1
B) T(n) = 2T(n/2) + 1, T(1) = 1
C) T(n) = 2T(n/2) + n, T(1) = 1
D) T(n) = T(n−1) + n, T(1) = 1
Which can correspond to an algorithm with time Θ(n)?`, find: "The linear recurrences.", steps: [
      { say: "A unrolls to n ones: Θ(n).", result: "A: Θ(n)" },
      { say: "B: critical function n^(log₂ 2) = n, f = 1 is smaller by a polynomial: case 1, Θ(n).", result: "B: Θ(n)" },
      { say: "C is case 2: Θ(n log n). D sums 1 + 2 + … + n: Θ(n²).", result: "C, D are not" },
    ], answer: "A, B", check: "Count leaves: B has n leaves, each costing 1." },
    { type: "example", id: "a1-e6", level: "gate", title: "GATE CS 2021 (forenoon), Q50 · 2 marks · an unequal split", file: "gate2021_fn_q50.txt", given: `T(n) = T(⌈n/2⌉) + T(⌊2n/5⌋) + 7n for n > 0, T(0) = 1.
A) Θ(n^(5/2))   B) Θ(n log n)   C) Θ(n)   D) Θ((log n)^(5/2))`, find: "The order of T(n).", steps: [
      { say: "The sizes of the two calls add to n/2 + 2n/5 = 0.9n, which is less than n.", result: "0.9 < 1" },
      { say: "So level k of the tree costs at most 7n · 0.9ᵏ. Summing this decreasing geometric series gives at most 70n.", result: "T(n) ≤ 70n" },
      { say: "The root alone costs 7n, so T(n) ≥ 7n.", result: "Θ(n)" },
    ], answer: "C", check: "If the fractions were 1/2 and 1/2 the answer would be n log n; if 1/2 and 3/5 it would be polynomially larger than n." },
    { type: "example", id: "a1-e7", level: "gate", title: "GATE CS 2021 (afternoon), Q55 · 2 marks · which Master-theorem statement is correct", file: "gate2021_an_q55.txt", given: `T(n) = a · T(⌈n/b⌉) + f(n), a ≥ 1, b > 1.
A) f = n log₂ n, then T = Θ(n log₂ n)
B) f = n / log₂ n, then T = Θ(log₂ n)
C) f = O(n^(log_b a − ε)) for some ε > 0, then T = Θ(n^(log_b a))
D) f = Θ(n^(log_b a)), then T = Θ(n^(log_b a))`, find: "The correct statement.", steps: [
      { say: "D is case 2 with k = 0, which gives an extra log factor: Θ(n^(log_b a) · log n). D is false.", result: "D false" },
      { say: "A and B name f but not a and b, and the answer depends on them: for a = 2, b = 2 the first gives Θ(n log² n) and the second Θ(n log log n). Both are false.", result: "A, B false" },
      { say: "C is exactly case 1.", result: "C true" },
    ], answer: "C", check: "Check A with a = b = 2: the extended case 2 gives n log² n, not n log n." },
    { type: "example", id: "a1-e8", level: "gate", title: "GATE CS 2026 (forenoon), Q17 · 1 mark · two coupled recurrences", file: "gate2026_fn_q17.txt", given: `T₁(n) = 4T₁(n/2) + T₂(n),  T₂(n) = 5T₂(n/4) + Θ(log₂ n),  both 1 for n ≤ 1.
A) T₁ = Θ(n²)   B) Θ(n² log n)   C) Θ(n^(log₄ 5))   D) Θ(n^(log₄ 5) log n)`, find: "The order of T₁.", steps: [
      { say: "T₂: critical function n^(log₄ 5) ≈ n^1.16; f = log n is polynomially smaller, case 1.", result: "T₂ = Θ(n^(log₄ 5))" },
      { say: "T₁: critical function n^(log₂ 4) = n². f = T₂ ≈ n^1.16 is polynomially smaller than n², case 1.", result: "T₁ = Θ(n²)" },
    ], answer: "A", check: "log₄ 5 = ln 5 / ln 4 ≈ 1.161, below 2." },
    { type: "example", id: "a1-e9", level: "gate", title: "GATE CS 2025 (forenoon), Q20 · 1 mark · T(n) = 2T(n−1) + n·2ⁿ", file: "gate2025_fn_q20.txt", given: `T(n) = 2T(n−1) + n·2ⁿ for n > 0, T(0) = 1.
A) Θ(n² 2ⁿ)   B) Θ(n 2ⁿ)   C) Θ((log n)² 2ⁿ)   D) Θ(4ⁿ)`, find: "The order of T(n).", steps: [
      { say: "Put T(n) = 2ⁿ·U(n). Then 2ⁿU(n) = 2·2ⁿ⁻¹U(n−1) + n·2ⁿ.", result: "U(n) = U(n−1) + n" },
      { say: "U(n) = n + (n−1) + … + 1 + U(0) = Θ(n²).", result: "U = Θ(n²)" },
      { say: "So T(n) = 2ⁿ · Θ(n²).", result: "Θ(n² 2ⁿ)" },
    ], answer: "A", check: "Numerically T(n)/(n²·2ⁿ) is 0.56 at n = 10, 0.505 at n = 100 and tends to 1/2." },
    { type: "example", id: "a1-e10", level: "gate", title: "GATE CS 2024 (forenoon), Q57 · 2 marks · T(n) = √n·T(√n) + n", file: "gate2024_fn_q57.txt", given: `T(n) = √n · T(√n) + n for n > 1, T(1) = 1.
A) Θ(n log log n)   B) Θ(n log n)   C) Θ(n² log n)   D) Θ(n² log log n)`, find: "The order of T(n).", steps: [
      { say: "Put T(n) = n·U(n). Then n·U(n) = √n · √n · U(√n) + n = n·U(√n) + n.", result: "U(n) = U(√n) + 1" },
      { say: "Each step takes a square root; the exponent halves until the value is constant: log log n steps.", result: "U = Θ(log log n)" },
    ], answer: "A", check: "The tempting Θ(n log n) comes from treating √n as n/2." },

    { type: "trap", wrong: "A loop nested inside a loop is always Θ(n²).", tempting: "Two loops each run to n, so n times n.", whyWrong: "The inner loop may run fewer times as the outer variable grows. In 'for i = 1..n, for j = 1; j < n; j += i' the inner loop runs n/i times, and the total is n·Hₙ = Θ(n log n). In 'for n halving, inner loop runs n times' the total is a geometric series, Θ(n).", rule: "Write the total as a sum over the outer variable, then evaluate the sum.", ex: { text: "n = 1024, outer halves, inner runs n times: total 2046, not 1024 × 10 = 10240." } },
    { type: "trap", wrong: "T(n) = 2T(√n) + 1 is Θ(log log n).", tempting: "Taking a square root each time gives log log n steps.", whyWrong: "log log n is the DEPTH. With two calls at each level the number of leaves doubles at each level, so there are 2^(log log n) = log n leaves, each costing 1: the total is Θ(log n). With ONE call it would be log log n.", rule: "Depth log log n, but count the calls: one call gives log log n, two calls give log n.", ex: { text: "n = 2⁶⁴: depth 6 (64, 32, 16 ... in the exponent); 2⁶ = 64 leaves = log n." } },

    { type: "gate", text: "Real GATE questions solved in this chapter: 2026 AN Q24, Q25 · 2026 FN Q17 · 2025 FN Q20 · 2024 FN Q20, Q57 · 2023 FN Q29, Q54 · 2022 FN Q11 · 2021 FN Q50, Q61 · 2021 AN Q55 · 2020 FN Q34 · 2018 FN Q42, Q55 · 2017 FN Q21 · 2017 AN Q19, Q50, Q61." },
    { type: "recall", cards: [
      { q: "O, Ω, Θ in one line each?", a: "O: at most; Ω: at least; Θ: the same order (both)." },
      { q: "How do you decide f = o(g)?", a: "The ratio f(n)/g(n) tends to 0." },
      { q: "What is log(n!)?", a: "Θ(n log n)." },
      { q: "What is 2^(log₂ n)?", a: "Exactly n." },
      { q: "Order: log n, √n, n, n log n, n², 2ⁿ, n!", a: "That order, slowest to fastest." },
      { q: "A loop with i = i/2 runs how often?", a: "About log₂ n times." },
      { q: "1 + 1/2 + … + 1/n?", a: "Θ(log n), the harmonic series." },
      { q: "Master theorem: first step?", a: "Compute the critical function n^(log_b a) and compare it with f(n)." },
      { q: "T(n) = T(αn) + T(βn) + cn with α + β < 1?", a: "Θ(n): the root dominates." },
      { q: "T(n) = 2T(n − 1) + 1?", a: "Θ(2ⁿ)." },
      { q: "T(n) = T(√n) + 1?", a: "Θ(log log n)." },
      { q: "T(n) = 2T(n/2) + n/log n: can the Master theorem solve it?", a: "No: it falls in a gap; the tree gives Θ(n log log n)." },
    ] },
    { type: "check", questions: [
      { id: "a1c1", kind: "NAT", marks: 1, q: "for (i = 1; i <= n; i = i * 2) with n = 1024: how many times does the body run?", answer: "11", solution: "i = 1, 2, 4, …, 1024: eleven values." },
      { id: "a1c2", kind: "MCQ", marks: 1, q: "Which is true for f(n) = n log n and g(n) = n²?", options: ["f = Ω(g)", "f = o(g)", "f = Θ(g)", "g = O(f)"], answer: "B", solution: "f/g = (log n)/n tends to 0, so f = o(g)." },
      { id: "a1c3", kind: "MCQ", marks: 1, q: "log₂(n!) is", options: ["Θ(n)", "Θ(n log n)", "Θ(n²)", "Θ(log n)"], answer: "B", solution: "The product has n factors, half of them at least n/2." },
      { id: "a1c4", kind: "MSQ", marks: 2, q: "Which recurrences are Θ(n log n)?", options: ["T(n) = 2T(n/2) + n", "T(n) = T(n/2) + n", "T(n) = 3T(n/3) + n", "T(n) = 4T(n/2) + n"], answer: "A, C", solution: "a = b and f = n in A and C (case 2). B is Θ(n); D is Θ(n²)." },
      { id: "a1c5", kind: "NAT", marks: 2, q: "T(n) = T(n − 1) + 2 with T(1) = 1. What is T(50)?", answer: "99", solution: "T(n) = 2n − 1; T(50) = 99." },
      { id: "a1c6", kind: "MCQ", marks: 2, q: "T(n) = 3T(n/3) + n²", options: ["Θ(n)", "Θ(n log n)", "Θ(n²)", "Θ(n³)"], answer: "C", solution: "Critical function n; f = n² is polynomially larger, and 3(n/3)² = n²/3 ≤ n²/3 satisfies regularity: case 3." },
      { id: "a1c7", kind: "MCQ", marks: 2, q: "T(n) = T(√n) + 1, T(2) = 1. Then T(n) is", options: ["Θ(log log n)", "Θ(log n)", "Θ(√n)", "Θ(n)"], answer: "A", solution: "Each call takes the square root; the exponent halves each time." },
      { id: "a1c8", kind: "NAT", marks: 2, q: "T(n) = T(n/2) + T(n/4) + n. If T(n) = c·n for large n, what is c? (T(n) = T(n/2) + T(n/4) + n gives c = c/2 + c/4 + 1)", answer: "4", solution: "c = 0.75c + 1, so c = 4." },
    ] },
    { type: "figure", id: "a1-f4", caption: "The recursion tree of T(n) = 2T(n/2) + n, one level at a time. Case 2 of the master theorem: equal work at every level.", alt: "A recursion tree drawn one level at a time with the cost of each level.", fig: {"kind": "frames", "title": "Recursion tree of T(n) = 2T(n/2) + n, level by level", "frames": [{"caption": "Level 0 is drawn. Its cost is 8 (1 node of cost 8 each). Level sums so far: 8.", "fig": {"kind": "tree", "title": "T(n) = 2T(n/2) + n, n = 8", "root": {"label": "cost 8", "tone": "ok"}, "note": "sum of levels so far: 8"}}, {"caption": "Level 1 is drawn. Its cost is 8 (2 nodes of cost 4 each). Level sums so far: 8, 8.", "fig": {"kind": "tree", "title": "T(n) = 2T(n/2) + n, n = 8", "root": {"label": "cost 8", "kids": [{"label": "cost 4", "tone": "ok"}, {"label": "cost 4", "tone": "ok"}]}, "note": "sum of levels so far: 16"}}, {"caption": "Level 2 is drawn. Its cost is 8 (4 nodes of cost 2 each). Level sums so far: 8, 8, 8.", "fig": {"kind": "tree", "title": "T(n) = 2T(n/2) + n, n = 8", "root": {"label": "cost 8", "kids": [{"label": "cost 4", "kids": [{"label": "cost 2", "tone": "ok"}, {"label": "cost 2", "tone": "ok"}]}, {"label": "cost 4", "kids": [{"label": "cost 2", "tone": "ok"}, {"label": "cost 2", "tone": "ok"}]}]}, "note": "sum of levels so far: 24"}}, {"caption": "Level 3 is drawn. Its cost is 8 (8 nodes of cost 1 each). Level sums so far: 8, 8, 8, 8. Every level costs 8, and there are 4 levels (sizes 8, 4, 2, 1): 8 x 4 = 32. In general n per level times log n levels: Theta(n log n). The work is spread evenly, so this is the middle case of the master theorem.", "fig": {"kind": "tree", "title": "T(n) = 2T(n/2) + n, n = 8", "root": {"label": "cost 8", "kids": [{"label": "cost 4", "kids": [{"label": "cost 2", "kids": [{"label": "cost 1", "tone": "ok"}, {"label": "cost 1", "tone": "ok"}]}, {"label": "cost 2", "kids": [{"label": "cost 1", "tone": "ok"}, {"label": "cost 1", "tone": "ok"}]}]}, {"label": "cost 4", "kids": [{"label": "cost 2", "kids": [{"label": "cost 1", "tone": "ok"}, {"label": "cost 1", "tone": "ok"}]}, {"label": "cost 2", "kids": [{"label": "cost 1", "tone": "ok"}, {"label": "cost 1", "tone": "ok"}]}]}]}, "note": "sum of levels so far: 32"}}]} },
    { type: "figure", id: "a1-f5", caption: "The recursion tree of T(n) = 2T(n/2) + n^2, one level at a time. Case 3: the work at the root dominates.", alt: "A recursion tree drawn one level at a time with the cost of each level.", fig: {"kind": "frames", "title": "Recursion tree of T(n) = 2T(n/2) + n^2, level by level", "frames": [{"caption": "Level 0 is drawn. Its cost is 64 (1 node of cost 64 each). Level sums so far: 64.", "fig": {"kind": "tree", "title": "T(n) = 2T(n/2) + n^2, n = 8", "root": {"label": "cost 64", "tone": "ok"}, "note": "sum of levels so far: 64"}}, {"caption": "Level 1 is drawn. Its cost is 32 (2 nodes of cost 16 each). Level sums so far: 64, 32.", "fig": {"kind": "tree", "title": "T(n) = 2T(n/2) + n^2, n = 8", "root": {"label": "cost 64", "kids": [{"label": "cost 16", "tone": "ok"}, {"label": "cost 16", "tone": "ok"}]}, "note": "sum of levels so far: 96"}}, {"caption": "Level 2 is drawn. Its cost is 16 (4 nodes of cost 4 each). Level sums so far: 64, 32, 16.", "fig": {"kind": "tree", "title": "T(n) = 2T(n/2) + n^2, n = 8", "root": {"label": "cost 64", "kids": [{"label": "cost 16", "kids": [{"label": "cost 4", "tone": "ok"}, {"label": "cost 4", "tone": "ok"}]}, {"label": "cost 16", "kids": [{"label": "cost 4", "tone": "ok"}, {"label": "cost 4", "tone": "ok"}]}]}, "note": "sum of levels so far: 112"}}, {"caption": "Level 3 is drawn. Its cost is 8 (8 nodes of cost 1 each). Level sums so far: 64, 32, 16, 8. The level costs are 64, 32, 16, 8, halving each time: the root dominates and the sum is about 2 x 64. Theta(n^2). The work sits at the top, so this is the case where f(n) wins.", "fig": {"kind": "tree", "title": "T(n) = 2T(n/2) + n^2, n = 8", "root": {"label": "cost 64", "kids": [{"label": "cost 16", "kids": [{"label": "cost 4", "kids": [{"label": "cost 1", "tone": "ok"}, {"label": "cost 1", "tone": "ok"}]}, {"label": "cost 4", "kids": [{"label": "cost 1", "tone": "ok"}, {"label": "cost 1", "tone": "ok"}]}]}, {"label": "cost 16", "kids": [{"label": "cost 4", "kids": [{"label": "cost 1", "tone": "ok"}, {"label": "cost 1", "tone": "ok"}]}, {"label": "cost 4", "kids": [{"label": "cost 1", "tone": "ok"}, {"label": "cost 1", "tone": "ok"}]}]}]}, "note": "sum of levels so far: 120"}}]} },
    { type: "figure", id: "a1-f6", caption: "The recursion tree of T(n) = 2T(n/2) + 1, one level at a time. Case 1: the work at the leaves dominates.", alt: "A recursion tree drawn one level at a time with the cost of each level.", fig: {"kind": "frames", "title": "Recursion tree of T(n) = 2T(n/2) + 1, level by level", "frames": [{"caption": "Level 0 is drawn. Its cost is 1 (1 node of cost 1 each). Level sums so far: 1.", "fig": {"kind": "tree", "title": "T(n) = 2T(n/2) + 1, n = 8", "root": {"label": "cost 1", "tone": "ok"}, "note": "sum of levels so far: 1"}}, {"caption": "Level 1 is drawn. Its cost is 2 (2 nodes of cost 1 each). Level sums so far: 1, 2.", "fig": {"kind": "tree", "title": "T(n) = 2T(n/2) + 1, n = 8", "root": {"label": "cost 1", "kids": [{"label": "cost 1", "tone": "ok"}, {"label": "cost 1", "tone": "ok"}]}, "note": "sum of levels so far: 3"}}, {"caption": "Level 2 is drawn. Its cost is 4 (4 nodes of cost 1 each). Level sums so far: 1, 2, 4.", "fig": {"kind": "tree", "title": "T(n) = 2T(n/2) + 1, n = 8", "root": {"label": "cost 1", "kids": [{"label": "cost 1", "kids": [{"label": "cost 1", "tone": "ok"}, {"label": "cost 1", "tone": "ok"}]}, {"label": "cost 1", "kids": [{"label": "cost 1", "tone": "ok"}, {"label": "cost 1", "tone": "ok"}]}]}, "note": "sum of levels so far: 7"}}, {"caption": "Level 3 is drawn. Its cost is 8 (8 nodes of cost 1 each). Level sums so far: 1, 2, 4, 8. The level costs are 1, 2, 4, 8: doubling each time, so the leaves dominate and the sum is 15, close to 2n. Theta(n). The work sits at the bottom, so this is the case where the leaves win.", "fig": {"kind": "tree", "title": "T(n) = 2T(n/2) + 1, n = 8", "root": {"label": "cost 1", "kids": [{"label": "cost 1", "kids": [{"label": "cost 1", "kids": [{"label": "cost 1", "tone": "ok"}, {"label": "cost 1", "tone": "ok"}]}, {"label": "cost 1", "kids": [{"label": "cost 1", "tone": "ok"}, {"label": "cost 1", "tone": "ok"}]}]}, {"label": "cost 1", "kids": [{"label": "cost 1", "kids": [{"label": "cost 1", "tone": "ok"}, {"label": "cost 1", "tone": "ok"}]}, {"label": "cost 1", "kids": [{"label": "cost 1", "tone": "ok"}, {"label": "cost 1", "tone": "ok"}]}]}]}, "note": "sum of levels so far: 15"}}]} },
    { type: "example", id: "a1-v1", level: "gate", title: "GATE CSE 1994, Q1.23 · two functions that change shape", given: "g1(n) = n^3 for 0 <= n <= 10 000 and n^2 for n > 10 000. g2(n) = n for 0 <= n <= 100 and n^3 for n > 100. Which are true? A) g1(n) is O(g2(n))  B) g1(n) is O(n^3)  C) g2(n) is O(g1(n))  D) g2(n) is O(n)", find: "Judge each claim for large n.", steps: [
      {"say": "Big-O only cares about large n, so ignore where each function starts. For large n, g1 is n^2 and g2 is n^3.", "result": "g1 = n^2, g2 = n^3"},
      {"say": "A: n^2 is O(n^3). True. B: n^2 is O(n^3). True (g1 is at most n^3 everywhere). C: n^3 is not O(n^2). False. D: n^3 is not O(n). False.", "result": "A and B"}
    ], answer: "A and B" },
    { type: "example", id: "a1-v2", level: "gate", title: "GATE CSE 1996, Q1.11 · the false statement", given: "Which is false? A) 100 n log n = O(n log n / 100)  B) sqrt(log n) = O(log log n)  C) if 0 < x < y then n^x = O(n^y)  D) 2^n is not O(n^k)", find: "The false claim.", steps: [
      {"say": "A: constants do not matter, so 100 n log n and n log n / 100 are in the same class. True.", "result": "A true"},
      {"say": "B: log log n is much smaller than sqrt(log n). Put m = log n: sqrt(m) against log m. A square root beats a logarithm. So sqrt(log n) is not O(log log n). False.", "result": "B false"},
      {"say": "C: a smaller power is O of a larger power. True. D: exponentials beat every fixed power. True.", "result": "C, D true"}
    ], answer: "B", check: "The same test works for C: n^x / n^y = n^(x-y) tends to 0." },
    { type: "example", id: "a1-v3", level: "gate", title: "GATE CSE 1999, Q2.21 · match the recurrences with their solutions", given: "With T1 = O(1), match M) T_n = T_(n-1) + n, N) T_n = T_(n/2) + n, O) T_n = T_(n/2) + n log n, P) T_n = T_(n-1) + log n to U) O(n), V) O(n log n), W) O(n^2), X) O(log^2 n).", find: "The four solutions.", steps: [
      {"say": "M: add n, n - 1, ..., 1: about n^2 / 2, so O(n^2). That is W.", "result": "M - W"},
      {"say": "N: n + n/2 + n/4 + ... = 2n, so O(n). That is U.", "result": "N - U"},
      {"say": "O: n log n + (n/2) log (n/2) + ... is below 2 n log n, so O(n log n). That is V.", "result": "O - V"},
      {"say": "P: add log n, log (n - 1), ... = log (n!), which is Theta(n log n). That is V as well, not X (X would be T_(n/2) + log n).", "result": "P - V"}
    ], answer: "M-W, N-U, O-V, P-V. None of the four printed options says this; the Volume marks no valid option." },
    { type: "example", id: "a1-v4", level: "gate", title: "GATE CSE 2000, Q2.17 · three fast functions", given: "f(n) = 3 n^(sqrt n), g(n) = 2^(sqrt n log2 n), h(n) = n!. Which is true? A) h is O(f)  B) h is O(g)  C) g is not O(f)  D) f is O(g)", find: "The relation among them.", steps: [
      {"say": "Simplify g: 2^(sqrt n log2 n) = (2^(log2 n))^(sqrt n) = n^(sqrt n). So f = 3 g: they differ only by the constant 3.", "result": "f = 3 g"},
      {"say": "So f is O(g) and g is O(f). D is true and C is false.", "result": "D"},
      {"say": "h = n! is about (n/e)^n, which beats n^(sqrt n) by far. So A and B are false.", "result": "h is bigger"}
    ], answer: "D" },
    { type: "example", id: "a1-v5", level: "gate", title: "GATE CSE 2001, Q1.16 · n squared log n against n log^10 n", given: "f(n) = n^2 log n and g(n) = n (log n)^10. Which is correct? A) f = O(g) and g is not O(f)  B) g = O(f) and f is not O(g)  C) neither  D) both", find: "The relation.", steps: [
      {"say": "Divide: g / f = (log n)^9 / n. A power of n beats any power of log n, so this tends to 0.", "result": "g / f -> 0"},
      {"say": "So g grows more slowly: g = O(f), and f is not O(g).", "result": "B"}
    ], answer: "B", check: "The Volume's answer key has no entry here; the working above settles it." },
    { type: "example", id: "a1-v6", level: "gate", title: "GATE CSE 2003, Q20 · three claims", given: "I) (n + k)^m = Theta(n^m) with constants k and m. II) 2^(n+1) = O(2^n). III) 2^(2n+1) = O(2^n). Which are correct?", find: "The true claims.", steps: [
      {"say": "I: for large n, n + k is about n, so (n + k)^m is about n^m. True.", "result": "I true"},
      {"say": "II: 2^(n+1) = 2 x 2^n, a constant multiple. True.", "result": "II true"},
      {"say": "III: 2^(2n+1) = 2 x 4^n, and 4^n / 2^n = 2^n grows without limit. False.", "result": "III false"}
    ], answer: "I and II" },
    { type: "example", id: "a1-v7", level: "gate", title: "GATE CSE 2004, Q29 · the sorting lower bound", given: "The tightest lower bound on the number of comparisons, in the worst case, for comparison-based sorting is of the order of A) n  B) n^2  C) n log n  D) n log^2 n", find: "The order.", steps: [
      {"say": "A comparison sort is a decision tree with n! leaves. A binary tree with n! leaves has height at least log2 (n!), which is Theta(n log n).", "result": "log2 (n!) = Theta(n log n)"}
    ], answer: "C" },
    { type: "example", id: "a1-v8", level: "gate", title: "GATE CSE 2005, Q37 · the false bound on a recurrence", given: "T(n) = 2T(n/2) + n with T(0) = T(1) = 1. Which is false? A) T = O(n^2)  B) T = Theta(n log n)  C) T = Omega(n^2)  D) T = O(n log n)", find: "The false claim.", steps: [
      {"say": "The solution is Theta(n log n) (see the recursion tree above).", "result": "Theta(n log n)"},
      {"say": "O(n^2) and O(n log n) are true upper bounds. Omega(n^2) is not: n log n is below n^2.", "result": "C is false"}
    ], answer: "C" },
    { type: "example", id: "a1-v9", level: "gate", title: "GATE CSE 2008, Q39 · 2^n, n! and n^(log n)", given: "f(n) = 2^n, g(n) = n!, h(n) = n^(log n). Which is true? A) f = O(g), g = O(h)  B) f = Omega(g), g = O(h)  C) g = O(f), h = O(f)  D) h = O(f), g = Omega(f)", find: "The ordering.", steps: [
      {"say": "Take logarithms. log f = n log 2, log g = n log n - n, log h = (log n)^2.", "result": "n, n log n, (log n)^2"},
      {"say": "(log n)^2 < n < n log n, so h < f < g in growth.", "result": "h < f < g"}
    ], answer: "D", check: "A script comparing the logarithms at n of about 10^130 and 10^260 agreed." },
    { type: "example", id: "a1-v10", level: "gate", title: "GATE CSE 2011, Q37 · the increasing order of four functions", given: "f1 = 2^n, f2 = n^(3/2), f3 = n log2 n, f4 = n^(log2 n). Which option lists them in increasing order? A) f3, f2, f4, f1  B) f3, f2, f1, f4  C) f2, f3, f1, f4  D) f2, f3, f4, f1", find: "The order.", steps: [
      {"say": "n log n is below n^(3/2) because log n is below sqrt n.", "result": "f3 < f2"},
      {"say": "n^(log n) = 2^((log n)^2) grows faster than any polynomial but slower than 2^n (since (log n)^2 < n).", "result": "f2 < f4 < f1"}
    ], answer: "A (f3, f2, f4, f1)" },
    { type: "example", id: "a1-v11", level: "gate", title: "GATE CSE 2012, Q18 · worst case and average case", given: "W(n) and A(n) are the worst-case and average-case times of an algorithm on inputs of size n. Which is always true? A) A = Omega(W)  B) A = Theta(W)  C) A = O(W)  D) A = o(W)", find: "The safe relation.", steps: [
      {"say": "The average over inputs of a size can never exceed the worst input of that size, so A(n) <= W(n). That is A = O(W).", "result": "A <= W"},
      {"say": "A and W may be equal (Theta) but need not be, so B and A are not always true. o(W) is too strong: it fails when A = W.", "result": "only C"}
    ], answer: "C" },
    { type: "example", id: "a1-v12", level: "gate", title: "GATE CSE 2015 Set 3, Q4 · replacing the answer of a sum", given: "The sum of i^3 for i = 0 to n equals X. The equality stays correct if X is replaced by I) Theta(n^4)  II) Theta(n^5)  III) O(n^5)  IV) Omega(n^3).", find: "Which replacements are valid?", steps: [
      {"say": "The sum is (n (n + 1) / 2)^2, which is Theta(n^4).", "result": "Theta(n^4)"},
      {"say": "I is true. II is false (the sum is not of order n^5). III is true (n^4 is below n^5). IV is true (n^4 is above n^3).", "result": "I, III, IV"}
    ], answer: "I or III or IV but not II" },
    { type: "example", id: "a1-v13", level: "gate", title: "GATE CSE 2015 Set 3, Q42 · a function that oscillates", given: "f(n) = n and g(n) = n^(1 + sin n). Which is correct? I) f = O(g)  II) f = Omega(g)", find: "The relations.", steps: [
      {"say": "sin n moves between -1 and 1 forever, so g(n) moves between about n^0 = 1 and n^2.", "result": "g swings from 1 to n^2"},
      {"say": "When sin n is near 1, g is about n^2 and f is not Omega(g). When sin n is near -1, g is about 1 and f is not O(g). Neither holds.", "result": "neither I nor II"}
    ], answer: "Neither I nor II" },
    { type: "example", id: "a1-v14", level: "gate", title: "GATE CSE 2017 Set 1, Q4 · order of 10, sqrt n, n, log2 n and 100/n", given: "Arrange 10, sqrt n, n, log2 n, 100/n in increasing order of asymptotic growth.", find: "The order.", steps: [
      {"say": "100/n shrinks to 0, so it is the smallest. 10 is a constant. log n grows, but slower than sqrt n, which is slower than n.", "result": "100/n < 10 < log n < sqrt n < n"}
    ], answer: "100/n, 10, log2 n, sqrt n, n (option B)", check: "The Volume's key line for this question was not read cleanly; the order above is certain." },
    { type: "example", id: "a1-v15", level: "gate", title: "GATE CSE 2021 Set 1, Q3 · 10^n, n^(log n) and n^(sqrt n)", given: "f1 = 10^n, f2 = n^(log n), f3 = n^(sqrt n). Which is the increasing order? A) f3, f2, f1  B) f2, f1, f3  C) f1, f2, f3  D) f2, f3, f1", find: "The order.", steps: [
      {"say": "Take logarithms: log f1 = n log 10, log f2 = (log n)^2, log f3 = sqrt n log n.", "result": "n, (log n)^2, sqrt n log n"},
      {"say": "(log n)^2 < sqrt n log n < n for large n, so f2 < f3 < f1.", "result": "f2, f3, f1"}
    ], answer: "D", check: "Checked with logarithms at n of about 10^130 and 10^260." },
    { type: "example", id: "a1-v16", level: "gate", title: "GATE CSE 2022, Q1 · the true statement for all functions", given: "Which is TRUE for all positive functions f(n)? A) f(n^2) = Theta((f(n))^2) when f is a polynomial  B) f(n^2) = o((f(n))^2)  C) f(n^2) = O((f(n))^2) when f is exponential  D) f(n^2) = Omega((f(n))^2)", find: "The statement that always holds.", steps: [
      {"say": "If f(n) = n^k, then f(n^2) = n^(2k) = (n^k)^2 = (f(n))^2 exactly. So A is true for polynomials.", "result": "A"},
      {"say": "B, C and D need only one counterexample each: for f(n) = 2^n, f(n^2) = 2^(n^2) is far bigger than (2^n)^2 = 2^(2n), so B and C fail; for f(n) = log n, f(n^2) = 2 log n is much smaller than (log n)^2, so D fails.", "result": "the rest fail"}
    ], answer: "A" },
    { type: "example", id: "a1-v17", level: "gate", title: "GATE CSE 2023, Q19 · f = n and g = n^2", given: "Which of these are true? A) f in O(g)  B) f in Omega(g)  C) f in o(g)  D) f in Theta(g)", find: "The true relations.", steps: [
      {"say": "n grows slower than n^2. So n is O(n^2) and, strictly, o(n^2). It is not Omega or Theta of n^2.", "result": "A and C"}
    ], answer: "A and C" },
    { type: "example", id: "a1-v18", level: "gate", title: "GATE CSE 2023, Q44 · two pseudocode functions", given: "Function_1: while n > 1: for i = 1 to n: x = x + 1; then n = floor (n/2). Function_2: for i = 1 to 100 n: x = x + 1. f1(n) and f2(n) count the executions of x = x + 1. Which are true? A) f1 in Theta(f2)  B) f1 in o(f2)  C) f1 in omega(f2)  D) f1 in O(n)", find: "The relation of the counts.", steps: [
      {"say": "Function_1 runs the inner loop n times, then n/2, then n/4, and so on: n + n/2 + n/4 + ... < 2n. So f1 = Theta(n).", "result": "f1 = Theta(n)"},
      {"say": "Function_2 runs exactly 100 n times: f2 = Theta(n).", "result": "f2 = Theta(n)"},
      {"say": "So f1 in Theta(f2) (A) and f1 in O(n) (D); o and omega need a strict gap, which is not there.", "result": "A and D"}
    ], answer: "A and D", check: "A script counted f1 = 2n - 1 style sums for n = 2^10, 2^16, 2^20." },
    { type: "example", id: "a1-v19", level: "gate", title: "GATE IT 2004, Q55 · the false statement among four", given: "f = O(g), g is not O(f), g = O(h) and h = O(g). Which is false? A) f + g = O(h + h)  B) f = O(h)  C) h is not O(f)  D) f h is not O(g h)", find: "The false one.", steps: [
      {"say": "g and h are in the same class (each is O of the other), and f is strictly smaller than g. So f is below h too.", "result": "f < g = h"},
      {"say": "A is true, B is true, C is true (h is bigger than f). D claims f h is not O(g h), but f = O(g) gives f h = O(g h): false.", "result": "D false"}
    ], answer: "D" },
    { type: "example", id: "a1-v20", level: "gate", title: "GATE IT 2008, Q10 · five functions in order", given: "Arrange in increasing order: a) n^(1/3), b) e^n, c) n^(7/4), d) n log^9 n, e) 1.0000001^n.", find: "The order.", steps: [
      {"say": "Polynomials first: n^(1/3), then n log^9 n (almost n), then n^(7/4). The last step uses that n^(3/4) beats (log n)^9 for large n, although only beyond n of about 2^80.", "result": "a, d, c"},
      {"say": "Exponentials after every polynomial, and a smaller base is slower: 1.0000001^n before e^n.", "result": "e, b"}
    ], answer: "a, d, c, e, b (option A)", check: "Checked with logarithms at n of about 10^130 and 10^260. Both crossovers (log^9 n against n^(3/4), and 1.0000001^n against a polynomial) happen only at very large n, but the order is an order of limits." },
    { type: "example", id: "a1-v21", level: "gate", title: "GATE CSE 1987, Q10a · T(n) = T(n-1) + n", given: "Solve T(n) = T(n-1) + n with T(1) = 1.", find: "A closed form.", steps: [
      {"say": "Unroll: T(n) = n + (n - 1) + (n - 2) + ... + 2 + T(1).", "result": "an arithmetic sum"},
      {"say": "T(1) = 1 completes the sum 1 + 2 + ... + n = n (n + 1) / 2.", "result": "n (n + 1) / 2"}
    ], answer: "T(n) = n (n + 1) / 2 = Theta(n^2)" },
    { type: "example", id: "a1-v22", level: "gate", title: "GATE CSE 1988, Q13iv · T(n) = T(n/2) + 1", given: "Solve T(n) = T(n/2) + 1 with T(1) = 1.", find: "The solution.", steps: [
      {"say": "Each step halves n and costs 1. From n down to 1 takes log2 n steps (take n a power of 2).", "result": "log2 n steps"},
      {"say": "T(n) = 1 + log2 n.", "result": "1 + log2 n"}
    ], answer: "T(n) = log2 n + 1 = Theta(log n)" },
    { type: "example", id: "a1-v23", level: "gate", title: "GATE CSE 1989, Q13b · T(n) = sqrt(n) + T(n/2)", given: "Solve T(n) = sqrt(n) + T(n/2), T(1) = 1.", find: "The order of growth.", steps: [
      {"say": "Unroll with n = 2^k: sqrt(n) + sqrt(n/2) + sqrt(n/4) + ... = sqrt(n) (1 + 1/sqrt 2 + 1/2 + ...).", "result": "a geometric series"},
      {"say": "The ratio is 1 / sqrt 2, so the sum is at most sqrt(n) x 1 / (1 - 1/sqrt 2) = (2 + sqrt 2) sqrt(n), about 3.41 sqrt(n).", "result": "bounded multiple of sqrt n"}
    ], answer: "T(n) = Theta(sqrt n); exactly, for n = 2^k, T(n) = sqrt 2 (sqrt(n) - 1) / (sqrt 2 - 1) + 1.", check: "A script checked the closed form for k up to 19." },
    { type: "example", id: "a1-v24", level: "gate", title: "GATE CSE 1990, Q17a · the harmonic recurrence", given: "T(n) = ((n + 1) / n) T(n - 1) + 1 for n >= 2, T(1) = 1. Express T(n) with the harmonic number H_n and give its order.", find: "T(n) in terms of H_n.", steps: [
      {"say": "Divide by n + 1: T(n) / (n + 1) = T(n - 1) / n + 1 / (n + 1). Let S(n) = T(n) / (n + 1), so S(n) = S(n - 1) + 1 / (n + 1) and S(1) = 1/2.", "result": "a telescoping sum"},
      {"say": "S(n) = 1/2 + 1/3 + ... + 1/(n + 1) = H_(n+1) - 1.", "result": "H_(n+1) - 1"},
      {"say": "So T(n) = (n + 1) (H_(n+1) - 1) = (n + 1) H_n - n. Since H_n is about ln n, T(n) = Theta(n log n).", "result": "(n + 1) H_n - n"}
    ], answer: "T(n) = (n + 1) H_n - n = Theta(n log n)", check: "A script checked this with exact fractions for n up to 29." },
    { type: "example", id: "a1-v25", level: "gate", title: "GATE CSE 1992, Q7a and Q7b · the function F(n)", given: "The code: F1 = 1; if n = 1 then F = 3; else for i = 1 to n: C = 0; for j = 1 to n - 1: C = C + 1; F1 = F1 x C; end; F = F1. Derive the recurrence for F(n) and solve it.", find: "The value F(n) and its cost.", steps: [
      {"say": "The inner loop adds 1 to C exactly n - 1 times, so after it C = n - 1.", "result": "C = n - 1"},
      {"say": "The outer loop multiplies F1 by C once per value of i, n times in all. So F1 = (n - 1)^n.", "result": "F(n) = (n - 1)^n"},
      {"say": "As a recurrence: F(1) = 3 and, for n > 1, F(n) = (n - 1)^n. The pseudocode itself has no recursive call, so the 'recurrence' is this definition. The running time is n (n - 1) steps, Theta(n^2).", "result": "closed form"}
    ], answer: "F(n) = (n - 1)^n for n > 1, F(1) = 3. Time Theta(n^2).", check: "The printed code is not recursive; the question only needs the value and the count." },
    { type: "example", id: "a1-v26", level: "gate", title: "GATE CSE 1993, Q15 · the recursive bubble sort", given: "The procedure runs a loop i = 1 to n - 1 with one if-then comparison per pass, then calls itself with n - 1. Let a_n be the number of times the if-then statement runs. Set up the recurrence and solve it.", find: "a_n.", steps: [
      {"say": "One call with value n runs the loop n - 1 times (n - 1 comparisons), then the recursive call does a_(n-1).", "result": "a_n = a_(n-1) + (n - 1)"},
      {"say": "The call with n = 1 does no comparison: a_1 = 0.", "result": "a_1 = 0"},
      {"say": "Sum: (n - 1) + (n - 2) + ... + 1 = n (n - 1) / 2.", "result": "n (n - 1) / 2"}
    ], answer: "a_n = a_(n-1) + n - 1, a_1 = 0, so a_n = n (n - 1) / 2" },
    { type: "example", id: "a1-v27", level: "gate", title: "GATE CSE 1994, Q1.7 · binary search recurrence", given: "The recurrence for the complexity of binary search is A) T(n) = 2T(n/2) + k  B) T(n) = T(n/2) + k  C) T(n) = T(n/2) + log n  D) T(n) = T(n/2) + n", find: "The recurrence.", steps: [
      {"say": "Binary search does a constant amount of work (one comparison) and then searches one half.", "result": "T(n/2) + k"}
    ], answer: "B" },
    { type: "example", id: "a1-v28", level: "gate", title: "GATE CSE 1996, Q2.12 · T(n) = 3T(n/4) + n", given: "T(1) = 2 and T(n) = 3T(n/4) + n. The solution is A) O(n)  B) O(log n)  C) O(n^(3/4))  D) none of these", find: "The order.", steps: [
      {"say": "a = 3, b = 4, so n^(log_4 3) = n^0.79. The work per node, f(n) = n, is bigger than n^0.79 by a polynomial factor.", "result": "f(n) is larger"},
      {"say": "Case 3 of the master theorem (the regularity condition 3 (n/4) <= (3/4) n holds): T(n) = Theta(n). So T(n) = O(n).", "result": "Theta(n)"}
    ], answer: "A" },
    { type: "example", id: "a1-v29", level: "gate", title: "GATE CSE 1997, Q15 · F(n, m) from Pascal's rule", given: "F(n, m) = 1 if n <= 0 or m <= 0, else F(n - 1, m) + F(n, m - 1). (a) F(n, 2)? (b) F(n, m)? (c) How many calls are made to F, including the first, when evaluating F(n, m)?", find: "The three values.", steps: [
      {"say": "Try small cases. F(n, 1) = F(n - 1, 1) + 1 gives F(n, 1) = n + 1. Then F(n, 2) = F(n - 1, 2) + F(n, 1) = F(n - 1, 2) + n + 1 with F(0, 2) = 1, so F(n, 2) = 1 + 2 + 3 + ... + (n + 1) = (n + 1)(n + 2) / 2.", "result": "(a) (n + 1)(n + 2) / 2"},
      {"say": "This is the binomial C(n + 2, 2). In general F(n, m) counts the paths of n + m steps with n of one kind and m of the other: C(n + m, m).", "result": "(b) C(n + m, m)"},
      {"say": "Every call that is not a leaf makes two calls, and the leaves return 1 each. Counting leaves = F(n, m) and inner calls = F(n, m) - 1 gives 2 C(n + m, m) - 1 calls.", "result": "(c) 2 C(n + m, m) - 1"}
    ], answer: "(a) (n + 1)(n + 2) / 2  (b) C(n + m, m)  (c) 2 C(n + m, m) - 1", check: "A script ran the function and the call count for n, m up to 6." },
    { type: "example", id: "a1-v30", level: "gate", title: "GATE CSE 1997, Q4.6 · T(n) = 2T(n/2) + sqrt n", given: "T(1) = 1 and T(n) = 2T(floor (n/2)) + sqrt n. Which is true? A) T = O(sqrt n)  B) T = O(n)  C) T = O(log n)  D) none", find: "The bound.", steps: [
      {"say": "a = 2, b = 2, so n^(log_2 2) = n. The work sqrt n is smaller than n by a polynomial factor: case 1 gives T(n) = Theta(n).", "result": "Theta(n)"},
      {"say": "So T = O(n) holds, but O(sqrt n) and O(log n) fail.", "result": "B"}
    ], answer: "B" },
    { type: "example", id: "a1-v31", level: "gate", title: "GATE CSE 1998, Q6a · x_n = 2 x_(n-1) - 1", given: "Solve x_n = 2 x_(n-1) - 1 for n > 1, x_1 = 2.", find: "A closed form.", steps: [
      {"say": "Write the first values: x_1 = 2, x_2 = 3, x_3 = 5, x_4 = 9. The differences from 1 are 1, 2, 4, 8.", "result": "x_n - 1 doubles"},
      {"say": "So x_n - 1 = 2^(n-1): check x_n - 1 = 2 (x_(n-1) - 1).", "result": "x_n = 2^(n-1) + 1"}
    ], answer: "x_n = 2^(n-1) + 1", check: "Checked for n up to 11." },
    { type: "example", id: "a1-v32", level: "gate", title: "GATE CSE 2002, Q1.3 · T(2^k) = 3 T(2^(k-1)) + 1", given: "T(2^k) = 3 T(2^(k-1)) + 1, T(1) = 1. The solution is A) 2^k  B) (3^(k+1) - 1) / 2  C) 3^(log2 k)  D) 2^(log3 k)", find: "The closed form.", steps: [
      {"say": "Let U(k) = T(2^k). Then U(k) = 3 U(k - 1) + 1 with U(0) = 1.", "result": "U(k) = 3 U(k-1) + 1"},
      {"say": "Unroll: 1 + 3 + 9 + ... + 3^k, a geometric sum equal to (3^(k+1) - 1) / 2.", "result": "(3^(k+1) - 1) / 2"}
    ], answer: "B" },
    { type: "example", id: "a1-v33", level: "gate", title: "GATE CSE 2002, Q2.11 · repeated square roots", given: "A(n): if n <= 2 return 1, else return A(ceil (sqrt n)). The running time is A) O(n)  B) O(log n)  C) O(log log n)  D) O(1)", find: "The order.", steps: [
      {"say": "Each call replaces n by about sqrt n, so the size goes n, n^(1/2), n^(1/4), n^(1/8), ... After k calls it is n^(1/2^k).", "result": "n^(1/2^k)"},
      {"say": "It stops when n^(1/2^k) <= 2, that is 2^k >= log2 n, so k = log2 log2 n.", "result": "log log n calls"}
    ], answer: "C" },
    { type: "example", id: "a1-v34", level: "gate", title: "GATE CSE 2003, Q35 · summing floor of square roots", given: "T(1) = 1, T(n + 1) = T(n) + floor (sqrt (n + 1)) for n >= 1. The value of T(m^2) for m >= 1 is A) (m/6)(21 m - 39) + 4  B) (m/6)(4 m^2 - 3 m + 5)  C) (m/2)(3 m^2.5 - 11 m + 20) - 5  D) (m/6)(5 m^3 - 34 m^2 + 137 m - 104) + 5/6", find: "T(m^2).", steps: [
      {"say": "T(m^2) = sum of floor (sqrt j) for j = 1 to m^2. The terms equal k for the 2k + 1 values of j from k^2 to (k + 1)^2 - 1.", "result": "blocks of 2k + 1 equal terms"},
      {"say": "So T(m^2) = sum for k = 1 to m - 1 of k (2k + 1), plus the last term floor (sqrt (m^2)) = m.", "result": "sum + m"},
      {"say": "Evaluate: 2 (m - 1) m (2m - 1) / 6 + (m - 1) m / 2 + m, which simplifies to (m/6)(4 m^2 - 3 m + 5).", "result": "(m/6)(4 m^2 - 3 m + 5)"}
    ], answer: "B", check: "A script compared this formula with a direct sum for m up to 29." },
    { type: "example", id: "a1-v35", level: "gate", title: "GATE CSE 2004, Q83 · two recursive calls", given: "int recursive (int n) { if (n == 1) return 1; else return recursive (n - 1) + recursive (n - 1); } The time complexity is A) O(n)  B) O(n log n)  C) O(n^2)  D) O(2^n)", find: "The order.", steps: [
      {"say": "T(n) = 2 T(n - 1) + 1. Each call makes two calls on a problem one smaller, so the number of calls doubles at each of n levels: 1 + 2 + 4 + ... + 2^(n-1) = 2^n - 1.", "result": "2^n - 1"}
    ], answer: "D" },
    { type: "example", id: "a1-v36", level: "gate", title: "GATE CSE 2004, Q84 · T(n) = 2T(n - 1) + n", given: "T(1) = 1, T(n) = 2 T(n - 1) + n for n >= 2. It evaluates to A) 2^(n+1) - n - 2  B) 2^n - n  C) 2^(n+1) - 2n - 2  D) 2^n + n", find: "The closed form.", steps: [
      {"say": "Compute small values: T(1) = 1, T(2) = 2 + 2 = 4, T(3) = 8 + 3 = 11, T(4) = 22 + 4 = 26.", "result": "1, 4, 11, 26"},
      {"say": "Test option A: 2^(n+1) - n - 2 gives 1, 4, 11, 26. The other options fail at n = 2 (B gives 2, C gives 2, D gives 6).", "result": "A"}
    ], answer: "A", check: "A script checked A for n up to 29." },
    { type: "example", id: "a1-v37", level: "gate", title: "GATE CSE 2006, Q51 · T(n) = 2T(sqrt n) + 1", given: "T(n) = 2 T(sqrt n) + 1, T(1) = 1. Which is true? A) Theta(log log n)  B) Theta(log n)  C) Theta(sqrt n)  D) Theta(n)", find: "The order.", steps: [
      {"say": "Put n = 2^m. Then sqrt n = 2^(m/2) and S(m) = T(2^m) satisfies S(m) = 2 S(m/2) + 1.", "result": "S(m) = 2 S(m/2) + 1"},
      {"say": "By the master theorem, S(m) = Theta(m) (the leaves win). Since m = log n, T(n) = Theta(log n).", "result": "Theta(log n)"}
    ], answer: "B" },
    { type: "example", id: "a1-v38", level: "gate", title: "GATE CSE 2008, Q78 and Q79 · binary strings with no two zeros in a row", given: "x_n is the number of binary strings of length n with no consecutive 0s. Which recurrence does x_n satisfy, and what is x_5?", find: "The recurrence and x_5.", steps: [
      {"say": "A string of length n ends in 1 or in 10. If it ends in 1, the first n - 1 symbols are any good string: x_(n-1) ways. If it ends in 0, the symbol before is 1 (it cannot be 0), and the first n - 2 symbols are any good string: x_(n-2) ways.", "result": "x_n = x_(n-1) + x_(n-2)"},
      {"say": "x_1 = 2 (0, 1) and x_2 = 3 (01, 10, 11). Then x_3 = 5, x_4 = 8, x_5 = 13.", "result": "x_5 = 13"}
    ], answer: "Recurrence: option D. x_5 = 13, which is none of the printed options 5, 7, 8, 16 (the Volume marks no key).", check: "A script counted the strings for n = 1 to 6: 2, 3, 5, 8, 13, 21." },
    { type: "example", id: "a1-v39", level: "gate", title: "GATE CSE 2009, Q35 · T(n) = T(n/3) + cn", given: "T(n) = n for n <= 3, T(n) = T(n/3) + cn otherwise. The complexity is A) Theta(n)  B) Theta(n log n)  C) Theta(n^2)  D) Theta(n^2 log n)", find: "The order.", steps: [
      {"say": "One subproblem of size n / 3, with work cn above. The work at the top, cn, is larger than the cost n^(log_3 1) = 1 of the leaves, and the work shrinks by a third each level.", "result": "geometric decrease"},
      {"say": "cn + cn/3 + cn/9 + ... = 1.5 cn, so T(n) = Theta(n).", "result": "Theta(n)"}
    ], answer: "A" },
    { type: "example", id: "a1-v40", level: "gate", title: "GATE CSE 2012, Q16 · the recurrence of the Towers of Hanoi", given: "The recurrence for the optimal time of the Towers of Hanoi with n discs is A) T(n) = 2T(n-2) + 2  B) 2T(n-1) + n  C) 2T(n/2) + 1  D) 2T(n-1) + 1", find: "The recurrence.", steps: [
      {"say": "Move n - 1 discs aside (T(n-1)), move the big disc (1 move), move n - 1 discs back (T(n-1)).", "result": "T(n) = 2 T(n-1) + 1"}
    ], answer: "D", check: "Solving it gives 2^n - 1 moves." },
    { type: "example", id: "a1-v41", level: "gate", title: "GATE CSE 2014 Set 2, Q13 · T(n) = 2T(n/2) + log n", given: "T(1) = 1 and T(n) = 2T(n/2) + log n. The solution is A) Theta(n)  B) Theta(n log n)  C) Theta(n^2)  D) Theta(log n)", find: "The order.", steps: [
      {"say": "a = 2, b = 2, so the leaves cost n. The work log n is far smaller than n (below n^(1 - e)): leaves win.", "result": "case 1"},
      {"say": "So T(n) = Theta(n).", "result": "Theta(n)"}
    ], answer: "A" },
    { type: "example", id: "a1-v42", level: "gate", title: "GATE CSE 2015 Set 1, Q49 · bit strings with two consecutive 1s", given: "a_n is the number of bit strings of length n containing two consecutive 1s. Which recurrence holds? A) a_(n-2) + a_(n-1) + 2^(n-2)  B) a_(n-2) + 2 a_(n-1) + 2^(n-2)  C) 2 a_(n-2) + a_(n-1) + 2^(n-2)  D) 2 a_(n-2) + 2 a_(n-1) + 2^(n-2)", find: "The recurrence.", steps: [
      {"say": "Look at the first symbol. If it is 0, the rest (n - 1 symbols) must contain 11: a_(n-1) strings.", "result": "a_(n-1)"},
      {"say": "If it starts with 10, the rest (n - 2 symbols) must contain 11: a_(n-2) strings.", "result": "a_(n-2)"},
      {"say": "If it starts with 11, the string already has two 1s in a row, and the other n - 2 symbols are free: 2^(n-2) strings.", "result": "2^(n-2)"}
    ], answer: "A", check: "A script counted strings for n up to 10 and the identity held." },
    { type: "example", id: "a1-v43", level: "gate", title: "GATE CSE 2015 Set 3, Q39 · how many times get() is called", given: "void get (int n) { if (n < 1) return; get (n - 1); get (n - 3); printf (\"%d\", n); } How many times is get() invoked when get (6) is called, counting that call? A) 15  B) 25  C) 35  D) 45", find: "The number of invocations.", steps: [
      {"say": "Let C(n) be the calls made by get (n), including itself. C(n) = 1 for n < 1 (it returns at once). For n >= 1, C(n) = 1 + C(n-1) + C(n-3).", "result": "C(n) = 1 + C(n-1) + C(n-3)"},
      {"say": "Values: C(0) = C(-1) = C(-2) = 1; C(1) = 1 + 1 + 1 = 3; C(2) = 1 + 3 + 1 = 5; C(3) = 1 + 5 + 1 = 7; C(4) = 1 + 7 + 3 = 11; C(5) = 1 + 11 + 5 = 17; C(6) = 1 + 17 + 7 = 25.", "result": "C(6) = 25"}
    ], answer: "B (25)" },
    { type: "example", id: "a1-v44", level: "gate", title: "GATE CSE 2016 Set 2, Q39 · the flowchart A(n)", given: "The flowchart of A(n) is: start, call A(n/2), then a decision. One branch calls A(n/2) and returns. The other branch calls A(n/2) twice, then a decision: one branch returns, the other calls A(n/2) and reaches a third decision, whose two branches either call A(n/2) and return or return at once. All other statements take O(1). If the worst case is O(n^alpha), the least alpha to two decimal places is", find: "alpha.", steps: [
      {"say": "Count the calls on the longest path: 1 (first call) + 2 (the two calls on the right-hand branch) + 1 (after the second decision) + 1 (on the left branch of the third decision) = 5.", "result": "5 calls of A(n/2)"},
      {"say": "So T(n) = 5 T(n/2) + O(1). By the master theorem the leaves dominate: T(n) = Theta(n^(log_2 5)).", "result": "n^(log2 5)"},
      {"say": "log2 5 = 2.3219..., which rounds to 2.32.", "result": "2.32"}
    ], answer: "2.32", check: "The Volume gives no key for this question; the count of 5 follows the longest path in the flowchart as I read it." },
    { type: "example", id: "a1-v45", level: "gate", title: "GATE CSE 2017 Set 2, Q30 · T(n) = 2 T(sqrt n) + 1", given: "T(n) = 2 T(sqrt n) + 1 for n > 2, T(n) = 2 for 0 < n <= 2. In Theta notation, T(n) is A) log log n  B) log n  C) sqrt n  D) n", find: "The order.", steps: [
      {"say": "Same as GATE 2006: put n = 2^m, then S(m) = 2 S(m/2) + 1, so S(m) = Theta(m) = Theta(log n).", "result": "Theta(log n)"}
    ], answer: "B" },
    { type: "example", id: "a1-v46", level: "gate", title: "GATE CSE 2020, Q2 · T(n) = T(n^(1/a)) + 1", given: "a and b are omega(1). T(n) = T(n^(1/a)) + 1 and T(b) = 1. T(n) is A) Theta(log_a log_b n)  B) Theta(log_ab n)  C) Theta(log_b log_a n)  D) Theta(log_2 log_2 n)", find: "The order.", steps: [
      {"say": "After t steps the size is n^(1/a^t). Stop when it reaches b: n^(1/a^t) = b, so a^t = log_b n.", "result": "a^t = log_b n"},
      {"say": "Take log base a: t = log_a (log_b n).", "result": "t = log_a log_b n"}
    ], answer: "A" },
    { type: "example", id: "a1-v47", level: "gate", title: "GATE CSE 2021 Set 1, Q30 · T(n) = T(n/2) + T(2n/5) + 7n", given: "T(0) = 1 and T(n) = T(n/2) + T(2n/5) + 7n. Which is correct? A) Theta(n^(5/2))  B) Theta(n log n)  C) Theta(n)  D) Theta((log n)^(5/2))", find: "The order.", steps: [
      {"say": "The two subproblems have sizes n/2 and 2n/5, which add to 0.9 n, less than n.", "result": "0.9 n"},
      {"say": "So the cost per level shrinks by a factor 0.9 at each level: 7n (1 + 0.9 + 0.81 + ...) = 70 n.", "result": "a geometric sum"},
      {"say": "T(n) = Theta(n).", "result": "Theta(n)"}
    ], answer: "C", check: "A script computed T for n = 10^5 and 10^6: the ratio was 10, so T is linear." },
    { type: "example", id: "a1-v48", level: "gate", title: "GATE CSE 2021 Set 2, Q39 · which master theorem statement holds", given: "For a >= 1, b > 1, T(n) = a T(n/b) + f(n). A) if f(n) = n log2 n then T(n) = Theta(n log2 n)  B) if f(n) = n / log2 n then T(n) = Theta(log2 n)  C) if f(n) = O(n^(log_b a - e)) for some e > 0 then T(n) = Theta(n^(log_b a))  D) if f(n) = Theta(n^(log_b a)) then T(n) = Theta(n^(log_b a))", find: "The correct statement.", steps: [
      {"say": "C is case 1 of the master theorem: the leaves dominate, and the answer is n^(log_b a).", "result": "C true"},
      {"say": "D is wrong: case 2 gives n^(log_b a) log n, one log factor more. A depends on a and b (if a = b^3, n^(log_b a) = n^3 wins and T = Theta(n^3)). B is also not general, since the answer depends on a and b.", "result": "A, B, D not general"}
    ], answer: "C" },
    { type: "example", id: "a1-v49", level: "gate", title: "GATE IT 2004, Q57 · match algorithms with recurrences", given: "P) binary search, Q) merge sort, R) quick sort, S) Tower of Hanoi, with I) T(n) = T(n-k) + T(k) + cn, II) T(n) = 2T(n-1) + 1, III) T(n) = 2T(n/2) + cn, IV) T(n) = T(n/2) + 1.", find: "The matching.", steps: [
      {"say": "Binary search keeps one half: IV. Merge sort splits in two halves and merges in cn: III.", "result": "P-IV, Q-III"},
      {"say": "Quicksort splits into pieces of sizes k and n - k after a partition costing cn: I. The Tower of Hanoi makes two calls with one disc fewer and moves one disc: II.", "result": "R-I, S-II"}
    ], answer: "P-IV, Q-III, R-I, S-II (option B)" },
    { type: "example", id: "a1-v50", level: "gate", title: "GATE IT 2005, Q51 · T(n) = 2T(n/2) + sqrt n", given: "T(n) = 2T(n/2) + sqrt n for n >= 2, T(1) = 1. Which is true? A) Theta(log n)  B) Theta(sqrt n)  C) Theta(n)  D) Theta(n log n)", find: "The order.", steps: [
      {"say": "n^(log_2 2) = n is bigger than sqrt n by a polynomial factor: case 1, T(n) = Theta(n).", "result": "Theta(n)"}
    ], answer: "C" },
    { type: "example", id: "a1-v51", level: "gate", title: "GATE IT 2008, Q44 · T(n) = sqrt 2 T(n/2) + sqrt n with n = 2^(2k)", given: "n = 2^(2k), T(n) = sqrt 2 T(n/2) + sqrt n, T(1) = 1. It evaluates to A) sqrt n (log n + 1)  B) sqrt n log n  C) sqrt n log sqrt n  D) n log sqrt n", find: "The closed form.", steps: [
      {"say": "Divide by sqrt n: U(n) = T(n) / sqrt n. Then T(n/2) = sqrt (n/2) U(n/2), so sqrt 2 T(n/2) = sqrt 2 x sqrt n / sqrt 2 x U(n/2) = sqrt n U(n/2).", "result": "U(n) = U(n/2) + 1"},
      {"say": "U(1) = 1, and each halving adds 1, so U(n) = log2 n + 1.", "result": "U(n) = log n + 1"},
      {"say": "T(n) = sqrt n (log n + 1).", "result": "A"}
    ], answer: "A", check: "Checked by running the recurrence for n = 1, 4, 16, ..., 4^7; for n = 4 both sides give 6." },
    { type: "example", id: "a1-v52", level: "gate", title: "GATE CSE 1995, Q2.9 · the string operations", given: "head(s) gives the first character and tail(s) the rest; concat(s1, s2) joins. For the string acbc, what does concat (head (s), head (tail (tail (s)))) give? A) ac  B) bc  C) ab  D) cc", find: "The result.", steps: [
      {"say": "head (acbc) = a. tail (acbc) = cbc, and tail (cbc) = bc, whose head is b.", "result": "a and b"},
      {"say": "concat (a, b) = ab.", "result": "ab"}
    ], answer: "C" },
    { type: "example", id: "a1-v53", level: "gate", title: "GATE CSE 2007, Q44 · the recursive gcd", given: "int gcd (n, m) { if (n % m == 0) return m; n = n % m; return gcd (m, n); } with n >= m. How many recursive calls does it make? A) Theta(log2 n)  B) Omega(n)  C) Theta(log2 log2 n)  D) Theta(sqrt n)", find: "The number of calls.", steps: [
      {"say": "Each call replaces (n, m) by (m, n mod m). After two calls the larger number has at least halved (n mod m < n/2 whenever m <= n).", "result": "the numbers halve every two calls"},
      {"say": "So the depth is at most about 2 log2 n, and it reaches that for consecutive Fibonacci numbers: Theta(log n).", "result": "Theta(log n)"}
    ], answer: "A", check: "A script ran the loop on pairs near 10^9 and on Fibonacci pairs: about 30 steps for 10^9." },
    { type: "example", id: "a1-v54", level: "gate", title: "GATE CSE 2018, Q45 · counting the stars of Count (1024, 1024)", given: "Count (x, y): if y != 1: if x != 1: print (\"*\"); Count (x/2, y); else: y = y - 1; Count (1024, y). How many times does print execute for Count (1024, 1024)?", find: "The number of stars.", steps: [
      {"say": "For a fixed y, x goes 1024, 512, ..., 2, 1. The prints happen for x = 1024 down to 2: that is 10 prints (1024 = 2^10).", "result": "10 per value of y"},
      {"say": "When x reaches 1, y drops by 1 and x is reset to 1024. This continues while y != 1, so for y = 1024, 1023, ..., 2: that is 1023 rounds.", "result": "1023 rounds"},
      {"say": "10 x 1023 = 10 230.", "result": "10230"}
    ], answer: "10230", check: "A script ran the function: it printed 10230 stars." },
    { type: "example", id: "a1-v55", level: "gate", title: "GATE CSE 2021 Set 2, Q49 · what foo (15, 15, 10) returns", given: "int foo (int x, int y, int q) { if (x <= 0 && y <= 0) return q; if (x <= 0) return foo (x, y - q, q); if (y <= 0) return foo (x - q, y, q); return foo (x - q, y, q) + foo (x, y - q, q); } What does foo (15, 15, 10) print?", find: "The value.", steps: [
      {"say": "With q = 10, a coordinate of 15 needs two subtractions to reach 0 or below (15, 5, -5).", "result": "two steps per coordinate"},
      {"say": "Let g(a, b) be the number of returned values when a steps remain in x and b in y. When one coordinate is finished the function just walks down the other, so g(0, b) = g(a, 0) = 1. Otherwise g(a, b) = g(a - 1, b) + g(a, b - 1).", "result": "g(a, b) = g(a-1, b) + g(a, b-1)"},
      {"say": "g(1, 1) = 2; g(1, 2) = g(0, 2) + g(1, 1) = 3; g(2, 1) = 3; g(2, 2) = g(1, 2) + g(2, 1) = 6. Every returned value is q = 10, so the sum is 6 x 10.", "result": "60"}
    ], answer: "60", check: "A script ran the function and printed 60." },
    { type: "example", id: "a1-v56", level: "gate", title: "GATE CSE 1989, Q8a · what the string function outputs", given: "what (s): n = length of s; if n <= 1 then what = s else what = concat (what (substring (s, 2, n)), first character of s). What does it output for \"HTGATE\"?", find: "The output.", steps: [
      {"say": "The function removes the first character, handles the rest, and puts the first character last. So it reverses the string.", "result": "reverse"},
      {"say": "Reverse HTGATE: E T A G T H.", "result": "ETAGTH"}
    ], answer: "ETAGTH" },
    { type: "example", id: "a1-v57", level: "gate", title: "GATE CSE 1990, Q11b · the value of the loop", given: "t = 1; y = 0; m = 1; do { t = t x (-x / m); y = y + t; } while (m++ < n); print y. What function of x is computed?", find: "f(x).", steps: [
      {"say": "After m passes t = (-x)^m / m!, because each pass multiplies by (-x / m).", "result": "t = (-x)^m / m!"},
      {"say": "y adds t for m = 1, 2, ..., n.", "result": "a sum of n terms"},
      {"say": "That is the first terms of the series for e^(-x), without the leading 1.", "result": "y = e^(-x) - 1, approximately"}
    ], answer: "f(x) = sum of (-x)^m / m! for m = 1 to n, which is about e^(-x) - 1", check: "A script compared the sum with e^(-0.5) - 1." },
    { type: "example", id: "a1-v58", level: "gate", title: "GATE CSE 1991, Q3-viii · the loop i x i < M", given: "X (M): i = 0; while i x i < M do i = i + 1; X = i. What does X (N) return for positive N? A) floor sqrt N  B) floor sqrt N + 1  C) ceil sqrt N  D) ceil sqrt N + 1  E) none", find: "The value.", steps: [
      {"say": "The loop stops at the first i with i^2 >= N. That is the smallest integer not less than sqrt N: the ceiling.", "result": "ceil sqrt N"},
      {"say": "Check N = 10: i stops at 4 (16 >= 10): ceil sqrt 10 = 4. For N = 9 it stops at 3, and floor sqrt 9 + 1 = 4 is wrong.", "result": "C"}
    ], answer: "C" },
    { type: "example", id: "a1-v59", level: "gate", title: "GATE CSE 1993, Q7.4 · three assignments", given: "a = a + b; b = a - b; a = a - b. What does the code do? A) exchanges a and b  B) doubles a and stores in b  C) doubles b and stores in a  D) leaves them unchanged", find: "The effect.", steps: [
      {"say": "Try a = 7, b = 3. a = 10. b = 10 - 3 = 7. a = 10 - 7 = 3. Now a = 3, b = 7.", "result": "swapped"}
    ], answer: "A", check: "This swap works without a temporary variable; it can overflow for large values." },
    { type: "example", id: "a1-v60", level: "gate", title: "GATE CSE 1994, Q6 · what (x, n)", given: "what (x, n): value = 1; if n > 0 then { if n mod 2 = 1 then value = value x x; value = value x what (x x x, n div 2) }; what = value. What function of x and n does it compute?", find: "The function.", steps: [
      {"say": "When n is odd, the code takes one factor of x. Then it squares x and halves n.", "result": "x^n = (x^2)^(n/2) (x if odd)"},
      {"say": "This is exponentiation by repeated squaring: the exponent is halved each time, so only about log2 n multiplications are used.", "result": "x to the power n"}
    ], answer: "what (x, n) = x^n, in O(log n) multiplications", check: "Checked for x up to 5 and n up to 11." },
    { type: "example", id: "a1-v61", level: "gate", title: "GATE CSE 1995, Q1.4 · the nested if", given: "X = -10; Y = 20; if X > Y then if X < 0 then X = abs (X) else X = 2 x X. The value of X afterwards is A) 10  B) -20  C) -10  D) none", find: "X.", steps: [
      {"say": "The outer condition X > Y is -10 > 20, false. Nothing inside runs (and the else belongs to the inner if).", "result": "X stays -10"}
    ], answer: "C" },
    { type: "example", id: "a1-v62", level: "gate", title: "GATE CSE 1995, Q2.3 · the subtraction loop", given: "while X <> Y do if X > Y then X = X - Y else Y = Y - X; write (X). What does it do? A) LCM  B) divide the larger by the smaller  C) GCD  D) none", find: "The function.", steps: [
      {"say": "The larger number is replaced by the difference. gcd (X, Y) = gcd (X - Y, Y) does not change, and the loop stops when the two are equal, at the GCD.", "result": "Euclid with subtraction"}
    ], answer: "C" },
    { type: "example", id: "a1-v63", level: "gate", title: "GATE CSE 1995, Q4 · GET (3, 2) and the transpose", given: "A) GET (A, B): if B = 0 then 1, else if A < B then 0, else GET (A - 1, B) + GET (A - 1, B - 1). What is GET (3, 2)? B) A procedure that transposes an N x N matrix runs for I = 1 to N - 1, for J = 1 to N, swapping A[I, J] and A[J, I]. Find and fix the error.", find: "The value and the error.", steps: [
      {"say": "A) This is the binomial coefficient C (A, B): GET (3, 2) = GET (2, 2) + GET (2, 1) = 1 + 2 = 3.", "result": "3"},
      {"say": "B) With J running from 1 to N, each pair (I, J) with I != J is swapped twice (once as (I, J) and once as (J, I)), and the diagonal swaps with itself. The matrix returns to its original form.", "result": "every pair swapped twice"},
      {"say": "Fix: let J run from I + 1 to N, so that each pair above the diagonal is swapped exactly once.", "result": "for J = I + 1 to N"}
    ], answer: "A) 3.  B) The inner loop should start at J = I + 1.", check: "A script checked GET against binomial coefficients." },
    { type: "example", id: "a1-v64", level: "gate", title: "GATE CSE 1998, Q2.12 · the 91 function", given: "fun (x): if x > 100 then x - 10 else fun (fun (x + 11)). What does fun (95) return? A) 89  B) 90  C) 91  D) 92", find: "The value.", steps: [
      {"say": "fun (95) = fun (fun (106)). fun (106) = 96. So fun (96) = fun (fun (107)) = fun (97), and so on: fun (95) = fun (96) = ... = fun (100) = fun (fun (111)) = fun (101) = 91.", "result": "91"}
    ], answer: "C", check: "This is the McCarthy 91 function: it returns 91 for every x <= 101. A script confirmed it for x from 0 to 100." },
    { type: "example", id: "a1-v65", level: "gate", title: "GATE CSE 1999, Q2.24 · the function Trial", given: "int Trial (int a, int b, int c) { if ((a >= b) && (c < b)) return b; else if (a >= b) return Trial (a, c, b); else return Trial (b, a, c); } Trial finds A) the maximum  B) the minimum  C) the middle number  D) none of these", find: "What it finds.", steps: [
      {"say": "Try (3, 2, 1): a >= b and c < b, so it returns b = 2. Try (1, 2, 3): a < b, so Trial (2, 1, 3): a >= b but c >= b, so Trial (2, 3, 1): a < b, so Trial (3, 2, 1): returns 2.", "result": "2 each time"}
    ], answer: "C (the middle number)", check: "A script tried all six orderings of 1, 2, 3." },
    { type: "example", id: "a1-v66", level: "gate", title: "GATE CSE 2000, Q2.15 · three reversals", given: "reverse (s, 1, k); reverse (s, k + 1, n); reverse (s, 1, n). What does the sequence do? A) rotates s left by k  B) leaves s unchanged  C) reverses all of s  D) none", find: "The effect.", steps: [
      {"say": "Take s = abcdef and k = 2. Reverse the first 2: bacdef. Reverse the last 4: bafedc. Reverse all: cdefab.", "result": "cdefab"},
      {"say": "The first two letters moved to the end: a left rotation by k.", "result": "A"}
    ], answer: "A" },
    { type: "example", id: "a1-v67", level: "gate", title: "GATE CSE 2003, Q1 · the series in a loop", given: "float f (float x, int y) { float p, s; int i; for (s = 1, p = 1, i = 1; i < y; i++) { p = p x x / i; s = s + p; } return s; } For large y the value approximates A) x^y  B) e^x  C) ln (1 + x)  D) x^x", find: "What it approximates.", steps: [
      {"say": "After pass i, p = x^i / i!. The sum is 1 + x + x^2 / 2! + ... + x^(y-1) / (y-1)!.", "result": "the series of e^x"}
    ], answer: "B" },
    { type: "example", id: "a1-v68", level: "gate", title: "GATE CSE 2003, Q88 · the prime-sieve look-alike", given: "For k = 3 to n: A[k] = 0. For k = 2 to TwoLog_n (= 2 floor (log2 n)): for j = k + 1 to n: A[j] = A[j] || (j % k). For j = 3 to n: if (!A[j]) print j. The set printed is A) {m <= n, exists i, m = i!}  B) {m <= n, exists i, m = i^2}  C) the primes up to n  D) { }", find: "The set.", steps: [
      {"say": "In C, j % k is nonzero when k does NOT divide j. So A[j] becomes 1 as soon as one k fails to divide j. (A real sieve would test j % k == 0.)", "result": "the test is inverted"},
      {"say": "A number j is printed only if every k from 2 up to min (TwoLog_n, j - 1) divides it. For j = 3 the test k = 2 already fails. A larger j would have to be a multiple of 2, 3, 4, ... all at once, and that least common multiple grows far faster than j, so no j up to n qualifies.", "result": "no j survives"},
      {"say": "Nothing is printed.", "result": "{ }"}
    ], answer: "D", check: "A script ran the fragment for n = 3 to 199: always empty." },
    { type: "example", id: "a1-v69", level: "gate", title: "GATE CSE 2004, Q41 · the subtraction loop with m and n", given: "m = x; n = y; while (m != n) { if (m > n) m = m - n; else n = n - m; } print n. The program computes A) x + y  B) x mod y  C) the GCD of x and y  D) the LCM", find: "The result.", steps: [
      {"say": "Same as 1995 Q2.3: repeated subtraction until equal, which leaves the GCD.", "result": "gcd"}
    ], answer: "C" },
    { type: "example", id: "a1-v70", level: "gate", title: "GATE CSE 2004, Q42 · the averaging loop", given: "x = m; y = 1; while (x - y > e) { x = (x + y) / 2; y = m / x; } print (x). With m > 1 and e > 0, what does it approximate? A) log m  B) m^2  C) m^(1/2)  D) m^(1/3)", find: "The value.", steps: [
      {"say": "x and y are always a number and m divided by that number. Their product stays m. When they get close, x x y = m with x = y gives x = sqrt m.", "result": "x = sqrt m"},
      {"say": "This is the Babylonian (Newton) method for square roots.", "result": "C"}
    ], answer: "C" },
    { type: "example", id: "a1-v71", level: "gate", title: "GATE CSE 2005, Q31 · printing the digits of 2048", given: "foo (n, sum): k = n % 10; j = n / 10; if n == 0 return; sum = sum + k; foo (j, sum); printf (\"%d,\", k). main: a = 2048, sum = 0; foo (a, sum); printf (\"%d\", sum). What is printed? A) 8,4,0,2,14  B) 8,4,0,2,0  C) 2,0,4,8,14  D) 2,0,4,8,0", find: "The output.", steps: [
      {"say": "The recursion goes all the way down before printing, so the digits print on the way back: the last call prints first. The deepest call is foo (2, ...), which prints 2, then 0, 4, 8.", "result": "2, 0, 4, 8"},
      {"say": "sum is passed by value, so main's sum is never changed: it prints 0.", "result": "0"}
    ], answer: "D (2,0,4,8,0)" },
    { type: "example", id: "a1-v72", level: "gate", title: "GATE CSE 2006, Q50 · bit-array set operation", given: "Sets are bit arrays. z[i] = (x[i] AND NOT y[i]) OR (NOT x[i] AND y[i]) for all i. Which set Z results? A) X union Y  B) X intersect Y  C) (X - Y) intersect (Y - X)  D) (X - Y) union (Y - X)", find: "The set.", steps: [
      {"say": "The expression is exclusive or. z[i] = 1 when i is in X but not in Y, or in Y but not in X.", "result": "XOR"},
      {"say": "That is the symmetric difference, (X - Y) union (Y - X).", "result": "D"}
    ], answer: "D" },
    { type: "example", id: "a1-v73", level: "gate", title: "GATE CSE 2006, Q53 · the merge loop", given: "a[n] and b[m] are sorted; c[n + m]. i = j = k = 0; while (i < n && j < m): if a[i] < b[j] then c[k++] = a[i++] else c[k++] = b[j++]. Which hold after the loop? (i) j < m, k = n + j - 1 and a[n-1] < b[j] if i = n. (ii) i < n, k = m + i - 1 and b[m-1] <= a[i] if j = m.", find: "Which conditions are true.", steps: [
      {"say": "Every pass copies one element and moves one of i, j, so k = i + j at all times.", "result": "k = i + j"},
      {"say": "If the loop ends with i = n, then k = n + j, not n + j - 1. If it ends with j = m, then k = m + i, not m + i - 1. Both statements have an off-by-one error.", "result": "(i) and (ii) both false"}
    ], answer: "D (neither)" },
    { type: "example", id: "a1-v74", level: "gate", title: "GATE CSE 2009, Q18 · the pointer that remembers", given: "fun (n, f_p): if n <= 1 then *f_p = 1, return 1; t = fun (n - 1, f_p); f = t + *f_p; *f_p = t; return f. main: x = 15; print fun (5, &x). The value printed is A) 6  B) 8  C) 14  D) 15", find: "The value.", steps: [
      {"say": "fun (1) sets *f_p = 1 and returns 1. For n = 2: t = 1, f = 1 + 1 = 2, *f_p = 1, return 2.", "result": "fun (2) = 2"},
      {"say": "n = 3: t = 2, f = 2 + *f_p = 2 + 1 = 3, *f_p = 2, return 3.", "result": "fun (3) = 3"},
      {"say": "n = 4: t = 3, f = 3 + 2 = 5, *f_p = 3. n = 5: t = 5, f = 5 + 3 = 8.", "result": "fun (5) = 8"}
    ], answer: "B (8)", check: "These are Fibonacci numbers: the pointer holds the value before the last. A script ran it." },
    { type: "example", id: "a1-v75", level: "gate", title: "GATE CSE 2010, Q35 · alternate signs by parity", given: "f (a, n): if n <= 0 return 0; else if *a % 2 == 0 return *a + f (a + 1, n - 1); else return *a - f (a + 1, n - 1). main: a = {12, 7, 13, 4, 11, 6}; print f (a, 6). A) -9  B) 5  C) 15  D) 19", find: "The output.", steps: [
      {"say": "Work from the end: the tail values are f (6) = 6 (even, plus nothing).", "result": "6"},
      {"say": "11 is odd: 11 - 6 = 5. 4 is even: 4 + 5 = 9. 13 is odd: 13 - 9 = 4. 7 is odd: 7 - 4 = 3. 12 is even: 12 + 3 = 15.", "result": "15"}
    ], answer: "C (15)", check: "A script ran the function and printed 15." },
    { type: "example", id: "a1-v76", level: "gate", title: "GATE CSE 2011, Q48 and Q49 · foo (n, r)", given: "foo (n, r): if n > 0 return (n % r) + foo (n / r, r) else return 0. What does foo (345, 10) return? And foo (513, 2)?", find: "Both values.", steps: [
      {"say": "foo (n, r) adds the digits of n in base r.", "result": "digit sum in base r"},
      {"say": "345 in base 10: 3 + 4 + 5 = 12.", "result": "12"},
      {"say": "513 = 1000000001 in base 2: two ones.", "result": "2"}
    ], answer: "foo (345, 10) = 12 (option B). foo (513, 2) = 2 (option D)." },
    { type: "example", id: "a1-v77", level: "gate", title: "GATE CSE 2013, Q31 · the return value of unknown (n)", given: "for (i = n/2; i <= n; i++) for (j = 2; j <= n; j = j x 2) k = k + n/2; return k. The value returned is A) Theta (n^2)  B) Theta (n^2 log n)  C) Theta (n^3)  D) Theta (n^3 log n)", find: "The order of the result.", steps: [
      {"say": "The outer loop runs about n/2 + 1 times.", "result": "about n/2"},
      {"say": "The inner loop doubles j: floor (log2 n) times.", "result": "log2 n"},
      {"say": "Each pass adds n/2. Total = (n/2 + 1) x log2 n x n/2 = Theta (n^2 log n).", "result": "Theta (n^2 log n)"}
    ], answer: "B", check: "For n = 64 the exact count (33 x 6 x 32) matched the script." },
    { type: "example", id: "a1-v78", level: "gate", title: "GATE CSE 2014 Set 1, Q41 · MyX", given: "Y = the sum of E. Then for every pair i <= j, Z = the sum of E[i..j]; if Z > Y then Y = Z. return Y. The value returned is the A) maximum possible sum of elements in any sub-array  B) maximum element in any sub-array  C) sum of the maximum elements in all sub-arrays  D) sum of all elements", find: "What Y is.", steps: [
      {"say": "Y starts as the sum of the whole array, which is itself the sum of a sub-array. Every other sub-array sum is compared and the largest kept.", "result": "maximum sub-array sum"}
    ], answer: "A", check: "A script compared it with a brute-force maximum on 200 random arrays." },
    { type: "example", id: "a1-v79", level: "gate", title: "GATE CSE 2014 Set 2, Q10 · counting shifts", given: "func (num): count = 0; while (num) { count++; num >>= 1; } return count. func (435) is", find: "The value.", steps: [
      {"say": "Each shift removes one bit. The loop runs until the number is 0, so it counts the bits of the number.", "result": "bit length"},
      {"say": "435 = 110110011 in binary: 9 bits (256 + 128 + 32 + 16 + 2 + 1).", "result": "9"}
    ], answer: "9" },
    { type: "example", id: "a1-v80", level: "gate", title: "GATE CSE 2014 Set 3, Q10 · the transpose with an offset", given: "C = 100. For i = 1 to n: for j = 1 to n: Temp = A[i][j] + C; A[i][j] = A[j][i]; A[j][i] = Temp - C. Then print A. The output is A) A itself  B) the transpose  C) +100 above and -100 below the diagonal  D) none", find: "The output.", steps: [
      {"say": "For i = j: Temp = A + C; A[i][i] = A[i][i]; A[i][i] = Temp - C = original value. Unchanged.", "result": "diagonal same"},
      {"say": "For i != j the pair is visited twice, once as (i, j) and once as (j, i). Each visit swaps the two values (the +C and -C cancel), so after two swaps they are back.", "result": "swapped twice = original"}
    ], answer: "A", check: "A script ran it on a 3 x 3 matrix." },
    { type: "example", id: "a1-v81", level: "gate", title: "GATE CSE 2015 Set 1, Q31 · what fun1 returns", given: "for (i = 1; i < n; i++) { p = 0; for (j = n; j > 1; j = j/2) ++p; for (k = 1; k < p; k = k x 2) ++q; } return q. The value is about A) n^3  B) n (log n)^2  C) n log n  D) n log (log n)", find: "The order.", steps: [
      {"say": "The first inner loop runs log2 n times, so p = log2 n.", "result": "p = log n"},
      {"say": "The second runs while k < p, doubling: log2 p times.", "result": "log p"},
      {"say": "The outer loop runs n - 1 times, so q = n log2 (log2 n).", "result": "n log log n"}
    ], answer: "D" },
    { type: "example", id: "a1-v82", level: "gate", title: "GATE CSE 2015 Set 2, Q11 · the recursive fun (5)", given: "fun (n): x = 1; if n == 1 return x; for (k = 1; k < n; ++k) x = x + fun (k) x fun (n - k); return x. What does fun (5) return?", find: "The value.", steps: [
      {"say": "fun (1) = 1. fun (2) = 1 + fun (1) fun (1) = 2.", "result": "1, 2"},
      {"say": "fun (3) = 1 + fun (1) fun (2) + fun (2) fun (1) = 1 + 2 + 2 = 5. fun (4) = 1 + 1 x 5 + 2 x 2 + 5 x 1 + ... = 15.", "result": "5, 15"},
      {"say": "fun (5) = 1 + fun (1) fun (4) + fun (2) fun (3) + fun (3) fun (2) + fun (4) fun (1) = 1 + 15 + 10 + 10 + 15 = 51.", "result": "51"}
    ], answer: "51", check: "The sequence 1, 2, 5, 15, 51 is the number of series-parallel compositions; a script computed it." },
    { type: "example", id: "a1-v83", level: "gate", title: "GATE CSE 2015 Set 3, Q49 · modular exponentiation", given: "DOSOMETHING (c, a, n): z = 1; for i = 0 to k - 1: z = z^2 mod n; if c[i] = 1 then z = (z x a) mod n; return z. For k = 4, c = <1, 0, 1, 1>, a = 2, n = 8, the output is", find: "The output.", steps: [
      {"say": "This is square-and-multiply: it builds a^c (c read as a binary number, most significant bit first) modulo n.", "result": "a^1011 (binary) mod n"},
      {"say": "Trace: z = 1. i = 0: z = 1, c = 1 so z = 2. i = 1: z = 4, c = 0. i = 2: z = 16 mod 8 = 0, c = 1: z = 0. i = 3: z = 0, so z = 0.", "result": "0"}
    ], answer: "0", check: "2^11 = 2048, and 2048 mod 8 = 0." },
    { type: "example", id: "a1-v84", level: "gate", title: "GATE CSE 2017 Set 2, Q14 · printxy", given: "void printxy (int x, int y) { int *ptr; x = 0; ptr = &x; y = *ptr; *ptr = 1; printf (\"%d, %d\", x, y); } The output of printxy (1, 1) is A) 0,0  B) 0,1  C) 1,0  D) 1,1", find: "The output.", steps: [
      {"say": "x = 0. ptr points at x. y = *ptr copies 0 into y. *ptr = 1 changes x to 1 but y stays 0.", "result": "x = 1, y = 0"}
    ], answer: "C (1,0)" },
    { type: "example", id: "a1-v85", level: "gate", title: "GATE CSE 2019, Q18 · jumble", given: "int jumble (int x, int y) { x = 2 x x + y; return x; } main: x = 2, y = 5; y = jumble (y, x); x = jumble (y, x); print x.", find: "The value.", steps: [
      {"say": "First call: jumble (5, 2) = 2 x 5 + 2 = 12, so y = 12. (x is passed by value and does not change.)", "result": "y = 12"},
      {"say": "Second call: jumble (12, 2) = 2 x 12 + 2 = 26, so x = 26.", "result": "26"}
    ], answer: "26" },
    { type: "example", id: "a1-v86", level: "gate", title: "GATE CSE 2019, Q26 · convert (n) for positive n", given: "void convert (int n) { if (n < 0) printf (\"%d\", n); else { convert (n/2); printf (\"%d\", n % 2); } } What happens with a positive n? A) prints the binary of n and ends  B) prints it in reverse order and ends  C) prints the binary but does not end  D) prints nothing and does not end", find: "The behaviour.", steps: [
      {"say": "The test is n < 0, not n <= 0 or n == 0. The values go n, n/2, ..., 1, 0, 0, 0, ... and never become negative.", "result": "n reaches 0 and stays 0"},
      {"say": "convert (0) calls convert (0) forever, before any printf runs. So nothing is ever printed (until the stack overflows).", "result": "no output, no end"}
    ], answer: "D" },
    { type: "example", id: "a1-v87", level: "gate", title: "GATE CSE 2020, Q48 · pp (3, 4)", given: "tob (b, arr) stores the bits of b, least significant first, and returns the count. pp (a, b): tot = 1, ex = a, len = tob (b, arr); for i = 0 to len - 1: if arr[i] == 1 then tot = tot x ex; ex = ex x ex. return tot. The value of pp (3, 4) is", find: "The value.", steps: [
      {"say": "4 is 100 in binary, so arr = [0, 0, 1] and len = 3.", "result": "bits 0, 0, 1"},
      {"say": "i = 0: arr = 0, ex becomes 9. i = 1: arr = 0, ex becomes 81. i = 2: arr = 1, tot = 1 x 81 = 81.", "result": "81"}
    ], answer: "81", check: "pp (a, b) computes a^b by squaring: 3^4 = 81." },
    { type: "example", id: "a1-v88", level: "gate", title: "GATE CSE 2021 Set 1, Q48 · Horner's rule", given: "int total = Y[0]; for (loopIndex = 1; loopIndex <= n - 1; loopIndex++) total = x x total + Y[loopIndex]; return total. Z is an array of 10 ones. What does SimpleFunction (Z, 10, 2) return?", find: "The value.", steps: [
      {"say": "This is Horner's rule for the polynomial Y[0] x^(n-1) + Y[1] x^(n-2) + ... + Y[n-1].", "result": "Horner"},
      {"say": "With all coefficients 1 and x = 2: 2^9 + 2^8 + ... + 1 = 2^10 - 1 = 1023.", "result": "1023"}
    ], answer: "1023", check: "A script repeated the loop: total = 2 total + 1 nine times starting from 1." },
    { type: "example", id: "a1-v89", level: "gate", title: "GATE CSE 2021 Set 2, Q23 · SomeFunction (15, 255)", given: "SomeFunction (x, y): if x == 1 or y == 1 return 1; if x == y return x; if x > y return SomeFunction (x - y, y); if y > x return SomeFunction (x, y - x). SomeFunction (15, 255) is", find: "The value.", steps: [
      {"say": "This is the subtraction form of Euclid's algorithm, so it returns gcd (x, y) unless a 1 appears first (and then gcd is 1 as well).", "result": "the GCD"},
      {"say": "255 = 17 x 15, so gcd (15, 255) = 15. The algorithm subtracts 15 repeatedly and ends at (15, 15).", "result": "15"}
    ], answer: "15" },
    { type: "example", id: "a1-v90", level: "gate", title: "GATE IT 2005, Q53 · the anagram test", given: "int anagram (char *a, char *b): count[128] = 0; j = 0; while (a[j] && b[j]) { A; B; } for j = 0 to 127: if (count[j]) return 0; return 1. Choose A and B. A) count[a[j]]++ and count[b[j]]-- B) count[a[j]]++ and count[b[j]]++ C) count[a[j++]]++ and count[b[j]]-- D) count[a[j]]++ and count[b[j++]]--", find: "The statements.", steps: [
      {"say": "The test counts +1 for each letter of a and -1 for each letter of b, so equal multisets leave all counts at 0. That rules out B.", "result": "+1 and -1"},
      {"say": "j must advance once per pass. In A it never advances (an infinite loop). In C the increment comes after the first statement, so b[j] is read at the wrong index. In D both statements use the old j and j then moves on.", "result": "D"}
    ], answer: "D" },
    { type: "example", id: "a1-v91", level: "gate", title: "GATE IT 2005, Q57 · f (20, 1)", given: "int f (int n, int k): if (n == 0) return 0; else if (n % 2) return f (n/2, 2k) + k; else return f (n/2, 2k) - k. What does main print for f (20, 1)? A) 5  B) 8  C) 9  D) 20", find: "The value.", steps: [
      {"say": "20 is even: f (20, 1) = f (10, 2) - 1. 10 is even: f (10, 2) = f (5, 4) - 2. 5 is odd: f (5, 4) = f (2, 8) + 4. 2 is even: f (2, 8) = f (1, 16) - 8. 1 is odd: f (1, 16) = f (0, 32) + 16 = 16.", "result": "unwind from the bottom"},
      {"say": "f (2, 8) = 16 - 8 = 8. f (5, 4) = 8 + 4 = 12. f (10, 2) = 12 - 2 = 10. f (20, 1) = 10 - 1 = 9.", "result": "9"}
    ], answer: "C (9)" },
    { type: "example", id: "a1-v92", level: "gate", title: "GATE IT 2006, Q52 · the binomial recurrence", given: "int func (int m, int n): if (E) return 1; else return func (m - 1, n) + func (m - 1, n - 1). It computes C (m, n) for m >= 1, n >= 0, m > n. Which E is right? A) (n == 0) || (m == 1)  B) (n == 0) && (m == 1)  C) (n == 0) || (m == n)  D) (n == 0) && (m == n)", find: "The base case.", steps: [
      {"say": "Pascal's rule C (m, n) = C (m - 1, n) + C (m - 1, n - 1). The base cases are C (m, 0) = 1 and C (m, m) = 1.", "result": "n = 0 or m = n"},
      {"say": "They are alternatives, so they are joined by OR.", "result": "C"}
    ], answer: "C" },
    { type: "example", id: "a1-v93", level: "gate", title: "GATE IT 2008, Q82 · what f (173) prints", given: "f (n): if (n <= 1) printf (\"%d\", n); else { f (n/2); printf (\"%d\", n % 2); } What does f (173) print?", find: "The output.", steps: [
      {"say": "The recursive call comes before the print, so the remainders print from the most significant end: the binary form of n.", "result": "binary of 173"},
      {"say": "173 = 128 + 32 + 8 + 4 + 1 = 10101101.", "result": "10101101"}
    ], answer: "10101101 (option D)" },
    { type: "example", id: "a1-v94", level: "gate", title: "GATE IT 2008, Q83 · two other versions", given: "Which implementation prints the same output for f (173)? P1: void f (int n) { if (n/2) { f (n/2); } printf (\"%d\", n % 2); }  P2: void f (int n) { if (n <= 1) { printf (\"%d\", n); } else { printf (\"%d\", n % 2); f (n/2); } }", find: "Which match.", steps: [
      {"say": "P1 recurses first and prints after, like the original, and stops when n/2 is 0 (n = 1), where it prints 1 % 2 = 1. Output 10101101: the same.", "result": "P1 same"},
      {"say": "P2 prints the remainder before recursing, so it prints the bits from the least significant end: 10110101. Different.", "result": "P2 reversed"}
    ], answer: "P1 only (option C)", check: "A script generated both strings." },
    { type: "example", id: "a1-v95", level: "gate", title: "GATE CSE 1988, Q6i · the game tree search", given: "search (B, mode) is the minimax routine: at a leaf it returns payoff (B); otherwise it takes the maximum (mode = MAX) or minimum (mode = MIN) of search (C, other mode) over all children C. Comment on the working principle and suggest a way to reduce the search.", find: "The idea and an improvement.", steps: [
      {"say": "The routine explores the whole game tree. Player 1 picks the child with the largest value, player 2 the child with the smallest, so the value of a board is what it would be with best play by both sides (minimax).", "result": "minimax"},
      {"say": "The cost is the number of nodes: b^d for branching b and depth d, which is huge.", "result": "exponential"},
      {"say": "Alpha-beta pruning cuts it: once a branch is shown to be worse than an option already found, the rest of that branch is skipped. With good ordering this searches about b^(d/2) nodes.", "result": "alpha-beta pruning"}
    ], answer: "Minimax search of the full tree; reduce it with alpha-beta pruning (and a depth limit with an evaluation function)." },
    { type: "example", id: "a1-v96", level: "gate", title: "GATE CSE 1989, Q2-iii · match the complexities", given: "Match O (log n), O (n), O (n log n), O (n^2) with p) heapsort, q) depth-first search, r) binary search, s) selecting the k-th smallest of n elements.", find: "The matching.", steps: [
      {"say": "Binary search halves the range each step: O (log n).", "result": "A - r"},
      {"say": "The k-th smallest can be found in linear time (median of medians or quickselect on average): O (n).", "result": "B - s"},
      {"say": "Heapsort is O (n log n).", "result": "C - p"},
      {"say": "Depth-first search on a graph with n vertices stored as an adjacency matrix looks at every cell: O (n^2).", "result": "D - q"}
    ], answer: "A-r, B-s, C-p, D-q" },
    { type: "example", id: "a1-v97", level: "gate", title: "GATE CSE 1993, Q8.7 · the sum of n terms of order n", given: "The sum over 1 <= k <= n of O (n) is A) O (n)  B) O (n^2)  C) O (n^3)  D) O (3 n^2)  E) O (1.5 n^2)", find: "Which bounds are valid.", steps: [
      {"say": "n terms each at most c n add up to at most c n^2. So the sum is O (n^2).", "result": "O (n^2)"},
      {"say": "An upper bound stays an upper bound when it is loosened: O (n^3), O (3 n^2) and O (1.5 n^2) are also correct statements. O (n) is not.", "result": "B, C, D, E"}
    ], answer: "B, C, D and E" },
    { type: "example", id: "a1-v98", level: "gate", title: "GATE CSE 1999, Q1.13 · negatives before positives", given: "To arrange n numbers in an array so that all negative values come before all positive ones, the minimum number of exchanges needed in the worst case is A) n - 1  B) n  C) n + 1  D) none of the above", find: "The count.", steps: [
      {"say": "Use two pointers, one from each end. Swap only when the left holds a positive and the right holds a negative. Each swap fixes two elements, so at most n/2 swaps are needed.", "result": "n / 2 exchanges"},
      {"say": "n/2 is smaller than all of n - 1, n and n + 1.", "result": "none of A, B, C"}
    ], answer: "D" },
    { type: "example", id: "a1-v99", level: "gate", title: "GATE CSE 1999, Q1.16 · multiplications for a^n", given: "If n is a power of 2, the minimum number of multiplications to compute a^n is A) log2 n  B) sqrt n  C) n - 1  D) n", find: "The count.", steps: [
      {"say": "Square repeatedly: a, a^2, a^4, a^8, ... Each squaring is one multiplication and doubles the exponent, so a^n needs log2 n of them.", "result": "log2 n"}
    ], answer: "A" },
    { type: "example", id: "a1-v100", level: "gate", title: "GATE CSE 1999, Q11a · the time of what (n)", given: "algorithm what (n): if n = 1 then call A, else begin what (n - 1); call B (n) end. A takes O (1) and B takes O (1/n). Find the time complexity in O notation.", find: "T(n).", steps: [
      {"say": "T(n) = T(n - 1) + 1/n for n > 1 and T(1) = 1.", "result": "the recurrence"},
      {"say": "Unroll: T(n) = 1 + 1/2 + 1/3 + ... + 1/n = H_n, the harmonic number.", "result": "H_n"},
      {"say": "H_n is about ln n.", "result": "O (log n)"}
    ], answer: "O (log n)", check: "A script checked that the harmonic sum is within 1 of ln n for n = 10^5." },
    { type: "example", id: "a1-v101", level: "gate", title: "GATE CSE 2000, Q1.15 · two elements with a small sum", given: "S is a sorted array of n integers. The most efficient algorithm to decide whether two elements have sum less than 1000 takes time T(n). A) T = O (1)  B) n <= T <= n log2 n  C) n log2 n <= T(n) < n/2  D) T(n) = C (n, 2)", find: "The order of T(n).", steps: [
      {"say": "If any two elements have a sum below 1000, then the two smallest do. In a sorted array those are S[0] and S[1].", "result": "check S[0] + S[1]"},
      {"say": "One comparison: constant time.", "result": "O (1)"}
    ], answer: "A" },
    { type: "example", id: "a1-v102", level: "gate", title: "GATE CSE 2003, Q66 · the cube root of n", given: "The cube root of a natural number n is the largest natural m with m^3 <= n. n is in binary. The complexity of computing it is A) O (n) but not O (n^0.5)  B) O (n^0.5) but not O ((log n)^k) for any k  C) O ((log n)^k) for some k, but not O ((log log n)^m) for any m  D) O ((log log n)^k) for some k >= 0.5 but not O ((log log n)^0.5)", find: "The class.", steps: [
      {"say": "Binary search for m between 1 and n: log n steps (the answer has about log n / 3 bits).", "result": "log n steps"},
      {"say": "Each step cubes a number of log n bits and compares with n: a polylogarithmic cost in the number of bits.", "result": "polylog per step"},
      {"say": "So the total is O ((log n)^k) for some constant k, and it cannot be as small as (log log n)^m because even reading n takes log n steps.", "result": "C"}
    ], answer: "C" },
    { type: "example", id: "a1-v103", level: "gate", title: "GATE CSE 2004, Q39 · matrix product and storage order", given: "Two matrices are stored in arrays, each in row-major or column-major order. The time complexity of computing M1 x M2 is A) best if A is row-major and B column-major  B) best if both are row-major  C) best if both are column-major  D) independent of the storage scheme", find: "The effect of storage.", steps: [
      {"say": "Time complexity in O notation counts the operations: n^3 multiplications whichever way the matrices are stored. Storage order changes cache behaviour, which only changes the constant.", "result": "the order is the same"}
    ], answer: "D" },
    { type: "example", id: "a1-v104", level: "gate", title: "GATE CSE 2004, Q82 · the counter of ones", given: "A[1..n] is a bit array; f (m) takes Theta (m). counter = 0; for i = 1 to n: if a[i] == 1 then counter++; else { f (counter); counter = 0; }. The complexity of the fragment is A) Omega (n^2)  B) Omega (n log n) and O (n^2)  C) Theta (n)  D) o (n)", find: "The order.", steps: [
      {"say": "f is called with the length of the current run of ones, and then the counter resets to 0. So every 1 contributes to exactly one call of f.", "result": "each 1 is charged once"},
      {"say": "The total cost of all calls to f is at most the number of 1s, at most n. Add the n iterations of the loop itself: Theta (n).", "result": "Theta (n)"}
    ], answer: "C", check: "A script checked that the total of the call sizes never exceeds n for random bit strings." },
    { type: "example", id: "a1-v105", level: "gate", title: "GATE CSE 2006, Q15 · the loop that adds halves", given: "for (i = n, j = 0; i > 0; i /= 2, j += i); Let val (j) be the value of j after the loop. A) Theta (log n)  B) Theta (sqrt n)  C) Theta (n)  D) Theta (n log n)", find: "val (j).", steps: [
      {"say": "Each pass halves i first, then adds the new i to j. For n = 2^k: j = 2^(k-1) + 2^(k-2) + ... + 1 = 2^k - 1.", "result": "j = n - 1"},
      {"say": "So j is about n.", "result": "Theta (n)"}
    ], answer: "C", check: "A script ran the loop for n = 2^k, k up to 19: j = n - 1 each time." },
    { type: "example", id: "a1-v106", level: "gate", title: "GATE CSE 2007, Q15 · the comparisons of j <= n", given: "j = 1; while (j <= n) j = j x 2; The number of comparisons made in the execution of the loop for any n > 0 is A) ceil (log2 n) + 1  B) n  C) ceil (log2 n)  D) floor (log2 n) + 1", find: "The count of comparisons.", steps: [
      {"say": "j takes the values 1, 2, 4, ..., 2^m, where 2^m is the largest power of two not above n: m = floor (log2 n). So the body runs m + 1 times.", "result": "floor (log2 n) + 1 passes"},
      {"say": "The test j <= n runs once more at the end, when it fails: floor (log2 n) + 2 comparisons.", "result": "floor (log2 n) + 2"}
    ], answer: "floor (log2 n) + 2. None of the four printed options says this (the Volume marks no key).", check: "A script counted the comparisons for n up to 2000. Option D (floor (log2 n) + 1) counts the passes of the body, not the comparisons." },
    { type: "example", id: "a1-v107", level: "gate", title: "GATE CSE 2007, Q45 · the time of DoSomething", given: "int DoSomething (int n) { if (n <= 2) return 1; else return (DoSomething (floor (sqrt (n))) + n); } The time complexity is A) Theta (n^2)  B) Theta (n log2 n)  C) Theta (log2 n)  D) Theta (log2 log2 n)", find: "The running time.", steps: [
      {"say": "The question asks for the time, not the value. Each call does a constant amount of work and calls itself on floor (sqrt n).", "result": "T(n) = T(sqrt n) + 1"},
      {"say": "The size goes n, n^(1/2), n^(1/4), ... until it is at most 2: log2 log2 n calls.", "result": "log log n calls"}
    ], answer: "D" },
    { type: "example", id: "a1-v108", level: "gate", title: "GATE CSE 2007, Q50 · the maximum and minimum together", given: "The maximum and the minimum of n numbers (n even) are to be found. Which is TRUE? A) at least 2n - c comparisons for some constant c  B) at most 1.5 n - 2 comparisons  C) at least n log2 n comparisons  D) none", find: "The truth.", steps: [
      {"say": "Compare the numbers in pairs: n/2 comparisons. Compare the larger of each pair with the running maximum and the smaller with the running minimum: 2 (n/2 - 1) more. Total n/2 + n - 2 = 1.5 n - 2.", "result": "1.5 n - 2 is enough"},
      {"say": "So at most 1.5 n - 2 are needed; at least 2n - c is false, and so is n log n.", "result": "B"}
    ], answer: "B" },
    { type: "example", id: "a1-v109", level: "gate", title: "GATE CSE 2007, Q51 · the loop of IsPrime", given: "for (i = 2; i <= sqrt (n); i++) if (n % i == 0) { printf (\"Not Prime\"); return 0; } return 1. T(n) is the number of times the for loop executes. Which is TRUE? A) T = O (sqrt n) and Omega (sqrt n)  B) T = O (sqrt n) and Omega (1)  C) T = O (n) and Omega (sqrt n)  D) none", find: "The bounds.", steps: [
      {"say": "The loop never runs more than sqrt n times: O (sqrt n).", "result": "upper bound"},
      {"say": "It may stop at once: for an even n the first test (i = 2) succeeds and T = 1. So the lower bound in the worst-over-inputs sense is Omega (1), not Omega (sqrt n) (a prime n does take sqrt n passes).", "result": "lower bound is 1"}
    ], answer: "B" },
    { type: "example", id: "a1-v110", level: "gate", title: "GATE CSE 2008, Q40 · a majority element in a sorted array", given: "The minimum number of comparisons to decide whether an integer appears more than n/2 times in a sorted array of n integers is A) Theta (n)  B) Theta (log n)  C) Theta (log* n)  D) Theta (1)", find: "The order.", steps: [
      {"say": "If a value appears more than n/2 times in a sorted array, it must be the middle element A[n/2].", "result": "the candidate is A[n/2]"},
      {"say": "Find its first occurrence by binary search (log n comparisons) and check that the position n/2 further along holds the same value.", "result": "O (log n)"}
    ], answer: "B" },
    { type: "example", id: "a1-v111", level: "gate", title: "GATE CSE 2008, Q47 · n inserts into a heap of n", given: "A binary heap has n elements and n more elements (not necessarily one after another) are to be inserted. The total time is A) Theta (log n)  B) Theta (n)  C) Theta (n log n)  D) Theta (n^2)", find: "The time.", steps: [
      {"say": "Do not insert one by one (that costs n log n). Put all 2n elements in an array and build the heap bottom-up (Floyd's method), which takes linear time in the size.", "result": "build the heap again"},
      {"say": "The size is 2n, so Theta (n).", "result": "Theta (n)"}
    ], answer: "B" },
    { type: "example", id: "a1-v112", level: "gate", title: "GATE CSE 2008, Q74 · f1 and f2", given: "f1 (n): if n == 0 or n == 1 return n else return 2 f1 (n - 1) + 3 f1 (n - 2). f2 (n) fills X, Y and Z in a loop from 2 to n with X[i] = Y[i-1] + Z[i-2], Y[i] = 2 X[i], Z[i] = 3 X[i], starting X[0] = Y[0] = Z[0] = 0 and X[1] = 1, Y[1] = 2, Z[1] = 3, and returns X[n]. The running times are A) Theta (n) and Theta (n)  B) Theta (2^n) and Theta (n)  C) Theta (n) and Theta (2^n)  D) Theta (2^n) and Theta (2^n)", find: "The times.", steps: [
      {"say": "f1 makes two recursive calls on n - 1 and n - 2 and recomputes the same values again and again. The number of calls grows like the Fibonacci numbers, about 1.6^n: exponential time (the Volume writes it as 2^n).", "result": "f1: exponential"},
      {"say": "f2 does one pass of n steps with constant work per step: Theta (n).", "result": "f2: linear"}
    ], answer: "B" },
    { type: "example", id: "a1-v113", level: "gate", title: "GATE CSE 2008, Q75 · the values f1 (8) and f2 (8)", given: "The same functions. f1 (8) and f2 (8) return A) 1661 and 1640  B) 59 and 59  C) 1640 and 1640  D) 1640 and 1661", find: "The values.", steps: [
      {"say": "In f2, X[i] = Y[i-1] + Z[i-2] = 2 X[i-1] + 3 X[i-2]: the same recurrence as f1.", "result": "same recurrence"},
      {"say": "Compute: 0, 1, 2, 7, 20, 61, 182, 547, 1640.", "result": "f(8) = 1640"}
    ], answer: "C (1640 and 1640)", check: "A script ran both functions." },
    { type: "example", id: "a1-v114", level: "gate", title: "GATE CSE 2010, Q12 · where package B beats package A", given: "Package A needs 0.0001 n^2 and package B needs 10 n log10 n for n records. A database has 10^k records. The smallest k for which B is preferred? A) 12  B) 10  C) 6  D) 5", find: "The smallest k.", steps: [
      {"say": "With n = 10^k: A costs 0.0001 x 10^(2k) = 10^(2k-4). B costs 10 x 10^k x k = k x 10^(k+1).", "result": "10^(2k-4) against k 10^(k+1)"},
      {"say": "k = 5: A = 10^6, B = 5 x 10^6: A is cheaper. k = 6: A = 10^8, B = 6 x 10^7: B is cheaper.", "result": "k = 6"}
    ], answer: "C (6)", check: "A script searched for the first k." },
    { type: "example", id: "a1-v115", level: "gate", title: "GATE CSE 2014 Set 1, Q42 · count the multiplications", given: "D = 2; for i = 1 to n: for j = i to n: for k = j + 1 to n: D = D x 3. The number of multiplications is A) half the product of 3 consecutive integers  B) one third  C) one sixth  D) none", find: "The count.", steps: [
      {"say": "Fix j. Then i can be any of 1, ..., j (j choices) and k any of j + 1, ..., n (n - j choices). So the count is the sum over j of j (n - j).", "result": "sum of j (n - j)"},
      {"say": "= n x n (n + 1) / 2 - n (n + 1)(2n + 1) / 6 = n (n + 1)(n - 1) / 6: one sixth of the product of the three consecutive integers n - 1, n, n + 1.", "result": "(n - 1) n (n + 1) / 6"}
    ], answer: "C", check: "A script counted the triples for n up to 29 and the formula agreed every time." },
    { type: "example", id: "a1-v116", level: "gate", title: "GATE CSE 2015 Set 1, Q40 · the best structure for a mix of operations", given: "An algorithm does (log N)^(1/2) finds, N inserts, (log N)^(1/2) deletes and (log N)^(1/2) decrease-keys on N items with keys from a linearly ordered set; a delete or decrease-key has a pointer to its record. Which structure gives the best total? A) unsorted array  B) min-heap  C) sorted array  D) sorted doubly linked list", find: "The best structure.", steps: [
      {"say": "Unsorted array: insert O (1), delete with a pointer O (1) (swap with the last), decrease-key O (1), find O (N). Total: (log N)^(1/2) x N + N + small = Theta (N sqrt (log N)).", "result": "unsorted array: N sqrt (log N)"},
      {"say": "Min-heap: N inserts cost N log N already, more than the array.", "result": "heap: at least N log N"},
      {"say": "Sorted array and sorted list: each insert costs O (N), so N^2.", "result": "sorted: N^2"}
    ], answer: "A" },
    { type: "example", id: "a1-v117", level: "gate", title: "GATE CSE 2015 Set 2, Q22 · an element that is neither maximum nor minimum", given: "An unordered list has n distinct elements. How many comparisons are needed to find an element that is neither the maximum nor the minimum? A) Theta (n log n)  B) Theta (n)  C) Theta (log n)  D) Theta (1)", find: "The order.", steps: [
      {"say": "Pick any three elements and compare them: at most 3 comparisons. Call the three a < b < c.", "result": "constant work"},
      {"say": "b is larger than a and smaller than c, so in the whole list one element is below b and one is above b. Hence b is neither the minimum nor the maximum.", "result": "the middle of three works"}
    ], answer: "D" },
    { type: "example", id: "a1-v118", level: "gate", title: "GATE CSE 2017 Set 2, Q3 · match algorithms with complexities", given: "P) Tower of Hanoi with n disks, Q) binary search on n sorted numbers, R) heap sort worst case, S) adding two n x n matrices; with i) Theta (n^2), ii) Theta (n log n), iii) Theta (2^n), iv) Theta (log n).", find: "The matching.", steps: [
      {"say": "Hanoi makes 2^n - 1 moves: iii. Binary search: log n: iv. Heap sort: n log n: ii. Adding two n x n matrices touches n^2 cells: i.", "result": "P-iii, Q-iv, R-ii, S-i"}
    ], answer: "P-iii, Q-iv, R-ii, S-i (option C)" },
    { type: "example", id: "a1-v119", level: "gate", title: "GATE CSE 2017 Set 2, Q38 · the loop that steps by i", given: "for (i = 1; i <= n; i++) { for (j = 1; j < n; j += i) printf (\"%d %d\", i, j); } The time complexity in Theta notation is A) Theta (n sqrt n)  B) Theta (n^2)  C) Theta (n log n)  D) Theta (n^2 log n)", find: "The order.", steps: [
      {"say": "For a given i, the inner loop jumps by i, so it runs about n / i times.", "result": "n / i"},
      {"say": "Sum over i: n (1 + 1/2 + 1/3 + ... + 1/n) = n H_n = Theta (n log n).", "result": "Theta (n log n)"}
    ], answer: "C", check: "A script counted the iterations for n = 2000 and compared with n H_n." },
    { type: "example", id: "a1-v120", level: "gate", title: "GATE CSE 2019, Q37 · the median of the medians", given: "n unsorted arrays A1, ..., An, n odd, each with n distinct elements, no element common to two arrays. The worst-case time to compute the median of the medians of the n arrays is A) O (n)  B) O (n log n)  C) O (n^2)  D) Omega (n^2 log n)", find: "The time.", steps: [
      {"say": "The median of one array of n elements takes O (n) time by a linear-time selection. There are n arrays: O (n^2) in all.", "result": "n x O (n) = O (n^2)"},
      {"say": "The n medians are then in one list of n elements. The median of that list is another O (n) selection, which is smaller than the rest.", "result": "O (n) more"}
    ], answer: "C" },
    { type: "example", id: "a1-v121", level: "gate", title: "GATE IT 2007, Q17 · computing b^n mod m", given: "The tightest upper bound on the number of multiplications needed to compute b^n mod m, with 0 <= b, n <= m, is A) O (log n)  B) O (sqrt n)  C) O (n / log n)  D) O (n)", find: "The bound.", steps: [
      {"say": "Square and multiply: write n in binary; use one squaring per bit and one extra multiplication per 1 bit. That is at most 2 log2 n multiplications, each followed by a reduction mod m.", "result": "at most 2 log2 n"},
      {"say": "So O (log n).", "result": "O (log n)"}
    ], answer: "A", check: "A script counted 40 multiplications or fewer for n = 10^6." },
    { type: "example", id: "a1-v122", level: "gate", title: "GATE IT 2007, Q81 · the steepest line through two of n points", given: "n points in the plane, no three collinear. L_ij is the line through P_i and P_j. Find the pair with the steepest gradient. The best algorithm takes A) Theta (n)  B) Theta (n log n)  C) Theta (n log^2 n)  D) Theta (n^2)", find: "The time.", steps: [
      {"say": "Sort the points by x. Among all pairs, the steepest line joins two points that are neighbours in this sorted order (a point between them would give a steeper line with one of them).", "result": "check only adjacent pairs"},
      {"say": "Sorting costs n log n; the scan is linear. Total Theta (n log n).", "result": "Theta (n log n)"}
    ], answer: "B" },
    { type: "example", id: "a1-v123", level: "gate", title: "GATE CSE 2005, Q81a · space used by the recursive sum", given: "double foo (int n) { int i; double sum; if (n == 0) return 1.0; else { sum = 0.0; for (i = 0; i < n; i++) sum += foo (i); return sum; } } The space complexity of the code is A) O (1)  B) O (n)  C) O (n!)  D) n^n", find: "The space.", steps: [
      {"say": "Time and space are different questions. The calls make the running time huge, but space is only what is alive at one moment.", "result": "ask what is on the stack at once"},
      {"say": "foo (n) calls foo (0), then foo (1), ..., then foo (n - 1), one after the other. Each call finishes and its frame is freed before the next starts.", "result": "calls are sequential, not nested together"},
      {"say": "The deepest chain is foo (n) -> foo (n - 1) -> ... -> foo (0): n + 1 frames, each with a constant size (i and sum).", "result": "depth n + 1"},
      {"say": "Space = depth x frame size = O (n).", "result": "O (n)"}
    ], answer: "B", check: "A script measured the call depth for n = 0 to 5 and got 1, 2, 3, 4, 5, 6 (n + 1). The time, in contrast, doubles with each step (2^n)." },
    { type: "practice", links: [{ label: "Real GATE questions on asymptotics", sub: "Algorithms", href: "/topics/algorithms" }, { label: "Counting and growth", sub: "the gentle start, Data Structures D1", href: "/study/data-structures" }] },
    { type: "links", prereq: ["Counting and growth (D1)", "Recursion (C8)"], usedIn: ["Every later Algorithms chapter", "Compiler Design: parsing costs"], cross: ["Data Structures: the cost of operations"] },
  ],
};
