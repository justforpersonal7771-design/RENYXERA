import type { Chapter, Topic } from "@/lib/study/schema";
import { DM_PYQ_SETS_ALL as PQ } from "./dm-pyq-a";
import { DM_PROOF, DM_COMPLETE, DM_TRANSLATE, DM_SETALG, DM_COMPOSE, DM_BOOLEAN, DM_COSETS } from "@/content/study/CS/dm-more";

/**
 * Discrete Mathematics → Sets, relations and functions; Partial orders and lattices; Monoids and groups.
 * Numbers from lib/study/dm.ts, checked by script: relations on 3 elements: all 512, reflexive 64, symmetric 64, reflexive+symmetric 8,
 * antisymmetric 216, asymmetric 27, equivalence 5 (Bell); on 4: equivalence 15, antisymmetric 11664. Functions 4→3: 81, onto 36;
 * 3→5: 125, one-to-one 60; 3→2: onto 6. D12: 6 elements, 7 cover edges, distributive, not complemented; lcm(4,6) = 12, gcd = 2.
 * D30: complemented (2 ↔ 15, 6 ↔ 5). M3, N5: complemented, not distributive. Z6 under +: abelian group; Z6 under ×: monoid;
 * {1..4} × mod 5: abelian group; {1..5} × mod 6: not closed; U(8) = {1,3,5,7}. Z12: generators 1,5,7,11; 6 subgroups; φ(12) = 4.
 */

