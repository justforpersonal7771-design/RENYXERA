import type { Chapter, Topic } from "@/lib/study/schema";
import { pilotPointers } from "./pds-pilot";
import { chapterC0 } from "./pds-c0";
import { chapterC1 } from "./pds-c1";
import { chapterC2 } from "./pds-c2";
import { chapterC3 } from "./pds-c3";
import { chapterC4 } from "./pds-c4";
import { chapterC5 } from "./pds-c5";
import { chapterC6 } from "./pds-c6";
import { chapterC7 } from "./pds-c7";
import { chapterC8 } from "./pds-c8";
import { chapterC9 } from "./pds-c9";
import { chapterC11 } from "./pds-c11";
import { chapterC12 } from "./pds-c12";
import { chapterC13 } from "./pds-c13";
import { chapterC14 } from "./pds-c14";
import { chapterC15 } from "./pds-c15";
import { chapterC16 } from "./pds-c16";
import { chapterC17 } from "./pds-c17";
import { chapterC18 } from "./pds-c18";
import { chapterC20 } from "./pds-c20";
import { chapterC21 } from "./pds-c21";
import { chapterC22 } from "./pds-c22";
import { chapterC19 } from "./pds-c19";

/**
 * Programming and Data Structures → Programming in C (K&R, Kanetkar). Numbers from lib/study/pds.ts, checked by script:
 * signed char 200 → −56; unsigned char −1 → 255; signed char 128 → −128; short 40000 → −25536; unsigned int −1 → 4294967295.
 * Loops, n = 16: n² 256; j < i 120; i *= 2 → 4; n·log 64; j += i (harmonic) 61; i·i < n → 4. n = 10: 100, 45, 4, 40, 33, 4.
 * int a[3][4] at 1000: a + 2 → 1032; *(a + 2) + 3 → 1044; &a + 1 → 1048.
 * f(x, y){ x = x + 1; y = y + x; } f(a, a), a = 5: value 5, reference 12, value-result 11. static counter 1, 2, 3.
 * struct {char; int; char} 12; {char; char; int} 8; {char; double; int} 24; union {int; double; char} 8.
 */
const C = "/topics/programming-in-c";

