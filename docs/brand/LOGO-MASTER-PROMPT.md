# RENYXERA and AI Mentor logo: master prompts (13 Dec 2026)

Why these prompts look the way they do (research, 13 Dec 2026):
- Image models default to busy scenes and photo style unless you state flat vector, plain background and a single colour; too many adjectives muddles the result; use short briefs plus a negative list.
- Models still garble letters: ask for the symbol only, set the wordmark yourself in Sora ExtraBold (our display face).
- Treat the output as a concept: clean it, then trace to SVG. Test it at 16px (favicon) and as an app icon before choosing.
- 2026 trend notes: the glowing-orb "AI" look is now a cliché; marks are judged by small sizes, dark mode and app icons; one strong idea per mark beats effects.
Sources: Vistaprint and Creative Bloq 2026 logo trends, Inkbot Design 2026 trends, Picsart / Renderforest / DesignRush logo-prompt guides, Adobe Firefly community notes.

## Design context to paste first (both prompts)
Product: RENYXERA, a GATE (India engineering entrance) preparation app. Look: Swiss Poster. Square corners, hairline rules, a 4px forest rule as accent, huge Sora ExtraBold type, paper background. Palette: forest green #0F6B4A (dark mode #3FCF95), ink #0E1A14, paper #F0EEE3. No gradients, no glow, no purple or cyan (the old logo used a cyan-violet ribbon; we are leaving it).

## 1. RENYXERA logo (symbol)
Create a flat vector logo symbol for "RENYXERA", an exam-preparation brand. One bold geometric monogram of the letter R built from a solid square block and a single diagonal cut, so the R reads as a rising step or a ladder to a rank. Optional second idea inside the same mark: a small solid rectangle (a "chip" like an exam answer box) filling one counter of the R. Solid forest green #0F6B4A on a plain flat off-white #F0EEE3 background. Square corners, no outline, no gradient, no shadow, no 3D, no texture, no glow, no letters other than the single R, no text, no mockup. Swiss International Typographic style, generous clear space, centred. Must stay recognisable at 16 px. Make 4 variations: (a) R from two blocks, (b) R as a stair of three steps, (c) R with the exam-chip counter, (d) R inside a hairline square.

## 2. RENYXERA lockup (do this in a design tool, not the image model)
Wordmark: RENYXERA in Sora ExtraBold, all capitals, letter-spacing 0.14em, colour ink #0E1A14 (paper #F0EEE3 on dark). Symbol on the left at cap height x 1.6, gap equal to one letter width. Also deliver: symbol alone (app icon, forest block with paper R), wordmark alone, one-colour black, one-colour white.

## 3. AI Mentor logo (symbol)
Create a flat vector symbol for "AI Mentor", a friendly tutor inside an exam app, same family as the RENYXERA R mark. One idea only: a solid square speech block (a chat bubble with square corners, one corner cut off diagonally) containing a single four-point spark made of straight lines, to mean "a guide that explains". Solid forest green #0F6B4A with the spark in off-white #F0EEE3, or the reverse. Plain flat background #F0EEE3. Square geometry, no outline, no gradient, no glow, no orb, no robot, no face, no brain, no circuit lines, no purple or cyan, no text, no mockup. Must stay clear at 16 px and in a 24 px toolbar slot. Make 4 variations: bubble with spark, bubble with a cursor bar plus spark, bubble with the spark as the cut corner, hairline bubble with solid spark.

## Negative list (add to every run)
no text, no letters (except the single R), no gradient, no shadow, no glow, no 3D, no bevel, no texture, no photo, no mockup, no extra colours, no rounded corners, no thin decorative lines, no swirl, no ribbon, no cap or book clipart.

## After generation
1. Pick one per symbol; check at 16 px, 32 px, light and dark.
2. Trace to SVG (Recraft vector, or Illustrator Image Trace, then clean nodes).
3. Send the SVGs; they replace `components/brand/wordmark.tsx` BrandMark and `components/brand/mentor-logo.tsx`.