const relations: Topic = {
  id: "cs.dm.sets.rel",
  title: "Relations and their properties",
  blocks: [
    { type: "hook", text: "\"Is the same age as\", \"is a divisor of\", \"is a friend of\": three relations, three completely different shapes. Four yes-or-no properties sort every relation into the kinds GATE asks about: equivalence relations, partial orders, and the rest." },
    { type: "objectives", items: ["Test a relation for reflexive, symmetric, antisymmetric and transitive properties.", "Recognise equivalence relations and their classes.", "Compute reflexive, symmetric and transitive closures."] },
    { type: "intuition", paras: ["A relation R on a set A is any set of ordered pairs from A × A. Draw it as a 0–1 matrix: a tick in row a, column b means (a, b) ∈ R.", "Reflexive: the whole diagonal is ticked. Symmetric: the matrix equals its transpose. Antisymmetric: no tick has its mirror image, except on the diagonal. Transitive: whenever a→b and b→c, also a→c.", "An equivalence relation (reflexive, symmetric, transitive) splits the set into disjoint classes. A partial order (reflexive, antisymmetric, transitive) ranks elements, some of which may be incomparable."], analogyLimit: "Symmetric and antisymmetric sound like opposites, but they are not: the identity relation is both, and some relations are neither." },
    { type: "definition", name: "Properties of a relation R on A", text: "For all a, b, c in A:", items: ["Reflexive: (a, a) ∈ R. Irreflexive: (a, a) ∉ R.", "Symmetric: (a, b) ∈ R ⇒ (b, a) ∈ R. Antisymmetric: (a, b), (b, a) ∈ R ⇒ a = b. Asymmetric: (a, b) ∈ R ⇒ (b, a) ∉ R.", "Transitive: (a, b), (b, c) ∈ R ⇒ (a, c) ∈ R.", "Equivalence relation: reflexive + symmetric + transitive. Partial order: reflexive + antisymmetric + transitive."] },
    { type: "deep", sections: [
      { h: "Equivalence classes and partitions", paras: ["The class of a is [a] = {x : (a, x) ∈ R}. Two classes are either equal or disjoint, and together they cover A: an equivalence relation is exactly a partition. Congruence mod n on the integers has n classes, the remainders 0 to n − 1."] },
      { h: "Closures", points: ["Reflexive closure: add the diagonal, R ∪ I.", "Symmetric closure: add every mirror pair, R ∪ R⁻¹.", "Transitive closure: add pairs until no path of length 2 is missing; Warshall's algorithm does it in O(n³).", "There is no 'antisymmetric closure': adding pairs can never remove a violation."], paras: [] },
      { h: "Composition and powers", paras: ["R ∘ S = {(a, c) : (a, b) ∈ S and (b, c) ∈ R for some b}. In matrices this is Boolean multiplication. R is transitive exactly when R² ⊆ R, and the transitive closure is R ∪ R² ∪ … ∪ Rⁿ."] },
      { h: "Combinations that surprise", paras: ["The empty relation on a non-empty set is symmetric, antisymmetric and transitive but not reflexive. A relation can be symmetric and antisymmetric at once only if every pair lies on the diagonal. Asymmetric is the same as antisymmetric plus irreflexive."] },
    ] },
    { type: "walkthrough", steps: ["Write the relation as a matrix.", "Check the diagonal (reflexive / irreflexive).", "Compare each off-diagonal cell with its mirror (symmetric / antisymmetric).", "For every tick (a, b) and every tick (b, c), check (a, c) (transitive)."], prompt: { q: "Can a relation be neither symmetric nor antisymmetric?", a: "Yes: {(1, 2), (2, 1), (1, 3)} on {1, 2, 3} has a mirrored pair and an unmirrored one." } },
    { type: "figure", id: "rel-eq", caption: "R = {(1,1), (1,2), (2,1), (2,2), (3,3)} on {1, 2, 3}.", alt: "A block of ticks for 1 and 2, and a tick at 3,3.", fig: { kind: "matrix", title: "R", cols: ["1", "2", "3"], rows: [{ label: "1", cells: ["✓", "✓", ""] }, { label: "2", cells: ["✓", "✓", ""] }, { label: "3", cells: ["", "", "✓"], hl: true }] } },
    { type: "example", id: "rx1", level: "gate", title: "Classifying a relation", given: "R = {(1,1), (1,2), (2,1), (2,2), (3,3)} on {1, 2, 3}.", find: "Which properties hold, and its classes if it is an equivalence.",
      steps: [
        { say: "Diagonal fully ticked: reflexive." },
        { say: "(1,2) and (2,1) both present: symmetric; that pair also breaks antisymmetry." },
        { say: "All paths stay inside {1, 2} or {3}: transitive.", result: "equivalence relation" },
      ],
      answer: "An equivalence relation with classes {1, 2} and {3}.",
      check: "The lab shows the same ticks and 5 pairs." },
    { type: "figure", id: "rel-po", for: "rx2", caption: "'≤' on {1, 2, 3} as a matrix: upper triangle plus diagonal.", alt: "Ticks on and above the diagonal.", fig: { kind: "matrix", title: "≤", cols: ["1", "2", "3"], rows: [{ label: "1", cells: ["✓", "✓", "✓"] }, { label: "2", cells: ["", "✓", "✓"] }, { label: "3", cells: ["", "", "✓"] }] } },
    { type: "example", id: "rx2", level: "gate", title: "A partial order", given: "R = ≤ on {1, 2, 3}.", find: "Its properties.",
      steps: [
        { say: "Reflexive (a ≤ a). Not symmetric (1 ≤ 2 but not 2 ≤ 1)." },
        { say: "Antisymmetric: a ≤ b and b ≤ a force a = b. Transitive.", result: "partial order (in fact a total order)" },
      ],
      answer: "Reflexive, antisymmetric and transitive: a partial order, and total since every pair is comparable.",
      check: "Divisibility on {1, 2, 3} is also a partial order, but 2 and 3 are incomparable." },
    { type: "example", id: "rx3", level: "edge", title: "Transitive closure", given: "R = {(1,2), (2,3), (3,4)} on {1, 2, 3, 4}.", find: "Its transitive closure.",
      steps: [
        { say: "Paths of length 2: 1→3, 2→4. Length 3: 1→4." },
        { say: "Add them.", result: "{(1,2), (2,3), (3,4), (1,3), (2,4), (1,4)}" },
      ],
      answer: "Six pairs: every (i, j) with i < j.",
      check: "It is now transitive but still not reflexive; that needs the reflexive closure too." },
    { type: "lab", lab: "relation" },
    { type: "faded", title: "Your turn", given: "On the integers, a R b when a − b is divisible by 3.",
      steps: [{ say: "Is it an equivalence relation? Classes?", blank: true, answer: "Yes. Classes are remainders 0, 1, 2 mod 3: three classes." }] },
    { type: "trap", wrong: "Antisymmetric means 'not symmetric'.", tempting: "The names suggest opposites.", whyWrong: "Antisymmetric forbids mirrored pairs off the diagonal. A relation can be both (only diagonal pairs) or neither.", rule: "Check each property on its own." },
    { type: "trap", wrong: "The empty relation is reflexive.", tempting: "It has no violations of anything.", whyWrong: "Reflexive demands every (a, a) be present; the empty relation has none. It is symmetric, antisymmetric and transitive vacuously.", rule: "Reflexive needs the full diagonal." },
    { type: "gate", text: "GATE asks property checks on a given relation, which combination of properties is possible, closures, and counting equivalence classes. Use the matrix picture for every one." },
    { type: "recall", cards: [{ q: "Equivalence relation", a: "Reflexive, symmetric, transitive" }, { q: "Partial order", a: "Reflexive, antisymmetric, transitive" }, { q: "Asymmetric", a: "Antisymmetric + irreflexive" }] },
    ...(PQ["cs.dm.sets.rel"] ?? []),
    { type: "check", questions: [
      { id: "rl1", kind: "NAT", marks: 1, q: "R = {(1,1), (1,2), (2,1), (2,2), (3,3)} on {1, 2, 3}. How many equivalence classes?", answer: "2", solution: "{1, 2} and {3}." },
      { id: "rl2", kind: "MSQ", marks: 2, q: "The empty relation on {1, 2, 3} is", options: ["Reflexive", "Symmetric", "Antisymmetric", "Transitive"], answer: "B, C, D", solution: "Vacuously true except reflexivity." },
      { id: "rl3", kind: "NAT", marks: 2, q: "How many pairs are in the transitive closure of {(1,2), (2,3), (3,4)} on {1, 2, 3, 4}?", answer: "6", solution: "All i < j." },
      { id: "rl4", kind: "MCQ", marks: 1, q: "Divisibility on the positive integers is", options: ["An equivalence relation", "A partial order", "Symmetric", "Not transitive"], answer: "B", solution: "Reflexive, antisymmetric, transitive." },
      { id: "rl5", kind: "MCQ", marks: 2, q: "Which property can no closure operation create?", options: ["Reflexive", "Symmetric", "Transitive", "Antisymmetric"], answer: "D", solution: "Adding pairs cannot remove a violation." },
    ] },
    { type: "example", id: "dm-r1", level: "gate", title: "GATE CSE 1987, Q2d · union of two equivalence relations", given: "True or false: the union of two equivalence relations is also an equivalence relation.", find: "True or false.", steps: [
      {"say": "Reflexive and symmetric survive a union. Transitive may not.", "result": "look for a broken chain"},
      {"say": "On {1, 2, 3} let R1 join 1 with 2, and R2 join 2 with 3 (each also has the pairs (1,1), (2,2), (3,3)).", "result": "R1 and R2 are equivalence relations"},
      {"say": "In the union we have (1,2) and (2,3), but (1,3) is in neither relation. So it is not transitive.", "result": "not an equivalence relation"}
    ], answer: "False", check: "A script checked all 512 relations on 3 elements: the union breaks transitivity for some pairs of equivalence relations, while the intersection never does." },
    { type: "example", id: "dm-r2", level: "gate", title: "GATE CSE 1987, Q9a · how many binary relations", given: "How many binary relations are there on a set A with n elements?", find: "The count.", steps: [
      {"say": "A relation is a subset of A x A, which has n x n = n^2 pairs.", "result": "n^2 pairs"},
      {"say": "Each pair is in or out: 2 choices, n^2 times.", "result": "2^(n^2)"}
    ], answer: "2^(n^2)", check: "For n = 3 a script listed all 512 = 2^9 relations." },
    { type: "example", id: "dm-r3", level: "gate", title: "GATE CSE 1987, Q9e · inclusion pairs A ⊆ B", given: "How many pairs (A, B) of subsets of a set S with n elements satisfy A ⊆ B?", find: "The count.", steps: [
      {"say": "Look at one element of S. It can be in neither set, in B only, or in both. It cannot be in A only.", "result": "3 choices"},
      {"say": "The n elements choose independently.", "result": "3 x 3 x ... x 3"}
    ], answer: "3^n", check: "For n = 2, S = {1, 2}: the pairs are 9 = 3^2 (for example (empty, empty), (empty, {1}), ({1}, {1}), ...)." },
    { type: "example", id: "dm-r4", level: "gate", title: "GATE CSE 1989, Q1-iv · transitive closure", given: "The relation {(1,2), (2,3), (3,4), (5,4)} on the set {1, 2, 3, 4, 5}.", find: "Its transitive closure.", steps: [
      {"say": "Follow chains: 1 to 2 to 3 gives (1,3). 1 to 2 to 3 to 4 gives (1,4). 2 to 3 to 4 gives (2,4).", "result": "(1,3), (1,4), (2,4) are new"},
      {"say": "5 to 4 is a dead end: 4 has no arrow out.", "result": "no new pair from 5"},
      {"say": "Add them to the four given pairs.", "result": "{(1,2), (2,3), (3,4), (5,4), (1,3), (1,4), (2,4)}"}
    ], answer: "{(1,2), (1,3), (1,4), (2,3), (2,4), (3,4), (5,4)}", check: "Warshall's algorithm (figure above) gives the same seven pairs; a script also closed the relation by repeated composition." },
    { type: "example", id: "dm-r5", level: "gate", title: "GATE CSE 1992, Q15b · congruence mod n", given: "S is the set of integers, n > 1 is fixed. a R b iff a - b is a multiple of n.", find: "Show R is an equivalence relation; find its classes for n = 5.", steps: [
      {"say": "Reflexive: a - a = 0 = 0 x n.", "result": "reflexive"},
      {"say": "Symmetric: if a - b = kn then b - a = (-k)n.", "result": "symmetric"},
      {"say": "Transitive: a - b = kn and b - c = mn give a - c = (k + m)n.", "result": "transitive"},
      {"say": "For n = 5, two integers are related when they leave the same remainder after division by 5. So there are five classes: the integers with remainder 0, 1, 2, 3 and 4.", "result": "[0], [1], [2], [3], [4]"}
    ], answer: "Equivalence relation; 5 classes: {..., -5, 0, 5, 10, ...}, {..., -4, 1, 6, ...}, {..., -3, 2, 7, ...}, {..., -2, 3, 8, ...}, {..., -1, 4, 9, ...}" },
    { type: "example", id: "dm-r6", level: "gate", title: "GATE CSE 1994, Q2.3 · the 'not equal' relation", given: "R = {(x, y) in N^2 | x is not equal to y}. Which of reflexivity, symmetry, anti-symmetry, transitivity does R satisfy?", find: "The properties.", steps: [
      {"say": "Reflexive needs (x,x) in R. But x = x, so (x,x) is not in R. Not reflexive (it is irreflexive).", "result": "no"},
      {"say": "If x is not y then y is not x: symmetric.", "result": "yes"},
      {"say": "(1,2) and (2,1) are both in R with 1 not equal to 2. Not anti-symmetric.", "result": "no"},
      {"say": "(1,2) and (2,1) are in R but (1,1) is not. Not transitive.", "result": "no"}
    ], answer: "Only symmetry", check: "The Volume prints no option key for this fill-in-the-blank; a script confirmed the four answers on 1 to 39." },
    { type: "example", id: "dm-r7", level: "gate", title: "GATE CSE 1995, Q1.19 · symmetric and transitive", given: "R is a symmetric and transitive relation on a set A. Then A) R is reflexive and hence an equivalence relation  B) R is reflexive and hence a partial order  C) R is reflexive and hence not an equivalence relation  D) none of the above", find: "The true statement.", steps: [
      {"say": "The 'proof' that it is reflexive: x R y gives y R x, then x R y and y R x give x R x. This only works for an x that is related to something.", "result": "the flaw"},
      {"say": "Take A = {1, 2} and R = {(1,1)}. It is symmetric and transitive, but (2,2) is missing.", "result": "a counter-example"},
      {"say": "So R need not be reflexive; none of A, B, C holds in general.", "result": "D"}
    ], answer: "D", check: "A script found symmetric, transitive, non-reflexive relations among the 512 relations on 3 elements." },
    { type: "example", id: "dm-r8", level: "gate", title: "GATE CSE 1996, Q2.2 · disjoint sets", given: "R is a relation on a non-empty collection of sets: A R B iff A and B are disjoint. Which is true? A) R is reflexive and transitive  B) R is symmetric and not transitive  C) R is an equivalence relation  D) R is not reflexive and not symmetric", find: "The true statement.", steps: [
      {"say": "Symmetric: A and B disjoint means B and A disjoint. So D is false.", "result": "symmetric"},
      {"say": "Reflexive would need A and A disjoint, which is false for a non-empty A. So A and C are false.", "result": "not reflexive"},
      {"say": "Not transitive: A = {1}, B = {2}, C = {1}. A R B and B R C, but A and C share 1.", "result": "not transitive"}
    ], answer: "B" },
    { type: "example", id: "dm-r9", level: "gate", title: "GATE CSE 1996, Q8 · functions that agree at 3", given: "F is the set of all functions from {1,2,3} to {1,2,3}. For f, g in F, f ~ g iff f(3) = g(3).", find: "(a) The number of equivalence classes. (b) The size of each class.", steps: [
      {"say": "There are 3 x 3 x 3 = 27 functions in all.", "result": "27"},
      {"say": "Two functions are in one class when f(3) is the same. f(3) can be 1, 2 or 3. So there are three classes.", "result": "(a) 3"},
      {"say": "In a class f(3) is fixed. f(1) and f(2) are free: 3 x 3 = 9 choices.", "result": "(b) 9 each (3 x 9 = 27)"}
    ], answer: "(a) 3 classes (b) 9 functions in each class", check: "A script listed the 27 functions and grouped them by f(3)." },
    { type: "example", id: "dm-r10", level: "gate", title: "GATE CSE 1997, Q14 · a relation turned into an equivalence", given: "R is reflexive and transitive on A. E = {(a,b) : (a,b) in R and (b,a) in R}. On the classes of E, E1 <= E2 iff some a in E1, b in E2 have (a,b) in R.", find: "Prove E is an equivalence relation, and that <= is a partial order.", steps: [
      {"say": "E reflexive: R is reflexive, so (a,a) is in R both ways: (a,a) is in E.", "result": "reflexive"},
      {"say": "E symmetric: the definition is symmetric in a and b.", "result": "symmetric"},
      {"say": "E transitive: (a,b), (b,a), (b,c), (c,b) in R. R is transitive, so (a,c) and (c,a) are in R.", "result": "transitive"},
      {"say": "<= reflexive: take a = b in the same class: (a,a) is in R.", "result": "reflexive"},
      {"say": "<= does not depend on which members we pick: if a E a' and b E b' and (a,b) in R, then (a',a), (a,b), (b,b') chain to (a',b') in R.", "result": "well defined"},
      {"say": "<= transitive: (a,b) in R with a in E1, b in E2; (c,d) in R with c in E2, d in E3. b and c are in the same class, so (b,c) in R. Chain (a,b), (b,c), (c,d): (a,d) in R. So E1 <= E3.", "result": "transitive"},
      {"say": "<= anti-symmetric: E1 <= E2 and E2 <= E1 gives pairs in R in both directions between members of E1 and E2. Any member of E1 then reaches any member of E2 and back, so they are in E together, and E1 = E2.", "result": "anti-symmetric"}
    ], answer: "E is an equivalence relation and <= is a partial order on its classes." },
    { type: "example", id: "dm-r11", level: "gate", title: "GATE CSE 1997, Q6.3 · equivalence relations on 4 elements", given: "The number of equivalence relations of the set {1, 2, 3, 4} is A) 15  B) 16  C) 24  D) 4", find: "The count.", steps: [
      {"say": "An equivalence relation is the same as a partition of the set into groups.", "result": "count partitions"},
      {"say": "Partitions of 4 elements by shape: 4 together (1); 3 + 1 (4); 2 + 2 (3); 2 + 1 + 1 (6); 1 + 1 + 1 + 1 (1).", "result": "1 + 4 + 3 + 6 + 1"},
      {"say": "Total: 15, which is the Bell number B4.", "result": "15"}
    ], answer: "A", check: "A script listed all partitions of {1,2,3,4}: 15." },
    { type: "example", id: "dm-r12", level: "gate", title: "GATE CSE 1998, Q1.6 · the largest equivalence relation", given: "A has n elements. The number of elements in the largest equivalence relation on A is A) n  B) n^2  C) 1  D) n + 1", find: "The size.", steps: [
      {"say": "The largest relation of all is A x A, with n^2 pairs. It is reflexive, symmetric and transitive, so it is itself an equivalence relation (everything in one class).", "result": "A x A"}
    ], answer: "B" },
    { type: "example", id: "dm-r13", level: "gate", title: "GATE CSE 1998, Q1.7 · union and intersection", given: "R1 and R2 are equivalence relations. (i) R1 union R2 is an equivalence relation. (ii) R1 intersection R2 is an equivalence relation. Which is correct?", find: "The correct choice.", steps: [
      {"say": "(i) fails: see question 1 (the union need not be transitive).", "result": "(i) false"},
      {"say": "(ii) holds: if (a,b) and (b,c) are in both, then (a,c) is in both by transitivity of each. Reflexive and symmetric are also kept.", "result": "(ii) true"}
    ], answer: "C (only (ii) is true)" },
    { type: "example", id: "dm-r14", level: "gate", title: "GATE CSE 1998, Q10a · diagonals of a polygon, by induction", given: "Prove by induction that a polygon with n sides has n(n - 3)/2 diagonals.", find: "The proof.", steps: [
      {"say": "Base: a triangle (n = 3) has 3 x 0 / 2 = 0 diagonals. True.", "result": "base"},
      {"say": "Step: assume an n-gon has n(n - 3)/2. Add one new vertex between two neighbours v and w. Now the side vw becomes a diagonal (+1).", "result": "+1"},
      {"say": "The new vertex joins every old vertex except v and w: n - 2 new diagonals.", "result": "+ (n - 2)"},
      {"say": "Total: n(n - 3)/2 + (n - 1) = (n^2 - 3n + 2n - 2)/2 = (n^2 - n - 2)/2 = (n + 1)(n - 2)/2. That is the formula for n + 1.", "result": "(n+1)((n+1) - 3)/2"}
    ], answer: "n(n - 3)/2 for all n >= 3" },
    { type: "example", id: "dm-r15", level: "gate", title: "GATE CSE 1998, Q10b · when R^m = R^n", given: "R is a relation on {a,...,h} drawn as two separate cycles: a triangle on a, b, c and a pentagon on d, e, f, g, h (arrows go round each cycle one way).", find: "The smallest m < n with R^m = R^n.", steps: [
      {"say": "R^k moves each point k steps round its own cycle.", "result": "k steps"},
      {"say": "On the triangle R^k repeats every 3 steps; on the pentagon every 5 steps. Both repeat together every lcm(3, 5) = 15 steps.", "result": "period 15"},
      {"say": "Every power R^1 ... R^15 is different, and R^16 equals R^1. So the smallest pair is m = 1, n = 16.", "result": "m = 1, n = 16"}
    ], answer: "m = 1 and n = 16", check: "A script computed the powers on 8 points: no two of R^1 ... R^15 are equal, and R^16 = R^1." },
    { type: "example", id: "dm-r16", level: "gate", title: "GATE CSE 1998, Q2.3 · classify a relation on {1,2,3,4}", given: "R = {(1,1), (2,1), (2,2), (2,3), (2,4), (3,1), (3,2), (3,3), (3,4)} on {1,2,3,4}. A) reflexive, symmetric and transitive  B) neither reflexive nor irreflexive but transitive  C) irreflexive, symmetric and transitive  D) irreflexive and anti-symmetric", find: "Pick the description.", steps: [
      {"say": "(1,1), (2,2), (3,3) are in R but (4,4) is not. So R is not reflexive and not irreflexive.", "result": "neither"},
      {"say": "Not symmetric: (2,4) is in R but (4,2) is not.", "result": "not symmetric"},
      {"say": "Transitive: a script checked every chain and each pair is present.", "result": "transitive"}
    ], answer: "B" },
    { type: "example", id: "dm-r17", level: "gate", title: "GATE CSE 1999, Q1.2 · binary relations on n elements", given: "The number of binary relations on a set with n elements is A) n^2  B) 2^n  C) 2^(n^2)  D) none of the above", find: "The count.", steps: [
      {"say": "Subsets of the n^2 pairs of A x A: 2^(n^2).", "result": "2^(n^2)"}
    ], answer: "C" },
    { type: "example", id: "dm-r18", level: "gate", title: "GATE CSE 1999, Q2.3 · transitive, anti-symmetric, reflexive, with lub and glb", given: "L has a relation that is transitive, anti-symmetric and reflexive, and any two elements have a lub and a glb. Which is/are true? A) L is a poset  B) L is a Boolean algebra  C) L is a lattice  D) none", find: "The true statements.", steps: [
      {"say": "Reflexive + anti-symmetric + transitive is exactly a partial order: a poset.", "result": "A true"},
      {"say": "A poset in which every pair has a least upper bound and a greatest lower bound is a lattice.", "result": "C true"},
      {"say": "A Boolean algebra also needs distribution and complements. A chain of 3 elements is a lattice but not Boolean.", "result": "B false"}
    ], answer: "A and C" },
    { type: "example", id: "dm-r19", level: "gate", title: "GATE CSE 1999, Q3 · a false proof", given: "Mr X: if R is symmetric and transitive then R is reflexive. Proof: from xRy, symmetry gives yRx; transitivity gives xRx. (a) What is wrong? (b) Give a symmetric, transitive, non-reflexive relation.", find: "The mistake and an example.", steps: [
      {"say": "The proof starts from 'x R y'. But an element x may not be related to anything. For such an x there is no y to start from.", "result": "(a) the proof assumes x is related to some y"},
      {"say": "Take A = {1, 2} and R = {(1,1)}. Symmetric: yes. Transitive: yes. Reflexive: no, (2,2) is missing. The empty relation on a non-empty set also works.", "result": "(b) {(1,1)} on {1,2}"}
    ], answer: "(a) the proof only covers elements that have a partner; (b) {(1,1)} on {1, 2}" },
    { type: "example", id: "dm-r20", level: "gate", title: "GATE CSE 2000, Q2.5 · sum is even", given: "x R y iff (x + y) is even, on the integers.", find: "Which statement is true?", steps: [
      {"say": "Reflexive: x + x = 2x is even. Symmetric: x + y = y + x. Transitive: x + y and y + z even means x and y have the same parity, y and z have the same parity, so x and z do too.", "result": "an equivalence relation"},
      {"say": "Classes: all even integers (any two even numbers add to an even number) and all odd integers. Odd and even give an odd sum.", "result": "2 classes"}
    ], answer: "C (an equivalence relation with 2 classes)" },
    { type: "example", id: "dm-r21", level: "gate", title: "GATE CSE 2001, Q1.2 · four relations", given: "R1: (a+b) even on integers. R2: (a+b) odd on integers. R3: a x b > 0 on non-zero rationals. R4: |a - b| <= 2 on naturals. Which are equivalence relations?", find: "The correct statement.", steps: [
      {"say": "R1: yes (same parity).", "result": "R1 yes"},
      {"say": "R2: a + a is even, never odd, so not reflexive.", "result": "R2 no"},
      {"say": "R3: a x a > 0 always; a x b > 0 means same sign; chains keep the sign. Yes.", "result": "R3 yes"},
      {"say": "R4: 0 is within 2 of 2, and 2 is within 2 of 4, but 0 and 4 differ by 4. Not transitive.", "result": "R4 no"}
    ], answer: "B (R1 and R3 are, R2 and R4 are not)", check: "A script tested each on a small range." },
    { type: "example", id: "dm-r22", level: "gate", title: "GATE CSE 2002, Q2.17 · the empty relation", given: "The binary relation S = empty set on A = {1, 2, 3} is A) neither reflexive nor symmetric  B) symmetric and reflexive  C) transitive and reflexive  D) transitive and symmetric", find: "Pick the true description.", steps: [
      {"say": "Reflexive needs (1,1), (2,2), (3,3): the empty relation has none. So not reflexive: B and C are out.", "result": "not reflexive"},
      {"say": "Symmetric: there is no pair to violate it. True. Transitive: no pair, true.", "result": "vacuously symmetric and transitive"}
    ], answer: "D" },
    { type: "example", id: "dm-r23", level: "gate", title: "GATE CSE 2002, Q3 · relations against functions", given: "A has n > 0 elements. N_r is the number of binary relations on A and N_f the number of functions from A to A. Give N_r, N_f and say which is larger.", find: "N_r, N_f and the larger.", steps: [
      {"say": "N_r = 2^(n^2) (subsets of A x A).", "result": "N_r"},
      {"say": "A function picks one output for each of n inputs, with n choices each: N_f = n^n.", "result": "N_f"},
      {"say": "Compare exponents of 2: n^n = 2^(n log2 n) and n^2 > n log2 n for every n >= 1 (n > log2 n). So 2^(n^2) is larger.", "result": "N_r is larger"}
    ], answer: "N_r = 2^(n^2), N_f = n^n, and N_r is larger for every n > 0", check: "For n = 1, 2, 3, 4: N_r = 2, 16, 512, 65536; N_f = 1, 4, 27, 256." },
    { type: "example", id: "dm-r24", level: "gate", title: "GATE CSE 2004, Q24 · reflexive transitive closure", given: "S = {(x, y) | y = x + 1 and x, y in {0, 1, 2}}. The reflexive transitive closure of S is A) y > x  B) y >= x  C) y < x  D) y <= x (all with x, y in {0,1,2})", find: "The closure.", steps: [
      {"say": "S = {(0,1), (1,2)}.", "result": "S"},
      {"say": "Transitive: 0 to 1 to 2 gives (0,2).", "result": "add (0,2)"},
      {"say": "Reflexive: add (0,0), (1,1), (2,2).", "result": "add the diagonal"},
      {"say": "Now every pair with y >= x is present.", "result": "y >= x"}
    ], answer: "B", check: "A script built the closure and compared it with y >= x." },
    { type: "example", id: "dm-r25", level: "gate", title: "GATE CSE 2005, Q42 · two equivalence relations", given: "R and S are equivalence relations on a non-empty A. A) R union S and R intersection S are both equivalence relations  B) R union S is  C) R intersection S is  D) neither is", find: "True statement.", steps: [
      {"say": "The union can fail transitivity (question 1). The intersection is always an equivalence relation.", "result": "only the intersection"}
    ], answer: "C" },
    { type: "example", id: "dm-r26", level: "gate", title: "GATE CSE 2005, Q7 · cost of a transitive closure", given: "The time complexity of computing the transitive closure of a binary relation on n elements is known to be A) O(n)  B) O(n log n)  C) O(n^(3/2))  D) O(n^3)", find: "The known bound.", steps: [
      {"say": "Warshall's algorithm has three nested loops over n elements: n x n x n steps.", "result": "O(n^3)"},
      {"say": "None of the faster options is known for a general relation, so D is the intended answer.", "result": "D"}
    ], answer: "D", check: "The Volume key is D." },
    { type: "example", id: "dm-r27", level: "gate", title: "GATE CSE 2006, Q4 · (x,y) R (u,v) iff x < u and y > v", given: "A relation on pairs of integers: (x,y) R (u,v) if x < u and y > v. Then R is A) neither a partial order nor an equivalence relation  B) a partial order but not a total order  C) a total order  D) an equivalence relation", find: "What R is.", steps: [
      {"say": "Reflexive would need x < x. False. So R is not reflexive.", "result": "not reflexive"},
      {"say": "A partial order and an equivalence relation both need reflexivity. So it is neither.", "result": "A"}
    ], answer: "A" },
    { type: "example", id: "dm-r28", level: "gate", title: "GATE CSE 2007, Q2 · largest and smallest equivalence relation", given: "S has n elements. The number of ordered pairs in the largest and the smallest equivalence relations on S are A) n and n  B) n^2 and n  C) n^2 and 0  D) n and 1", find: "The two numbers.", steps: [
      {"say": "Largest: all pairs, n^2.", "result": "n^2"},
      {"say": "Smallest: every equivalence relation is reflexive, so it has all n pairs (a,a). The identity relation has just these: n.", "result": "n"}
    ], answer: "B" },
    { type: "example", id: "dm-r29", level: "gate", title: "GATE CSE 2009, Q4 · symmetric or anti-symmetric", given: "R = {(x,x), (x,z), (z,x), (z,y)} on {x, y, z}. A) symmetric but not anti-symmetric  B) not symmetric but anti-symmetric  C) both  D) neither", find: "True statement.", steps: [
      {"say": "(z,y) is in R but (y,z) is not: not symmetric.", "result": "not symmetric"},
      {"say": "(x,z) and (z,x) are both in R with x not equal to z: not anti-symmetric.", "result": "not anti-symmetric"}
    ], answer: "D" },
    { type: "example", id: "dm-r30", level: "gate", title: "GATE CSE 2010, Q3 · reflexive relations on 5 elements", given: "The number of reflexive relations on a set of 5 elements is A) 2^10  B) 2^15  C) 2^20  D) 2^25", find: "The count.", steps: [
      {"say": "There are 25 pairs. The 5 pairs (a,a) must be in. The other 25 - 5 = 20 pairs are free: 2 choices each.", "result": "2^20"}
    ], answer: "C", check: "For 3 elements the formula gives 2^6 = 64, which a script confirmed." },
    { type: "example", id: "dm-r31", level: "gate", title: "GATE CSE 2015 Set 2, Q16 · common divisor other than 1", given: "a R b iff a and b are distinct and have a common divisor other than 1, on the positive integers.", find: "True statement.", steps: [
      {"say": "Not reflexive: a is not distinct from itself.", "result": "not reflexive"},
      {"say": "Symmetric: the condition is the same both ways.", "result": "symmetric"},
      {"say": "Not transitive: 2 R 6 and 6 R 3, but 2 and 3 have no common divisor above 1.", "result": "not transitive"}
    ], answer: "D (symmetric but not reflexive and not transitive)" },
    { type: "example", id: "dm-r32", level: "gate", title: "GATE CSE 2015 Set 3, Q41 · p - s = q - r", given: "On pairs of positive integers: ((p,q), (r,s)) is in R iff p - s = q - r.", find: "True statement.", steps: [
      {"say": "Reflexive would need p - q = q - p for every pair, which holds only when p = q. Not reflexive.", "result": "not reflexive"},
      {"say": "Symmetric: p - s = q - r says p + r = q + s. Swapping the two pairs gives r + p = s + q: the same. Symmetric.", "result": "symmetric"}
    ], answer: "C (not reflexive but symmetric)" },
    { type: "example", id: "dm-r33", level: "gate", title: "GATE CSE 2016 Set 2, Q26 · a or b", given: "(a,b) R (c,d) iff a <= c or b <= d, on N x N. P: R is reflexive. Q: R is transitive.", find: "True statement.", steps: [
      {"say": "Reflexive: a <= a, so P is true.", "result": "P true"},
      {"say": "Transitive fails: (1,5) R (2,1) because 1 <= 2. (2,1) R (0,3) because 1 <= 3. But (1,5) R (0,3) needs 1 <= 0 or 5 <= 3: both false.", "result": "Q false"}
    ], answer: "B (P true, Q false)" },
    { type: "example", id: "dm-r34", level: "gate", title: "GATE CSE 2020, Q17 · a random relation that is reflexive", given: "A relation is chosen at random from all binary relations on {1, 2, 3}.", find: "The probability it is reflexive (3 decimals).", steps: [
      {"say": "All relations: 2^9 = 512.", "result": "512"},
      {"say": "Reflexive: the 3 diagonal pairs are in, 6 other pairs are free: 2^6 = 64.", "result": "64"},
      {"say": "64 / 512 = 1/8.", "result": "0.125"}
    ], answer: "0.125", check: "A script counted 64 reflexive relations among the 512." },
    { type: "example", id: "dm-r35", level: "gate", title: "GATE CSE 2021 Set 1, Q43 · circular relations", given: "R is circular if aRb and bRc together imply cRa. Which options are correct? A) reflexive and symmetric implies equivalence  B) circular and symmetric implies equivalence  C) reflexive and circular implies equivalence  D) transitive and circular implies equivalence", find: "The correct options.", steps: [
      {"say": "A: reflexive and symmetric need not be transitive: {(1,1),(2,2),(3,3),(1,2),(2,1),(2,3),(3,2)} is a counter-example (no (1,3)). False.", "result": "A false"},
      {"say": "B: the empty relation is circular and symmetric but not reflexive. False.", "result": "B false"},
      {"say": "C: from aRb and bRb (reflexive) circular gives bRa: symmetric. From aRb, bRc circular gives cRa, and symmetry gives aRc: transitive. With reflexive, it is an equivalence. True.", "result": "C true"},
      {"say": "D: the empty relation is transitive and circular but not reflexive. False.", "result": "D false"}
    ], answer: "C only", check: "A script tried all 512 relations on 3 elements for each option; only C had no counter-example." },
    { type: "example", id: "dm-r36", level: "gate", title: "GATE IT 2004, Q4 · composition of two relations", given: "R1 from A = {1,3,5,7} to B = {2,4,6,8}: x R1 y iff x + y is divisible by 3. R2 from B to C = {1,2,3,4}: x R2 y iff x + y is even but not divisible by 3.", find: "The composite R1R2 from A to C.", steps: [
      {"say": "R1: 1 pairs with 2 and 8; 3 with 6; 5 with 4; 7 with 2 and 8.", "result": "R1 = {(1,2),(1,8),(3,6),(5,4),(7,2),(7,8)}"},
      {"say": "R2: 2 with 2; 4 with 4; 6 with 2 and 4; 8 with 2. (For example 4 + 2 = 6 is even but divisible by 3, so it is left out.)", "result": "R2 = {(2,2),(4,4),(6,2),(6,4),(8,2)}"},
      {"say": "Join: (1,2) then (2,2): (1,2). (1,8) then (8,2): (1,2). (3,6) then (6,2) and (6,4): (3,2), (3,4). (5,4) then (4,4): (5,4). (7,2) and (7,8): (7,2).", "result": "{(1,2), (3,2), (3,4), (5,4), (7,2)}"}
    ], answer: "C", check: "A script formed both relations and composed them." },
    { type: "figure", id: "rx-f1", caption: "Warshall's algorithm on the relation {(1,2), (2,3), (3,4), (5,4)}. Each frame allows one more element as a stop; shaded cells are the pairs that frame adds.", alt: "Six frames of a five by five matrix of ones and zeros, new ones shaded.", fig: {"kind": "frames", "title": "Warshall: transitive closure one stop at a time", "frames": [{"caption": "The matrix of the relation: a 1 in row i, column j means (i, j) is in R. Warshall's algorithm lets one element at a time be a stop on the way: for k = 1 to 5, if i reaches k and k reaches j, then i reaches j.", "fig": {"kind": "array", "title": "Start: R itself", "data": [["0", "1", "0", "0", "0"], ["0", "0", "1", "0", "0"], ["0", "0", "0", "1", "0"], ["0", "0", "0", "0", "0"], ["0", "0", "0", "1", "0"]], "rowLabels": ["1", "2", "3", "4", "5"], "colLabels": ["1", "2", "3", "4", "5"], "tones": {"0,1": "ok", "1,2": "ok", "2,3": "ok", "4,3": "ok"}}}, {"caption": "k = 1: nothing new.", "fig": {"kind": "array", "title": "After stop k = 1", "data": [["0", "1", "0", "0", "0"], ["0", "0", "1", "0", "0"], ["0", "0", "0", "1", "0"], ["0", "0", "0", "0", "0"], ["0", "0", "0", "1", "0"]], "rowLabels": ["1", "2", "3", "4", "5"], "colLabels": ["1", "2", "3", "4", "5"], "tones": {"0,1": "ok", "1,2": "ok", "2,3": "ok", "4,3": "ok"}}}, {"caption": "k = 2: new pairs (1,3) (shaded).", "fig": {"kind": "array", "title": "After stop k = 2", "data": [["0", "1", "1", "0", "0"], ["0", "0", "1", "0", "0"], ["0", "0", "0", "1", "0"], ["0", "0", "0", "0", "0"], ["0", "0", "0", "1", "0"]], "rowLabels": ["1", "2", "3", "4", "5"], "colLabels": ["1", "2", "3", "4", "5"], "tones": {"0,1": "ok", "0,2": "hl", "1,2": "ok", "2,3": "ok", "4,3": "ok"}}}, {"caption": "k = 3: new pairs (1,4), (2,4) (shaded).", "fig": {"kind": "array", "title": "After stop k = 3", "data": [["0", "1", "1", "1", "0"], ["0", "0", "1", "1", "0"], ["0", "0", "0", "1", "0"], ["0", "0", "0", "0", "0"], ["0", "0", "0", "1", "0"]], "rowLabels": ["1", "2", "3", "4", "5"], "colLabels": ["1", "2", "3", "4", "5"], "tones": {"0,1": "ok", "0,2": "ok", "0,3": "hl", "1,2": "ok", "1,3": "hl", "2,3": "ok", "4,3": "ok"}}}, {"caption": "k = 4: nothing new. Element 4 has no way out, so it adds nothing as a stop.", "fig": {"kind": "array", "title": "After stop k = 4", "data": [["0", "1", "1", "1", "0"], ["0", "0", "1", "1", "0"], ["0", "0", "0", "1", "0"], ["0", "0", "0", "0", "0"], ["0", "0", "0", "1", "0"]], "rowLabels": ["1", "2", "3", "4", "5"], "colLabels": ["1", "2", "3", "4", "5"], "tones": {"0,1": "ok", "0,2": "ok", "0,3": "ok", "1,2": "ok", "1,3": "ok", "2,3": "ok", "4,3": "ok"}}}, {"caption": "k = 5: nothing new. Final closure has 7 pairs: the 4 given and (1,3), (1,4), (2,4).", "fig": {"kind": "array", "title": "After stop k = 5", "data": [["0", "1", "1", "1", "0"], ["0", "0", "1", "1", "0"], ["0", "0", "0", "1", "0"], ["0", "0", "0", "0", "0"], ["0", "0", "0", "1", "0"]], "rowLabels": ["1", "2", "3", "4", "5"], "colLabels": ["1", "2", "3", "4", "5"], "tones": {"0,1": "ok", "0,2": "ok", "0,3": "ok", "1,2": "ok", "1,3": "ok", "2,3": "ok", "4,3": "ok"}}}]} },
    { type: "practice", links: [
      { label: "Real GATE questions on Discrete Mathematics", sub: "Relations", href: "/topics/discrete-mathematics" },
      { label: "Topic 2: functions and counting", sub: "How many relations of each kind", href: "/study/sets-relations" },
      { label: "Partial orders", sub: "Hasse diagrams", href: "/study/posets" },
    ] },
    { type: "links", prereq: ["Sets"], usedIn: ["Partial orders", "Databases: functional dependencies"], cross: ["Algorithms: Warshall"] },
  ],
};

