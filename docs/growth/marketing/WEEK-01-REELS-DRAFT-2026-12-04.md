# Week one: seven reels (draft, 4 Dec 2026)

Each reel is one real count from our own question bank (`data/Aggregated_Output.json`, 15 papers from 2017-AN to 2026-FN, so "15 paper" means 15 shifts). The topic names are our broad tags, so before a reel goes out its example questions must be solved and checked against the paper. Counts are in `REPEAT-COUNTS-2026-12-04.md`.

Style: faceless, cream ground, one accent, big hook text, real numbers counting up, real questions with the working shown, a real human voice-over (recorded by a person, with written consent), Hinglish. Source for reel 1: `reels/cache-tag-test/` (rendered as a silent test; the voice is added later).

Each reel has its own comment word, its own public reply and its own DM linking to the matching page. The pages below returned HTTP 200 on 4 Dec 2026. Every link gets `?utm_source=instagram&utm_medium=reel&utm_campaign=<slug>`.

| Day | Reel | Verified count | Comment word | DM link (page) |
|---|---|---|---|---|
| 1 | Cache tag bits | 14 of 15 papers (not in 2024-AN), 27 questions | CACHE | /topics/computer-organization-and-architecture-coa |
| 2 | Finite automata and regular expressions | 15 of 15 papers, 26 questions | DFA | /topics/theory-of-computation-toc |
| 3 | Parsing: LL(1), LR(1), LALR | 15 of 15 papers, 30 questions | PARSING | /topics/compiler-design |
| 4 | Number representation and floating point | 15 of 15 papers, 26 questions | IEEE | /topics/digital-logic |
| 5 | BST and heaps | 14 of 15 papers (not in 2026-FN), 21 questions | HEAP | /topics/data-structures |
| 6 | Memory management and virtual memory | 13 of 15 papers (not in 2026-FN, 2017-AN), 21 questions | PAGING | /topics/operating-systems-os |
| 7 | CPU scheduling | 13 of 15 papers (not in 2024-FN, 2018-FN), 14 questions | GANTT | /topics/operating-systems-os |

The free automation plan keeps 3 reels active at a time (see doc 04). Reels 1 to 3 go live first; older ones move to a pinned comment link when a new one starts. Reels 6 and 7 both point to the OS page, but each DM text names its own reel's topic.

## The common shape (about 25 seconds)

1. 0 to 4 s: hook line as text, already on screen at frame 0.
2. 4 to 9 s: 15 tiles light up, counter climbs to the real number.
3. 9 to 13 s: the one rule or formula, in a code-style box.
4. 13 to 23 s: three real questions from three different years, answer worked in three lines.
5. 23 to 27 s: "Is topic ke N sawaal. Comment karo WORD. Link DM mein."

## Reel 1: Cache (built as test)
- Hook: "GATE ke 15 paper. 14 mein CACHE ka sawaal."
- Rule: Tag = address bits − log2(cache ÷ ways). Direct-mapped means ways = 1.
- Questions (checked by hand): 2021 FN Q51: 32 − 15 = 17. 2023 FN Q64: 32 − 13 = 19. 2021 AN Q65: 22-bit tag so 2K ÷ W = 2^10, W = 2.
- Voice line idea (Hinglish, to be recorded): "GATE ke pandrah paper dekhe. Chaudah mein cache ka sawaal aaya. Aur tag bits nikalne ka ek hi formula hai..."
- Public reply to a comment: "Check your DMs" with no link (the link goes in the DM).
- DM: "Ye lo cache wale saare GATE sawaal, saal ke hisaab se: <link>. Solve karke dekho, phir batana kaunsa atka."
- Caption (to run through `/ig-caption` and `/ig-human`): hook line first, then one line saying where the numbers come from, 3 hashtags.

## Reels 2 to 7: what to solve before rendering
| Reel | Pick 3 text-only questions from different years (IDs from the bank) | Rule or idea to show |
|---|---|---|
| 2 DFA | 2026 FN Q26, 2025 FN Q28, 2025 AN Q60 (checked for text-only; solve each) | how to count DFA states or minimise: one rule |
| 3 Parsing | 2026 FN Q27, 2026 AN Q41, 2025 AN Q40 | FIRST and FOLLOW in one table |
| 4 IEEE | 2026 FN Q36, 2025 AN Q49, 2026 AN Q34 | bias, exponent, mantissa: one worked number |
| 5 Heap | 2025 FN Q35, 2025 AN Q38, 2024 FN Q42 | heap insert path, one frame per step |
| 6 Paging | 2026 AN Q54, 2025 FN Q54, 2024 FN Q50 | page-table size from address bits |
| 7 Scheduling | 2026 FN Q64, 2025 FN Q38, 2024 AN Q54 | one Gantt chart done line by line |

Each ID is a question the bank lists in that topic with no picture attached (`has_image` false). I have not solved them yet; solving and checking each is the first step for that day's reel.

## DM texts (one per reel, never shared)
Pattern: one line on the reel's topic, one link, one line that invites a reply. Example for reel 2: "DFA ke saare GATE sawaal, 2017 se 2026: <link>. Kisi sawaal pe atko to bhejo, main step-by-step dikha dunga." We write each with `/ig-dm`, then `/ig-human`.

## What is not done
- Voice-over: needs the person who records, with written consent.
- Reels 2 to 7: not built, only planned. Reel 1 is a silent test render.
- Comment-to-DM tool: not connected (owner steps in doc 04).
- `content/calendar.json` entries: added only after the reel is final.
