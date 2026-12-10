# Interview section, version 2: organised as a candidate prepares (11 Dec 2026)

Owner direction: the Interview section should feel like Study (tabs, contents rail, notes, Mentor, floating windows), with an
"Interview questions" button in place of PYQs, a code compiler window like the Mentor and notes windows, a mock interview, and the other core things a candidate needs.

## The candidate's journey (how the screens are ordered)
1. **Set up (day 1):** which role/track, interview date, how many hours a day, current level. Output: a dated plan.
2. **Each day, Today:** what to read, what cards are due, one mock slot, weak spots. One screen, one primary button.
3. **Learn:** books in the Study reading shell. Read, highlight, note, ask the Mentor, run code, open the chapter's interview questions.
4. **Practise:** flashcards (spaced), code lab, SQL, coding problems, "explain it aloud" drills.
5. **Test:** mock interviews: a whole session (several questions, timer, per-question score, final summary), the AI interviewer, and history.
6. **Review:** mistakes, weak topics, notebook (all highlights and notes in one place), progress by track.
7. **Last moments:** the night-before pack (revision sheets, traps, snippets), the 10-minute cram.
8. **Interview kit (new):** the things every candidate needs that are not a chapter: STAR story builder, "tell me about yourself" builder,
   behavioural question bank, questions to ask the interviewer, resume and project talking points, salary and offer notes, day-of checklist.

## Shell rules (same as Study)
- Lesson opens in the Study lesson shell: tab strip (open lessons), left outline rail with progress and numbered sections, focus mode,
  highlights and notes, floating dock.
- The dock is the same dock: Focus, Notes, **Code** (compiler window, replaces Calc), **Interview Qs** (replaces PYQs), Ask Mentor.
- Rooms stay at the top (Home, Learn, Practise, Test, Review) and gain **Kit**. Tabs sit under the rooms inside lessons.
- Colour comes from the track, as Study's comes from the book.

## Phases
- A (done 11 Dec): the lesson uses the Study shell through an adapter (lib/interview/to-study.ts); Code window; Interview Qs window; Mentor from code blocks.
- B: Interview home rebuilt like the Study hub (hero with the next step, stat tiles, roadmap, planner, track shelf), Learn pages on the same bookshelf cards.
- C: Mock interview session (multi-question, timer, scoring, summary, history) on top of the existing /api/interview/ai.
- D: Interview kit pages (STAR builder, introduce-yourself, behavioural bank, questions to ask, checklist).
- E: notes unification (Notebook shows Study-style highlights from interview lessons), SQL and flashcards moved into the dock.