const functions: Topic = {
  id: "cs.dm.sets.func",
  title: "Functions and counting relations",
  blocks: [
    { type: "hook", text: "How many relations on a 3-element set are reflexive? Symmetric? Equivalence relations? Each answer comes from one idea: count the cells of the matrix you are free to choose." },
    { type: "objectives", items: ["Classify functions as one-to-one, onto or bijective, and compose and invert them.", "Count functions of each kind between finite sets.", "Count relations with given properties."] },
    { type: "intuition", paras: ["A function f: A → B gives each element of A exactly one image in B. One-to-one (injective): no two elements share an image. Onto (surjective): every element of B is hit. Bijective: both, and then f has an inverse.", "For a function from an m-set to an n-set, each of the m inputs picks one of n outputs: nᵐ functions. One-to-one needs distinct picks: n(n − 1)…(n − m + 1). Onto needs every output used: inclusion–exclusion, or n! times a Stirling number.", "For relations, look at the n × n matrix. A property fixes some cells and ties others together; the count is 2 (or 3) to the number of free choices."], analogyLimit: "Like seating guests at tables: every guest gets one table (function), no table has two guests (one-to-one), no table is empty (onto)." },
    { type: "definition", name: "Counts", text: "|A| = m, |B| = n; relations on a set of size n:", items: ["Functions A → B: nᵐ. One-to-one: P(n, m) (zero if m > n). Onto: Σ (−1)ᵏ C(n, k)(n − k)ᵐ = n!·S(m, n). Bijections: n! if m = n.", "Relations: 2^(n²). Reflexive: 2^(n² − n). Symmetric: 2^(n(n+1)/2). Reflexive and symmetric: 2^(n(n−1)/2).", "Antisymmetric: 2ⁿ · 3^(n(n−1)/2). Asymmetric: 3^(n(n−1)/2).", "Equivalence relations = partitions = Bell number Bₙ (1, 2, 5, 15, 52, …)."] },
    { type: "deep", sections: [
      { h: "Where the 3 comes from", paras: ["For antisymmetry, each pair of off-diagonal cells (i, j) and (j, i) has three allowed states: neither, only (i, j), or only (j, i). Both is forbidden. There are n(n − 1)/2 such pairs, and the n diagonal cells are free: 2ⁿ · 3^(n(n−1)/2)."] },
      { h: "Composition and inverses", paras: ["(g ∘ f)(x) = g(f(x)). If f and g are one-to-one, so is g ∘ f; likewise for onto. If g ∘ f is one-to-one then f must be; if g ∘ f is onto then g must be. Only bijections have two-sided inverses."] },
      { h: "Pigeonhole meets functions", paras: ["If m > n, no function A → B is one-to-one: some output gets two inputs. If m < n, none is onto. On finite sets of equal size, one-to-one, onto and bijective are the same thing."] },
      { h: "Stirling numbers of the second kind", paras: ["S(m, n) counts ways to split m labelled items into n non-empty unlabelled groups: S(4, 2) = 7, S(4, 3) = 6. Onto functions label the groups with the n outputs: n!·S(m, n). Summing S(n, k) over k gives the Bell number."] },
    ] },
    { type: "walkthrough", steps: ["For functions: decide which kind is asked (any, one-to-one, onto).", "Apply nᵐ, P(n, m), or inclusion–exclusion.", "For relations: count the free cells of the matrix under the property.", "Raise 2 (or 3 for pairs under antisymmetry) to that count."], prompt: { q: "How many functions from a 4-element set to a 3-element set are one-to-one?", a: "None: 4 inputs cannot have distinct images among 3 outputs." } },
    { type: "figure", id: "fn-counts", caption: "Functions from a 4-element set to a 3-element set.", alt: "All 81, one-to-one 0, onto 36.", fig: { kind: "matrix", title: "A (4) → B (3)", cols: ["Count", "Formula"], rows: [{ label: "All", cells: [81, "3⁴"] }, { label: "One-to-one", cells: [0, "m > n"] }, { label: "Onto", cells: [36, "3⁴ − 3·2⁴ + 3·1⁴"], hl: true }] } },
    { type: "example", id: "fx1", level: "gate", title: "Onto functions by inclusion–exclusion", given: "A has 4 elements, B has 3.", find: "The number of onto functions.",
      steps: [
        { say: "All functions: 3⁴ = 81." },
        { say: "Subtract those missing a chosen output: 3 · 2⁴ = 48; add back those missing two: 3 · 1⁴ = 3." },
        { say: "81 − 48 + 3.", result: "36" },
      ],
      answer: "36 onto functions (= 3! · S(4, 3) = 6 · 6).",
      check: "From 3 elements onto 2: 2³ − 2 = 6." },
    { type: "figure", id: "rel-counts", for: "fx2", caption: "Relations on a 3-element set.", alt: "All 512, reflexive 64, symmetric 64, antisymmetric 216, equivalence 5.", fig: { kind: "matrix", title: "n = 3", cols: ["Count"], rows: [{ label: "All", cells: [512] }, { label: "Reflexive", cells: [64] }, { label: "Symmetric", cells: [64] }, { label: "Reflexive and symmetric", cells: [8] }, { label: "Antisymmetric", cells: [216], hl: true }, { label: "Equivalence", cells: [5] }] } },
    { type: "example", id: "fx2", level: "gate", title: "Counting relations", given: "A set of 3 elements.", find: "The number of reflexive, symmetric and antisymmetric relations.",
      steps: [
        { say: "Reflexive: diagonal fixed, 6 free cells.", result: "2⁶ = 64" },
        { say: "Symmetric: diagonal (3) and one cell per mirrored pair (3) free.", result: "2⁶ = 64" },
        { say: "Antisymmetric: diagonal free (2³), each of 3 pairs has 3 states (3³).", result: "8 · 27 = 216" },
      ],
      answer: "64 reflexive, 64 symmetric, 216 antisymmetric.",
      check: "For n = 4: 4096 reflexive, 1024 symmetric, 11,664 antisymmetric." },
    { type: "example", id: "fx3", level: "edge", title: "Equivalence relations as partitions", given: "A set of 4 elements.", find: "How many equivalence relations?",
      steps: [
        { say: "Count partitions by number of blocks: S(4,1) + S(4,2) + S(4,3) + S(4,4) = 1 + 7 + 6 + 1." },
        { say: "Total.", result: "15" },
      ],
      answer: "15 (the Bell number B₄).",
      check: "B₃ = 5: {abc}, {a|bc}, {b|ac}, {c|ab}, {a|b|c}." },
    { type: "lab", lab: "funcs" },
    { type: "faded", title: "Your turn", given: "A has 3 elements, B has 5.",
      steps: [{ say: "All functions and one-to-one functions?", blank: true, answer: "5³ = 125 functions; 5 · 4 · 3 = 60 one-to-one; none onto." }] },
    { type: "trap", wrong: "Onto functions from 4 elements to 3 = C(4, 3) · 3!.", tempting: "Pick three inputs and arrange them.", whyWrong: "The fourth input must also map somewhere, and choices overlap. Use inclusion–exclusion: 36, not 24.", rule: "Onto: Σ (−1)ᵏ C(n, k)(n − k)ᵐ." },
    { type: "trap", wrong: "Antisymmetric relations number 2^(n(n+1)/2).", tempting: "That is the symmetric count.", whyWrong: "Each mirrored pair has 3 allowed states under antisymmetry, not 2.", rule: "2ⁿ · 3^(n(n−1)/2)." },
    { type: "gate", text: "Counting functions and relations is a frequent 1- or 2-mark NAT. Write the matrix, mark which cells are fixed, tied or free, and the count follows." },
    { type: "recall", cards: [{ q: "Functions m → n", a: "nᵐ" }, { q: "Reflexive relations on n", a: "2^(n² − n)" }, { q: "Equivalence relations on 4", a: "15" }] },
    ...(PQ["cs.dm.sets.func"] ?? []),
    { type: "check", questions: [
      { id: "fn1", kind: "NAT", marks: 2, q: "Number of onto functions from a 4-element set to a 3-element set?", answer: "36", solution: "81 − 48 + 3." },
      { id: "fn2", kind: "NAT", marks: 2, q: "Number of antisymmetric relations on a 3-element set?", answer: "216", solution: "2³ · 3³." },
      { id: "fn3", kind: "NAT", marks: 1, q: "Number of relations on a 3-element set that are both reflexive and symmetric?", answer: "8", solution: "2³." },
      { id: "fn4", kind: "NAT", marks: 1, q: "Number of equivalence relations on a 4-element set?", answer: "15", solution: "Bell number B₄." },
      { id: "fn5", kind: "MSQ", marks: 2, q: "If g ∘ f is one-to-one, then", options: ["f is one-to-one", "g is one-to-one", "g ∘ f is onto", "f is onto"], answer: "A", solution: "Only f is forced." },
    ] },
    { type: "practice", links: [
      { label: "Real GATE questions on Discrete Mathematics", sub: "Functions and counting", href: "/topics/discrete-mathematics" },
      { label: "Counting chapter", sub: "Inclusion–exclusion in depth", href: "/study/counting" },
      { label: "Topic 1: relations", sub: "The properties being counted", href: "/study/sets-relations" },
    ] },
    { type: "links", prereq: ["Relations"], usedIn: ["Combinatorics"], cross: ["Algorithms: hashing (functions)"] },
  ],
};

