"""Algorithms ch1 batch 5: Volume 2 Space Complexity (2005-81a). Idempotent."""
import sys
sys.path.insert(0, "scripts")
sys.stdout.reconfigure(encoding="utf-8")
from _exlib import ex, patch
# depth check: foo(n) calls foo(0..n-1) one after another; the stack holds one chain at a time
def depth(n): return 1 if n == 0 else 1 + max(depth(i) for i in range(n))
assert [depth(n) for n in range(6)] == [1, 2, 3, 4, 5, 6]
items = [ex("a1-v123", "GATE CSE 2005, Q81a · space used by the recursive sum",
 "double foo (int n) { int i; double sum; if (n == 0) return 1.0; else { sum = 0.0; for (i = 0; i < n; i++) sum += foo (i); return sum; } } The space complexity of the code is A) O (1)  B) O (n)  C) O (n!)  D) n^n",
 "The space.",
 [("Time and space are different questions. The calls make the running time huge, but space is only what is alive at one moment.", "ask what is on the stack at once"),
  ("foo (n) calls foo (0), then foo (1), ..., then foo (n - 1), one after the other. Each call finishes and its frame is freed before the next starts.", "calls are sequential, not nested together"),
  ("The deepest chain is foo (n) -> foo (n - 1) -> ... -> foo (0): n + 1 frames, each with a constant size (i and sum).", "depth n + 1"),
  ("Space = depth x frame size = O (n).", "O (n)")],
 "B", "A script measured the call depth for n = 0 to 5 and got 1, 2, 3, 4, 5, 6 (n + 1). The time, in contrast, doubles with each step (2^n).")]
print(patch("content/study/CS/algo-v2-a1.ts", items, "More GATE questions: space used by recursion", "The one Volume 2 space-complexity question. Space is the deepest stack, not the number of calls.", "Chapter summary"))
