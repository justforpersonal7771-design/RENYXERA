# RENYXERA and AI Mentor logo: master prompts (v3, 13 Dec 2026)

Direction from the owner: give the model room to use its own judgement. The one fixed idea is the **invisible square**: the mark is drawn so that its overall shape is packed into a perfect square, but no square is ever drawn. You feel the square because the letterform and its cut-outs fill it edge to edge.

Research notes (13 Dec 2026): image models fall back to busy or photo-like scenes unless you name flat vector and a plain background; they garble real words, so ask for the symbol and set the wordmark yourself; treat the output as a concept and trace it to SVG; 2026 logo work is judged at tiny sizes, in dark mode and as an app icon; the glowing-orb "AI" look is now a cliche. Sources: Vistaprint and Creative Bloq 2026 logo trends, Inkbot Design 2026 trends, Picsart, Renderforest and DesignRush logo-prompt guides.

---

## Prompt 1: RENYXERA symbol (paste as is)

You are a senior brand designer. Design a logo symbol for RENYXERA, a serious exam-preparation platform for India's GATE engineering entrance. Explore freely and give me your strongest ideas.

The idea I want you to build on: the mark is **packed into an invisible square**. Its silhouette fills a perfect square edge to edge, but the square itself is never drawn: no outline, no frame, no container. The viewer should feel the square because the shapes are cut, stacked or notched to fill it, the way type is set in a Swiss poster grid. Think of the letter R (or the initials RX) built from solid blocks that together make one square, with negative space doing the work.

Brand feel: calm, exact, confident, Swiss International Typographic style, a poster more than an app badge. The product uses square corners, hairline rules, a thick 4 px accent rule, huge Sora ExtraBold type, a paper background #F0EEE3, ink #0E1A14 and one accent, forest green #0F6B4A (#3FCF95 on dark). Make it a **mix of forest green and black** (deep ink black #0E1A14 blocks against green blocks, with one small bright accent #3FCF95), so it feels premium and outstanding, like a luxury watch maker or a Swiss bank, not a startup badge. Use the contrast of black and green inside the mark itself, not a gradient. Avoid the cyan and violet gradient ribbon of the old logo.

Output: a flat vector-style mark on a plain background, centred, generous space around it, no mockups. It must stay readable at 16 px and work in one colour. Show 6 different concepts in a grid so I can compare, from the safest to the boldest. Do not render the wordmark text; symbol only.

---

## Prompt 2: AI Mentor symbol (paste as is)

You are a senior brand designer. Design a logo symbol for "AI Mentor", the tutor inside RENYXERA, an exam-preparation app. It should feel like a calm, exact guide who explains your mistakes, not a robot and not magic. Use your own judgement and explore.

It must be a sibling of the RENYXERA mark: the same **invisible square** idea. The symbol is packed into a perfect square edge to edge, with no outline or frame drawn, so the square is felt through the shape. Ideas you may explore, or invent better ones: a square speech block with one corner cut away, a spark or four-point star made of straight cuts, a cursor bar, an underlined word, a pointer that marks a line of text. One clear idea only.

Palette: a premium mix of forest green #0F6B4A and ink black #0E1A14 inside the mark, one small bright accent #3FCF95, paper #F0EEE3 as the background. Square corners, flat shapes, Swiss poster feel. Avoid glowing orbs, faces, robots, brains, circuit lines, gradients and purple or cyan.

Output: a flat vector-style mark on a plain background, centred, no mockups, no text. Must be clear at 16 px and in a 24 px toolbar slot, and work in one colour. Show 6 different concepts in a grid, from safest to boldest.

---

## Prompt 3: app icon and lockup (follow-up in the same chat, after you pick a symbol)

Take concept number N. Create the app icon: the mark filling an invisible square with comfortable padding on a solid forest green #0F6B4A tile, mark in paper #F0EEE3. Then a horizontal lockup: the mark on the left, the word RENYXERA to the right in Sora ExtraBold, all capitals, letter-spacing about 0.14em, ink colour, aligned to the mark's height. Also give a one-colour black version and a one-colour white version.

(If the model misspells the word, set the wordmark yourself in a design tool: Sora ExtraBold, 0.14em tracking.)

---

## Only if the first round drifts
Add: "premium, high-contrast green and black, outstanding at first glance; no gradient, no shadow, no glow, no 3D, no extra colours, no drawn square outline".

## After generation
1. Pick one per symbol; check at 16 px, 32 px, light and dark.
2. Trace to SVG (Recraft vector, or Illustrator Image Trace and clean the nodes).
3. Send the SVGs; they replace the BrandMark in `components/brand/wordmark.tsx` and `components/brand/mentor-logo.tsx`.