const posets: Topic = {
  id: "cs.dm.poset.hasse",
  title: "Partial orders and Hasse diagrams",
  blocks: [
    { type: "hook", text: "The divisors of 12 under 'divides' form a little hierarchy: 1 at the bottom, 12 at the top, and 2 and 3 side by side, neither dividing the other. A Hasse diagram draws exactly that, with no wasted lines." },
    { type: "objectives", items: ["Draw a Hasse diagram from a partial order.", "Find minimal, maximal, least and greatest elements and bounds.", "Compute the least upper bound and greatest lower bound of two elements."] },
    { type: "intuition", paras: ["A partial order ≤ is reflexive, antisymmetric and transitive. Unlike ≤ on numbers, some pairs may be incomparable.", "A Hasse diagram keeps only cover edges: b covers a if a < b with nothing in between. Reflexive loops and transitive shortcuts are left out, and larger elements are drawn higher.", "The least upper bound (join) of a and b is the smallest element above both; the greatest lower bound (meet) is the largest below both. For divisibility they are the lcm and the gcd."], analogyLimit: "Like an organisation chart; but an element may have several elements directly above it." },
    { type: "definition", name: "Elements of a poset", text: "In a poset (P, ≤):", items: ["Maximal: nothing is strictly above it. Greatest (top): above everything. Minimal and least (bottom) dually.", "A poset can have several maximal elements but at most one greatest.", "Upper bound of S: above every element of S. Join a ∨ b: the least upper bound, if it exists. Meet a ∧ b: the greatest lower bound.", "Chain: every pair comparable. Antichain: no pair comparable."] },
    { type: "deep", sections: [
      { h: "Topological sorting", paras: ["Every finite poset can be extended to a total order: repeatedly remove a minimal element. That ordering is a topological sort, the same idea used to schedule tasks with dependencies."] },
      { h: "Dilworth's theorem", paras: ["In a finite poset, the size of the largest antichain equals the fewest chains needed to cover the poset. In D₁₂, {4, 6} is a largest antichain? No: {2, 3} and {4, 6} both have size 2, and D₁₂ splits into 2 chains: 1-2-4-12 and 3-6."] },
      { h: "Counting cover edges", paras: ["For Dₙ, a cover goes from d to d·p for a prime p with d·p dividing n. So D₁₂ = D(2² · 3) has 7 covers and D₃₀ = D(2 · 3 · 5) has 12 (it is a cube)."] },
      { h: "Products of posets", paras: ["The divisor lattice Dₙ is a product of chains, one per prime power: D₁₂ is a 3-chain times a 2-chain. Products of chains always form distributive lattices."] },
    ] },
    { type: "walkthrough", steps: ["List the elements and the order relation.", "Keep only covers (remove loops and implied edges).", "Place each element above everything it covers.", "Read bounds: go up from both elements to the first common one (join), down to the first common one (meet)."], prompt: { q: "Can a poset have two maximal elements but no greatest one?", a: "Yes, for example {2, 3} under divisibility." } },
    { type: "figure", id: "d12", caption: "Hasse diagram of D₁₂ under divisibility.", alt: "1 at the bottom; 2 and 3 above; 4 and 6 above; 12 at the top.", fig: { kind: "net", w: 220, h: 220, nodes: [{ id: "1", label: "1", x: 110, y: 195 }, { id: "2", label: "2", x: 60, y: 140 }, { id: "3", label: "3", x: 170, y: 140 }, { id: "4", label: "4", x: 30, y: 85, hl: true }, { id: "6", label: "6", x: 130, y: 85, hl: true }, { id: "12", label: "12", x: 80, y: 25 }], edges: [{ a: "1", b: "2" }, { a: "1", b: "3" }, { a: "2", b: "4" }, { a: "2", b: "6" }, { a: "3", b: "6" }, { a: "4", b: "12" }, { a: "6", b: "12" }], note: "7 cover edges." } },
    { type: "example", id: "px1", level: "gate", title: "Join and meet in D₁₂", given: "D₁₂ = {1, 2, 3, 4, 6, 12} under divisibility.", find: "4 ∨ 6 and 4 ∧ 6.",
      steps: [
        { say: "Upper bounds of 4 and 6: only 12.", result: "4 ∨ 6 = 12 (lcm)" },
        { say: "Lower bounds: 1 and 2; the largest is 2.", result: "4 ∧ 6 = 2 (gcd)" },
      ],
      answer: "Join 12, meet 2.",
      check: "lcm(4, 6) = 12 and gcd(4, 6) = 2." },
    { type: "figure", id: "twotops", for: "px2", caption: "A poset with two maximal elements and no top.", alt: "0 below a and b; c and d each above both a and b.", fig: { kind: "net", w: 200, h: 200, nodes: [{ id: "0", label: "0", x: 100, y: 175 }, { id: "a", label: "a", x: 50, y: 100 }, { id: "b", label: "b", x: 150, y: 100 }, { id: "c", label: "c", x: 50, y: 25, hl: true }, { id: "d", label: "d", x: 150, y: 25, hl: true }], edges: [{ a: "0", b: "a" }, { a: "0", b: "b" }, { a: "a", b: "c" }, { a: "b", b: "c" }, { a: "a", b: "d" }, { a: "b", b: "d" }] } },
    { type: "example", id: "px2", level: "gate", title: "No least upper bound", given: "The poset in the figure.", find: "Maximal elements, a greatest element, and a ∨ b.",
      steps: [
        { say: "Nothing is above c or d: both are maximal; there is no greatest element." },
        { say: "Upper bounds of a and b: c and d, which are incomparable.", result: "a ∨ b does not exist" },
      ],
      answer: "Maximal c and d, no greatest element, and a ∨ b does not exist, so this poset is not a lattice.",
      check: "It does have a least element, 0." },
    { type: "example", id: "px3", level: "edge", title: "Antichains and chains", given: "D₃₀ = divisors of 30.", find: "A largest antichain and the number of cover edges.",
      steps: [
        { say: "Middle level: {6, 10, 15} or {2, 3, 5}, size 3." },
        { say: "D₃₀ is a cube (three primes): 8 vertices, 12 edges.", result: "12 covers" },
      ],
      answer: "Largest antichain size 3; 12 cover edges.",
      check: "By Dilworth, D₃₀ splits into 3 chains." },
    { type: "lab", lab: "hasse" },
    { type: "faded", title: "Your turn", given: "D₁₈ = {1, 2, 3, 6, 9, 18}.",
      steps: [{ say: "6 ∨ 9 and 6 ∧ 9?", blank: true, answer: "lcm 18, gcd 3." }] },
    { type: "trap", wrong: "A maximal element is the greatest element.", tempting: "Both are 'at the top'.", whyWrong: "Maximal means nothing is above it; greatest means it is above everything. Several maximal elements can coexist.", rule: "Greatest ⇒ unique maximal; not conversely in general." },
    { type: "trap", wrong: "Draw every pair a ≤ b as an edge in the Hasse diagram.", tempting: "All relations seem important.", whyWrong: "Edges implied by transitivity and loops are omitted; only covers are drawn.", rule: "Hasse diagram = cover edges only." },
    { type: "gate", text: "GATE asks join, meet, upper and lower bounds in a given Hasse diagram, the number of edges in a divisor lattice's diagram, and whether a poset is a lattice." },
    { type: "recall", cards: [{ q: "Join in Dₙ", a: "lcm" }, { q: "Meet in Dₙ", a: "gcd" }, { q: "Covers in D₃₀", a: "12 (a cube)" }] },
    ...(PQ["cs.dm.poset.hasse"] ?? []),
    { type: "check", questions: [
      { id: "ps1", kind: "NAT", marks: 1, q: "In D₁₂, 4 ∨ 6 = ?", answer: "12", solution: "lcm." },
      { id: "ps2", kind: "NAT", marks: 2, q: "How many edges are in the Hasse diagram of D₁₂?", answer: "7", solution: "Covers by a prime factor." },
      { id: "ps3", kind: "NAT", marks: 2, q: "Size of the largest antichain in D₃₀?", answer: "3", solution: "{2, 3, 5}." },
      { id: "ps4", kind: "MSQ", marks: 2, q: "In the two-top poset (0 < a, b < c, d), which are true?", options: ["c and d are maximal", "There is a greatest element", "a ∨ b exists", "0 is the least element"], answer: "A, D", solution: "No top; no lub for a and b." },
      { id: "ps5", kind: "MCQ", marks: 1, q: "A Hasse diagram omits", options: ["Cover edges", "Edges implied by transitivity and loops", "Minimal elements", "The top element"], answer: "B", solution: "Only covers are drawn." },
    ] },
    { type: "practice", links: [
      { label: "Real GATE questions on Discrete Mathematics", sub: "Posets and lattices", href: "/topics/discrete-mathematics" },
      { label: "Topic 2: lattices", sub: "Distributive and complemented", href: "/study/posets" },
      { label: "Relations", sub: "The partial-order properties", href: "/study/sets-relations" },
    ] },
    { type: "links", prereq: ["Relations"], usedIn: ["Lattices", "Topological sort"], cross: ["Algorithms: topological sort"] },
  ],
};

