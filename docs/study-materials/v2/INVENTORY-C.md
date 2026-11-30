# Concept inventory: Programming in C (for review)

Scope rule: only what GATE asks, or what a GATE-asked topic needs first. Each line shows the chapter that covers it ("ok") or the gap.

| Area | Concepts GATE uses | State |
|---|---|---|
| Basics (C0 to C2) | bits, bytes, addresses, number systems, sizes; printf/scanf formats and return values; types, ranges, endianness, char, conversions, floating constants | ok |
| Integers and bits (C22) | two's complement, shifts, overflow and wrap, promotion, usual arithmetic conversions, float inexactness | ok |
| Operators (C3) | precedence, associativity, ++/--, short-circuit, bitwise, undefined and unspecified values, comma operator | ok; **gap: lvalue and rvalue ("lvalue required" errors)** |
| Control (C4, C5) | if, switch with fall-through, ?:, three loops, break/continue, infinite loops, loop invariants | ok |
| Functions (C6, C7, C17) | arguments are copies, call stack, evaluation order, scope, lifetime, storage classes, memory map, the four parameter-passing modes | ok; **gap: implicit declaration and prototypes in older C** |
| Recursion (C8) | call stack, output order, call trees, activation trees, static variables | ok |
| Arrays and pointers (C9, C11) | 1D to 3D arrays, row-major address arithmetic, pointer arithmetic, decay, 2D arrays and pointers | ok |
| Strings (C12) | NUL terminator, literals versus arrays, library functions, walking with a pointer, overlap | ok; **gap: memcpy versus memmove, memset** |
| Pointers (C13) | pointer to pointer, changing a pointer in a function, arrays of pointers, function pointers, reading declarations, const | ok |
| Structures (C14) | padding, unions, enum, typedef, bit-fields, reading through a char pointer | ok; **gap: self-referential structures written as C declarations** |
| Heap (C15) | malloc, calloc, realloc, free, leaks, dangling pointers, double free | ok |
| Preprocessor (C16) | macros, side effects, stringizing, pasting, conditional compilation | ok |
| Files (C18) | FILE, fopen, fgets, feof, text versus binary, varargs | ok |
| Method (C19 to C21) | reading code, digit loops, gcd, Horner, binary exponentiation, trap checklist, the eight patterns | ok |

## Proposed additions (small; each one is something GATE has asked or could)

1. **lvalues and rvalues** in chapter 3: which expressions can be assigned to, why `x++ ++` and `5 = x` fail, what `&` and `*` need. One figure (a box and a label), one worked example.
2. **Implicit declaration and prototypes** in chapter 6: what the compiler assumes for an undeclared function, with the classic wrong-output example.
3. **memcpy versus memmove, memset** in chapter 12: overlap behaviour, with a byte-strip figure.
4. **Self-referential structures** in chapter 14: `struct node { int d; struct node *next; }`, sizeof with padding, and the link to the Data Structures book.
5. **Cross-links** from each C chapter to the Data Structures and Algorithms chapters that reuse it (recursion to the call tree of divide and conquer, pointers to linked lists, bit tricks to Digital Logic).

Say "add" or "skip" for any line. The first four are small enough to add in one pass.