const types: Topic = {
  id: "cs.pds.c.types",
  title: "Data types, operators and expressions",
  blocks: [
    { type: "hook", text: "signed char c = 200; printf(\"%d\", c); prints −56. C keeps only the bits that fit, and half of all output questions turn on that rule, on integer promotion, or on precedence." },
    { type: "objectives", items: ["Know sizes and ranges of the integer types and two's-complement wrap-around.", "Apply integer promotion and the usual arithmetic conversions.", "Evaluate expressions using precedence, associativity and side-effect rules."] },
    { type: "intuition", paras: ["An n-bit signed integer holds −2^(n−1) to 2^(n−1) − 1; unsigned holds 0 to 2^n − 1. Assigning an out-of-range value to an unsigned type reduces it modulo 2^n; to a signed type the result is implementation-defined, and on every GATE machine it is the same two's-complement wrap.", "In an expression, char and short are first promoted to int. When signed and unsigned of the same rank meet, the signed value converts to unsigned: −1 < 1u is false, because −1 becomes 4 294 967 295.", "Precedence decides grouping, not evaluation order. a + b * c groups as a + (b * c), but which operand is evaluated first is unspecified, and modifying a variable twice between sequence points (i = i++ + 1) is undefined behaviour."], analogyLimit: "Like a car odometer that rolls over from 999 999 to 000 000, except that half of the dial is labelled negative." },
    { type: "definition", name: "Types and conversions", text: "Typical sizes (GATE assumes these unless told otherwise):", items: ["char 1 byte, short 2, int 4, long 4 or 8, float 4, double 8; pointers 4 or 8.", "Signed n bits: −2^(n−1) … 2^(n−1) − 1; unsigned: 0 … 2^n − 1.", "Integer promotion: char, short → int in expressions.", "Usual arithmetic conversions: the 'smaller' operand converts to the larger; signed + unsigned of equal rank → unsigned.", "Integer division truncates toward zero; % takes the sign of the dividend (C99): −7 / 2 = −3, −7 % 2 = −1."] },
    { type: "deep", sections: [
      { h: "Operators GATE loves", points: ["Shifts: x << k multiplies by 2^k (if no overflow); >> on negative signed values is implementation-defined (usually arithmetic).", "Bitwise vs logical: & | ^ ~ work bit by bit; && || ! give 0 or 1 and short-circuit.", "Comma operator evaluates left to right and yields the right value: (a = 1, a + 2) is 3.", "Ternary c ? x : y evaluates only one branch.", "sizeof is evaluated at compile time; sizeof(i++) does not increment i."], paras: [] },
      { h: "Precedence, highest first", points: ["1. Postfix: () [] -> . and x++ x−−", "2. Unary, right to left: ++x −−x +x −x ! ~ *p &x sizeof (type)", "3. Multiplicative: * / %", "4. Additive: + −", "5. Shifts: << >>", "6. Relational: < <= > >=", "7. Equality: == !=", "8. Bitwise AND: &", "9. Bitwise XOR: ^", "10. Bitwise OR: |", "11. Logical AND: &&", "12. Logical OR: ||", "13. Conditional, right to left: ?:", "14. Assignment, right to left: = += −= *= …", "15. Comma: ,"], paras: ["Watch levels 7 and 8: == binds tighter than &, so x & 1 == 0 means x & (1 == 0). Write (x & 1) == 0."] },
      { h: "Floating point", paras: ["float has about 7 significant decimal digits, double about 15. 0.1 is not exact, so if (f == 0.1) with float f = 0.1 is false (f is rounded to float, 0.1 is a double). Compare with a tolerance."] },
      { h: "Character arithmetic", paras: ["Characters are small integers: 'a' + 1 is 'b' (98). Whether plain char is signed is implementation-defined, which matters for values above 127."] },
    ] },
    { type: "walkthrough", steps: ["Find each variable's type and size.", "Promote char and short to int; balance signed and unsigned.", "Group by precedence and associativity.", "Wrap results that are stored back into small types."], prompt: { q: "What is printed by unsigned char u = -1; printf(\"%d\", u);?", a: "255." } },
    { type: "figure", id: "wrap", caption: "Storing out-of-range values.", alt: "Values wrap modulo 2^n.", fig: { kind: "matrix", title: "Assignment", cols: ["Stored"], rows: [{ label: "signed char = 200", cells: [-56] }, { label: "signed char = 128", cells: [-128] }, { label: "unsigned char = −1", cells: [255], hl: true }, { label: "short = 40000", cells: [-25536] }, { label: "unsigned int = −1", cells: ["4294967295"] }] } },
    { type: "example", id: "ex1", level: "gate", title: "Wrap-around", given: "signed char c = 200; unsigned char u = -1;", find: "Values printed with %d.",
      steps: [{ say: "200 = 11001000; as signed 8-bit, 200 − 256.", result: "−56" }, { say: "−1 = all ones = 255 unsigned.", result: "255" }],
      answer: "−56 and 255.",
      check: "200 − 256 = −56; both values keep the bit pattern, only the interpretation changes." },
    { type: "figure", id: "mix", for: "ex2", caption: "Signed meets unsigned.", alt: "−1 converts to 4294967295, so −1 < 1u is false.", fig: { kind: "strip", items: [{ label: "-1 < 1u", sub: "int vs unsigned", state: "done" }, { label: "-1 → 4294967295", sub: "converted", state: "bad" }, { label: "false", sub: "prints 0", state: "now" }] } },
    { type: "example", id: "ex2", level: "gate", title: "Signed and unsigned comparison", given: "int i = -1; unsigned int u = 1; printf(\"%d\", i < u);", find: "Output.",
      steps: [{ say: "Equal rank: i converts to unsigned." }, { say: "4 294 967 295 < 1 is false.", result: "0" }],
      answer: "0.",
      check: "With unsigned char instead of unsigned int, both promote to int and the result is 1." },
    { type: "example", id: "ex3", level: "edge", title: "Precedence trap", given: "int x = 6; printf(\"%d\", x & 1 == 0);", find: "Output.",
      steps: [{ say: "== binds tighter: 1 == 0 is 0." }, { say: "6 & 0.", result: "0" }],
      answer: "0, although 6 is even; write (x & 1) == 0.",
      check: "(6 & 1) == 0 is 1." },
    { type: "lab", lab: "ctypes" },
    { type: "faded", title: "Your turn", given: "short s = 40000;", steps: [{ say: "Value of s?", blank: true, answer: "40000 − 65536 = −25536." }] },
    { type: "trap", wrong: "Precedence fixes the order in which operands are evaluated.", tempting: "Higher precedence 'happens first'.", whyWrong: "Precedence only groups; f() + g() may call g first.", rule: "Grouping ≠ evaluation order." },
    { type: "trap", wrong: "-7 / 2 is -4 and -7 % 2 is 1.", tempting: "Mathematical floor division.", whyWrong: "C truncates toward zero.", rule: "−7 / 2 = −3, −7 % 2 = −1." },
    { type: "gate", text: "GATE output questions test wrap-around, promotion, signed/unsigned comparisons, short-circuit evaluation and precedence. Write the type beside every subexpression." },
    { type: "recall", cards: [{ q: "signed char range", a: "−128 … 127" }, { q: "char in an expression", a: "Promoted to int" }, { q: "−1 < 1u", a: "False (−1 becomes UINT_MAX)" }] },
    { type: "check", questions: [
      { id: "ty1", kind: "NAT", marks: 1, q: "signed char c = 200; value of c?", answer: "-56", solution: "200 − 256." },
      { id: "ty2", kind: "NAT", marks: 1, q: "unsigned char u = -1; value of u?", answer: "255", solution: "All ones." },
      { id: "ty3", kind: "NAT", marks: 1, q: "int i = -1; unsigned u = 1; value of (i < u)?", answer: "0", solution: "i converts to unsigned." },
      { id: "ty4", kind: "NAT", marks: 1, q: "Value of -7 % 2 in C99?", answer: "-1", solution: "Sign of the dividend." },
      { id: "ty5", kind: "MSQ", marks: 2, q: "Which are true?", options: ["sizeof(i++) does not change i", "&& short-circuits", "== binds looser than &", "i = i++ is undefined behaviour"], answer: "A, B, D", solution: "== binds tighter than &." },
    ] },
    { type: "practice", links: [{ label: "Real GATE questions on C programming", sub: "Data types", href: C }, { label: "Topic 2: control flow", sub: "Loops", href: "/study/c-programming" }, { label: "Digital logic", sub: "Two's complement", href: "/topics/digital-logic" }] },
    { type: "links", prereq: ["Binary numbers"], usedIn: ["Every C program"], cross: ["COA: number representation"] },
  ],
};