const lattices: Topic = {
  id: "cs.dm.poset.lattice",
  title: "Lattices: distributive, complemented, Boolean",
  blocks: [
    { type: "hook", text: "Five elements can form a lattice in which one element has two different complements. That single fact, the M₃ and N₅ shapes, decides most GATE questions on lattices." },
    { type: "objectives", items: ["Decide whether a poset is a lattice.", "Find complements and test distributivity.", "Recognise Boolean lattices and the divisor lattices that are Boolean."] },
    { type: "intuition", paras: ["A lattice is a poset in which every pair has both a join and a meet. A bounded lattice also has a top 1 and a bottom 0.", "A complement of a is an element b with a ∨ b = 1 and a ∧ b = 0. In a distributive lattice each element has at most one complement.", "A lattice is distributive exactly when it contains no copy of M₃ (the diamond with three middle elements) or N₅ (the pentagon). A Boolean lattice is distributive and complemented: it looks like the subsets of a set."], analogyLimit: "Like set union and intersection; but in M₃ and N₅ the distributive law fails, which never happens for sets." },
    { type: "definition", name: "Lattice types", text: "For a lattice L:", items: ["Distributive: a ∧ (b ∨ c) = (a ∧ b) ∨ (a ∧ c) for all a, b, c.", "Complemented: bounded, and every element has at least one complement.", "Boolean algebra: distributive and complemented; isomorphic to the subsets of a set (2ⁿ elements).", "Dₙ is always distributive; it is Boolean exactly when n is square-free (no repeated prime)."] },
    { type: "deep", sections: [
      { h: "Why distributive means unique complements", paras: ["If b and c are both complements of a in a distributive lattice, then b = b ∧ 1 = b ∧ (a ∨ c) = (b ∧ a) ∨ (b ∧ c) = 0 ∨ (b ∧ c) = b ∧ c, and likewise c = b ∧ c. So b = c."] },
      { h: "Spotting M₃ and N₅", paras: ["M₃: 0, three pairwise incomparable middle elements, 1. Each middle element has two complements. N₅: 0 < a < b < 1 with c beside the chain; c is a complement of both a and b. Either one inside a lattice (as a sublattice) destroys distributivity."] },
      { h: "Divisor lattices", paras: ["In Dₙ, the complement of d (if any) is n/d, provided gcd(d, n/d) = 1. That fails when a prime appears squared: in D₁₂, 2 and 6 have no complement. In D₃₀ every element has one: 2 ↔ 15, 3 ↔ 10, 5 ↔ 6."] },
      { h: "Chains", paras: ["Every chain is a distributive lattice. A chain with more than two elements is not complemented: a middle element a has a ∨ b = 1 only if b = 1, and then a ∧ b = a ≠ 0."] },
    ] },
    { type: "walkthrough", steps: ["Check every pair has a join and a meet (otherwise not a lattice).", "For each element, look for b with join 1 and meet 0.", "Look for M₃ or N₅ inside; if found, not distributive.", "Distributive + complemented = Boolean."], prompt: { q: "Is a 4-element chain a Boolean algebra?", a: "No. It is distributive, but its middle elements have no complements." } },
    { type: "figure", id: "m3", caption: "M₃: three incomparable middle elements.", alt: "0 at bottom, a, b, c in the middle, 1 at top.", fig: { kind: "net", w: 220, h: 200, nodes: [{ id: "0", label: "0", x: 110, y: 175 }, { id: "a", label: "a", x: 40, y: 100, hl: true }, { id: "b", label: "b", x: 110, y: 100 }, { id: "c", label: "c", x: 180, y: 100 }, { id: "1", label: "1", x: 110, y: 25 }], edges: [{ a: "0", b: "a" }, { a: "0", b: "b" }, { a: "0", b: "c" }, { a: "a", b: "1" }, { a: "b", b: "1" }, { a: "c", b: "1" }], note: "a has two complements, b and c." } },
    { type: "example", id: "lx1", level: "gate", title: "M₃ is not distributive", given: "M₃ with middle elements a, b, c.", find: "Check a ∧ (b ∨ c) against (a ∧ b) ∨ (a ∧ c).",
      steps: [
        { say: "b ∨ c = 1, so a ∧ 1 = a." },
        { say: "a ∧ b = 0 and a ∧ c = 0, so the right side is 0.", result: "a ≠ 0" },
      ],
      answer: "Distributivity fails. Also a has two complements (b and c).",
      check: "M₃ is complemented but not distributive, so not Boolean." },
    { type: "figure", id: "d30", for: "lx2", caption: "D₃₀ is a cube: the Boolean algebra on {2, 3, 5}.", alt: "Eight divisors arranged as a cube.", fig: { kind: "net", w: 240, h: 230, nodes: [{ id: "1", label: "1", x: 120, y: 205 }, { id: "2", label: "2", x: 50, y: 145 }, { id: "3", label: "3", x: 120, y: 145 }, { id: "5", label: "5", x: 190, y: 145 }, { id: "6", label: "6", x: 50, y: 85 }, { id: "10", label: "10", x: 120, y: 85 }, { id: "15", label: "15", x: 190, y: 85, hl: true }, { id: "30", label: "30", x: 120, y: 25 }], edges: [{ a: "1", b: "2" }, { a: "1", b: "3" }, { a: "1", b: "5" }, { a: "2", b: "6" }, { a: "2", b: "10" }, { a: "3", b: "6" }, { a: "3", b: "15" }, { a: "5", b: "10" }, { a: "5", b: "15" }, { a: "6", b: "30" }, { a: "10", b: "30" }, { a: "15", b: "30" }] } },
    { type: "example", id: "lx2", level: "gate", title: "Which divisor lattices are Boolean?", given: "D₁₂ and D₃₀.", find: "Are they complemented?",
      steps: [
        { say: "D₁₂: complement of 2 would be 6, but gcd(2, 6) = 2 ≠ 1. No complement.", result: "not complemented" },
        { say: "D₃₀: 2 ↔ 15, 3 ↔ 10, 5 ↔ 6, 1 ↔ 30.", result: "complemented, Boolean" },
      ],
      answer: "D₁₂ is distributive but not complemented; D₃₀ is Boolean (30 = 2·3·5 is square-free).",
      check: "Boolean lattices have 2ᵏ elements: D₃₀ has 8." },
    { type: "example", id: "lx3", level: "edge", title: "The pentagon N₅", given: "0 < a < b < 1 and c incomparable with a and b.", find: "Complements of a and of c.",
      steps: [
        { say: "a ∨ c = 1 and a ∧ c = 0, so c is a complement of a. Similarly c complements b." },
        { say: "So c has two complements (a and b).", result: "not distributive" },
      ],
      answer: "a's complement is c; c has complements a and b. N₅ is complemented but not distributive.",
      check: "Check a ∨ (c ∧ b) = a ∨ 0 = a, while (a ∨ c) ∧ (a ∨ b) = 1 ∧ b = b." },
    { type: "lab", lab: "lattice" },
    { type: "faded", title: "Your turn", given: "D₃₆ = divisors of 36 = 2² · 3².",
      steps: [{ say: "Boolean?", blank: true, answer: "No: 36 has squared primes, so 2 (and 6, 3, …) have no complement. It is distributive but not complemented." }] },
    { type: "trap", wrong: "Every complemented lattice is distributive.", tempting: "Boolean algebras are both.", whyWrong: "M₃ and N₅ are complemented but not distributive.", rule: "Boolean = distributive and complemented, both needed." },
    { type: "trap", wrong: "Every element in a lattice has exactly one complement.", tempting: "Sets have unique complements.", whyWrong: "In a chain middle elements have none; in M₃ some have two.", rule: "Uniqueness holds in distributive lattices only." },
    { type: "gate", text: "GATE asks whether a lattice is distributive or complemented, how many complements an element has, and for which n Dₙ is Boolean. Look for M₃ and N₅ shapes first." },
    { type: "recall", cards: [{ q: "Non-distributive shapes", a: "M₃ and N₅" }, { q: "Dₙ Boolean when", a: "n square-free" }, { q: "Boolean algebra", a: "Distributive + complemented" }] },
    ...(PQ["cs.dm.poset.lattice"] ?? []),
    { type: "check", questions: [
      { id: "lt1", kind: "MSQ", marks: 2, q: "Which are true of M₃?", options: ["It is a lattice", "It is distributive", "It is complemented", "Each middle element has two complements"], answer: "A, C, D", solution: "Not distributive." },
      { id: "lt2", kind: "MCQ", marks: 2, q: "Which divisor lattice is a Boolean algebra?", options: ["D₁₂", "D₁₈", "D₃₀", "D₃₆"], answer: "C", solution: "30 is square-free." },
      { id: "lt3", kind: "NAT", marks: 1, q: "Number of elements in the Boolean lattice D₂₁₀ (210 = 2·3·5·7)?", answer: "16", solution: "2⁴." },
      { id: "lt4", kind: "NAT", marks: 1, q: "In a 4-element chain, how many elements have a complement?", answer: "2", solution: "Only 0 and 1." },
      { id: "lt5", kind: "MCQ", marks: 2, q: "In D₃₀ the complement of 6 is", options: ["5", "10", "15", "30"], answer: "A", solution: "30/6 = 5, gcd(6, 5) = 1." },
    ] },
    { type: "practice", links: [
      { label: "Real GATE questions on Discrete Mathematics", sub: "Lattices", href: "/topics/discrete-mathematics" },
      { label: "Topic 1: Hasse diagrams", sub: "Joins and meets", href: "/study/posets" },
      { label: "Digital Logic", sub: "Boolean algebra in circuits", href: "/topics/digital-logic" },
    ] },
    { type: "links", prereq: ["Partial orders"], usedIn: ["Boolean algebra"], cross: ["Digital Logic"] },
  ],
};

