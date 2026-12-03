# 05 · Review merge for Programming in C (plan v1 → v2)

Three replies came back: `chatgpt-review-prog-c.md` (A), `chatgpt-review-prog-c-2.md` (B), `gemini-review-programmingc.md` (G). This file records what each was worth, what was accepted or rejected, and the decisions taken. The improved plan is `03-PROGRAMMING-IN-C.md` (now **v2**).

## 1. How good was each review?

| Reply | Verdict | Why |
|---|---|---|
| **G (Gemini)** | **Excellent. The backbone of v2.** | It read the actual plan: 60 gaps, each with the chapter, the type and the fix. It caught real errors in my plan (contradictions, a wrong rule, wrong order). 58 diagrams listed with what to notice. |
| **A (ChatGPT 1)** | Weak on specifics, useful on process. | It never saw the files ("presumably...", "likely states..."). It *guessed* the README and prompt contents. Its gap list is a recap of an earlier review, not of this plan. Kept only: the pilot with real beginners, PYQ tagging, the 100-day track, and a few C-standard facts. |
| **B (ChatGPT 2)** | Mixed. Mostly generic. | Many rows are speculative ("if shown, likely..."), a few are wrong, and several complain about files it was simply not given. Kept only what G also said, plus a few valid ones. |

Rule used from the merge policy: items found by two or more reviewers are accepted. Items from one reviewer were checked by me against the C standard and GATE practice.

## 2. Real errors in plan v1 that the reviews exposed (my mistakes)

1. **Struct alignment rule was wrong.** v1 said "each member is aligned to its own size". That is false for arrays (`char a[10]` aligns to 1) and nested structs (align to the largest member). Fixed in C14.
2. **Self-contradiction on overflow.** v1 said signed overflow is undefined, then drew a "signed 8-bit wrap-around 127 → -128" circle. Fixed: the number circle is for **unsigned**; signed overflow is shown as undefined behaviour.
3. **I proposed "tracing" `j = i++ + ++i`.** You cannot trace undefined behaviour to one answer. v2 shows two legal-looking compiler orderings side by side, to prove there is no single answer.
4. **Recursion was pushed out of the C book.** GATE asks C recursion (printf before/after the call, `static` inside recursion, pointer parameters) in the C paper. v2 has a full recursion chapter inside C.
5. **Wrong order in several places** (see §3): things used before they are taught.
6. **Counting did not add up.** 31 problems per "topic" × ~177 topics ≈ 5,500, while the plan said ~1,000. v2 defines the units clearly and fixes the target.
7. **Chapters after C3 lost their "beginner must see", and the last chapters lost "finer points" and "traces".** Restored in v2 for every chapter.
8. **Section 5 claimed pointers come after strings.** They do not in v1. Resolved by the new order.
9. **Sec 0 opened with scary words** (struct padding, dangling pointers, call by name) before the reader has met `printf`. Rewritten in plain words.
10. **Missing topics**: endianness, how to actually run C today (and the Turbo C habits to drop), format specifiers, `'A'` is `int` in C, `sizeof` never runs its operand, lvalue/rvalue, sequence points list, precedence is not evaluation order, `a < b < c`, shift undefined cases, `continue` inside `switch`, loop-count patterns, `static` initialiser rule, tentative definitions, general array-address formulas with lower bounds, string pointer tricks, `char a[3][10]` vs `char *a[3]`, `realloc` leak trap, `int (*p)[C]` vs `int **p`, macro outer brackets and `do { } while (0)`, `char c` vs `int c` with EOF, the UB / unspecified / implementation-defined table, MSQ and NAT formats, and **mystery-function reading** (what does this loop compute?). All added.

## 3. Order changes accepted (things used before they are taught)

