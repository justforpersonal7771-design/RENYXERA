# Voice scripts: reels 2-7 (Roman Hinglish, 4 Dec 2026)

Read in a normal, energetic pace, one line per beat. The reel is built to the beats below; after you record I retime captions to the audio. Numbers come from our bank and the checked answers in WEEK-01-VERIFIED-ANSWERS.


## dfa (comment word DFA)

1. GATE ke pichle 15 paper dekhe. 15 mein DFA ka sawaal aaya.
2. Pehle ye rule yaad rakho: NFA: n states. Min DFA <= 2^n states. Kam bhi ho sakta hai.
3. Pehla sawaal, GATE 2026 FN: 6-state NFA. Minimal DFA ke states kitne NAHI ho sakte? Max = 2^6 = 64. 65 > 64: nahi ho sakta. 128 > 64: nahi ho sakta. Answer: 65 aur 128.
4. Doosra sawaal, GATE 2025 FN: n-state NFA ka language L. Kaun sa statement galat? DFA <= 2^n states hamesha. 'Har DFA > 2^n states' galat. Answer: option D galat.
5. Teesra sawaal, GATE 2025 AN: prod(x) mod 7 = 2 ka minimum DFA kitne states? Symbols 1,2,3,4 ka product. Reachable: 1,2,4,3,6,5. 6 residues, sab alag. Answer: 6 states.
6. Is topic ke saare PYQs RENYXERA pe free practice karo. Comment karo DFA.

## parsing (comment word PARSING)

1. GATE ke pichle 15 paper dekhe. 15 mein parsing ka sawaal aaya.
2. Pehle ye rule yaad rakho: LR(0) < SLR < LALR < CLR. Reduce + shift = conflict. Lexical / syntax / semantic.
3. Pehla sawaal, GATE 2026 FN: char *s1 = "Hello;  aur  int *s3 = "Hello";  Error kaunsa? S1: quote band nahi. Token hi nahi bana: lexical. S3: int* me string: semantic. Answer: S1 lexical, S3 semantic.
4. Doosra sawaal, GATE 2025 AN: S -> Aa | bAc | dc | bda,  A -> d. LALR(1) ya SLR(1)? State {A->d. , S->bd.a}. FOLLOW(A) = {a, c}. 'a' pe clash: SLR nahi. LALR lookahead sirf c: LALR. Answer: LALR(1), SLR(1) nahi.
5. Teesra sawaal, GATE 2026 AN: LR(0) table me shift-reduce conflicts kitne? Grammar ke 11 LR(0) states. Reduce wale states me shift bhi. Har pair ginte hain. Answer: 5 conflicts.
6. Is topic ke saare PYQs RENYXERA pe free practice karo. Comment karo PARSING.

## ieee (comment word IEEE)

1. GATE ke pichle 15 paper dekhe. 15 mein IEEE 754 ka sawaal aaya.
2. Pehle ye rule yaad rakho: 1 sign | 8 exp | 23 mantissa. Bias = 127. Value = 1.m x 2^(e-127).
3. Pehla sawaal, GATE 2026 AN: 0xC2710000 ka decimal value? Sign = 1: negative. Exp = 132: 2^5. 1.1110001 x 2^5 = 111100.01. Answer: -60.25.
4. Doosra sawaal, GATE 2025 AN: X = 0xC1100000, Y = 0x40C00000, Z = 0x41400000. Sahi kaun? X = -9,  Y = 6,  Z = 12. 4(X+Y)+Z = -12+12 = 0. 2Y - Z = 0. 4X + 3Z = -36+36 = 0. Answer: A, B, C sahi.
5. Teesra sawaal, GATE 2026 FN: X = 0x35C00000, Y = 0x34A00000. Z = X + Y ka hex? X = 1.5 x 2^-20. Y = 1.25 x 2^-22. Sum = 1.8125 x 2^-20. = 1.1101 x 2^-20. Answer: 0x35E80000.
6. Is topic ke saare PYQs RENYXERA pe free practice karo. Comment karo IEEE.

## heap (comment word HEAP)

1. GATE ke pichle 15 paper dekhe. 14 mein heap aur BST ka sawaal aaya.
2. Pehle ye rule yaad rakho: n keys ka heap. Height = floor(log2 n). Build-heap = O(n).
3. Pehla sawaal, GATE 2025 FN: Min-heap me 32 keys. Height (edges) kitni? Height = floor(log2 32). log2 32 = 5. Answer: 5.
4. Doosra sawaal, GATE 2024 FN: [82,101,90,11,111,75,33,131,44,93] heapify. Pehle 3 elements? Max-heap, neeche se upar sift. 131, 111, 90, 101, 93 .... Root = max = 131. Answer: 131, 111, 90.
5. Teesra sawaal, GATE 2025 AN: Meld ka worst-case: list, array min-heap, BST? List: tail jodo = Theta(1). Heap: merge + build = Theta(n). BST: Theta(n). Answer: Theta(1), Theta(n), Theta(n).
6. Is topic ke saare PYQs RENYXERA pe free practice karo. Comment karo HEAP.

## paging (comment word PAGING)

1. GATE ke pichle 15 paper dekhe. 13 mein paging aur virtual memory ka sawaal aaya.
2. Pehle ye rule yaad rakho: Page no = address / page size. Offset = address mod page size. PA = frame x size + offset.
3. Pehla sawaal, GATE 2024 FN: Page size 2 KB. Page 1 -> frame 3. VA 2500 ka physical address? 2500 / 2048: page 1. Offset = 2500 - 2048 = 452. PA = 3 x 2048 + 452. Answer: 6596.
4. Doosra sawaal, GATE 2026 AN: TLB reach 1 MB, page 4 KB, VA 64 GB, PA 1 GB. TLB ka size? Page no = 36-12 = 24 bit. Frame no = 30-12 = 18 bit. Entry = 4+24+18+2 = 48 bit. Entries = 1 MB / 4 KB = 256. 256 x 6 bytes. Answer: 1536 bytes.
5. Is topic ke saare PYQs RENYXERA pe free practice karo. Comment karo PAGING.

## gantt (comment word GANTT)

1. GATE ke pichle 15 paper dekhe. 13 mein CPU scheduling ka sawaal aaya.
2. Pehle ye rule yaad rakho: Waiting = Completion - Arrival - Burst. Pehle Gantt chart banao. Phir har process ka wait.
3. Pehla sawaal, GATE 2024 AN: A(0,10) B(2,6) C(4,3) D(6,7). Avg waiting: SRTF aur NP-SJF? NP-SJF: A, C, B, D. Waits 0, 6, 11, 13: 7.5. SRTF: A,B,C,B,D,A. Waits 16, 3, 0, 5: 6. Answer: SRTF 6, SJF 7.5.
4. Doosra sawaal, GATE 2026 FN: A (burst 6) har 10 s, C (burst 8) har 11 s se. FCFS avg wait? Order: A C A C A C A C A C. Waits: 0,5,4,8,8,11,12,14,16,17. Sum = 95,  95 / 10. Answer: 9.5 seconds.
5. Is topic ke saare PYQs RENYXERA pe free practice karo. Comment karo GANTT.
