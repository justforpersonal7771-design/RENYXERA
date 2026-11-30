import type { Topic } from "@/lib/study/schema";

/**
 * Chapter 22 "Bits, integers and floating point in C" (30 Nov 2026). The bit toolkit (test, set, clear, toggle, extract, lowest set bit, power-of-two test, counting bits, XOR tricks), shifts, two's complement
 * in C types, wrap-around and the undefined cases, integer promotion and the usual arithmetic conversions, characters as integers, and the pitfalls of float and double. This is the ground under many GATE
 * questions (bitwise operators in C3, data types in C2, output prediction in C20) and under Digital Logic and Computer Organisation. Every program was compiled and run with gcc.
 */
export const chapterC22: Topic = {
  id: "cs.pds.c.bits22",
  title: "Bits, integers and floating point in C",
  no: "22",
  book: [
    { t: "p", text: "A computer stores every value as a pattern of bits, and C lets you reach those bits directly. That is both its power and its danger: a single `&` can test a flag in one instruction, and a single overflow can change a loop that looked fine into one that never ends. Chapter 2 described the types and chapter 3 the operators; this chapter puts them together into the **bit toolkit** that every C programmer uses, and into the **rules about what happens at the edges** of the number types, which is where GATE sets its traps." },
    { t: "p", text: "The chapter is also the bridge to two other subjects. The two's complement ranges and the shifts are the same ideas as in Digital Logic (number representation), and masks and fields are how Computer Organisation describes instruction formats and cache addresses. If you master the toolkit here you will use it three times." },
    { t: "p", text: "By the end of this chapter you will be able to:" },
    { t: "ul", items: ["read a value in binary, hexadecimal and two's complement and give the range of each C integer type;", "test, set, clear, toggle and extract bits with masks and shifts;", "use the lowest-set-bit identities and the power-of-two test, and count set bits in time proportional to their number;", "predict what a shift does, including the negative and the too-large cases;", "say which overflows are well defined (unsigned) and which are not (signed), and spot the classic loop and comparison traps;", "apply integer promotion and the usual arithmetic conversions to any mixed expression;", "explain why floating-point numbers are inexact and why `==` on them is a mistake."] },

    { t: "h2", text: "Integers in C: sizes, ranges and two's complement" },
    { t: "p", text: "A C integer type has a fixed number of bits n. An **unsigned** type holds 0 to 2ⁿ − 1. A **signed** type, on every machine GATE has in mind, uses **two's complement**: the top bit has weight −2ⁿ⁻¹, so the range is −2ⁿ⁻¹ to 2ⁿ⁻¹ − 1, with one more negative value than positive. Typical sizes are `char` 8 bits, `short` 16, `int` 32, `long long` 64 (a `long` is 32 or 64, depending on the system, so questions state it). A question that does not say usually means a 32-bit int." },
    { t: "fig", id: "c22-f1" },
    { t: "p", text: "To read a signed pattern, look at the top bit. If it is 0 the value is the plain binary number. If it is 1 the value is the unsigned reading **minus 2ⁿ**. The pattern 1111 0000 in 8 bits is 240 as unsigned and 240 − 256 = **−16** as signed. To negate a value, flip all bits and add 1: that is why `-x` equals `~x + 1`." },
    { t: "code", text: `#include <stdio.h>

int main(void) {
    signed char c = (signed char)0xF0;                 /* the pattern 1111 0000 */
    unsigned char u = 0xF0;
    printf("%d %d %d\\n", c, u, ~12 + 1);              /* -16 240 and -12: negation is flip-and-add-one */
    return 0;
}`, out: "-16 240 -12", file: "twos_complement.c" },
    { t: "ex", id: "c22-e1" },

    { t: "h2", text: "The bit toolkit" },
    { t: "p", text: "Bit manipulation is built from three ideas: **a mask** (a number with 1s in the bits you care about), **a bitwise operator** to combine, and **a shift** to bring the bit of interest to position 0 or to build the mask. Number the bits from 0 at the right. The mask for bit k is `1 << k`." },
    { t: "table", head: ["Goal", "Expression", "Why it works"], rows: [
      ["test bit k", "(x >> k) & 1   or   x & (1 << k)", "the mask keeps only bit k"], ["set bit k", "x | (1 << k)", "OR with 1 forces 1, other bits unchanged"],
      ["clear bit k", "x & ~(1 << k)", "AND with 0 forces 0; ~ builds the mask with a 0 at k"], ["toggle bit k", "x ^ (1 << k)", "XOR with 1 flips, XOR with 0 keeps"],
      ["extract a field of w bits starting at k", "(x >> k) & ((1 << w) - 1)", "shift the field to the bottom, then mask w bits"],
    ], caption: "The five basic moves." },
    { t: "fig", id: "c22-f2" },
    { t: "p", text: "Three identities about the **lowest set bit** are worth knowing by heart. `x & (x - 1)` **clears** the lowest 1 bit: subtracting 1 turns the lowest 1 into 0 and all the zeros below it into 1s, so the AND wipes exactly that bit. `x & -x` **isolates** the lowest 1 bit (the two's complement of x has the same lowest 1 and the opposite of everything above it). And `x & (x - 1) == 0` for x > 0 means **x is a power of two** (it has exactly one 1 bit)." },
    { t: "fig", id: "c22-f3" },
    { t: "p", text: "The first identity gives the fastest way to **count the 1 bits**. Repeat `x = x & (x - 1)` and count the repetitions until x is 0: the loop runs once per 1 bit, not once per bit position. For 180 (1011 0100) it runs 4 times. This is **Kernighan's method**, and its cost is Θ(number of set bits) instead of Θ(word size)." },
    { t: "code", text: `#include <stdio.h>

static int popcount(unsigned x) { int n = 0; while (x) { x &= x - 1; n++; } return n; }   /* one pass per 1 bit */

int main(void) {
    unsigned x = 180;                                   /* 1011 0100 */
    printf("%u %u %u %u ", (x >> 2) & 1, x | 1, x & ~(1u << 2), x ^ (1u << 7));
    printf("%u %u %d %d %d\\n", x & -x, x & (x - 1), (64 & 63) == 0, (96 & 95) == 0, popcount(x));
    return 0;
}`, out: "1 181 176 52 4 176 1 0 4", file: "bit_toolkit.c" },
    { t: "p", text: "Two more tricks come up. **Swapping without a temporary**: `a ^= b; b ^= a; a ^= b;` works because x ^ x = 0 and x ^ 0 = x; it fails if a and b are the same variable (the first step zeroes it). **Even or odd**: `x & 1` is the lowest bit, 1 for an odd number. Multiplying by 2ᵏ is `x << k` and dividing by 2ᵏ is `x >> k` for non-negative x; for a negative x the right shift is implementation defined (next section)." },
    { t: "ex", id: "c22-e2" },
    { t: "trap", i: 0 },

    { t: "h2", text: "Shifts in depth" },
    { t: "p", text: "A **left shift** `x << k` moves bits towards the high end and fills with zeros; for an unsigned x it multiplies by 2ᵏ modulo 2ⁿ. A **right shift** `x >> k` of an unsigned or a non-negative value fills with zeros and divides by 2ᵏ, rounding down. For a **negative signed** value, the standard leaves the fill implementation defined; on the machines of the questions the sign bit is copied in (**arithmetic shift**), so −16 >> 2 is −4 and −1 >> 1 is still −1." },
    { t: "p", text: "Two cases are **undefined**: shifting by a negative amount, and shifting by an amount **greater than or equal to the width** of the (promoted) left operand. `1 << 32` for a 32-bit int is not 0; it is undefined. Shifting a 1 into or past the sign bit of a signed int (`1 << 31`) is also best avoided; use unsigned." },
    { t: "p", text: "A common precedence trap: shifts bind tighter than comparisons, and `&`, `^`, `|` bind **looser than `==`**. So `x & 1 == 0` means `x & (1 == 0)`, that is `x & 0`, which is always 0. Always parenthesise: `(x & 1) == 0`. Chapter 3 shows the table; this is the mistake that table is meant to prevent." },

    { t: "h2", text: "Overflow and wrap-around" },
    { t: "p", text: "What happens when a result does not fit? The answer is different for the two families. **Unsigned arithmetic is modular**: the result is taken modulo 2ⁿ, so `UINT_MAX + 1` is 0 and `0u - 1` is `UINT_MAX`. That is defined, and portable code relies on it. **Signed overflow is undefined**: `INT_MAX + 1` may wrap to `INT_MIN` on your machine, but the compiler is allowed to assume it never happens, so a program that overflows a signed int has no guaranteed answer. Questions that say 'assume two's complement wrap-around' give you permission to wrap; otherwise answer 'undefined'." },
    { t: "p", text: "The classic loop trap is an **unsigned counter that counts down**: `for (unsigned i = 5; i >= 0; i--)`. An unsigned i is never negative, so `i >= 0` is always true, and after 0 the counter wraps to `UINT_MAX`: the loop never ends. The same mistake appears as `for (size_t i = n - 1; i >= 0; i--)`. The fix is to test `i > 0` and handle element 0 separately, or to use a signed counter." },
    { t: "p", text: "A second trap is **comparing signed with unsigned**. In `-1 < 1u` the −1 is converted to unsigned, becoming `UINT_MAX`, and the comparison is false. The rule is in the next section: when one operand is unsigned and the other signed of the same rank, the signed one is converted. Related: `abs(INT_MIN)` overflows because +2³¹ does not fit." },
    { t: "code", text: `#include <stdio.h>
#include <limits.h>

int main(void) {
    unsigned big = UINT_MAX;
    printf("%u %d ", big + 1, (int)(0u - 1u) == -1);      /* unsigned arithmetic wraps: 0, and 0u - 1u is all ones */
    printf("%d ", -1 < 1u);                                /* -1 becomes UINT_MAX: the comparison is false */
    printf("%d\\n", (signed char)200);                       /* the pattern 1100 1000 read as signed: -56 */
    return 0;
}`, out: "0 1 0 -56", file: "wraparound.c" },
    { t: "ex", id: "c22-e3" },

    { t: "h2", text: "Promotion and the usual arithmetic conversions" },
    { t: "p", text: "C does arithmetic in at least `int`. **Integer promotion**: before an operator is applied, any value of a type narrower than int (`char`, `short`, `_Bool`, bit-fields) is converted to `int` (or to unsigned int if int cannot hold all its values). That is why `char a = 100, b = 100; a + b` is 200 and not an overflow of a char: the sum is computed as an int. The result is only cut back to 8 bits when you assign it to a char." },
    { t: "p", text: "When the two operands still differ, the **usual arithmetic conversions** take both to a common type by climbing a ladder: int, then unsigned int, long, unsigned long, long long, unsigned long long, float, double, long double. If one operand is floating, both become the larger floating type. Otherwise the operand of lower rank is converted to the type of higher rank, and between a signed and an unsigned of the same rank the result is unsigned." },
    { t: "fig", id: "c22-f4" },
    { t: "p", text: "Apply the ladder to see the results. `7 / 2` is 3 (both int: integer division, truncated towards zero) but `7 / 2.0` is 3.5 (the 7 becomes double). `-7 / 2` is −3 and `-7 % 2` is −1: division truncates towards zero and the remainder takes the **sign of the dividend**, so that (a / b) × b + a % b = a. And `(double)(7 / 2)` is 3.0: the cast happens after the division." },

    { t: "h2", text: "Characters are small integers" },
    { t: "p", text: "A `char` is an integer of (usually) 8 bits that happens to be used for text. 'A' is 65, '0' is 48, and `'a' - 'A'` is 32, so `c - '0'` turns a digit character into its value and `c | 32` lower-cases a letter. Whether plain `char` is signed or unsigned is up to the compiler. That matters for values above 127: `(char)200` is −56 where char is signed, 200 where it is unsigned. `unsigned char` and `signed char` leave no doubt." },
    { t: "p", text: "A related trap is `getchar()`. It returns an **int**, not a char, because it must be able to return `EOF` (usually −1) in addition to every character value. Storing the result in a `char` and comparing with EOF fails where char is unsigned (the −1 becomes 255 and never equals EOF) and misfires on a legitimate byte 255 where char is signed. Keep the result in an int until it has been compared." },

    { t: "h2", text: "Floating point: inexact by nature" },
    { t: "p", text: "A `float` has 32 bits (1 sign, 8 exponent, 23 fraction) and a `double` 64 (1, 11, 52), the IEEE 754 formats of the Digital Logic book. Most decimal fractions have **no exact binary form**: 0.1 is a repeating binary fraction, so the stored value is the nearest representable one. Therefore `0.1 + 0.2 == 0.3` is false, and a loop `for (x = 0.0; x != 1.0; x += 0.1)` may never end." },
    { t: "fig", id: "c22-f5" },
    { t: "p", text: "Three consequences to remember. **Never compare floating values with `==`**; compare `fabs(a - b) < epsilon`. **Integers above 2²⁴ are not all representable in a `float`** (24 significant bits), so `16777216.0f + 1` is 16777216 again: the added 1 is lost. And **conversion to int truncates towards zero**: `(int)2.9` is 2 and `(int)-2.9` is −2, while `floor(-2.9)` is −3." },
    { t: "code", text: `#include <stdio.h>

int main(void) {
    float f = 16777216.0f;
    printf("%d %d ", 0.1 + 0.2 == 0.3, f + 1 == f);                  /* both inexact effects: 0 then 1 */
    printf("%d %d %d %.1f\\n", (int)2.9, (int)-2.9, 7 / 2, 7 / 2.0);  /* truncation and integer division */
    return 0;
}`, out: "0 1 2 -2 3 3.5", file: "float_pitfalls.c" },
    { t: "ex", id: "c22-e4" },
    { t: "p", text: "One more rule about `printf`: the conversion specifier must match the argument. `printf(\"%d\", 3.5)` is undefined (the double is passed in a different place than an int); `printf(\"%f\", 3)` likewise. A `float` argument is promoted to `double` when passed to a variadic function, so `%f` serves both." },

    { t: "h2", text: "Putting the edges together: twisted questions" },
    { t: "p", text: "GATE rarely asks one rule alone. A typical question mixes a promotion, a shift and an overflow in three lines, and the marks go to the student who applies the rules **in the order the compiler does**: first the promotions and conversions that fix the type of each operand, then the operator, then the assignment that may cut the value back. The examples of this chapter are each of that kind." },
    { t: "ex", id: "c22-e5" },
    { t: "p", text: "Cross-links. The same masks describe the fields of an instruction word and the tag, index and offset of a cache address (Computer Organisation O1 and O4); the two's complement and IEEE 754 ideas are developed with circuits in Digital Logic L1 and L6; the undefined behaviour here joins the list of chapter 20; and the bit-field syntax is in chapter 14." },

    { t: "h2", text: "Chapter summary" },
    { t: "ul", items: ["Unsigned n-bit: 0 to 2ⁿ − 1, arithmetic modulo 2ⁿ. Signed (two's complement): −2ⁿ⁻¹ to 2ⁿ⁻¹ − 1; −x = ~x + 1; signed overflow is undefined.", "Bit k: test (x >> k) & 1, set x | (1 << k), clear x & ~(1 << k), toggle x ^ (1 << k); a field of w bits: (x >> k) & ((1 << w) − 1).", "x & (x − 1) clears the lowest 1; x & −x isolates it; x & (x − 1) == 0 tests for a power of two; Kernighan's loop counts the 1s in Θ(number of 1s).", "Shifting by the width or more, or by a negative amount, is undefined; right shift of a negative is implementation defined (arithmetic on typical machines).", "& ^ | bind looser than ==: write (x & 1) == 0.", "Promotion lifts narrow types to int; the usual conversions climb int, unsigned, long, long long, float, double; signed with unsigned of the same rank becomes unsigned (−1 < 1u is false).", "Integer division truncates towards zero; the remainder has the sign of the dividend.", "Floating point is inexact: no == on floats; float loses integers above 2²⁴; (int) truncates towards zero."] },
    { t: "gate" },
  ],
  blocks: [
    { type: "figure", id: "c22-f1", caption: "One 8-bit pattern, two readings. The top bit has weight +128 as an unsigned number and −128 as a signed (two's complement) number; every other weight is the same.", alt: "The bits 1111 0000 with their weights for the unsigned and the two's complement reading and the two values 240 and -16.", fig: { kind: "bits", title: "1111 0000: 240 unsigned, −16 signed", weights: true, group: 4, rows: [
      { label: "bits", bits: "11110000", hl: [0], value: "240 or −16" }, { label: "unsigned weights", bits: "10000000", value: 128 + 64 + 32 + 16 }, { label: "signed: top bit is −128", bits: "10000000", tone: "bad", value: "−128 + 64 + 32 + 16 = −16" },
    ] } },
    { type: "figure", id: "c22-f2", caption: "The four basic moves on x = 180 (1011 0100), each with its mask. The mask for bit 2 is 0000 0100.", alt: "Rows of bits showing x, a mask for bit 2, and the results of test, set, clear and toggle.", fig: { kind: "bits", title: "x = 180, k = 2", group: 4, rows: [
      { label: "x", bits: "10110100", value: 180 }, { label: "mask 1 << 2", bits: "00000100", hl: [5], value: 4 }, { label: "x & mask (test: bit is set)", bits: "00000100", tone: "ok", value: 4 },
      { label: "x | 1 (set bit 0)", bits: "10110101", hl: [7], tone: "ok", value: 181 }, { label: "x & ~mask (clear bit 2)", bits: "10110000", hl: [5], tone: "bad", value: 176 }, { label: "x ^ (1 << 7) (toggle bit 7)", bits: "00110100", hl: [0], value: 52 },
    ] } },
    { type: "figure", id: "c22-f3", caption: "Why x & (x − 1) clears the lowest 1 bit. Subtracting 1 flips the lowest 1 to 0 and every 0 below it to 1; the AND then keeps only what the two have in common, which is everything above the lowest 1.", alt: "The bits of x, x minus one and their AND, with the lowest set bit highlighted.", fig: { kind: "bits", title: "x = 180: 4 passes of x &= x − 1 count the four 1s", group: 4, rows: [
      { label: "x", bits: "10110100", hl: [5], value: 180 }, { label: "x − 1", bits: "10110011", hl: [5, 6, 7], value: 179 }, { label: "x & (x − 1)", bits: "10110000", tone: "ok", value: 176 }, { label: "x & −x (isolates)", bits: "00000100", tone: "hl", value: 4 },
    ] } },
    { type: "figure", id: "c22-f4", caption: "The ladder of the usual arithmetic conversions. When two operands differ, the one lower on the ladder is converted to the type of the higher one; narrow types are first promoted to int.", alt: "A diagram of boxes from char and short through int, unsigned int, long, long long, float, double and long double with arrows upwards.", fig: { kind: "diagram", title: "Conversions climb to the right", w: 700, h: 150, nodes: [
      { id: "ch", x: 52, y: 70, w: 72, h: 36, shape: "round", label: "char\nshort", small: true, tone: "dim" }, { id: "i", x: 140, y: 70, w: 56, h: 36, shape: "round", label: "int", small: true, tone: "hl" }, { id: "u", x: 218, y: 70, w: 76, h: 36, shape: "round", label: "unsigned", small: true }, { id: "l", x: 296, y: 70, w: 56, h: 36, shape: "round", label: "long", small: true },
      { id: "ll", x: 380, y: 70, w: 76, h: 36, shape: "round", label: "long long", small: true }, { id: "f", x: 466, y: 70, w: 62, h: 36, shape: "round", label: "float", small: true, tone: "ok" }, { id: "d", x: 548, y: 70, w: 66, h: 36, shape: "round", label: "double", small: true, tone: "ok" }, { id: "ld", x: 636, y: 70, w: 100, h: 36, shape: "round", label: "long double", small: true, tone: "ok" },
    ], edges: [{ from: "ch", to: "i" }, { from: "i", to: "u" }, { from: "u", to: "l" }, { from: "l", to: "ll" }, { from: "ll", to: "f" }, { from: "f", to: "d" }, { from: "d", to: "ld" }], texts: [{ x: 96, y: 112, text: "promotion", size: 10 }, { x: 350, y: 20, text: "integers, in rank order, then floating point: the lower one is converted up", size: 11 }, { x: 350, y: 128, text: "signed with unsigned of the same rank: the result is unsigned (so −1 < 1u is false)", size: 11, tone: "bad" }] } },
    { type: "figure", id: "c22-f5", caption: "The layouts of float and double. The fraction has 23 (or 52) bits, so only about 7 (or 16) decimal digits are exact; this is why 0.1 cannot be stored exactly and why a float cannot count past 2²⁴.", alt: "Two rows of boxes: float with 1 sign, 8 exponent and 23 fraction bits, and double with 1, 11 and 52 bits.", fig: { kind: "diagram", title: "IEEE 754 fields", w: 640, h: 160, nodes: [
      { id: "fs", x: 50, y: 50, w: 50, h: 36, label: "s", sub: "1", tone: "bad" }, { id: "fe", x: 135, y: 50, w: 120, h: 36, label: "exponent", sub: "8 bits", tone: "hl" }, { id: "ff", x: 365, y: 50, w: 340, h: 36, label: "fraction", sub: "23 bits", tone: "ok" },
      { id: "ds", x: 50, y: 115, w: 50, h: 36, label: "s", sub: "1", tone: "bad" }, { id: "de", x: 165, y: 115, w: 180, h: 36, label: "exponent", sub: "11 bits", tone: "hl" }, { id: "df", x: 445, y: 115, w: 380, h: 36, label: "fraction", sub: "52 bits", tone: "ok" },
    ], edges: [], texts: [{ x: 8, y: 20, text: "float, 32 bits", anchor: "start", size: 11 }, { x: 8, y: 90, text: "double, 64 bits", anchor: "start", size: 11 }] } },

    { type: "example", id: "c22-e1", level: "edge", title: "Reading patterns: signed, unsigned and negation", file: "twos_edge.txt", given: `In 8-bit two's complement, what are the values of 0x9C as unsigned and as signed, and what pattern is −(0x9C) as signed?`, find: "The two readings and the negation.", steps: [
      { say: "0x9C = 1001 1100 = 128 + 16 + 8 + 4 = 156 unsigned.", result: "156" },
      { say: "The top bit is 1, so signed it is 156 − 256.", result: "−100" },
      { say: "Negate: flip 1001 1100 to 0110 0011 and add 1.", result: "0110 0100 = 100" },
    ], answer: "156, −100, 0x64", check: "The program of this section prints −16 and 240 for 0xF0 in the same way." },
    { type: "example", id: "c22-e2", level: "edge", title: "The lowest-set-bit identities on one number", file: "lowbit_edge.txt", given: `For x = 96 (0110 0000): what are x & (x − 1), x & −x, and is x a power of two? How many iterations does Kernighan's loop make?`, find: "The four answers.", steps: [
      { say: "x − 1 = 95 = 0101 1111; x & 95 = 0100 0000.", result: "64" },
      { say: "x & −x keeps only the lowest 1 bit.", result: "32" },
      { say: "x & (x − 1) = 64 ≠ 0, so there is more than one 1 bit.", result: "not a power of two" },
      { say: "96 has two 1 bits, so the loop runs twice.", result: "2" },
    ], answer: "64, 32, no, 2", check: "The program prints 0 for the test (96 & 95) == 0." },
    { type: "example", id: "c22-e3", level: "edge", title: "A countdown that never stops", file: "unsigned_loop_edge.txt", given: `for (unsigned i = 3; i >= 0; i--) printf("%u ", i); What does it print and how many times does the body run?`, find: "The behaviour.", steps: [
      { say: "i takes 3, 2, 1, 0 and each passes i >= 0.", result: "3 2 1 0" },
      { say: "After 0, i-- wraps to UINT_MAX (4294967295), which is still >= 0.", result: "the loop does not end" },
    ], answer: "3 2 1 0 4294967295 4294967294 … without end", check: "An unsigned value is never negative; use a signed counter or test i > 0." },
    { type: "example", id: "c22-e4", level: "edge", title: "Why the float count stops", file: "float_edge.txt", given: `float f = 16777216.0f; f = f + 1; printf("%d", f == 16777216.0f);  and  double d = 0.1 * 3; printf("%d", d == 0.3);`, find: "The two outputs.", steps: [
      { say: "A float has 24 significant bits; 2²⁴ + 1 needs 25, so the sum rounds back to 2²⁴.", result: "1 (equal)" },
      { say: "0.1 × 3 is 0.30000000000000004 in double; 0.3 is the nearest double to 0.3, a different one.", result: "0 (not equal)" },
    ], answer: "1 and 0", check: "The program of this section prints the same two effects." },
    { type: "example", id: "c22-e5", level: "edge", title: "Promotion, shift and cut-back in one statement", file: "mixed_edge.txt", given: `unsigned char a = 200, b = 100; int s = a + b; unsigned char t = a + b; int r = -7 / 2; int m = -7 % 2; What are s, t, r and m?`, find: "The four values.", steps: [
      { say: "a and b are promoted to int: the sum is 300, no overflow.", result: "s = 300" },
      { say: "Assigning 300 to an unsigned char keeps it modulo 256.", result: "t = 44" },
      { say: "Division truncates towards zero: −7 / 2.", result: "r = −3" },
      { say: "The remainder has the sign of the dividend: −7 − (−3 × 2).", result: "m = −1" },
    ], answer: "300, 44, −3, −1", check: "The sum is computed in int; only the assignment cuts it back." },

    { type: "trap", wrong: "x & 1 == 0 tests whether x is even.", tempting: "It reads like 'the lowest bit is 0'.", whyWrong: "Equality binds tighter than &, so it is x & (1 == 0), which is x & 0, always 0. The test has to be written (x & 1) == 0. The same slip occurs with `|` and `^`.", rule: "Parenthesise every bitwise operation that is compared.", ex: { text: "x = 12: x & 1 == 0 is 0 (false), but (x & 1) == 0 is 1 (true)." } },

    { type: "gate", text: "This chapter has no tagged past question of its own; it supports the bitwise questions of chapter 3 (2022 FN Q44 among them), the data-type questions of chapter 2 and the output-prediction questions of chapter 20. The rules here decide the answer whenever a value reaches the edge of its type." },
    { type: "recall", cards: [
      { q: "Range of an n-bit signed two's complement type?", a: "−2ⁿ⁻¹ to 2ⁿ⁻¹ − 1." },
      { q: "How do you negate in two's complement?", a: "Flip all bits and add 1: −x = ~x + 1." },
      { q: "Test, set, clear, toggle bit k?", a: "(x >> k) & 1, x | (1 << k), x & ~(1 << k), x ^ (1 << k)." },
      { q: "What does x & (x − 1) do?", a: "Clears the lowest 1 bit." },
      { q: "What does x & −x do?", a: "Isolates the lowest 1 bit." },
      { q: "Power-of-two test?", a: "x > 0 and (x & (x − 1)) == 0." },
      { q: "Which overflow is defined?", a: "Unsigned (modulo 2ⁿ); signed overflow is undefined." },
      { q: "Is −1 < 1u true?", a: "No: −1 becomes UINT_MAX." },
      { q: "Sign of the remainder?", a: "The sign of the dividend." },
      { q: "Why not == on floats?", a: "Most decimals are inexact in binary; compare with a tolerance." },
    ] },
    { type: "check", questions: [
      { id: "c22c1", kind: "NAT", marks: 1, q: "In 8-bit two's complement, the pattern 1000 0001 has the value", answer: "-127", solution: "129 − 256 = −127." },
      { id: "c22c2", kind: "NAT", marks: 1, q: "int x = 40; the value of x & (x - 1) is", answer: "32", solution: "40 = 101000; 39 = 100111; AND = 100000 = 32." },
      { id: "c22c3", kind: "NAT", marks: 2, q: "How many iterations does while (x) { x &= x - 1; n++; } make for x = 255?", answer: "8", solution: "255 has eight 1 bits." },
      { id: "c22c4", kind: "MSQ", marks: 2, q: "Which are powers of two according to (x & (x - 1)) == 0 with x > 0?", options: ["64", "96", "128", "1"], answer: "A, C, D", solution: "96 = 64 + 32 has two 1 bits." },
      { id: "c22c5", kind: "MCQ", marks: 1, q: "What is the value of -7 / 2 in C?", options: ["-3", "-4", "-3.5", "3"], answer: "A", solution: "Integer division truncates towards zero." },
      { id: "c22c6", kind: "NAT", marks: 2, q: "unsigned char c = 250; c = c + 10; The value of c is", answer: "4", solution: "260 mod 256 = 4." },
      { id: "c22c7", kind: "MCQ", marks: 2, q: "For int x = 12, the value of x & 1 == 0 is", options: ["0", "1", "12", "undefined"], answer: "A", solution: "It is x & (1 == 0) = 12 & 0 = 0." },
      { id: "c22c8", kind: "MSQ", marks: 2, q: "Which statements are true in C on a typical machine?", options: ["Signed overflow is undefined", "Unsigned arithmetic wraps modulo 2ⁿ", "0.1 + 0.2 == 0.3 is true", "(int)-2.9 is -2"], answer: "A, B, D", solution: "0.1 + 0.2 is not exactly 0.3." },
    ] },
    { type: "practice", links: [{ label: "Real GATE questions on C programming", sub: "Data types and operators", href: "/topics/programming-in-c" }, { label: "Number representation", sub: "Digital Logic L1", href: "/study/number-codes" }, { label: "Libraries and the rest of C", sub: "the next chapter", href: "/study/c-reading" }] },
    { type: "links", prereq: ["Variables and data types (C2)", "Operators (C3)"], usedIn: ["Output prediction (C20)", "Instruction formats and cache fields (Computer Organisation)"], cross: ["Digital Logic: number representation", "Computer Organisation: instruction formats"] },
  ],
};