const control: Topic = {
  id: "cs.pds.c.control",
  title: "Control flow: loops, switch and short-circuit evaluation",
  blocks: [
    { type: "hook", text: "for (i = 1; i < n; i *= 2) runs 4 times for n = 16; for (j = 1; j <= n; j += i) inside an outer loop over i runs 61 times. Counting loop iterations exactly is the bridge from C to algorithm analysis." },
    { type: "objectives", items: ["Trace for, while and do-while loops, including off-by-one boundaries.", "Use switch fall-through, break and continue correctly.", "Count iterations of nested and logarithmic loops exactly and asymptotically."] },
    { type: "intuition", paras: ["A for loop is init; while (cond) { body; step; }. A do-while runs its body at least once. continue jumps to the step (for) or the test (while); break leaves the innermost loop or switch.", "switch jumps to the matching case and keeps executing every following case until a break: forgetting break makes cases fall through.", "Counting: a loop whose variable doubles runs about log₂ n times; nested loops multiply; a triangular nest (j < i) gives n(n − 1)/2; a step of i in the inner loop gives the harmonic sum n(1 + 1/2 + … + 1/n) ≈ n ln n."], analogyLimit: "Like climbing stairs: one step at a time takes n moves, doubling your stride each time takes about log n." },
    { type: "definition", name: "Loop facts", text: "Exact counts (n ≥ 1):", items: ["for (i = 0; i < n; i++): n iterations; i ends at n.", "for (i = 1; i < n; i *= 2): ⌈log₂ n⌉ iterations.", "for (i = 0; i < n; i++) for (j = 0; j < i; j++): n(n − 1)/2.", "for (i = 1; i <= n; i++) for (j = 1; j <= n; j += i): Σ ⌈n / i⌉ = Θ(n log n).", "for (i = 0; i * i < n; i++): ⌈√n⌉."] },
    { type: "deep", sections: [
      { h: "Short-circuit side effects", points: ["In a && b, b is evaluated only if a is non-zero.", "In a || b, b is evaluated only if a is zero.", "So i++ inside the right operand may or may not run: count carefully.", "&& and || are sequence points; & and | are not and evaluate both sides."], paras: [] },
      { h: "Loop variables after the loop", paras: ["After for (i = 0; i < n; i++), i == n. After for (i = 1; i < n; i *= 2), i is the first power of two ≥ n. GATE often prints the variable after the loop."] },
      { h: "goto and labels", paras: ["goto jumps to a label in the same function. It is legal and occasionally used to break out of nested loops or for cleanup, but it cannot jump into another function."] },
      { h: "Infinite loops", paras: ["for (unsigned i = 10; i >= 0; i--) never ends: unsigned i is always ≥ 0, so it wraps to 4 294 967 295. Comparing a char loop variable with 255 or 128 has similar traps."] },
    ] },
    { type: "walkthrough", steps: ["Write the values the loop variable takes.", "Count them, watching < versus ≤.", "For nests, sum the inner count over each outer value.", "Simplify to a closed form or Θ-bound."], prompt: { q: "How many times does do { } while (0); run its body?", a: "Once." } },
    { type: "figure", id: "loops", caption: "Exact counts for n = 16.", alt: "256, 120, 4, 64, 61, 4.", fig: { kind: "matrix", title: "Pattern", cols: ["Count", "Order"], rows: [{ label: "i < n, j < n", cells: [256, "n²"] }, { label: "i < n, j < i", cells: [120, "n²/2"] }, { label: "i *= 2", cells: [4, "log n"] }, { label: "i < n, j *= 2", cells: [64, "n log n"] }, { label: "j += i", cells: [61, "n ln n"], hl: true }, { label: "i·i < n", cells: [4, "√n"] }] } },
    { type: "example", id: "ex1", level: "gate", title: "A triangular nest", given: "for (i = 0; i < n; i++) for (j = 0; j < i; j++) c++; with n = 16.", find: "Final c.",
      steps: [{ say: "Inner runs i times for i = 0 … 15." }, { say: "0 + 1 + … + 15 = 15 · 16 / 2.", result: "120" }],
      answer: "120 = n(n − 1)/2.",
      check: "With j ≤ i it would be n(n + 1)/2 = 136." },
    { type: "figure", id: "harm", for: "ex2", caption: "Inner loop steps by i.", alt: "16 + 8 + 6 + 4 + … = 61.", fig: { kind: "strip", items: [{ label: "i = 1", sub: "16", state: "done" }, { label: "i = 2", sub: "8", state: "done" }, { label: "i = 3", sub: "6", state: "done" }, { label: "…", sub: "", state: "done" }, { label: "Total", sub: "61", state: "now" }] } },
    { type: "example", id: "ex2", level: "gate", title: "Harmonic loop", given: "for (i = 1; i <= n; i++) for (j = 1; j <= n; j += i) c++; with n = 16.", find: "c and its order.",
      steps: [{ say: "Inner count is ⌈16 / i⌉: 16, 8, 6, 4, 4, 3, 3, 2, 2, 2, 2, 2, 2, 2, 2, 1." }, { say: "Sum.", result: "61" }],
      answer: "61; Θ(n log n).",
      check: "n ln n ≈ 44 plus rounding up ⌈·⌉ explains the larger exact value." },
    { type: "example", id: "ex3", level: "edge", title: "Fall-through", given: "int x = 2, s = 0; switch (x) { case 1: s += 1; case 2: s += 2; case 3: s += 3; break; default: s += 10; }", find: "s.",
      steps: [{ say: "Jump to case 2: s = 2." }, { say: "Fall into case 3: s = 5; break.", result: "5" }],
      answer: "5.",
      check: "With x = 4, only default runs: s = 10." },
    { type: "lab", lab: "loop" },
    { type: "faded", title: "Your turn", given: "int i = 0, j = 0; if (i++ || j++) ; printf(\"%d %d\", i, j);", steps: [{ say: "Output?", blank: true, answer: "i++ yields 0 so j++ runs: 1 1." }] },
    { type: "trap", wrong: "for (i = 1; i < n; i *= 2) runs log₂ n times exactly.", tempting: "Doubling.", whyWrong: "It is ⌈log₂ n⌉; for n = 10 that is 4, not 3.32.", rule: "Use ceilings and check boundaries." },
    { type: "trap", wrong: "break exits all enclosing loops.", tempting: "It 'breaks out'.", whyWrong: "It exits only the innermost loop or switch.", rule: "Use a flag or goto for nested exits." },
    { type: "gate", text: "GATE gives short C programs and asks what they print or how many times a statement runs. Tabulate variables per iteration." },
    { type: "recall", cards: [{ q: "Doubling loop count", a: "⌈log₂ n⌉" }, { q: "j < i nest", a: "n(n − 1)/2" }, { q: "switch without break", a: "Falls through" }] },
    { type: "check", questions: [
      { id: "cf1", kind: "NAT", marks: 1, q: "for (i = 0; i < 16; i++) for (j = 0; j < i; j++) c++; final c?", answer: "120", solution: "15·16/2." },
      { id: "cf2", kind: "NAT", marks: 1, q: "for (i = 1; i < 10; i *= 2) c++; final c?", answer: "4", solution: "1, 2, 4, 8." },
      { id: "cf3", kind: "NAT", marks: 2, q: "for (i = 1; i <= 16; i++) for (j = 1; j <= 16; j += i) c++; final c?", answer: "61", solution: "Σ ⌈16/i⌉." },
      { id: "cf4", kind: "NAT", marks: 1, q: "The switch example with x = 2: final s?", answer: "5", solution: "Falls into case 3." },
      { id: "cf5", kind: "MSQ", marks: 2, q: "Which are true?", options: ["do-while runs at least once", "continue in a for loop skips the step expression", "|| skips its right side when the left is non-zero", "for (unsigned i = 10; i >= 0; i--) never ends"], answer: "A, C, D", solution: "continue goes to the step." },
    ] },
    { type: "practice", links: [{ label: "Real GATE questions on C programming", sub: "Control structures", href: C }, { label: "Algorithms", sub: "Asymptotic analysis", href: "/topics/algorithms" }, { label: "Topic 3: pointers", sub: "Arrays", href: "/study/c-programming" }] },
    { type: "links", prereq: ["Types"], usedIn: ["Complexity analysis"], cross: ["Algorithms: summations"] },
  ],
};

