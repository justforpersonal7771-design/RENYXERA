# Short Notes: feature strategy and design (4 Dec 2026)

Status: strategy and content design only. No UI is built or changed in this pass; the Dribbble, Mobbin and similar research and the design-skill run happen at the start of the build turn, before any screen is touched (standing rule). Inputs: `02-SHORT-NOTES-HANDBOOK-AND-TEXTBOOKS-ANALYSIS.md` (what GFG Short Notes and GATE-O-Pedia contain), the per-book deep-pass docs in `books/`, `03-WRITING-STYLE-SIMPLE-ENGLISH.md`, and the study access model.

## 1. What it is, in one line
For every book, a **revision layer built on the book's own contents page**: one short, scannable page per chapter that a student can read the night before, with every fact linked back to the full chapter.

## 2. Who uses it and when
- **Learner who finished the chapter** (week 8 to 14 of a 100-day plan): needs the rules and traps in minutes, not a re-read.
- **Learner short of time** (last 30 days): goes through all chapters of a subject in one sitting.
- **Moment:** commute, phone, evening before a test, in the Study hub or inside a chapter. Mobile is first-class.
Feel: calm, dense, exact. Not marketing, not a poster.

## 3. Product decisions
| Decision | Choice | Why |
|---|---|---|
| Structure | One note per book chapter, same order as the book's contents page | Matches the owner's "build on each book's contents page"; no second taxonomy |
| Access | **Bundled with the book purchase.** Free users see the two free topics' notes and a small fixed sample of any other (first section), plus the subscribe prompt | Study access model and "tease, don't block" |
| Offline | Not cached offline | Standing rule: never cache study content offline |
| Writing | Plain words per T15, but shorter: rule first, one example, the trap | Short Notes must not teach from zero; they remind |
| Originality | Every sentence, table and figure is our own, built from the syllabus and PYQ evidence, then checked by recomputation | The GFG, Unacademy and GATE-O-Pedia notes are other publishers' work; we use them only to decide what to cover |
| Labs | Notes link to the chapter's lab and frame sequences, they do not embed them | Labs everywhere rule; keeps notes short |

## 4. Anatomy of one note (the template)
Target length: one mobile screen scroll of about 5 to 8 blocks, 300 to 600 words. Blocks, in order:
1. **Header strip:** chapter name, PYQ count and weight (from the index files), "read time".
2. **Must-know rules:** 5 to 10 one-line rules, each with a "why" link into the chapter section.
3. **Formulas and facts box** with the condition beside every formula (the useful move seen in the GFG notes).
4. **One relationship table** that a textbook spreads over pages (examples: TOC decidability table, mutual-exclusion attempts against the three requirements, parser power ladder, normal-form checks).
5. **Traps:** the 3 to 5 mistakes the PYQs actually punish, each tied to a PYQ reference from the index.
6. **Mini trace:** the chapter's most-tested step sequence as 3 to 5 compact frames (reuse the chapter's frame figure, collapsed).
7. **Quick check:** 3 questions from the chapter's PYQs, answer hidden under a tap; the full solution lives in the chapter.
8. **Links:** previous and next chapter, the lab, the cross-book links named in the deep-pass docs (for example Networks routing to Algorithms Dijkstra).

Subject-level page (the "night before" view): all chapter notes of a subject on one scroll with a sticky chapter jump bar and a progress tick per chapter; plus a **one-page cheat sheet** that is the union of blocks 3 and 4.

## 5. Where it lives in the app
- **Study hub:** each book card gets a "Notes" action beside "Read" (no new top-level nav item).
- **Inside a chapter:** a "Short note" tab or segmented control (Chapter / Short note), same route family, no extra page load for paid users.
- **Dashboard:** the existing Study widget shows "Revise: <chapter>" using the user's weak-topic data.
- **Search:** the Study hub search finds notes by rule text.
- Filter and sort follow the Study hub filter spec (staged choices with Apply and Reset).

## 6. Data model (draft)
- `short_notes` content per chapter id: `{ chapterId, rules[], formulas[], table, traps[{text, pyqRef}], trace, quickCheck[{pyqRef}] , links[] }`, typed in `content/study/` next to the chapter file; the PYQ references come from the `*-pyq-index.md` data so a trap can never cite a question that does not exist.
- Gate checks (extend `check:figures`): every trap and quick check cites a real PYQ; every link target exists; length limits; no formula without its condition.
- Entitlement uses the existing pack check on the parent book; the free sample is the first block group only.

## 7. Design brief for the build turn (to run before any UI)
- **Mode:** Read (comprehension first), on a product whose posture is transient to sovereign: short sessions, repeated often.
- **Skills to run at build time (five to ten):** impeccable (shape, layout, typeset, polish), interface-design, ui-ux-pro-max (typography, mobile reading, accessibility queries), design-critique, interaction-design (staged filter and reveal states), animate and choreograph for the answer reveal and frame stepping, break-ui (worst-case data: long rule text, huge tables), accessibility audit, contrast audit (standing rule).
- **Research first:** Dribbble, Mobbin and revision-app references (flashcard and cheat-sheet patterns), recorded in a short research table as `docs/design/DESIGN-SYSTEM.md` does.
- **Tokens:** only the unified pastel system; tint-ink fills take surface text, never white; full width, no centred max-width column; IST for every date; desktop and mobile, each in light and dark.
- **Hard parts to design:** tables on a phone (horizontal scroll against stacked rows), the answer reveal that stays keyboard and screen-reader friendly, the free-sample cut that reads as a taste and not a wall.

## 8. Build order
1. Pilot with **one finished book** (Operating Systems, which has the deepest v3 pass) so the template meets real content: write 3 chapter notes, build the note view, test on desktop and mobile, light and dark.
2. Add the subject page and cheat sheet; add the gate checks.
3. Roll to each book as its chapters are rebuilt (the notes are written during the chapter rebuild, not after, so they stay consistent).
4. Last: dashboard "Revise" widget and search.

## 9. Open items and decisions for the owner
- Confirm "bundled with the book purchase" means the same entitlement as the book, with no separate price.
- Decide whether the one-page subject cheat sheet may be shared as an image (a marketing asset for reels) or stays in-app only.
- Cross-check: Instagram carousels (ig-carousel) can reuse block 4 tables, so notes also feed marketing; confirm that is wanted.
