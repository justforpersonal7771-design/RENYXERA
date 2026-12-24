# 14 Parsing questions (silent)

Comment word: **PARSING**. Rule shown: Yaad rakho: LR(0) < SLR < LALR < CLR; Reduce + shift = conflict; Lexical / syntax / semantic.

Topic has 30 questions in our bank, 2017-2026.

## Questions shown

### GATE 2026 FN · 1 mark
- Question: char *s1 = "Hello;  aur  int *s3 = "Hello";  Error kaunsa?
- Step: S1: quote band nahi
- Step: Token hi nahi bana: lexical
- Step: S3: int* me string: semantic
- Answer: S1 lexical, S3 semantic

### GATE 2025 AN · 2 marks
- Question: S -> Aa | bAc | dc | bda,  A -> d. LALR(1) ya SLR(1)?
- Step: State {A->d. , S->bd.a}
- Step: FOLLOW(A) = {a, c}
- Step: 'a' pe clash: SLR nahi
- Step: LALR lookahead sirf c: LALR
- Answer: LALR(1), SLR(1) nahi

### GATE 2026 AN · 2 marks
- Question: LR(0) table me shift-reduce conflicts kitne?
- Step: Grammar ke 11 LR(0) states
- Step: Reduce wale states me shift bhi
- Step: Har pair ginte hain
- Answer: 5 conflicts

## DM reply

Practice link: https://gate.renyxera.workers.dev/compiler-design?utm_source=instagram&utm_medium=dm&utm_campaign=reel-parsing
Account bana lena taaki progress save rahe.