const pointers: Topic = {
  id: "cs.pds.c.ptr",
  title: "Pointers, arrays and strings",
  blocks: [
    { type: "hook", text: "For int a[3][4] at address 1000, a + 2, *(a + 2) and &a[2][0] all print 1032, yet they have three different types, and adding 1 to each moves by 16, 4 and 4 bytes. Pointer arithmetic is type arithmetic." },
    { type: "objectives", items: ["Do pointer arithmetic scaled by the pointed-to type.", "Relate arrays and pointers, including 2-D arrays and array decay.", "Work with strings, char arrays and pointer-to-pointer."] },
    { type: "intuition", paras: ["p + k moves by k × sizeof(*p) bytes. a[i] is defined as *(a + i), so a[i] and i[a] are the same thing.", "In most expressions an array name decays to a pointer to its first element: for int a[3][4], a becomes int (*)[4], a pointer to a row of 4 ints. *(a + i) is row i, which decays to int *; *(a + i) + j is &a[i][j].", "Exceptions to decay: sizeof a (whole array size), &a (pointer to the whole array, so &a + 1 jumps past all 12 ints), and string literals used to initialise char arrays."], analogyLimit: "Like house numbers on a street of blocks: 'next block' and 'next house' are both +1, but they move by very different distances." },
    { type: "definition", name: "Pointer rules", text: "For T *p and T a[N]:", items: ["p + k points k elements ahead: address + k·sizeof(T).", "q − p (same array) = number of elements between them.", "a[i] ≡ *(a + i); &a[i] ≡ a + i.", "int a[R][C]: &a[i][j] = base + (i·C + j)·sizeof(int).", "char s[] = \"abc\" is a modifiable 4-byte array; char *t = \"abc\" points to a read-only literal."] },
    { type: "deep", sections: [
      { h: "Declarations", points: ["int *p[5]: array of 5 pointers to int.", "int (*p)[5]: pointer to an array of 5 ints.", "int (*f)(int): pointer to a function taking int, returning int.", "Read from the name outward, right before left, inside parentheses first."], paras: [] },
      { h: "Strings", paras: ["A string is a char array ending with '\\0'. strlen counts characters before the terminator; sizeof of a char array includes it. char s[10] = \"hi\" has sizeof 10 and strlen 2. Printing with %s walks until '\\0'."] },
      { h: "Common errors", paras: ["Dangling pointers (pointing to freed memory or a returned local), uninitialised (wild) pointers, writing to a string literal, off-by-one past the array end, and comparing pointers into different arrays are all undefined behaviour."] },
      { h: "Pointer to pointer", paras: ["int **pp = &p lets a function change the caller's pointer: void alloc(int **pp) { *pp = malloc(…); }. Passing p alone would change only the local copy."] },
    ] },
    { type: "walkthrough", steps: ["Find the type of each expression (what does it point to?).", "Scale additions by the pointed-to size.", "Dereference to drop one level of 'pointer to'.", "Watch for decay and its exceptions (sizeof, &)."], prompt: { q: "For int a[10], is a + 1 the same address as &a + 1?", a: "No: a + 1 moves 4 bytes, &a + 1 moves 40." } },
    { type: "figure", id: "ptr", caption: "int a[3][4] at 1000, int is 4 bytes.", alt: "a+2 = 1032, *(a+2)+3 = 1044, &a+1 = 1048.", fig: { kind: "matrix", title: "Expression", cols: ["Address", "Type"], rows: [{ label: "a + 2", cells: [1032, "int (*)[4]"] }, { label: "*(a + 2)", cells: [1032, "int * (row 2)"] }, { label: "*(a + 2) + 3", cells: [1044, "int * = &a[2][3]"], hl: true }, { label: "&a + 1", cells: [1048, "int (*)[3][4]"] }] } },
    { type: "example", id: "ex1", level: "gate", title: "Two-dimensional arithmetic", given: "int a[3][4]; base address 1000; sizeof(int) = 4.", find: "a + 2, *(a + 2) + 3, &a + 1.",
      steps: [{ say: "a + 2: two rows of 16 bytes.", result: "1032" }, { say: "*(a + 2) + 3: row 2 then 3 ints.", result: "1044" }, { say: "&a + 1: one whole array of 48 bytes.", result: "1048" }],
      answer: "1032, 1044, 1048.",
      check: "1044 = 1000 + (2·4 + 3)·4." },
    { type: "figure", id: "str", for: "ex2", caption: "char s[10] = \"hi\".", alt: "sizeof 10, strlen 2.", fig: { kind: "strip", items: [{ label: "'h'", sub: "0", state: "done" }, { label: "'i'", sub: "1", state: "done" }, { label: "'\\0'", sub: "2", state: "now" }, { label: "unused", sub: "3–9", state: "done" }] } },
    { type: "example", id: "ex2", level: "gate", title: "sizeof and strlen", given: "char s[10] = \"hi\"; char *t = \"hello\";", find: "sizeof s, strlen s, sizeof t, strlen t (8-byte pointers).",
      steps: [{ say: "s is an array of 10 chars.", result: "10, 2" }, { say: "t is a pointer.", result: "8, 5" }],
      answer: "10, 2, 8, 5.",
      check: "sizeof \"hello\" itself is 6 (including '\\0')." },
    { type: "example", id: "ex3", level: "edge", title: "Pointer difference", given: "int a[10]; int *p = &a[2], *q = &a[7];", find: "q − p and (char *) q − (char *) p.",
      steps: [{ say: "Elements apart.", result: "5" }, { say: "Bytes apart: 5 × 4.", result: "20" }],
      answer: "5 and 20.",
      check: "The difference has type ptrdiff_t." },
    { type: "lab", lab: "ptr" },
    { type: "faded", title: "Your turn", given: "int a[5] = {10, 20, 30, 40, 50}; int *p = a + 1;", steps: [{ say: "Values of *p + 2 and *(p + 2)?", blank: true, answer: "22 and 40." }] },
    { type: "trap", wrong: "a + 1 and &a + 1 are the same address.", tempting: "Both start at a.", whyWrong: "&a points to the whole array; adding 1 skips all of it.", rule: "Scale by the pointed-to type." },
    { type: "trap", wrong: "char *t = \"abc\"; t[0] = 'x'; is fine.", tempting: "t looks like an array.", whyWrong: "String literals are read-only: undefined behaviour.", rule: "Use char t[] = \"abc\" to modify." },
    { type: "gate", text: "GATE asks pointer-arithmetic outputs, 2-D array addressing, string functions and swap-by-pointer programs. Track types carefully." },
    { type: "recall", cards: [{ q: "a[i]", a: "*(a + i)" }, { q: "&a + 1 for int a[10]", a: "40 bytes past a" }, { q: "sizeof \"abc\"", a: "4" }] },
    { type: "check", questions: [
      { id: "pt1", kind: "NAT", marks: 1, q: "int a[3][4] at 1000 (4-byte int). Address of *(a + 2) + 3?", answer: "1044", solution: "(2·4 + 3)·4." },
      { id: "pt2", kind: "NAT", marks: 1, q: "Same array: address of &a + 1?", answer: "1048", solution: "Whole array is 48 bytes." },
      { id: "pt3", kind: "NAT", marks: 1, q: "char s[10] = \"hi\"; sizeof s?", answer: "10", solution: "Array size." },
      { id: "pt4", kind: "NAT", marks: 2, q: "int a[5] = {10,20,30,40,50}; int *p = a + 1; value of *(p + 2)?", answer: "40", solution: "a[3]." },
      { id: "pt5", kind: "MSQ", marks: 2, q: "Which are true?", options: ["a[i] and i[a] are equivalent", "int *p[5] is a pointer to an array", "sizeof a gives the whole array size", "Writing to a string literal is undefined"], answer: "A, C, D", solution: "int *p[5] is an array of pointers." },
    ] },
    { type: "practice", links: [{ label: "Real GATE questions on C programming", sub: "Pointers", href: C }, { label: "Arrays chapter", sub: "Address calculation", href: "/study/arrays" }, { label: "Topic 5: dynamic memory", sub: "malloc and free", href: "/study/c-programming" }] },
    { type: "links", prereq: ["Types"], usedIn: ["Linked structures"], cross: ["COA: addressing modes"] },
  ],
};

