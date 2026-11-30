r"""Adds the four small gaps of docs/study-materials/v2/INVENTORY-C.md: lvalues (C3), prototypes (C6), memcpy/memmove/memset (C12),
self-referential structures (C14), each with a program that scripts/chapter-check.ts compiles and runs. One-off.
Raw strings: a double backslash here is what a TypeScript template literal needs to hold one backslash for C."""
NL = chr(10)
BASE = "D:/0-UI/r2ma-stable/content/study/CS/"

def section(title, paras, code, out, fname, callout):
    s = '    { t: "h2", text: "%s" },' % title + NL
    for p in paras:
        s += '    { t: "p", text: "%s" },' % p + NL
    s += '    { t: "code", text: `%s`, out: "%s", file: "%s" },' % (code, out, fname) + NL
    s += '    { t: "callout", kind: "key", text: "%s" },' % callout + NL
    return s

spec = {
 "pds-c3.ts": section(
  "Lvalues and rvalues: what can stand on the left of =",
  ["An **lvalue** is an expression that names a place in memory: a variable, `*p`, `a[i]`, `s.field`. An assignment, `++`, `--` and `&` all need an lvalue, because they act on the place and not only on the value. An **rvalue** is just a value: `5`, `x + 1`, `f(3)`, `x++`. That is why `5 = x;`, `(x + 1)++` and `&(x + 1)` are compile errors (\\\"lvalue required\\\"), while `*p = 7;` and `a[2] = 9;` are fine.",
   "Two useful consequences. The result of the **postfix** `x++` is a value (the old x), so `x++ ++` is an error, and `x++ = 3` is too. And `*p` is an lvalue whatever the pointer points to, so `(*p)++` changes the variable that `p` points at, which is a favourite GATE line."],
  r'''#include <stdio.h>

int main(void) {
    int x = 5, a[3] = {1, 2, 3};
    int *p = &x;
    *p = 7;                 /* *p names x: an lvalue */
    (*p)++;                 /* changes x itself */
    a[2] = a[0] + a[1];     /* a[2] is an lvalue; the sum is an rvalue */
    printf("%d %d %d\\n", x, *p, a[2]);
    return 0;
}''', "8 8 3", "lvalue.c",
  "Left of =, and the operand of ++, -- and &: an lvalue only (variable, *p, a[i], s.f). A value such as 5, x + 1, f() or x++ is not."),
 "pds-c6.ts": section(
  "Prototypes: what the compiler knows about a call",
  ["A **prototype** (`double half(int n);`) tells the compiler the types of the parameters and of the result **before** the call. With it, the call `half(5)` converts the argument to the parameter type and uses the right return type. Without one, an old compiler **assumes** the function returns `int`, and the arguments are passed with only the default promotions; a function that really returns `double` then gives garbage, and `f(2)` for a `double` parameter passes an `int`, not 2.0. Modern compilers reject a call to an undeclared function, so GATE questions that mention a missing prototype are really about this mismatch.",
   "Put the prototype (or the whole definition) **above** `main`. With `void` in the list, `int f(void)` says the function takes **no** arguments; an empty list `int f()` in older C means 'unspecified', and the compiler does not check the calls."],
  r'''#include <stdio.h>

double half(int n);                    /* the prototype: int in, double out */

int main(void) {
    printf("%.1f\\n", half(5));        /* 5 is converted to the parameter type, the result is a double */
    return 0;
}

double half(int n) { return n / 2.0; }''', "2.5", "prototype.c",
  "Declare before use: a prototype fixes the parameter types (arguments are converted) and the return type. Missing, an old compiler assumes int, and a double result is read wrongly."),
 "pds-c12.ts": section(
  "memcpy, memmove and memset: copying raw bytes",
  ["`memcpy(dst, src, n)` copies `n` **bytes** and is only defined when the two blocks do **not overlap**. `memmove(dst, src, n)` copies as if through a temporary buffer, so it is correct for overlapping blocks. `memset(p, c, n)` sets `n` bytes to the value `c`. None of them looks for a zero byte: `n` alone decides how much is copied, so a string copied this way needs its terminator included in `n` (or written afterwards).",
   "Overlap is the trap. To shift the first four characters of \\\"abcdef\\\" two places to the right, `memmove(s + 2, s, 4)` gives \\\"ababcd\\\". A forward copy loop would overwrite `s[2]` before reading it and would give \\\"ababab\\\"; this is what `memcpy` may do on an overlap, and its result is **undefined**."],
  r'''#include <stdio.h>
#include <string.h>

int main(void) {
    char s[] = "abcdef";
    char t[] = "hello";
    memmove(s + 2, s, 4);          /* overlapping blocks: memmove is the safe one */
    memset(t, 'x', 3);             /* three bytes set to 'x' */
    printf("%s %s\\n", s, t);
    return 0;
}''', "ababcd xxxlo", "memmove.c",
  "memcpy: no overlap allowed. memmove: overlap allowed. memset: n bytes to one value. The count n is in bytes and no zero byte stops it."),
 "pds-c14.ts": section(
  "Self-referential structures: a structure that points to its own kind",
  ["A structure cannot contain **itself** (its size would be infinite), but it can contain a **pointer to its own type**. `struct node { int d; struct node *next; };` is the shape of every linked list, tree and graph in the Data Structures book: each node holds data and the address of another node. The name `struct node` is already known inside its own braces, which is why the pointer member is allowed; a `typedef` name is not yet defined there, so the member must still be written `struct node *next`.",
   "For the size, count the **padding** as in the rest of this chapter: on a machine with a 4-byte `int` and an 8-byte pointer aligned to 8, `d` takes 4 bytes, 4 bytes of padding follow, and the pointer takes 8. `sizeof(struct node)` is **16**, not 12."],
  r'''#include <stdio.h>

struct node { int d; struct node *next; };

int main(void) {
    struct node b = {2, NULL}, a = {1, &b};
    printf("%zu %d\\n", sizeof(struct node), a.next->d);   /* a.next points to b */
    return 0;
}''', "16 2", "self_ref.c",
  "A structure may hold a pointer to its own type, never itself. That pointer is what links nodes. Size = members plus padding (4 + 4 + 8 = 16 here)."),
}

for fname, text in spec.items():
    path = BASE + fname
    t = open(path, encoding="utf-8", newline="").read()
    nl = chr(13) + chr(10) if chr(13) in t else NL
    anchor = '    { t: "h2", text: "How GATE asks it" },'
    assert t.count(anchor) == 1, fname
    t = t.replace(anchor, text.replace(NL, nl) + anchor)
    open(path, "w", encoding="utf-8", newline="").write(t)
    print("ok", fname)
