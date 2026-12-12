# Looks recomposition: plan and checklist (screen by screen, component by component)

Started 12 Dec 2026. Owner brief: every Design Studio look (Sticker Bento, Liquid Glass, Acid Mono, Tactile Console, Terminal, Manuscript) must be a completely new look: its own layout, navigation, motion, effects and details, not a re-colour. This supersedes the old "token and style swaps only, never layout changes" rule in DESIGN-STUDIO-FUTURE-LOOKS.md. Everything except Citadel Clash is in scope.

## How each screen is done (the loop; no screen skips a step)
1. **Research** the screen's job and its closest real-world products (Dribbble, Mobbin, Apple HIG, TUI pattern guides, neubrutalism and bento write-ups). Note findings in the "Research" line below.
2. **Skills**: run ui-ux-pro-max (design system or domain search), interface-design (hierarchy), design-critique (heuristics), interaction-design (states), and impeccable when polishing. Record which were used.
3. **Plan** the per-look composition here before editing (what moves, what stays, what the hooks are).
4. **Build**: add class hooks in the TSX (no behaviour change), write the per-look CSS in `scripts/gen-looks-studio.py`, regenerate `app/looks-studio.css`. Never hand-edit the CSS.
5. **Test every detail** (matrix below), fix, re-test.
6. **Sign-off** the screen (tick it, date it), log bugs in ISSUES-LOG.md, then move on.

### Test matrix for every screen (all must be ticked for sign-off)
- [ ] Desktop 1440 and phone 390, each in light and dark, in all six looks (24 views) plus Classic unchanged.
- [ ] No horizontal overflow; nothing clipped; text contrast at least 4.5:1 (3:1 large); state never by colour alone.
- [ ] Empty, loading, error, long-text, many-items, and signed-out/Free-tier states.
- [ ] Keyboard: tab order, visible focus, Esc closes overlays; touch targets at least 44px on phone.
- [ ] Reduced-motion and `html[data-in-exam]` turn motion off; no layout shift from effects.
- [ ] `scripts/e2e-smoke.mjs` passes with `LOOK=<id>` for each look; `tsc` passes.
- [ ] Nothing changes behaviour, data or copy (hooks and CSS only).

## Rules that stay
Full width on every screen; IST only; plain simple English; tease, never hard-block; no new typefaces beyond each look's own font set; fonts and tokens live in `lib/looks/looks.ts`.

## Checklist: screens
Legend: `[x]` signed off, `[~]` built, test pending, `[ ]` not started.

### Shell and navigation
- [x] Top navbar and tab bar per look (island, dock, index, key tray, prompt, masthead; phone bars) , built 12 Dec; exam-run edge cases passed
- [ ] Navbar edge cases: long names, many badges, Pro/Free states, signed-out, notification dot, 320px width
- [ ] Logo, profile menu, theme toggle, look switcher placement per look

### Core loop
- [~] Home (Today): hero, next step, readiness, numbers, plan, week
- [~] Test Centre: doors, build-a-test banner, mock column
- [~] Exam session: header, palette, options, footer, calculator, submit dialog (edge-case run passed 12 Dec for all six looks; official layout kept, motion off)
- [~] Results scoreboard: ring, tiles, stats, flip to grid (fits one screen under all looks, CI check) , dressing added 12 Dec
- [ ] Results review (per-question review)
- [ ] Exam diagnostics, checkpoint, fresh mock, mocks list and mock results
- [~] Review: tab bar and heading dressed; content lists still to recompose
  - [ ] Mistakes  [ ] Bookmarks  [ ] Notes  [ ] Revision  [ ] Revision session

### Learning
- [ ] Study hub (planner panel, filters with staged Apply/Reset, search and sort)
- [ ] Study topic page and lesson reader (Notebook areas keep their reading rules)
- [ ] Study labs, packs and checkout
- [ ] Browse (PYQ bank) and filters
- [ ] Calendar, planner, setup, onboarding

### AI
- [ ] AI Mentor hub and chat
- [ ] AI Tutor (part of the Mentor)
- [ ] Analytics, coach

### Interview
- [ ] Interview hub  [ ] Learn  [ ] Practise  [ ] Lab  [ ] SQL  [ ] Tutor  [ ] Kit  [ ] Last moments  [ ] Notes  [ ] Progress  [ ] Read  [ ] Interview cards

### Account and commerce
- [ ] Profile and settings
- [ ] Pricing / Pro, receipt, downloads and viewer
- [ ] Login, signup, reset password
- [ ] Design Studio itself (looks gallery and previews)
- [ ] Challenge (and challenge by id), Forge, Admin (owner-only: lowest priority)

### Public and tools
- [ ] Tools (score calculator, cutoff, study plan), syllabus pages, articles, landing

### Out of scope
- Citadel Clash (all sub-screens).

## Checklist: shared components (done once, verified on every screen that uses them)
- [ ] Cards and tiles (surface, border, radius, shadow, hover/press, pointer-follow)
- [ ] Buttons: primary, secondary, ghost, icon, danger; disabled; loading
- [ ] Inputs, selects, date and time pickers (no native pickers), toggles, checkboxes, radios, sliders
- [ ] Tabs, segmented controls, chips, badges, tags
- [ ] Modals, drawers, popovers, tooltips, toasts, banners
- [ ] Tables and lists, empty states, skeleton loaders, progress bars and rings, charts
- [ ] Section labels, headings, dividers, icons
- [ ] Focus ring, selection colour, scrollbar
- [ ] Motion tokens: enter, hover, press, page transition; reduced-motion fallbacks

## Per-screen plan log (research, skills, plan, result)
Each screen gets an entry below when it starts.

### Home and Test Centre (done 12 Dec, first pass)
- Research: neubrutalism/bento trends (daisyUI, designsignal), TUI patterns (monospace-design-tui), Apple Liquid Glass (hierarchy, harmony, consistency; reduced-transparency fallbacks).
- Plan: Sticker 12-col bento; Terminal 3 panes with status strip; Acid spreadsheet with inverted hero; Tactile LCD hero and gauge windows; Manuscript title page; Liquid floating layers. Test Centre: tilted stickers, command list, ruled table, keypad, table of contents, bubbles.
- Result: built, desktop only (1024px and up); phone keeps the stacked layout. Needs the full matrix sign-off.

### Exam, Results, Review header (12 Dec)
- Exam: official layout kept and still; per-look tokens only. Edge-case run (build, deploy, answer, mark, calculator, submit dialog, results, grid flip) passed in 24 views, no overflow, no page errors, results fit one screen. Two small contrast misses fixed (Liquid dark muted text, Tactile light secondary ink).
- Results: hooks added (`results-body/-ring/-tiles/-tile/-stats/-stat`); dress only changes borders, radius, shadows, fonts, small tilts, never box sizes.
- Review: `review-head/-tabs/-title` hooks; per-look tab bar and title.