const functions: Topic = {
  id: "cs.pds.c.func",
  title: "Functions, scope, storage classes and parameter passing",
  blocks: [
    { type: "hook", text: "void f(int x, int y) { x = x + 1; y = y + x; } called as f(a, a) with a = 5 leaves a at 5 in C, 12 if parameters were passed by reference, and 11 by value-result. GATE asks all three." },
    { type: "objectives", items: ["Apply C's call by value and simulate reference with pointers.", "Evaluate programs under call by reference, value-result and name.", "Use scope, lifetime and the storage classes auto, static, extern and register."] },
    { type: "intuition", paras: ["C passes every argument by value: the parameter is a new variable holding a copy. To let a function change the caller's variable, pass its address and write through the pointer.", "Other parameter modes appear in GATE as language-design questions. By reference: the parameter is another name for the argument (aliasing). By value-result: copy in at the call, copy back at return. By name: the argument expression is re-evaluated at each use, like a textual substitution.", "Scope is where a name is visible; lifetime is how long its storage exists. A static local has block scope but lives for the whole program and is initialised once; a global has file scope and extern lets other files use it."], analogyLimit: "By value is handing over a photocopy; by reference is handing over the original; by value-result is lending the original and getting your copy back, overwritten." },
    { type: "definition", name: "Storage and passing", text: "Facts:", items: ["auto (default local): block scope, created on each entry, uninitialised.", "static local: block scope, program lifetime, initialised once (to 0 by default).", "static global or function: internal linkage, visible only in its file.", "extern: declares a variable defined elsewhere.", "register: a hint; you cannot take its address."] },
    { type: "deep", sections: [
      { h: "Static vs dynamic scoping", paras: ["C uses static (lexical) scoping: a free variable refers to the nearest enclosing declaration in the program text. Under dynamic scoping it refers to the most recent binding on the call stack. GATE gives a program with a global x, a function that also declares x, and asks what each rule prints."] },
      { h: "Macros vs functions", points: ["#define SQ(x) x*x makes SQ(a+1) expand to a+1*a+1.", "Arguments with side effects, SQ(i++), are evaluated twice.", "Fix with parentheses: #define SQ(x) ((x)*(x)); side effects still repeat.", "Macros are expanded before compilation; there is no type checking."], paras: [] },
      { h: "Activation records", paras: ["Each call pushes a frame with parameters, return address, saved registers and locals. Returning a pointer to a local is a dangling pointer, because the frame is popped."] },
      { h: "Value-result order", paras: ["When two parameters alias the same variable, the final value depends on the order of copy-back. Questions must state the order; we copy back left to right, so the last parameter wins."] },
    ] },
    { type: "walkthrough", steps: ["Decide the mode: value, reference, value-result or name.", "Value: work on copies; caller unchanged.", "Reference: every write goes straight to the caller's variable (watch aliasing).", "Value-result: work on copies, then copy back in the stated order."], prompt: { q: "How many times is a static local initialised?", a: "Once, before the program starts using it." } },
    { type: "figure", id: "pass", caption: "f(a, a) with a = 5.", alt: "Value 5, reference 12, value-result 11.", fig: { kind: "matrix", title: "Mode", cols: ["a after"], rows: [{ label: "Value", cells: [5] }, { label: "Reference", cells: [12], hl: true }, { label: "Value-result", cells: [11] }] } },
    { type: "example", id: "ex1", level: "gate", title: "Three parameter modes", given: "void f(int x, int y) { x = x + 1; y = y + x; }  int a = 5; f(a, a);", find: "a afterwards under value, reference and value-result.",
      steps: [{ say: "Value: copies only.", result: "5" }, { say: "Reference: x and y are both a: a = 6, then a = 6 + 6.", result: "12" }, { say: "Value-result: x = 6, y = 5 + 6 = 11; copy back x then y.", result: "11" }],
      answer: "5, 12, 11.",
      check: "Copying back y first and then x would give 6." },
    { type: "figure", id: "stat", for: "ex2", caption: "A static counter across calls.", alt: "Returns 1, 2, 3.", fig: { kind: "strip", items: [{ label: "call 1", sub: "s = 1", state: "done" }, { label: "call 2", sub: "s = 2", state: "done" }, { label: "call 3", sub: "s = 3", state: "now" }] } },
    { type: "example", id: "ex2", level: "gate", title: "Static locals", given: "int g() { static int s = 0; return ++s; }  printf(\"%d %d %d\", g(), g(), g());", find: "Values returned in call order.",
      steps: [{ say: "s keeps its value between calls.", result: "1, 2, 3" }],
      answer: "Calls return 1, 2, 3 (the printed order depends on unspecified argument evaluation order; GATE asks for the values per call).",
      check: "Without static, every call would return 1." },
    { type: "example", id: "ex3", level: "edge", title: "Macro expansion", given: "#define SQ(x) x*x … int a = 3; printf(\"%d\", SQ(a + 1));", find: "Output.",
      steps: [{ say: "Expands to a + 1*a + 1." }, { say: "3 + 3 + 1.", result: "7" }],
      answer: "7, not 16.",
      check: "With #define SQ(x) ((x)*(x)) the output is 16." },
    { type: "lab", lab: "params" },
    { type: "faded", title: "Your turn", given: "void swap(int a, int b) { int t = a; a = b; b = t; }  x = 1, y = 2; swap(x, y);", steps: [{ say: "x, y after?", blank: true, answer: "1, 2: C passes copies; use swap(&x, &y) with pointers." }] },
    { type: "trap", wrong: "Passing an array copies it.", tempting: "Everything is by value in C.", whyWrong: "The array decays to a pointer; the pointer is copied, the elements are shared.", rule: "Arrays are effectively passed by reference." },
    { type: "trap", wrong: "A static local is re-initialised on each call.", tempting: "The initialiser is inside the function.", whyWrong: "Static initialisation happens once.", rule: "static = one instance for the whole run." },
    { type: "gate", text: "GATE asks outputs under call by value/reference/value-result/name, static vs dynamic scoping, static variables and macro pitfalls." },
    { type: "recall", cards: [{ q: "C passes arguments", a: "By value" }, { q: "Static local lifetime", a: "Whole program" }, { q: "SQ(a+1) with x*x", a: "a + 1*a + 1" }] },
    { type: "check", questions: [
      { id: "fn1", kind: "NAT", marks: 2, q: "f(x, y){ x = x + 1; y = y + x; } a = 5; f(a, a) by reference. Final a?", answer: "12", solution: "6 then 12." },
      { id: "fn2", kind: "NAT", marks: 2, q: "Same, by value-result with copy-back x then y. Final a?", answer: "11", solution: "y = 11 copied last." },
      { id: "fn3", kind: "NAT", marks: 1, q: "#define SQ(x) x*x, a = 3. Value of SQ(a+1)?", answer: "7", solution: "3 + 3 + 1." },
      { id: "fn4", kind: "MCQ", marks: 1, q: "Which storage class restricts a global function to its own file?", options: ["static", "extern", "auto", "register"], answer: "A", solution: "Internal linkage." },
      { id: "fn5", kind: "MSQ", marks: 2, q: "Which are true?", options: ["C uses static scoping", "Returning the address of a local is unsafe", "register variables have addresses you can take", "A static local is zero by default"], answer: "A, B, D", solution: "No & on register variables." },
    ] },
    { type: "practice", links: [{ label: "Real GATE questions on C programming", sub: "Parameter passing", href: C }, { label: "Recursion chapter", sub: "Activation records", href: "/study/recursion" }, { label: "Compiler design", sub: "Runtime environments", href: "/topics/compiler-design" }] },
    { type: "links", prereq: ["Pointers"], usedIn: ["Recursion"], cross: ["Compiler design: activation records"] },
  ],
};

