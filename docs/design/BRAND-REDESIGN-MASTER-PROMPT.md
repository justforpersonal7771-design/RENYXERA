# Master prompt: new logo and brand style for RENYXERA (the name stays)

Paste everything below the line into Gemini. Attach: the current logo (`video/public/mark-light.png`, `video/public/lockup-light.png`), and screenshots of the redesigned app (Today screen in light and dark) so it sees the palette and style in use.

---

You are a senior brand identity designer. The product name **RENYXERA stays exactly as it is** (spelling, capitals and pronunciation do not change). Redesign the **logo mark, the wordmark lettering and the brand style** so they match the app's new look. The result must feel premium, calm and trustworthy, and must not look generated or generic.

## 1. The product and the people
- Web app for Indian engineering students, 20 to 26, preparing for the **GATE exam** (Computer Science first, other branches next) and for **campus placement interviews**. They study for hours, use laptops by day and phones at night, and are anxious about scores and ranks.
- What it does: interactive textbook lessons, past-paper practice (1998 to 2026), timed mocks, spaced revision, an AI mentor, analytics, a study planner, interview preparation, and a competitive quiz game. Free to start; paid packs and plans.
- Promise in one line: "Know where you stand, and what to do next."
- Tone: serious but kind. Never childish, never hype, never "AI magic".
- The name RENYXERA is already used on Instagram (@renyxera), on reels and on the live site. Visual continuity matters: someone who knows the old logo should still feel it is the same product, only more refined.

## 2. What exists today
- Mark: a folded ribbon that loops into a rounded R, with a triangular fold at the top, a band that wraps around and back, and a tail at the lower right. Colours: cyan, blue, violet, magenta, with shading.
- Wordmark: "RENYXERA" in custom lettering; "ERA" carries a gradient.
- Problems to solve: too many colours and gradients for the new flat, quiet interface; the shading and glow do not survive at 16 to 32 px; the wordmark gradient looks dated next to the new type; it does not reproduce well in one colour.
- You may keep the idea of "a path that bends back" (the loop) and the letter R, but only if you can make them clearly better. Say what you kept and what you changed, and why.

## 3. The new look the logo must sit in
Use these as the base. You may propose one extra accent only if you can justify it. Give the final mark in the options in 4.2, and show every option in the palette that I pick.
**Option set A, midnight and porcelain (current build):** Midnight `#101c40`, brand blue `#0a5ff2`, aqua `#6fd3ff`, porcelain `#f3f5fa`, white `#ffffff`, ink `#0e1530`. Dark mode: `#0a0f1f`, surface `#111a33`, royal `#1a2d6b`.
**Option set B, quiet luxury:** forest `#1b3a2f`, champagne `#c9a96e`, ivory `#f7f4ec`, stone `#e6e0d2`, ink `#17201b`.
**Option set C, paper and terracotta:** ink `#1d1a16`, terracotta `#c2410c`, ochre `#d9a441`, paper `#f6f1e7`, cream `#fffdf8`.
**Option set D, graphite and amber:** graphite `#121214`, amber `#f5a524`, mist `#f4f4f2`, steel `#8b8f98`.
Feel of the app: hairline structure, pill buttons, large rounded sheets, tabular numbers, no gradients on UI, no glow, no glass. The UI fonts are fixed (Sora for display, Manrope for text, JetBrains Mono for code); the wordmark may use custom lettering but must sit comfortably next to Sora and Manrope.

## 4. What I want from you (all, in this order)
### 4.1 Brand direction (short)
- What the mark should say (clarity, direction, steadiness, the moment a hard idea clicks) and what it must not say.
- Three directions in one line each: **Evolve** (the ribbon-R, simplified), **Distil** (one geometric idea taken from the loop), **Rebuild** (a new geometric R-based mark). Recommend one.

### 4.2 Mark concepts
Give **5 distinct concepts**: two Evolve, two Distil, one Rebuild. For each: the idea in one sentence, a hand-built **SVG** (viewBox 0 0 64 64, real coordinates, at most 3 colours from the palette, no gradients), how it behaves at 16 px, and its weakness. Constraints: geometric shapes only (circles, arcs, straight lines, rounded rectangles), a consistent stroke or fill logic, optical balance checked, at most 5 shapes, no graduation cap, book, brain, lightbulb, rocket, target, trophy, gear, circuit or "AI sparkle". Pick one and refine it into the final.

### 4.3 Wordmark
- Custom lettering for RENYXERA: weight, width, letter-spacing, which letters are adjusted (for example the first R, the Y, the X or the A), the baseline and x-height relationship to the mark. Provide **SVG outlines** if you can, otherwise precise specs a designer can build.
- Rule for emphasis: if "ERA" (or any part) is highlighted, it must be one solid palette colour, never a gradient.
- Lockups: horizontal, stacked, mark alone, wordmark alone, each on midnight (or the palette's dark) and on the light background.

### 4.4 System
- Clear space and minimum sizes; at least 8 "do not" examples.
- App icon (1024 px, safe area), favicon set (16, 32, 48), maskable Android icon, Open Graph image (1200 by 630), Instagram avatar (circle crop) and reel end-card, Telegram channel avatar.
- In-app use: the top-left mark at 28 px, the loading screen, empty states, the share card students post with their result, and the PDF header.
- One motion rule: a 600 ms draw-in on first launch, nothing else; a reduced-motion fallback.
- Colour rule: the logo exists in 1 colour, 2 colours and the full palette version, on light, dark and brand blue.

### 4.5 Rollout (the name does not change)
- The order of work for a one-person team on zero budget: favicon and app icon first, then the top bar, the social avatars, the reel end-card, the PDFs and the share cards.
- How to introduce the new look without confusing existing followers: one announcement post and reel ("same RENYXERA, sharper look"), and a 30-day period where the old and new marks can both appear.
- A checklist of every file and place the logo lives in a web app and on social media.

### 4.6 Risks
Five risks of changing the logo now, each with a one-afternoon test (for example a 5-second recognition test with 10 followers, a favicon legibility test at 16 px, a one-colour print test).

## 5. Output format
Markdown. SVG code blocks for every mark and wordmark, each preceded by a one-line description and followed by a note on small-size behaviour. No filler, no marketing tone, no emoji. If a decision depends on data I must collect, say exactly what.