const groups: Topic = {
  id: "cs.dm.groups.struct",
  title: "Semigroups, monoids and groups",
  blocks: [
    { type: "hook", text: "Addition mod 6 lets you always undo a step; multiplication mod 6 does not (nothing times 2 gives 1). That difference, whether inverses exist, is the line between a monoid and a group." },
    { type: "objectives", items: ["Check closure, associativity, identity and inverses from a Cayley table.", "Classify a structure as a semigroup, monoid, group or abelian group.", "Know the standard examples and non-examples GATE uses."] },
    { type: "intuition", paras: ["An algebraic structure is a set with an operation. Each axiom you add narrows the class: closure gives a magma, associativity a semigroup, an identity a monoid, inverses a group, commutativity an abelian group.", "In a Cayley table, closure means every entry is in the set; the identity's row and column copy the headers; an element has an inverse if the identity appears in its row.", "In a finite group every row and every column is a permutation of the elements (a Latin square), because ax = b has exactly one solution x = a⁻¹b."], analogyLimit: "Like checking a lock: each axiom is one tumbler, and only with all of them does the structure 'open' into a group." },
    { type: "definition", name: "Structures", text: "For a set S with operation ∗:", items: ["Semigroup: closed and associative. Monoid: semigroup with identity e (e ∗ a = a ∗ e = a).", "Group: monoid where every a has an inverse a⁻¹ (a ∗ a⁻¹ = e). Abelian: also commutative.", "The identity and each inverse are unique. (ab)⁻¹ = b⁻¹a⁻¹.", "Zₙ under + mod n is an abelian group; {1, …, n−1} under × mod n is a group exactly when n is prime; U(n) = {k : gcd(k, n) = 1} is always a group under × mod n."] },
    { type: "deep", sections: [
      { h: "Standard examples", points: ["(ℤ, +), (ℚ, +), (ℝ \\ {0}, ×): abelian groups.", "(ℕ, +) with 0: a monoid, not a group (no negatives).", "(ℤ, −): not associative, so not even a semigroup.", "Invertible n × n matrices under multiplication: a non-abelian group.", "Strings under concatenation: a monoid (identity = empty string), not commutative."], paras: [] },
      { h: "Cancellation", paras: ["In a group, ab = ac implies b = c (multiply by a⁻¹ on the left). Monoids need not cancel: in Z₆ under ×, 2·3 = 2·0 but 3 ≠ 0. A finite semigroup with both cancellation laws is a group."] },
      { h: "Counting binary operations", paras: ["On a set of n elements there are n^(n²) binary operations (each table cell is free), n^(n(n+1)/2) commutative ones. GATE occasionally asks these."] },
      { h: "Groups of small order", paras: ["Every group of prime order is cyclic. Up to isomorphism there is one group each of orders 1, 2, 3, 5, 7; two of order 4 (Z₄ and the Klein group); two of order 6 (Z₆ and S₃, the smallest non-abelian group)."] },
    ] },
    { type: "walkthrough", steps: ["Closure: is every table entry in the set?", "Associativity: usually inherited (mod arithmetic, matrices); check if the operation is unusual.", "Identity: find e whose row and column repeat the headers.", "Inverses: does e appear in every row? Then check commutativity (symmetric table)."], prompt: { q: "Is {1, 2, 3, 4, 5} under × mod 6 a group?", a: "No, it is not even closed: 2 × 3 = 0 mod 6." } },
    { type: "figure", id: "z5", caption: "{1, 2, 3, 4} under × mod 5.", alt: "Every row is a permutation; 1 appears in every row.", fig: { kind: "matrix", title: "× mod 5", cols: ["1", "2", "3", "4"], rows: [{ label: "1", cells: [1, 2, 3, 4] }, { label: "2", cells: [2, 4, 1, 3] }, { label: "3", cells: [3, 1, 4, 2] }, { label: "4", cells: [4, 3, 2, 1], hl: true }] } },
    { type: "example", id: "gx1", level: "gate", title: "A group from multiplication", given: "S = {1, 2, 3, 4} under × mod 5.", find: "Classify it.",
      steps: [
        { say: "All products stay in S (5 is prime, so no zero divisors): closed." },
        { say: "Identity 1. Inverses: 2 ↔ 3, 4 ↔ 4, 1 ↔ 1." },
        { say: "Multiplication commutes.", result: "abelian group" },
      ],
      answer: "An abelian group of order 4 (in fact cyclic, generated by 2).",
      check: "The same set mod 6 fails closure: 2 × 3 = 0." },
    { type: "figure", id: "z6x", for: "gx2", caption: "Z₆ under × mod 6: 0, 2, 3, 4 have no inverse.", alt: "1 appears only in the rows of 1 and 5.", fig: { kind: "matrix", title: "Which elements have inverses", cols: ["inverse"], rows: [{ label: "0", cells: ["none"] }, { label: "1", cells: [1] }, { label: "2", cells: ["none"] }, { label: "3", cells: ["none"] }, { label: "4", cells: ["none"] }, { label: "5", cells: [5], hl: true }] } },
    { type: "example", id: "gx2", level: "gate", title: "A monoid that is not a group", given: "Z₆ = {0, …, 5} under × mod 6.", find: "Classify it.",
      steps: [
        { say: "Closed and associative; identity 1." },
        { say: "0 has no inverse (0·x = 0); nor do 2, 3, 4.", result: "monoid, not a group" },
      ],
      answer: "A commutative monoid. Its units U(6) = {1, 5} form a group.",
      check: "Z₆ under + is an abelian group with identity 0." },
    { type: "example", id: "gx3", level: "edge", title: "Units mod 8", given: "U(8) = {1, 3, 5, 7} under × mod 8.", find: "Is it a group, and is it cyclic?",
      steps: [
        { say: "Each element squares to 1: 3² = 9 ≡ 1, 5² = 25 ≡ 1, 7² = 49 ≡ 1." },
        { say: "So every element is its own inverse; closed, identity 1: a group. No element has order 4.", result: "not cyclic" },
      ],
      answer: "A group (the Klein four-group), not cyclic.",
      check: "U(10) = {1, 3, 7, 9} is cyclic: 3 has order 4." },
    { type: "lab", lab: "algebra" },
    { type: "faded", title: "Your turn", given: "Strings over {a, b} under concatenation.",
      steps: [{ say: "Which structure?", blank: true, answer: "Closed and associative with identity ε: a monoid. No inverses (cannot 'un-append'), not commutative." }] },
    { type: "trap", wrong: "{1, …, n − 1} under × mod n is always a group.", tempting: "It works for 5 and 7.", whyWrong: "For composite n it is not closed: 2 × 3 = 0 mod 6.", rule: "Group only when n is prime; U(n) is always a group." },
    { type: "trap", wrong: "(ab)⁻¹ = a⁻¹b⁻¹.", tempting: "Like distributing a power.", whyWrong: "Undo the last step first: (ab)⁻¹ = b⁻¹a⁻¹. The two agree only in abelian groups.", rule: "Socks and shoes: reverse the order." },
    { type: "gate", text: "GATE asks which structure a given set and operation form (often with mod arithmetic or unusual operations like a ∗ b = a + b − ab), identity and inverse values, and counts of binary operations." },
    { type: "recall", cards: [{ q: "Monoid", a: "Semigroup + identity" }, { q: "(ab)⁻¹", a: "b⁻¹a⁻¹" }, { q: "{1..n−1}, × mod n is a group when", a: "n is prime" }] },
    ...(PQ["cs.dm.groups.struct"] ?? []),
    { type: "check", questions: [
      { id: "gp1", kind: "MCQ", marks: 1, q: "Z₆ under × mod 6 is", options: ["A group", "A monoid but not a group", "Not closed", "Not associative"], answer: "B", solution: "Identity 1, but 0, 2, 3, 4 lack inverses." },
      { id: "gp2", kind: "MSQ", marks: 2, q: "Which are groups?", options: ["{1, 2, 3, 4} under × mod 5", "{1, 2, 3, 4, 5} under × mod 6", "Z₆ under + mod 6", "U(8) under × mod 8"], answer: "A, C, D", solution: "B is not closed." },
      { id: "gp3", kind: "NAT", marks: 1, q: "In {1, 2, 3, 4} under × mod 5, the inverse of 3 is?", answer: "2", solution: "3 × 2 = 6 ≡ 1." },
      { id: "gp4", kind: "NAT", marks: 2, q: "How many binary operations are there on a 2-element set?", answer: "16", solution: "2^(2²)." },
      { id: "gp5", kind: "MCQ", marks: 2, q: "On ℤ, a ∗ b = a + b − 1. The identity is", options: ["0", "1", "−1", "none"], answer: "B", solution: "a + 1 − 1 = a." },
    ] },
    { type: "practice", links: [
      { label: "Real GATE questions on Discrete Mathematics", sub: "Groups", href: "/topics/discrete-mathematics" },
      { label: "Topic 2: cyclic groups", sub: "Order, generators, Lagrange", href: "/study/groups" },
      { label: "Lattices", sub: "Another algebraic structure", href: "/study/posets" },
    ] },
    { type: "links", prereq: ["Functions", "Modular arithmetic"], usedIn: ["Cryptography", "Coding theory"], cross: ["CN: error-correcting codes"] },
  ],
};