const memory: Topic = {
  id: "cs.pds.c.mem",
  title: "Structures, unions and dynamic memory",
  blocks: [
    { type: "hook", text: "struct { char a; int b; char c; } takes 12 bytes, but reorder it as char, char, int and it takes 8. Alignment padding decides sizeof, and malloc, free and dangling pointers decide whether linked structures work at all." },
    { type: "objectives", items: ["Compute sizeof for structures and unions with padding.", "Use malloc, calloc, realloc and free correctly.", "Recognise leaks, dangling pointers and double frees."] },
    { type: "intuition", paras: ["Most machines read a k-byte value fastest from an address that is a multiple of k, so the compiler inserts padding: each member starts at a multiple of its alignment, and the whole struct's size is rounded up to a multiple of its largest alignment so arrays of it stay aligned.", "A union overlays all members at offset 0; its size is the largest member, rounded up to the union's alignment. Only the member last written is meaningful.", "malloc(n) returns n uninitialised bytes from the heap (or NULL); calloc zeroes them; realloc resizes, possibly moving the block; free returns it. The heap is not freed when a function returns, unlike the stack."], analogyLimit: "Like parking cars of different lengths in bays that must start on marked lines: gaps appear unless you park long cars first." },
    { type: "definition", name: "Layout and heap", text: "With char 1, short 2, int 4, double 8:", items: ["Member offset: next multiple of its size (alignment).", "sizeof(struct) = last offset + size, rounded up to the largest alignment.", "sizeof(union) = largest member, rounded up to the largest alignment.", "Ordering members from largest to smallest minimises padding.", "Every malloc needs exactly one free; using memory after free is undefined."] },
    { type: "deep", sections: [
      { h: "Self-referential structures", paras: ["struct node { int data; struct node *next; }; is how linked lists and trees are built: a structure may contain a pointer to its own type, not an instance of it (that would be infinitely large)."] },
      { h: "Memory errors", points: ["Leak: losing the last pointer to a heap block (p = malloc(…); p = NULL;).", "Dangling pointer: using p after free(p), or a pointer to a returned local.", "Double free: calling free twice on the same block.", "Buffer overflow: writing past the allocated size."], paras: [] },
      { h: "Bit fields and packing", paras: ["struct { unsigned a : 3; unsigned b : 5; } packs fields into bits of an int. #pragma pack(1) removes padding at the cost of slower or even faulting unaligned access. GATE assumes natural alignment unless told otherwise."] },
      { h: "typedef and struct assignment", paras: ["Structures can be assigned and passed by value (the whole struct is copied); arrays cannot. typedef gives a type a shorter name."] },
    ] },
    { type: "walkthrough", steps: ["Place members in order, padding each to its alignment.", "Add the last member's size.", "Round the total up to the largest alignment.", "For a union, take the largest member and round."], prompt: { q: "sizeof(struct { char c; double d; }) with 8-byte doubles?", a: "16." } },
    { type: "figure", id: "pad", caption: "struct { char a; int b; char c; }.", alt: "Offsets 0, 4, 8; size 12.", fig: { kind: "strip", items: [{ label: "a", sub: "0", state: "done" }, { label: "pad 3", sub: "1–3", state: "bad" }, { label: "b", sub: "4–7", state: "done" }, { label: "c", sub: "8", state: "done" }, { label: "pad 3", sub: "9–11", state: "bad" }] } },
    { type: "example", id: "ex1", level: "gate", title: "Padding", given: "struct S { char a; int b; char c; };", find: "sizeof(struct S), and with members reordered as char, char, int.",
      steps: [{ say: "a at 0; b at 4 (3 bytes padding); c at 8; total 9 → round to 12.", result: "12" }, { say: "char, char, int: 0, 1, then int at 4; total 8.", result: "8" }],
      answer: "12 bytes; 8 after reordering.",
      check: "Only 6 bytes are real data." },
    { type: "figure", id: "uni", for: "ex2", caption: "A union overlays its members.", alt: "int, double, char share offset 0; size 8.", fig: { kind: "matrix", title: "union U", cols: ["Offset", "Size"], rows: [{ label: "int i", cells: [0, 4] }, { label: "double d", cells: [0, 8], hl: true }, { label: "char c", cells: [0, 1] }] } },
    { type: "example", id: "ex2", level: "gate", title: "Struct vs union", given: "struct { char a; double b; int c; } and union { int i; double d; char c; }.", find: "Both sizes.",
      steps: [{ say: "Struct: a 0, b 8, c 16; total 20 → round to 24.", result: "24" }, { say: "Union: largest is 8, already aligned.", result: "8" }],
      answer: "24 and 8.",
      check: "Reordering the struct as double, int, char gives 16." },
    { type: "example", id: "ex3", level: "edge", title: "A dangling pointer", given: "int *f() { int x = 5; return &x; }  int *p = f(); printf(\"%d\", *p);", find: "What is wrong?",
      steps: [{ say: "x lives in f's frame." }, { say: "After return the frame is gone: p dangles.", result: "undefined behaviour" }],
      answer: "Undefined behaviour; return malloc'd memory or a static instead.",
      check: "It may print 5 by luck, which is why such bugs hide." },
    { type: "lab", lab: "struct" },
    { type: "faded", title: "Your turn", given: "struct { double d; int i; char c; }.", steps: [{ say: "sizeof?", blank: true, answer: "0, 8, 12; total 13 → round to 16." }] },
    { type: "trap", wrong: "sizeof(struct) = sum of member sizes.", tempting: "It holds those members.", whyWrong: "Alignment padding is added between and after members.", rule: "Pad each member, then round to the largest alignment." },
    { type: "trap", wrong: "free(p) sets p to NULL.", tempting: "The memory is gone.", whyWrong: "p still holds the old address; using it is undefined.", rule: "Set p = NULL yourself after free." },
    { type: "gate", text: "GATE asks sizeof of structures and unions, outputs of malloc/free programs, and identification of leaks and dangling pointers." },
    { type: "recall", cards: [{ q: "{char; int; char}", a: "12 bytes" }, { q: "Union size", a: "Largest member, rounded" }, { q: "calloc vs malloc", a: "calloc zeroes" }] },
    { type: "check", questions: [
      { id: "mm1", kind: "NAT", marks: 1, q: "sizeof(struct { char a; int b; char c; })?", answer: "12", solution: "Padding after a and c." },
      { id: "mm2", kind: "NAT", marks: 1, q: "sizeof(struct { char a; char b; int c; })?", answer: "8", solution: "2 bytes padding." },
      { id: "mm3", kind: "NAT", marks: 2, q: "sizeof(struct { char a; double b; int c; })?", answer: "24", solution: "0, 8, 16 → 20 → 24." },
      { id: "mm4", kind: "NAT", marks: 1, q: "sizeof(union { int i; double d; char c; })?", answer: "8", solution: "Largest member." },
      { id: "mm5", kind: "MSQ", marks: 2, q: "Which are memory errors?", options: ["Using a pointer after free", "Losing the last pointer to a malloc'd block", "Freeing a block twice", "Calling free(NULL)"], answer: "A, B, C", solution: "free(NULL) is a no-op." },
    ] },
    { type: "practice", links: [{ label: "Real GATE questions on C programming", sub: "Structures and memory", href: C }, { label: "Linked lists chapter", sub: "Self-referential structs", href: "/study/linked-lists" }, { label: "Operating System", sub: "Heap and kernel memory", href: "/study/memory" }] },
    { type: "links", prereq: ["Pointers"], usedIn: ["Linked lists, trees"], cross: ["COA: memory alignment"] },
  ],
};

export const PDS_C: Chapter = { id: "cs.pds.c", subject: "Programming and Data Structures", title: "Programming in C", syllabus: ["CS · Programming and Data Structures: programming in C"], pyqTopic: /Data Types|Control Structures|Pointers|Dynamic Memory|Parameter Passing|programming in c/i, map: { kind: "strip", items: [{ label: "1. Types", sub: "wrap, promotion", state: "done" }, { label: "2. Control flow", sub: "loop counts", state: "done" }, { label: "3. Pointers", sub: "arrays, strings", state: "done" }, { label: "4. Functions", sub: "scope, passing", state: "done" }, { label: "5. Memory", sub: "structs, malloc", state: "done" }] }, topics: [chapterC0, chapterC1, chapterC2, chapterC3, chapterC4, chapterC5, chapterC6, chapterC7, chapterC8, chapterC9, pilotPointers, chapterC11, chapterC12, chapterC13, chapterC14, chapterC15, chapterC16, chapterC17, chapterC18, chapterC19, chapterC20, chapterC21, chapterC22] };
