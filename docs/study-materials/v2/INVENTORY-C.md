# Concept inventory: Programming in C (reviewed 3 Dec 2026, all gaps closed)

Scope rule: only what GATE asks, or what a GATE-asked topic needs first. Each line shows the chapter that covers it. Gaps found in earlier reviews are now written; the gaps found in this review are marked "closed now".

| Area | Concepts GATE uses | State |
|---|---|---|
| Basics (C0 to C2) | bits, bytes, addresses, number systems, sizes; printf/scanf formats and return values; types, ranges, endianness, char, conversions, floating constants | ok |
| Integers and bits (C22) | two's complement, shifts, overflow and wrap, promotion, usual arithmetic conversions, float inexactness | ok |
| Operators (C3) | precedence, associativity, ++/--, short-circuit, bitwise, undefined and unspecified values, comma operator, lvalue and rvalue | ok (lvalue in C3) |
| Control (C4, C5) | if, switch with fall-through, ?:, three loops, break/continue, infinite loops, loop invariants, `goto` | ok; `goto` closed now |
| Functions (C6, C7, C17) | arguments are copies, call stack, evaluation order, prototypes, scope, lifetime, storage classes, `const` and `volatile`, memory map, the four parameter-passing modes | ok; `const`/`volatile` closed now |
| Recursion (C8) | call stack, output order, call trees, activation trees, static variables | ok |
| Arrays and pointers (C9, C11) | 1D to 3D arrays, row-major address arithmetic, pointer arithmetic, decay, 2D arrays and pointers | ok |
| Strings (C12) | NUL terminator, literals versus arrays, library functions, walking with a pointer, overlap, memcpy/memmove/memset, `sprintf`/`sscanf`/`atoi` | ok; text-number conversion closed now |
| Pointers (C13) | pointer to pointer, changing a pointer in a function, arrays of pointers, function pointers, reading declarations, const | ok |
| Structures (C14) | padding, unions, enum, typedef, bit-fields, self-referential structures, reading through a char pointer | ok |
| Heap (C15) | malloc, calloc, realloc, free, leaks, dangling pointers, double free | ok |
| Preprocessor (C16) | macros, side effects, stringizing, pasting, conditional compilation | ok |
| Files (C18) | FILE, fopen, fgets, feof, text versus binary, varargs | ok |
| Method (C19 to C21) | reading code, digit loops, gcd, Horner, binary exponentiation, trap checklist, the eight patterns, twisted questions | ok |

Left out on purpose (not asked in GATE, not a prerequisite): `inline`, `restrict`, `assert`, threads, `<stdarg.h>` internals beyond reading `printf`.

Cross-links: every chapter ends with a links block (prerequisites, later chapters, other subjects), checked on 3 Dec 2026.