const cyclic: Topic = {
  id: "cs.dm.groups.cyclic",
  title: "Subgroups, order and cyclic groups",
  blocks: [
    { type: "hook", text: "In a group of 12 elements, can there be a subgroup of 5? Lagrange says no, before you check a single element: a subgroup's size must divide the group's size." },
    { type: "objectives", items: ["Compute the order of an element and the subgroup it generates.", "Apply Lagrange's theorem.", "Count generators and subgroups of cyclic groups."] },
    { type: "intuition", paras: ["The order of an element a is the smallest k ≥ 1 with aᵏ = e (in additive notation, k·a = 0). Repeating a eventually cycles, and the elements visited form the subgroup ⟨a⟩ of size equal to that order.", "A group is cyclic if some element generates all of it. Zₙ under addition is cyclic, generated by 1, and by any k with gcd(k, n) = 1.", "Lagrange's theorem: in a finite group, the order of every subgroup divides the order of the group. So element orders divide |G| too."], analogyLimit: "Like stepping around a clock face by k hours at a time; you return to 12 after n/gcd(k, n) steps." },
    { type: "definition", name: "Cyclic groups", text: "For the cyclic group Zₙ:", items: ["Order of k in Zₙ: n / gcd(k, n).", "Generators: the k with gcd(k, n) = 1; there are φ(n) of them.", "Exactly one subgroup for each divisor d of n, namely ⟨n/d⟩, of size d.", "Number of elements of order d: φ(d), for each d dividing n."] },
    { type: "deep", sections: [
      { h: "Subgroup tests", paras: ["A non-empty subset H of a group is a subgroup if it is closed under the operation and inverses; equivalently ab⁻¹ ∈ H for all a, b ∈ H. For finite H, closure alone is enough."] },
      { h: "Euler's totient", paras: ["φ(n) counts 1 ≤ k ≤ n with gcd(k, n) = 1. For a prime p, φ(p) = p − 1; φ(pᵏ) = pᵏ − pᵏ⁻¹; and φ is multiplicative on coprime factors: φ(12) = φ(4)φ(3) = 2·2 = 4."] },
      { h: "Consequences of Lagrange", points: ["A group of prime order p is cyclic, generated by any non-identity element.", "aⁿ = e for every a in a group of order n (Fermat's little theorem is the case U(p)).", "The converse fails: a group of order 12 (A₄) has no subgroup of order 6."], paras: [] },
      { h: "Cosets", paras: ["For a subgroup H of G, the left cosets aH partition G into blocks of size |H|. There are |G|/|H| of them (the index). This partition is the proof of Lagrange's theorem."] },
    ] },
    { type: "walkthrough", steps: ["Order of k in Zₙ: n / gcd(k, n).", "⟨k⟩ = multiples of gcd(k, n).", "Generators: count k coprime to n (φ(n)).", "Subgroups: one per divisor of n."], prompt: { q: "How many subgroups does Z₁₂ have?", a: "Six: one for each divisor 1, 2, 3, 4, 6, 12." } },
    { type: "figure", id: "z12-orders", caption: "Orders of the elements of Z₁₂.", alt: "0 has order 1; 6 order 2; 4, 8 order 3; 3, 9 order 4; 2, 10 order 6; 1, 5, 7, 11 order 12.", fig: { kind: "matrix", title: "Z₁₂", cols: ["Elements", "Count = φ(d)"], rows: [{ label: "order 1", cells: ["0", 1] }, { label: "order 2", cells: ["6", 1] }, { label: "order 3", cells: ["4, 8", 2] }, { label: "order 4", cells: ["3, 9", 2] }, { label: "order 6", cells: ["2, 10", 2] }, { label: "order 12", cells: ["1, 5, 7, 11", 4], hl: true }] } },
    { type: "example", id: "cx1", level: "gate", title: "Order and the subgroup generated", given: "Z₁₂ under addition mod 12. Element 8.", find: "Its order and ⟨8⟩.",
      steps: [
        { say: "gcd(8, 12) = 4, so order 12/4 = 3." },
        { say: "Multiples: 8, 16 ≡ 4, 24 ≡ 0.", result: "⟨8⟩ = {0, 4, 8}" },
      ],
      answer: "Order 3; ⟨8⟩ = {0, 4, 8}, the same subgroup as ⟨4⟩.",
      check: "3 divides 12, as Lagrange requires." },
    { type: "figure", id: "z12-sub", for: "cx2", caption: "The subgroup lattice of Z₁₂: one subgroup per divisor.", alt: "Subgroups of sizes 1, 2, 3, 4, 6, 12 ordered by inclusion.", fig: { kind: "net", w: 230, h: 220, nodes: [{ id: "1", label: "1", x: 115, y: 195 }, { id: "2", label: "2", x: 55, y: 140 }, { id: "3", label: "3", x: 175, y: 140 }, { id: "4", label: "4", x: 30, y: 85 }, { id: "6", label: "6", x: 135, y: 85 }, { id: "12", label: "12", x: 85, y: 25, hl: true }], edges: [{ a: "1", b: "2" }, { a: "1", b: "3" }, { a: "2", b: "4" }, { a: "2", b: "6" }, { a: "3", b: "6" }, { a: "4", b: "12" }, { a: "6", b: "12" }], note: "Labels are subgroup sizes; it mirrors D₁₂." } },
    { type: "example", id: "cx2", level: "gate", title: "Generators and subgroups", given: "Z₁₂.", find: "The generators and the number of subgroups.",
      steps: [
        { say: "k with gcd(k, 12) = 1: 1, 5, 7, 11.", result: "φ(12) = 4 generators" },
        { say: "Divisors of 12: 1, 2, 3, 4, 6, 12.", result: "6 subgroups" },
      ],
      answer: "4 generators (1, 5, 7, 11) and 6 subgroups.",
      check: "Z₁₃ (prime) has 12 generators and only 2 subgroups." },
    { type: "example", id: "cx3", level: "edge", title: "Lagrange rules out subgroups", given: "A group G of order 15.", find: "Possible orders of subgroups and of elements.",
      steps: [
        { say: "Divisors of 15: 1, 3, 5, 15.", result: "only those sizes" },
        { say: "Element orders also divide 15.", result: "1, 3, 5 or 15" },
      ],
      answer: "Subgroups and element orders can only be 1, 3, 5 or 15. (In fact every group of order 15 is cyclic.)",
      check: "No subgroup of order 2, so no element is its own inverse except e." },
    { type: "lab", lab: "cyclic" },
    { type: "faded", title: "Your turn", given: "Z₂₀.",
      steps: [{ say: "Order of 6, number of generators, number of subgroups?", blank: true, answer: "20/gcd(6, 20) = 10; φ(20) = 8 generators; 6 subgroups (divisors 1, 2, 4, 5, 10, 20)." }] },
    { type: "trap", wrong: "If d divides |G|, G has a subgroup of order d.", tempting: "It is true for cyclic groups.", whyWrong: "Lagrange's converse fails in general: A₄ (order 12) has no subgroup of order 6.", rule: "Lagrange gives only a necessary condition." },
    { type: "trap", wrong: "Generators of Zₙ are its prime elements.", tempting: "1, 5, 7, 11 in Z₁₂ look prime-ish.", whyWrong: "Generators are the k coprime to n, not prime numbers. In Z₉, 2, 4, 5, 7, 8 and 1 are generators.", rule: "Generator ⇔ gcd(k, n) = 1." },
    { type: "gate", text: "GATE asks element orders in Zₙ or U(n), the number of generators (φ(n)), the number of subgroups, and Lagrange-based impossibility. Use n/gcd(k, n) and φ." },
    { type: "recall", cards: [{ q: "Order of k in Zₙ", a: "n / gcd(k, n)" }, { q: "Generators of Zₙ", a: "φ(n)" }, { q: "Subgroups of Zₙ", a: "One per divisor of n" }] },
    ...(PQ["cs.dm.groups.cyclic"] ?? []),
    { type: "check", questions: [
      { id: "cy1", kind: "NAT", marks: 1, q: "Order of 8 in Z₁₂?", answer: "3", solution: "12/gcd(8, 12)." },
      { id: "cy2", kind: "NAT", marks: 1, q: "Number of generators of Z₁₂?", answer: "4", solution: "φ(12)." },
      { id: "cy3", kind: "NAT", marks: 2, q: "Number of subgroups of Z₁₂?", answer: "6", solution: "Divisors of 12." },
      { id: "cy4", kind: "NAT", marks: 2, q: "Number of elements of order 12 in Z₁₂?", answer: "4", solution: "φ(12)." },
      { id: "cy5", kind: "MSQ", marks: 2, q: "A group has order 15. Which orders of elements are possible?", options: ["3", "5", "6", "15"], answer: "A, B, D", solution: "Divisors of 15." },
    ] },
    { type: "practice", links: [
      { label: "Real GATE questions on Discrete Mathematics", sub: "Groups", href: "/topics/discrete-mathematics" },
      { label: "Topic 1: structures", sub: "Group axioms", href: "/study/groups" },
      { label: "Partial orders", sub: "Subgroup lattices", href: "/study/posets" },
    ] },
    { type: "links", prereq: ["Group axioms", "gcd"], usedIn: ["Cryptography (RSA)"], cross: ["Algorithms: modular arithmetic"] },
  ],
};