| Problem | Fix in v2 |
|---|---|
| `printf("%d", printf("ab"))` in Chapter 1 (before functions) | Moved to the functions chapter (C6). C1 only says "`printf` also gives back a number; more in C6". |
| `scanf(..., &x)` eight chapters before `&` | C1 gives the two-line analogy: `printf` needs the *value*, `scanf` needs the *box's address* to drop the input into. Full story in C10. |
| `argc`/`argv` in C6 (needs arrays, pointers, strings) | Moved to the advanced-pointers chapter. |
| Variable arguments (how `printf` works) in C6 | Moved to the files chapter as [BEYOND]. |
| "Return address of a local" before pointers | In C6 only as "a function's scratch boxes vanish when it returns". The pointer version is in C13. |
| Array decay, passing arrays, `sizeof` of a parameter, `i[a]` in the arrays chapter (before pointers) | Moved to the pointer-arithmetic chapter. Arrays chapter keeps indexing, memory layout and address formulas. |
| `const` with pointers and `volatile` before pointers | `const` pointer forms in the advanced-pointers chapter; `volatile` gets a plain hardware picture in C7. |
| Dangling pointers before `malloc` | Stack-local dangling in advanced pointers; heap dangling, leaks and double free in the heap chapter. |
| `#define` in C2 before the preprocessor | C2 gives a two-line preview ("find and replace before compiling"); the real lesson is in the preprocessor chapter. |
| `enum` in two places | One place: with structs and unions, with a pointer from the `switch` lesson. |
| Scope of a `for` variable before scope is taught | Plain words in C5 ("lives only inside the loop") and the C89/C99 note. Formal scope in C7. |
| Prediction method taught only at the end | A 3-step trace habit is introduced in C1 and used from then on. The full 7-step method and the UB table stay in the skills chapter. |

## 4. Reviewer suggestions I rejected, and why

| Suggestion | Reason |
|---|---|
| "No 8 diagrams or 31 examples per topic, it is unrealistic" (B) | The 8-diagram floor stays, because diagrams are the point of this rewrite. But the unit was unclear, so it is now **per lesson**, not per sub-topic, and the problem count is cut. |
| "Drop VLAs, function pointers, etc. as too advanced" (B) | Function pointers are asked in GATE; they stay (as [GATE+]). VLAs stay as a short note only. |
| "Rephrase the reviewer prompt's tone" (B) | That prompt is deliberately blunt. Not a book issue. |
| "Remove tangential maths like permutation matrix" (B) | Not in this plan. |
| "Bitwise `*`" (B) | There is no such operator. Ignored. |
| "Missing files 02 and 04" (A, B) | They exist; the reviewers were simply not given them. |
| Keep full IEEE-754 bit layout in C2 (A) | Too hard too early (G agrees). C2 teaches the idea and precision traps; the bit layout is cross-linked to Computer Organisation. |

## 5. Decisions taken (change any of them and I will update)

