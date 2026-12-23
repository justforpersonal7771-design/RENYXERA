# Reel 1: Cache memory (series: Repeat PYQs)

File: `reels/cache-memory-reel.mp4` (1080x1920, 29 s, silent, text only). Source: `reels/cache-memory/index.html`.
Render again: `npx hyperframes render reels/cache-memory -o reels/cache-memory-reel.mp4 -q delivery`.

## Every number on screen, and where it comes from
- 27 questions on "Memory Hierarchy (Direct/Associative Cache Mapping)", counted from `public/data/questions.json` (975 questions, GATE CS 2017 to 2026, 15 papers). Per year: 2017 6, 2018 1, 2019 2, 2020 2, 2021 3, 2022 3, 2023 1, 2024 2, 2025 4, 2026 3.
- Q1 shown: GATE CS 2017 AN Q36 (2 marks): memory 2^32 bytes, 32-byte blocks, direct-mapped, 512 lines, tag bits. Working: cache = 512 x 32 = 2^14, so 32 - 14 = 18.
- Q2 shown: GATE CS 2021 FN Q51 (1 mark): memory 2^32 bytes, direct-mapped 32 KB cache, 64-byte blocks, tag bits. Working: 32 - 15 = 17.
- Rule: direct-mapped tag = address bits minus log2(cache size). For set-associative, use cache size divided by ways.

The count is for our bank only; the on-screen line says so ("Hamare 975 sawaal ke GATE CS bank se gina hai"). Do not say "every GATE ever".

## Caption (Roman Hindi) to paste
Cache memory ke 27 sawaal, 10 saal mein. Har saal kam se kam ek.

2017 aur 2021 ka sawaal alag dikhta hai, par trick ek hi hai:
Direct-mapped mein Tag = address bits - log2(cache size).

Save kar lo. Exam se pehle ek baar zaroor dekhna.

Count hamare 975 GATE CS sawaal ke bank se hai (2017 se 2026).

#GATE2027 #GATECSE #ComputerArchitecture #PYQ

## Not done, needs your call
- Sound: none. Add Instagram's own audio, or your Roman Hindi voice-over, when you post.
- Comment word (for the DM funnel): not on screen, because the comment-to-DM decision is still open (see docs/growth/instagram/03-REELS-PLAN-2026-12-04.md, section 9). The end card says "Link bio mein".
- The bio link should carry a campaign tag, for example `?utm_source=instagram&utm_medium=bio&utm_campaign=reel-cache` (the Links tab in /admin builds it).
