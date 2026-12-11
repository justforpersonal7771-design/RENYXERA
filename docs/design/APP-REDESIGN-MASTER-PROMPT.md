# Master prompt: redesign the whole RENYXERA application

Paste everything below the line into Gemini. Attach screenshots of: Dashboard, Test Centre, an exam in progress, exam results, Study hub, a Study lesson, AI Desk / Mentor, Review, Analytics, Interview (Today, Library, Mock Room), Citadel Clash, Profile, Pricing, and the phone bottom bar, each in light and dark. Ask for the answer in several parts if it is long ("Part 1 of N"); every section below is required.

---

You are a principal product designer and design-system lead. Redesign **RENYXERA** (web app, Next.js + Tailwind + CSS variables, light and dark), a preparation platform for Indian engineering students: the **GATE exam** (Computer Science first, other branches next) plus **campus placement interviews**. Reorganise the whole product: every module, screen, panel, modal, drawer, card, control and state, with nothing left out. The result must look designed by a top team in 2026, not generated. Treat "AI slop" as a defect.

## 1. Who uses it and when
- Final-year and graduated engineering students in India, age 20 to 26. Laptop by day, phone at night in a hostel or at home, often on slow mobile data. Many study 6 to 10 hours a day for months; GATE is in early February; interviews come in waves.
- They come back daily. The product is a **sovereign app** (long sessions: reading, solving, mock tests) with a few **transient** moments (check today's plan, a 5-minute drill, a quick doubt).
- Emotions to design for: pressure, comparison anxiety, fatigue at night, pride after a good mock. Calm, focused, trustworthy and motivating; never childish, never noisy.

## 2. Hard rules (do not break any)
1. **Keep the app's existing fonts.** Do not introduce any new typeface. Use the current families by role: display, sans, number (tabular), mono. Improve the type scale, weights and spacing only.
2. **Keep the brand:** the RENYXERA wordmark (custom lettering, gradient on "ERA") and the logo mark are fixed; never retype, stretch or recolour them. Brand colours come from the logo (blue #0a5ff2, magenta #dd42fb, cyan #06c2fb). You may rebuild the neutral palette and surfaces around them.
3. **Full width on every screen.** No centred narrow columns with empty side margins (inputs and composers may be centred). Use the width with real multi-pane layouts.
4. **Light and dark, desktop and phone,** for every screen. Contrast at least 4.5:1 for text, 3:1 for UI and focus rings. Touch targets at least 44 px.
5. **All dates and times are Indian Standard Time.**
6. **Tease, don't block:** paid features give free users a small fixed sample and a calm subscribe prompt, never a hard lock or a modal wall. Study is sold as separate packs and bundles; every user gets 2 free topics. Invites give 1 day of Plus, never Pro.
7. **Never advertise "no login needed".** Nudge sign-in indirectly (saved progress, sync across devices).
8. **Solutions and explanations are never labelled "AI-generated".** The AI Tutor is part of the Mentor, not a separate product.
9. **Free-tier hosting only** (Cloudflare Workers, Supabase free). No paid services, no heavy client libraries, no autoplay video, no large images on first paint.
10. Simple English in all copy: short sentences, plain words, explain first, then go deeper.

## 3. Everything that exists today (inventory; redesign every item)
**Global shell**
- Top bar: wordmark; main nav (Dashboard, Test Centre, Study, AI Desk, Review, Analytics, Interview, Citadel Clash); right cluster (Mentor button, search / command palette, calendar quick panel, to-do quick panel, goal slider panel, leaderboard / trophy panel, tools menu, look (theme) quick panel, light/dark toggle, branch chip "GATE CS", account button and avatar).
- Phone: bottom tab bar with a centre action and "More".
- Footer, launch intro, version-update notice, install prompt, Telegram join prompt, invite nudge, smart upgrade prompt, guest data banner, device-limit dialog, toasts, tooltips, confirm dialogs, report-issue button, personal notes drawer, fullscreen toggle, focus mode.
**Dashboard**
- Hero / today card, exam countdown, readiness gauge, KPI and metrics strips, progress visualiser, study planner and timer, focus centre, activity timeline, GitHub-style heatmap, coming up, recent exams, incomplete tests, mock status, weekly benchmark, challenge banner, diagnostic card, quick actions, feature deck, stacked toolkit cards, signed-out welcome.
**Test Centre and exam**
- Test Centre home, build a custom test (source mixer: PYQs by year/paper, topic-wise, generated "Forge" questions), practice, mock list and results, history.
- Exam session: question renderer (MCQ, MSQ, NAT input, images with dark adaptation, maths), question palette, section tabs, exam timer, virtual calculator, mark for review, submit dialog, answers-pending banner, diagnostics.
- Results and review: score, rank estimate, time split tips, per-question review with official answer and worked solution, bookmarks, mistakes, flashcards made from mistakes.
- PYQ browser by paper and year, single-question pages (public, SEO), topic pages, syllabus, cut-offs, score calculator, study plan tool, articles (most repeated topics), GATE updates and 2027 changes.
**Study**
- Study hub with bookshelf (subjects as books, chapters as topics), packs and checkout, 2 free topics.
- Lesson reader: tab strip of open lessons, left outline rail with progress and numbered sections, chapter header, textbook content (headings, worked examples, figures and step-through frame sequences, callouts: key idea / trap / tip / how GATE asks this, tables, code), interactive labs in every topic (around 40 lab families), highlights and notes, focus mode, floating dock (Focus, Notes, Calculator, PYQs on this topic, Ask Mentor), check-yourself and recall blocks, exercises, Forge practice inside lessons.
- Revision sessions and revision-due cards, notes, downloads and PDF viewer, GA (aptitude) lessons, terms glossary.
**AI Desk and Mentor**
- Mentor chat (sidebar history, composer, rich answers with maths and code, thinking state, practice generation, modes), AI Desk notes and items (desk sync, history rail, note editor, revision due), AI Tutor history, Mentor recharges (paid credits).
**Review**
- Review tabs: mistakes, bookmarks, flashcards, revision schedule (spaced repetition).
**Analytics**
- Key numbers, subject radar, topic ladders, mock analytics, study time, coach insights.
**Planner and calendar**
- Calendar, availability editor, plan manager, today's blocks, missed blocks, schedule modal, plan insights, spaced revision sync, weak topics sync, Telegram action sync.
**Interview (placements)**
- Today command centre (countdown, next step, three steps, weak spots, readiness by role), Library (roles, then books, then lessons ranked by how often they are asked), lesson reader with Notes / Code compiler / Interview questions / Mentor windows, Drill (flashcards, code lab for 5 languages, SQL exercises, say it out loud), Mock Room (technical, behavioural, HR rounds; timer; spoken or typed answers; scorecard of content, coverage and delivery; history), Stories (introduce yourself, STAR stories, questions to ask, day-of checklist), Review (fix list, weak skills, notebook), Last night (calm eve-of-interview plan and revision pack). A draft "Interview Studio" look exists (warm paper and soot, hairline rules); fold its good ideas into the one new system and drop anything that conflicts.
**Citadel Clash (game and social)**
- Arena (live 1v1 battles: lobby, vs screen, live round, rematch), matches, clubs and coins, shop, social, my profile, play; friends panel, presence, invites, live lobby, arena leaderboard, challenge links.
**Account and money**
- Login, signup (Google and email, Turnstile captcha), forgot and reset password, onboarding and setup (branch, goal, exam year), profile (header, stats and achievements, goal plan, exam branch, avatar picker, account settings, data storage, billing history, referral, Telegram link), Pro / pricing (plans compare, upgrade modal, tier gate, plan expiry notice, post-purchase tour), receipt, refunds.
**Public pages**
- Landing page, about, contact, privacy, cookies, disclaimer, terms, compare, promo video, notify form, browse, referral landing.
**Admin**
- Admin console (on hold; include it in the IA only).
**Personalisation**
- Design studio and "looks" (user themes), look preview and applier. Decide whether looks survive the redesign; if they do, they must be token swaps only.

## 4. What I want from you (all sections, in this order)
### 4.1 Research
- Study at least 15 current products and name what each does best and one thing to avoid: Linear, Notion, Arc / Dia, Raycast, Vercel dashboard, Stripe dashboard, Duolingo, Brilliant, Khan Academy, LeetCode, Unacademy, Physics Wallah, Anki, Readwise Reader, Perplexity, ChatGPT / Claude apps, Apple Fitness and Health, Spotify, plus 2026 trends worth using (and 2026 trends to reject).
- For each trend you recommend, give the reason it fits these students and this product, not "it is popular".

### 4.2 Information architecture (the reorganisation)
- Merge, split, rename or remove modules so the product has **at most 5 primary destinations** on desktop and **at most 5 tabs** on the phone. Every current feature must land somewhere; list where each item from section 3 goes (a full mapping table, old location to new location, nothing omitted).
- Name places by what the student does (verbs or plain nouns), not internal names.
- Define the global shell: navigation pattern (sidebar, top bar, command palette, bottom tabs), search, notifications, the Mentor's place (a persistent assistant everywhere, context-aware), the branch switcher, and the account area.
- Define the daily loop (open app, see today, do the work, review, close) and the first-run flow (setup to first win in under 3 minutes).
- Give a sitemap (ASCII tree) and the primary action of every screen.

### 4.3 Design language (one system for the whole app)
- Concept in one sentence, then: palette (neutrals rebuilt around the logo colours; semantic colours for correct / wrong / warning / info; one accent per subject or role), light and dark values with contrast ratios, surface and elevation steps, border and divider rules, radius scale, spacing scale (4 px base), density modes (comfortable for reading, compact for data), iconography (one icon set, stroke weight), illustration rules (if any), data-viz palette.
- Type scale using **the existing fonts** (sizes, line heights, weights, tracking, which role uses which family, tabular numbers for all scores and timers).
- Motion: durations, easing curves, what animates and what never does, reduced-motion behaviour, page transitions, number count-ups, success moments (finishing a mock, a streak, a lesson).
- Token naming that belongs to this product's world (exam hall, notebook, desk), delivered as a CSS-variable table that maps onto the current variables (`--background`, `--surface`, `--surface-secondary`, `--text-primary`, `--text-secondary`, `--text-muted`, `--border`, `--ink`, `--tint-*` / `--tint-*-ink`) so the migration can happen screen by screen.

### 4.4 Screens (wireframes and specs)
For **every** screen family below give a 1440 px wireframe and a 390 px wireframe (ASCII), the focal element, the order of content, empty / loading / error / offline states, the free-user tease, and the light and dark notes:
Dashboard / Today; Test Centre home; custom test builder; exam session (MCQ, MSQ, NAT); submit; results; question review; PYQ browser and single PYQ page; Study hub; lesson reader (with dock, outline, notes, labs, frame-sequence figures); revision session; Mentor chat; AI Desk; Review (mistakes, bookmarks, flashcards); Analytics; Planner and calendar; Interview (Today, Library, lesson, Drill, Mock Room, Stories, Review, Last night); Citadel Clash (home, lobby, live battle, results, clubs, shop, leaderboard); profile and settings; pricing and checkout; login / signup / onboarding; landing page; public SEO pages (syllabus, cut-offs, calculator, articles, topic pages); global search / command palette; notifications; every modal and drawer.

### 4.5 Component library
- A table of every component (buttons, inputs, select, combobox, date and time pickers (custom, never native), segmented control, tabs, chips, badges, cards, list rows, tables, charts, progress, timers, toasts, dialogs, drawers, popovers, tooltips, empty states, skeletons, avatars, the question card, option rows, palette grid, calculator, code editor, maths block, figure stepper, flashcard, scorecard, streak, countdown, leaderboard row, plan card, paywall tease). For each: anatomy, sizes, all states (default, hover, focus, active, disabled, loading, empty, error, success, selected), keyboard behaviour, ARIA roles, and a React + Tailwind structure using CSS variables.

### 4.6 Anti-slop rules
List at least 25 concrete things the redesign must not do, and the alternative for each. Include at least: purple-to-blue gradients, gradient text, glow and neon shadows, glassmorphism everywhere, emoji as icons, uppercase tracked micro-labels on everything, identical bento grids on every page, big faint decorative icons in card corners, "✨ New" badges, pulsing dots, meaningless 3D blobs, stock illustrations of people, centred narrow layouts, every card the same size, more than one accent per view, hover-only actions, fake numbers or fake testimonials.

### 4.7 Accessibility and performance
Keyboard paths through the exam and the reader, screen-reader labels for maths and figures, focus order, colour-blind-safe correct/wrong states (never colour alone), reduced motion, text resizing to 200 %, a performance budget per page (first load, JS size, images) suitable for slow Indian mobile networks.

### 4.8 Migration plan
- A phased plan (phase 1 shell and tokens, phase 2 the daily loop screens, phase 3 the rest) where each phase ships independently and nothing breaks; which current components to keep, restyle or replace; how to run old and new screens side by side during the move.
- The 5 riskiest assumptions and a one-afternoon test for each.

## 5. Output format
Markdown. Sections numbered as above. Tables for research, mapping, tokens and components. ASCII wireframes in code blocks. No filler, no marketing tone. If something cannot be decided without data, say what to measure.
