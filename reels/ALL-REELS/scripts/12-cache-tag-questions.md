# 12 Cache Mapping questions (silent)

Comment word: **CACHE**. Rule shown: Tag bits ka formula: Tag = address bits - log2(cache / ways); Direct-mapped: ways = 1; Index + offset = log2(cache / ways).

Topic has 27 questions in our bank, 2017-2026.

## Questions shown

### GATE 2021 FN · 1 mark
- Question: 2^32 byte memory, direct-mapped cache 32 KB, block 64 bytes. Tag kitne bit?
- Step: Cache / ways = 32 KB = 2^15
- Step: Index + offset = 15 bit
- Step: Tag = 32 - 15
- Answer: 17 bits

### GATE 2023 FN · 2 marks
- Question: 8-way set associative cache 64 KB, 32-bit address. Tag kitne bit?
- Step: Cache / ways = 64 KB / 8 = 2^13
- Step: Index + offset = 13 bit
- Step: Tag = 32 - 13
- Answer: 19 bits

### GATE 2021 AN · 1 mark
- Question: Cache 2 KB, block 64 bytes, 32-bit address, tag 22 bit. Associativity?
- Step: Index + offset = 32 - 22 = 10
- Step: Cache / ways = 2^10 = 1 KB
- Step: 2 KB / ways = 1 KB
- Answer: 2-way

## DM reply

Practice link: https://gate.renyxera.workers.dev/computer-organization-and-architecture-coa?utm_source=instagram&utm_medium=dm&utm_campaign=reel-cache
Account bana lena taaki progress save rahe.
