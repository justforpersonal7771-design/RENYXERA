# Interview Studio (v3): a fresh module, not a Study copy (11 Dec 2026)

Owner direction: Interview must NOT share Study's books shelf, tab strip or "Book" button. Fresh look, reorganised from the candidate's side.

## Research (what the field does, and what we take)
- Mock-first tools (Final Round AI, Pramp/Exponent, interviewing.io): the product centre is a **room** where you perform, then get a scorecard. Take: a Mock Room with rounds, timer, scorecard, history.
- Question-bank tools (role-based banks by title and seniority; behavioural, technical, case): the product centre is a **library filtered by role**. Take: Library by role track and by "chance of being asked", not by book.
- UX case studies on prep apps: users feel prep is fragmented and unmeasurable, content is overwhelming, and want one next action plus a readiness score. Take: Today screen with a countdown, three tasks, a readiness score per skill.
- Delivery tools (Yoodli-style): feedback on how you say it, not only what. Take: scorecard has Content, Structure, Delivery.
- Our own rule from the owner: tease, don't block; simple English; IST; full width.

## Structure (7 places, named by what you do)
| Place | Route | Job |
|---|---|---|
| Today | /interview | countdown, 3 tasks for today, readiness by skill, resume-where-you-stopped |
| Library | /interview/learn, /interview/read | pick a role, then a skill, then a lesson (chance-of-asking ranked); no book shelf |
| Drill | /interview/practise | flashcards, code lab, SQL, "say it aloud" |
| Mock Room | /interview/tutor | rounds: Technical, Behavioural, HR; timer; scorecard; history |
| Stories | /interview/kit | STAR stories, introduce yourself, questions to ask, day-of checklist |
| Review | /interview/progress, /notes | mistakes, weak skills, notebook |
| Last night | /interview/last-moments | the revision pack |

## Shell
- Left sidebar (desktop) with the places above and a countdown chip; collapses to an icon rail inside a lesson; a scroll strip on mobile.
- Lesson page: own slim header (Library / Role / Skill, chapter n of N), the outline rail, the dock (Notes, Code, Interview Qs, Mentor). **No tab strip, no Book button.**
- Colour: one accent per role track, not per book.

## Phases
1. (this turn) sidebar shell, lesson without tabs/Book, Today rebuilt as a command centre.
2. Library by role and skill; Drill hub; Mock Room scorecard (Content / Structure / Delivery).
3. Stories and Review polish; readiness score API.

## Gemini master prompt
See docs/design/INTERVIEW-STUDIO-GEMINI-PROMPT.md.