export const DM_SETS: Chapter = {
  id: "cs.dm.sets", subject: "Discrete Mathematics", title: "Sets, relations and functions",
  syllabus: ["CS · Discrete Mathematics: Sets, relations, functions"], pyqTopic: /relation|function|set theory|sets/i,
  map: { kind: "strip", items: [{ label: "1. Relations", sub: "properties, closures", state: "done" }, { label: "2. Functions", sub: "and counting", state: "done" }, { label: "3. Set algebra", sub: "countability", state: "done" }, { label: "4. Composition", sub: "inverses, classes", state: "done" } ] },
  topics: [relations, functions, DM_SETALG, DM_COMPOSE],
};
export const DM_POSET: Chapter = {
  id: "cs.dm.poset", subject: "Discrete Mathematics", title: "Partial orders and lattices",
  syllabus: ["CS · Discrete Mathematics: Partial orders and lattices"], pyqTopic: /lattice|partial order|poset/i,
  map: { kind: "strip", items: [{ label: "1. Hasse diagrams", sub: "bounds", state: "done" }, { label: "2. Lattices", sub: "distributive, Boolean", state: "done" }, { label: "3. Boolean algebra", sub: "atoms", state: "done" } ] },
  topics: [posets, lattices, DM_BOOLEAN],
};
export const DM_GROUPS: Chapter = {
  id: "cs.dm.groups", subject: "Discrete Mathematics", title: "Monoids and groups",
  syllabus: ["CS · Discrete Mathematics: Monoids, groups"], pyqTopic: /group|monoid|semigroup/i,
  map: { kind: "strip", items: [{ label: "1. Structures", sub: "axioms", state: "done" }, { label: "2. Cyclic groups", sub: "order, Lagrange", state: "done" }, { label: "3. Cosets", sub: "normal subgroups", state: "done" } ] },
  topics: [groups, cyclic, DM_COSETS],
};
