# Master prompt for Gemini: redesign the Interview module of RENYXERA

Paste everything below the line into Gemini (attach screenshots of the current Interview home, Learn page and a lesson).

---

You are a senior product designer and design-system engineer. Redesign the **Interview preparation module** of RENYXERA, a web app for Indian engineering students (GATE exam plus campus placements). The module must feel like its own product: an **Interview Studio**. It must NOT look like the sibling "Study" module (no book shelf, no tab strip of open chapters, no "Book" back button, no pastel tile grids repeated everywhere).

## Users and moments
- A final-year student with an interview date in 4 days to 12 weeks. Phone at night, laptop by day. Anxious, short on time, wants one clear next action and proof of progress.
- Roles: .NET/Web developer, Data/SQL, Generative AI engineer, Core CS (OS, DBMS, networks), HR/behavioural.

## Deliverables (in this order)
1. **Research** (cite 8+ real products: Final Round AI, Pramp, interviewing.io, Exponent, LeetCode, Educative, Interview Warmup by Google, Yoodli, Notion, Linear, Duolingo, Anki). For each: the one pattern worth stealing and the one to avoid.
2. **Information architecture**: seven places named by what you do: Today, Library, Drill, Mock Room, Stories, Review, Last night. Give the sitemap, the primary action per screen, and the empty/first-run state.
3. **Design language**: type scale (ratio), spacing base, one accent per role track, surfaces, borders, radius scale, motion (durations, easings, reduced-motion), light AND dark tokens with contrast ratios >= 4.5:1. Name tokens after the world (stage, spotlight, notes, scorecard), not gray-700.
4. **Screens at 1440 and 390 px, light and dark**: Today (command centre), Library (role, then skill, then lesson ranked by "chance of being asked"), Lesson reader (own slim header, outline rail, floating dock: Notes, Code, Interview Qs, Ask Mentor; no tabs), Drill hub, Mock Room (round picker, live question with timer, scorecard with Content / Structure / Delivery, history), Stories (STAR builder, introduce-yourself, questions to ask, day-of checklist), Review (weak skills, mistakes, notebook).
5. **Component list** with states (default, hover, focus, active, disabled, loading, empty, error, success) and a React + Tailwind (CSS variables) structure for each.
6. **Microinteractions**: countdown, readiness ring filling, scorecard reveal, streak, "mark as read" completion. Each: trigger, rules, feedback, loops.
7. **Copy**: plain simple English, short sentences, no jargon, never say "AI-generated" about answers. All dates in IST.

## Hard rules
- Full width on every screen, no centred narrow columns, no side gaps.
- Tease, don't block: free users get a small fixed sample plus a subscribe prompt, never a hard lock.
- Never advertise "no login".
- Everything must work on free-tier hosting; no paid services.
- Accessible: keyboard order, visible focus ring, 44 px touch targets, labels on icon buttons, no colour-only meaning.
- Avoid: gradient text, glow, emoji as icons, uppercase tracked micro-labels everywhere, identical card grids, purple-blue default palettes.

## Output format
Markdown with: research table, IA diagram (ASCII), token table, per-screen wireframe in ASCII plus a written spec, component table, and a prioritised build plan in 3 phases. End with the 5 riskiest assumptions and how to test each in one afternoon.