1. **Units.** A *chapter* has several *lessons*. A *lesson* is what one run of the master prompt writes (45 to 90 minutes of reading). A *sub-topic* (C2.7, ...) is a line inside a lesson. Diagrams and the practice ladder are counted **per lesson**.
2. **Practice ladder per lesson:** Warm-up 5, Core 6, GATE-level 6, Twisted 3 = **20**. About 75 lessons gives about 1,500 problems for C. Part of these are real GATE questions from our bank (tagged), the rest are written. (The master prompt's 31 is updated to 20.)
3. **Recursion lives in the C book** (full chapter C8). The Data Structures plan keeps only the data-structure uses (Hanoi, permutations, tree recursion) and links back.
4. **Two tracks**, with every lesson tagged: **[MUST]** (GATE-weighted), **[SHOULD]**, **[LATER]** (rarely asked). A 100-day plan uses [MUST] only; the full path uses all.
5. **Hours are estimates**, to be calibrated after the pilot lesson.
6. **Machine assumption** for the whole book: GATE style 32-bit (`int` 4 B, pointer 4 B, little endian) unless the question says otherwise, *and* a standing box explaining why your laptop prints 8 for `sizeof(int *)` and addresses like `0x7ffe...`.
7. **Standard:** examples follow C11 and are compiled with `gcc -std=c11 -Wall`. UB examples are always labelled as UB. `gets` is shown only as a warning.
8. **Pilot lesson** (unchanged): C10 "Pointers I: memory and addresses". It is now chapter C10 in v2 (renumbered; see the new ladder).

## 6. Second full pass (3 Dec 2026): every line of all three reviews, checked against the written book and the 57 C PYQs

Read in full: Gemini C (Parts 1, 3, 4 and the fact-doubt table), ChatGPT C-2 (all 20 topic lines, 9 diagrams, fix list, rewrite order, pilot list) and the ChatGPT master review (C part: 3.3 audit table of 37 rows, the 15 facts to correct, diagram table 4.1, corrections 5.2, production plan 6, fact-doubt rows 33 to 100). Method: each claim was grepped in `content/study/CS/pds-c*.ts` (776 KB) and each of the 57 C PYQs was matched to a chapter.

### 6.1 PYQ coverage (57 questions, 2017 to 2026)
Topics the PYQs actually ask, and where the book owns them: scope shadowing and `static` (C7), recursion output and call counts (C8), pointer dereference and swap through `char **` (C9, C12), pointer-to-array and 3-D array indexing (C10), string copy with overlap (C11), subtraction-loop GCD and base-conversion loops (C5, mystery-function section), unsigned `strlen(s) - strlen(t)` (C22), bit-count loops (C3), `struct` pointer printing (C13), `malloc` and `NULL` checks (C14), `register`/`static` memory matching (C7), argument evaluation order (C3, C6), float loop terminating on a halving test (C22), custom precedence table (C3), activation tree and runtime heap (C6, cross-link to Compiler Design). **No PYQ topic is uncovered.**

### 6.2 Reviewer claims already satisfied in the written book
Machine assumption box, `gets` warning, `void main` warning, calloc all-bits-zero note, endianness, memmove versus memcpy, bit-fields, restrict, aliasing, comma and ternary operators, `argc/argv`, `va_list`, file positioning, C89/C99/C11/C17 tags, maximal munch, `sizeof` not evaluating its operand, lvalue/rvalue, usual arithmetic conversions, promotions, call-by-value versus the theory models, lexical versus dynamic scope, MSQ and NAT formats, mystery-function reading, recursion with `static`, mutual recursion, McCarthy 91.

### 6.3 Verified gaps (zero or near-zero hits in the book): to add
| # | Gap | Source | Where to add | Tag |
|---|---|---|---|---|
| 1 | `strncpy` missing-terminator trap, `strncat`, `snprintf` return value | ChatGPT master 3.3 row 69, Gemini Part 3.5 | C11 (strings) finer points | [GATE+] |
| 2 | Variable-length arrays: C99 feature, optional in C11, `sizeof` is a run-time value | ChatGPT master 3.3 row 56 and fact-doubt 65, Gemini Part 3.4 | C8 note | [BEYOND] |
| 3 | Word **indeterminate value** for uninitialised automatics (the book says garbage in three places) | ChatGPT master fact 13 and row 60 | C7 and C1: replace the wording, keep the example | [CORE] |
| 4 | Translation phases (preprocess, compile, assemble, link, load) named as a list, and the term translation unit | ChatGPT master 3.3 row 48 | C0 or C15 | [CORE] |
| 5 | `n & -n` (isolate lowest set bit) beside `n & (n-1)` | Gemini Part 3.2 | C3 mystery-function list | [GATE+] |
| 6 | `CHAR_BIT`, and KiB versus kB | ChatGPT master 3.3 and fact-doubt 33, 34 | C0 note | [GATE+] |
| 7 | Statement that two's complement is the assumed model, not a C11 guarantee | ChatGPT master fact 4 | C2 box | [CORE] |
| 8 | `switch` jump table and `inline` (one line each) | ChatGPT C-2 | C4 and C6 notes | [BEYOND] |
| 9 | Standard policy line (`gcc -std=c11 -Wall`) in the book front matter | merge doc decision 7, not yet in the shipped text | C0 or the hub | [CORE] |
| 10 | Check the 11 places that say a union is "as large as its largest member": add "and may include trailing padding" | ChatGPT master fact-doubt 83 | C13 | [CORE] |

### 6.4 Reviewer claims rejected or narrowed on this pass
- "Frequency: not sure" on every row: we now have a tagged bank, so the book may state counts for **our** 57 C PYQs and nothing wider.
- "Never assume a 4-byte pointer": the book already says GATE style 32-bit unless the question states otherwise, with a box on why a laptop prints 8. Kept.
- "Do not draw NULL as ground": the one occurrence of the word is in a C22 comment, not in a learner-facing figure. No change.
- "Use ISO C17 as baseline": we state C11 with gcc; C17 only fixed defects of C11, so there is no teaching difference. Kept C11.
- "Pilot with five beginners": stays an owner step.
- Spec section 9.2 additionally holds the C23 trap chapter (`bool`, `nullptr`, `typeof`, binary literals) as a new [BEYOND] chapter.

## 9. Complete contents of the book as built (3 Dec 2026)

Generated from the live chapter files, not from memory: every chapter, then its sections in reading order, with the number of figures (of which step-by-step frame sequences), worked examples and check questions. Compare this list with the gap lists above: anything a review asked for that is not here is still to be written.

### 0. How a computer runs a program  (`cs.pds.c.how`)
- Figures 6 (frame sequences 3) · worked examples 4 · check questions 8
  1. What a program is
  2. Memory: bits, bytes and addresses — Counting bytes with address bits
  3. Number systems
  4. Sizes and units
  5. From source code to a running program
  6. How GATE asks it — What the question is really testing; Where students lose marks; Variations to practise
  7. Chapter summary

### 1. Your first program  (`cs.pds.c.first`)
- Figures 5 (frame sequences 1) · worked examples 4 · check questions 8
  1. Getting C running
  2. Printing with printf
  3. Reading with scanf
  4. Tokens, comments and mistakes
  5. How GATE asks it
  6. Chapter summary

### 2. Variables and data types  (`cs.pds.c.types2`)
- Figures 5 (frame sequences 2) · worked examples 3 · check questions 10
  1. A variable is a labelled box
  2. Integers
  3. Bytes in memory: endianness
  4. Characters
  5. Mixing types: conversions
  6. Decimal numbers and constants
  7. How GATE asks it — What the question is really testing; Where students lose marks; Variations to practise
  8. Chapter summary

### 3. Operators and expressions  (`cs.pds.c.operators`)
- Figures 5 (frame sequences 0) · worked examples 3 · check questions 10
  1. Kinds of operator
  2. Precedence and associativity
  3. Increment and decrement
  4. Logical operators and short-circuit
  5. Bitwise operators
  6. When the value is not defined
  7. Lvalues and rvalues: what can stand on the left of =
  8. How GATE asks it — What the question is really testing; Where students lose marks; Variations to practise; What the question is really testing; Where students lose marks; Variations to practise; What the question is really testing; Where students lose marks; Variations to practise
  9. Chapter summary

### 4. Bits, integers and floating point in C  (`cs.pds.c.bits22`)
- Figures 5 (frame sequences 0) · worked examples 5 · check questions 8
  1. Integers in C: sizes, ranges and two's complement
  2. The bit toolkit
  3. Shifts in depth
  4. Overflow and wrap-around
  5. Promotion and the usual arithmetic conversions
  6. Characters are small integers
  7. Floating point: inexact by nature
  8. Putting the edges together: twisted questions
  9. Chapter summary

### 5. Decisions  (`cs.pds.c.decisions`)
- Figures 3 (frame sequences 1) · worked examples 3 · check questions 8
  1. The if statement
  2. The switch statement
  3. The conditional operator
  4. Combining conditions
  5. Choosing between if, switch and ?:
  6. How GATE asks it
  7. Chapter summary

### 6. Loops  (`cs.pds.c.loops`)
- Figures 4 (frame sequences 0) · worked examples 4 · check questions 10
  1. The three loops
  2. Counting iterations
  3. break and continue
  4. goto, the jump you rarely write
  5. Loops that never end
  6. Loop invariants
  7. How GATE asks it — What the question is really testing; Where students lose marks; Variations to practise; What the question is really testing; Where students lose marks; Variations to practise; What the question is really testing; Where students lose marks; Variations to practise; What the question is really testing; Where students lose marks; Variations to practise
  8. Chapter summary

### 7. Functions and the call stack  (`cs.pds.c.functions6`)
- Figures 4 (frame sequences 1) · worked examples 3 · check questions 8
  1. What a function is
  2. Defining, declaring and calling
  3. Passing arguments: copies
  4. The call stack
  5. Return values
  6. Order of evaluating arguments
  7. Prototypes: what the compiler knows about a call
  8. How GATE asks it — What the question is really testing; Where students lose marks; Variations to practise; What the question is really testing; Where students lose marks; Variations to practise; What the question is really testing; Where students lose marks; Variations to practise
  9. Chapter summary

### 8. Scope, lifetime and storage classes  (`cs.pds.c.storage7`)
- Figures 4 (frame sequences 0) · worked examples 5 · check questions 8
  1. Scope: where a name can be used
  2. Lifetime: how long the box exists
  3. Storage classes
  4. const and volatile: two promises about a variable
  5. The memory map
  6. How GATE asks it — What the question is really testing; Where students lose marks; Variations to practise; What the question is really testing; Where students lose marks; Variations to practise; What the question is really testing; Where students lose marks; Variations to practise; What the question is really testing; Where students lose marks; Variations to practise; What the question is really testing
  7. Chapter summary

### 9. Parameter passing and scoping rules  (`cs.pds.c.passing17`)
- Figures 4 (frame sequences 1) · worked examples 2 · check questions 8
  1. Words: formal and actual parameters
  2. Call by value
  3. Call by reference
  4. Call by value-result and call by name
  5. Comparing the four
  6. Scope: which variable does a name mean?
  7. How GATE asks it
  8. Chapter summary

### 10. Recursion in C  (`cs.pds.c.recursion8`)
- Figures 8 (frame sequences 2) · worked examples 13 · check questions 10
  1. The shape of a recursive function
  2. How recursion runs: the call stack
  3. Output order: before or after the call
  4. Counting calls and drawing the call tree
  5. Recursion that does not stop
  6. Static variables and recursion
  7. Activation trees
  8. Recursion on a tree: the print line decides the order
  9. How GATE asks it — GATE 2026 (forenoon), Q61: the smallest n with foo(n) = 5; GATE 2026 (afternoon), Q61: the largest value that func can return; GATE 2021 (afternoon), Q47: subtraction as division; GATE 2021 (afternoon), Q48: a double recursion; GATE 2018 (forenoon), Q31: how many calls?; GATE 2024 (forenoon), Q27: reading characters recursively; GATE 2017 (forenoon), Q64: two functions that call each other; GATE 2019 (forenoon), Q40: a recursion that never reaches its base case; GATE 2020 (forenoon), Q48: two functions, two statics; GATE 2017 (forenoon), Q57: foo and bar; GATE 2023 (forenoon), Q36: draw the activation tree; GATE 2021 (forenoon), Q62: pre-order and post-order
  10. Chapter summary

### 11. Arrays in C  (`cs.pds.c.arrays9`)
- Figures 4 (frame sequences 1) · worked examples 2 · check questions 8
  1. One-dimensional arrays
  2. Two- and three-dimensional arrays
  3. Arrays and functions
  4. Loops over arrays
  5. How GATE asks it — What the question is really testing; Where students lose marks; Variations to practise; What the question is really testing; Where students lose marks; Variations to practise
  6. Chapter summary

### 12. Pointers I: memory and addresses  (`cs.pds.c.ptr1`)
- Figures 14 (frame sequences 8) · worked examples 6 · check questions 10
  1. Memory — How many values can a byte hold?
  2. Addresses
  3. Variables: name, value and address
  4. Pointers
  5. Following a pointer
  6. Pointers and functions
  7. Pointers that must not be followed
  8. How GATE asks it — What the question is really testing; Where students lose marks; Variations to practise; What the question is really testing; Where students lose marks; Variations to practise; What the question is really testing; Where students lose marks; Variations to practise; What the question is really testing; Where students lose marks; Variations to practise
  9. Chapter summary

### 13. Pointers II: arithmetic, and arrays with pointers  (`cs.pds.c.ptr2`)
- Figures 6 (frame sequences 1) · worked examples 7 · check questions 10
  1. Adding to a pointer
  2. Arrays and pointers
  3. Increment with pointers
  4. Two-dimensional arrays and pointers
  5. Passing part of an array
  6. How GATE asks it
  7. Chapter summary

### 14. Pointers III: pointer to pointer, function pointers, declarations, const  (`cs.pds.c.ptr3`)
- Figures 5 (frame sequences 1) · worked examples 2 · check questions 8
  1. Pointer to pointer
  2. Changing a pointer in a function
  3. Arrays of pointers
  4. Function pointers
  5. Reading declarations
  6. const and pointers
  7. How GATE asks it — What the question is really testing; Where students lose marks; Variations to practise
  8. Chapter summary

### 15. Strings  (`cs.pds.c.strings12`)
- Figures 4 (frame sequences 1) · worked examples 3 · check questions 8
  1. A string is a character array with a zero at the end
  2. Two ways to make a string
  3. The string library
  4. Converting between text and numbers
  5. Walking a string with a pointer
  6. Copying when the pieces overlap
  7. memcpy, memmove and memset: copying raw bytes
  8. How GATE asks it — What the question is really testing; Where students lose marks; Variations to practise; What the question is really testing; Where students lose marks; Variations to practise; What the question is really testing; Where students lose marks; Variations to practise
  9. Chapter summary

### 16. Structures, unions, enums and typedef  (`cs.pds.c.structs14`)
- Figures 5 (frame sequences 1) · worked examples 2 · check questions 8
  1. Structures
  2. How a structure sits in memory: padding
  3. Unions
  4. Enumerations, typedef and bit-fields
  5. Reading a structure through a char pointer
  6. Self-referential structures: a structure that points to its own kind
  7. How GATE asks it — What the question is really testing; Where students lose marks; Variations to practise
  8. Chapter summary

### 17. Dynamic memory: the heap  (`cs.pds.c.heap15`)
- Figures 5 (frame sequences 1) · worked examples 3 · check questions 8
  1. Where memory comes from
  2. The four functions
  3. Building things on the heap
  4. What goes wrong
  5. How GATE asks it — What the question is really testing; Where students lose marks; Variations to practise; What the question is really testing; Where students lose marks; Variations to practise; What the question is really testing; Where students lose marks; Variations to practise
  6. Chapter summary

### 18. The preprocessor and macros  (`cs.pds.c.preproc16`)
- Figures 4 (frame sequences 1) · worked examples 3 · check questions 8
  1. What the preprocessor does
  2. Object-like macros
  3. Function-like macros
  4. Stringizing and token pasting
  5. Conditional compilation and #include
  6. How GATE asks it
  7. Chapter summary

### 19. Files, errors and variable arguments  (`cs.pds.c.files18`)
- Figures 4 (frame sequences 1) · worked examples 2 · check questions 8
  1. Streams and FILE
  2. Opening and closing
  3. Reading and writing text
  4. The end of a file
  5. Text and binary files
  6. When something goes wrong
  7. Variable numbers of arguments
  8. How GATE asks it
  9. Chapter summary

### 20. Reading mystery functions  (`cs.pds.c.mystery19`)
- Figures 3 (frame sequences 0) · worked examples 6 · check questions 8
  1. A method for reading code
  2. Digit-peeling loops
  3. Loops that subtract: gcd
  4. Loops that multiply and add: Horner's rule
  5. Binary exponentiation
  6. Windows over an array
  7. How GATE asks it — What the question is really testing; Where students lose marks; Variations to practise; What the question is really testing; What the question is really testing; What the question is really testing; What the question is really testing; Where students lose marks; Variations to practise
  8. Chapter summary

### 21. The output-prediction method and undefined behaviour  (`cs.pds.c.method20`)
- Figures 4 (frame sequences 1) · worked examples 3 · check questions 8
  1. The method
  2. The checklist of traps
  3. Four levels of 'not defined'
  4. Sequence points and order of evaluation
  5. Worked examples
  6. How GATE asks it
  7. Chapter summary

### 22. Previous-year patterns and mixed practice  (`cs.pds.c.practice21`)
- Figures 4 (frame sequences 0) · worked examples 6 · check questions 14
  1. The real questions, chapter by chapter
  2. The eight patterns
  3. When the patterns combine
  4. Twisted questions: three or four ideas at once
  5. Reading a question in thirty seconds
  6. Marks, time and review
  7. Chapter summary

**Totals: 23 chapters, 115 figures, 94 worked examples.**
