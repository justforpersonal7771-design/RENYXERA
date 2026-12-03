# Writing style for v3: simple English, then the deep version

Written 3 Dec 2026, on the owner's instruction: "simple english explanation and a deeper step by step, bullet points, paras and so on wherever necessary… not in a harder or high level english."

This is gate **T15**. A chapter is not done until it passes.

## 1. What Unacademy does that we copy

From the OS pages read for this pass (race condition, convoy effect, Peterson):
- It states the idea in one or two plain sentences, then shows a tiny table (P1 reads 0, P2 reads 0, both write 1) so the reader sees the bug happen.
- It uses short bullet points for properties ("Advantages: 1) mutual exclusion 2) progress 3) bounded waiting").
- It repeats a rule in everyday words ("one long CPU-heavy process makes the short ones wait").

## 2. What it leaves out, and we add

- It stops after the idea. We then go step by step: a trace with every value written down, one figure per step.
- It states results without the reason. We add "why this works" and "what breaks it".
- It has no link to how GATE asks. We end each topic with "how GATE asks this" and the traps.

## 3. The rules

1. **Short sentences.** About 15 to 20 words. One idea in each.
2. **Everyday words first.** Say it in plain words, then give the exam word once: "the process that waits for ever (starvation)".
3. **Define a term where it first appears,** in one line, before using it again.
4. **Fixed order for every topic:**
   1. the problem, in one or two lines;
   2. the idea, in plain words;
   3. a tiny example done by hand;
   4. the step-by-step trace (table or frames);
   5. the rule or formula, written first as a sentence and then as symbols;
   6. why it works;
   7. what goes wrong or what it cannot do;
   8. how GATE asks it, and the usual slips.
5. **Pick the shape by the job:**
   - steps to follow → numbered list;
   - properties or a checklist → bullets;
   - a reason or a story → a short paragraph;
   - a comparison → a table;
   - something that changes over time → a frame sequence.
6. **Say it twice** where it matters: once plain, once exact.
7. **No filler words:** avoid "hence", "thus", "notwithstanding", "it follows that", "one may observe". Write "so", "this means".
8. **Numbers get units and a meaning:** not "4 ms" alone, but "the CPU is busy for 4 ms".
9. **Depth stays.** Plain does not mean shallow. Every derivation, trace and corner case from the textbook stays. Only the wording gets easier.

## 4. A check we can run

For each chapter, a script reports: average words per sentence (target 20 or less), the share of sentences over 30 words (target under 5 percent), and a list of words from a banned-and-hard list. It is a helper, not a judge: a human read still decides. To be written when the first v3 chapter is rebuilt.

## 5. Worked example: Peterson's solution

### Before (as the book's style tends to be now)

"Peterson's algorithm provides mutual exclusion between two processes using a flag array and a turn variable. A process sets its flag, yields the turn, and enters only if the other process is not interested or the turn is its own."

Correct, but it assumes the reader already sees why.

### After (v3 style)

**The problem.** Two processes share some data. Both want to use it. Only one may be inside the critical section at a time. How do they take turns without any special hardware?

**The idea in plain words.** Each process says two things:
- "I want to go in." (it raises its flag)
- "But you go first if you also want to." (it gives the turn to the other)

If both say this at once, the one who spoke last has given the turn away, so that one waits.

**The code** for process `i` (the other one is `j`):

```
flag[i] = true;          // I want to enter
turn = j;                // you go first, if you want
while (flag[j] && turn == j) ;   // wait while you want in AND it is your turn
   ... critical section ...
flag[i] = false;         // I am done
```

**A step-by-step run where both arrive together.** Processes are P0 and P1.

| Step | Who | What happens | flag[0] | flag[1] | turn |
|---|---|---|---|---|---|
| 1 | P0 | sets flag[0] = true | T | F | ? |
| 2 | P1 | sets flag[1] = true | T | T | ? |
| 3 | P0 | sets turn = 1 | T | T | 1 |
| 4 | P1 | sets turn = 0 (the last write) | T | T | 0 |
| 5 | P0 | tests flag[1] && turn == 1. turn is 0, so the test is false | T | T | 0 |
| 6 | P0 | enters the critical section | T | T | 0 |
| 7 | P1 | tests flag[0] && turn == 0. Both true, so P1 keeps waiting | T | T | 0 |
| 8 | P0 | leaves and sets flag[0] = false | F | T | 0 |
| 9 | P1 | test is now false, so P1 enters | F | T | 0 |

The rule that fell out: **the process that writes `turn` last is the one that waits.**

**Why two processes can never be inside together.**
- For P0 to be inside, it passed its test. So flag[1] was false, or turn was 0.
- For P1 to be inside, it passed its test. So flag[0] was false, or turn was 1.
- But both are inside, so both flags are true. That leaves turn = 0 and turn = 1 together. A variable cannot hold both. So it cannot happen.

**Why nobody waits for ever (progress and bounded waiting).** If P1 is waiting and P0 leaves, flag[0] becomes false and P1 gets in. If P0 comes back quickly, it sets turn to 1 first, which hands the turn to P1. So P1 waits for at most one turn of P0.

**What it cannot do.**
- It uses busy waiting: the waiting process keeps using the CPU while it loops.
- It works for exactly two processes.
- On modern processors that reorder memory operations it can fail unless memory barriers are added. (Textbook, section 6.3. Check the exact wording when writing the chapter.)

**How GATE asks it.**
- A version with one line changed (for example `turn = i` instead of `turn = j`). Test: can both enter, or can both wait?
- "Which of mutual exclusion, progress and bounded waiting hold?"
- The trap: a version that checks `flag[j]` only. Run it with both flags true: both wait for ever (deadlock).

### Why this is the target

- A student with no background can follow the table row by row.
- A student aiming for a high rank still gets the proof, the failure cases and the exam traps.

## 6. Where this applies

Every chapter in every v3 book, including Short Notes (which compresses the same explanation, not a different one).
