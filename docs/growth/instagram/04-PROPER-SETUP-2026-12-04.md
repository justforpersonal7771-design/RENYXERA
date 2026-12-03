# Instagram: the proper setup (4 Dec 2026)

Account: https://www.instagram.com/renyxera. Created by you, with bio and avatar done. This page says what is done, what you do next (click by click), what I do, and what we do not do. Meta changes its screens often; if a button has a different name, pick the closest and tell me what you see.

Related: the reels plan is `03-REELS-PLAN-2026-12-04.md`; publishing automation is `README.md`, `01-SETUP.md`, `02-DAILY-USE.md`.

## 1. Status

| Item | State |
|---|---|
| Account created, bio, avatar | Done by you |
| Professional account (Creator or Business) | Please confirm (step A) |
| Link in bio with a tracking tag | Not done (step B) |
| Highlights and pinned posts | Not done (step C) |
| Publishing automation (token, GitHub secrets) | Per `01-SETUP.md`; not confirmed whether done |
| Comment-to-DM | Decision made: official route only. Tool not chosen yet |
| Reels | Skills installed; first test reel not rendered yet |
| Voice | A real person's voice (your answer: the posted reels sound like a person talking). Who records it is open |
| Telegram | Deferred on purpose |

## 2. Your steps (do them, then tell me; I will wait)

### A. Make sure it is a Professional account (phone, 2 min)
1. Instagram app, your profile, menu (three lines), **Settings and activity**.
2. Look for **Account type and tools**. If it says **Switch to professional account**, tap it, choose **Creator** (or Business), category **Education**, **Done**. If it already shows "Switch to personal account", you are done.

### B. The link in bio, with a tag
1. Profile, **Edit profile**, **Links**, **Add external link**.
2. Paste the app address I give you with a tag at the end, like `?utm_source=instagram&utm_medium=social&utm_campaign=bio`. I will send the exact address once you tell me which page the link should open (my suggestion: the free practice page, not the home page).
3. Reason: the tag lets us see in our own analytics which reels bring sign-ups. outlyn.ai does the same.

### C. Highlights and pinned posts (after the first 3 reels exist)
1. Pin the 3 best reels (long-press a post, **Pin to your profile**).
2. Make 3 highlights: **Start here**, **PYQ patterns**, **App**. I will give the cover text.

### D. Bio check
- Say who it is for, what they get, and how often: for example "GATE CSE 2027 aspirants. Real PYQ patterns, step-by-step. Daily reels." Run `/ig-profile` with your bio pasted and I will score it out of 100 and rewrite the weakest parts. Paste the bio here, not the password or token.

## 3. Monetisation: what is real

- Instagram itself pays small education accounts almost nothing. I did not verify any current bonus programme in India, so I will not promise one.
- **Our money** is the app: free practice, then subscriptions. The reel gets attention, the keyword and DM bring the person to the free page, the app's own flow does the rest (sign-in nudge, tease not block).
- Measure: bio-link visits by campaign tag, comments per reel, DMs sent, sign-ups, subscriptions. Reels with many comments but no sign-ups are the wrong pattern.

## 4. Comment-to-DM, in plain words

1. **How it works:** a person comments the keyword; our account replies publicly (no link) and sends one DM with the link.
2. **Official rules (from Meta's docs, as I read them):** one private reply per comment, within 7 days, and receiving other people's comments needs Meta's Advanced Access (app review). Tools that already hold that access can do it for us.
3. **Choices:** (a) Meta Business Suite's built-in automation (free, few keywords), (b) a tool with a free tier such as ManyChat, (c) our own app after Meta review (slow).
4. **My pick:** (a) first if it supports comment-to-DM for your account; if not, (b). Do not use bots that log in as you.
5. **Never:** cold DMs, auto-follow, auto-like, buying followers, fake comments.
6. **DM text:** short, in the reels' language, one link, one line saying what they get. I write it with `/ig-dm`.

I will check Meta Business Suite's options and tell you exactly which screen to open.

## 5. The Instagram MCP question

You asked whether to give me an Instagram MCP, kept local and not on web sessions.

- **You do not need it to start.** Posting already works through our GitHub publisher (the token sits in GitHub's secrets, not in any chat). Comments and DMs can go through Meta's own tools above.
- **Later, for reading comments and insights,** a local MCP server is possible. I found several open-source ones (for example from drashrafsaiyed-cyber, adelaidasofia, AleemHaider); I have not read their code. They all need your own Meta app and tokens, and the review step applies. If we add one, I will read its code first, then register it in **local scope** on this machine only, with the token in an environment variable, never pasted into chat.
- **What stays on your machine and what does not:** the token and the server stay local. But anything the server returns (a comment, a DM) is read by me, so it becomes part of this session's saved transcript on this machine and goes to Anthropic like any other message you send. If that bothers you for DMs, keep DMs out of the MCP and handle them in the Instagram app.
- **Rule:** never paste a token or password into chat. If one leaks, regenerate it.

## 6. Tools: what happened to the four I was asked to vet

| Item | Result |
|---|---|
| Vincentwei1021/video-shotcraft | Not installed. The ChatCut comparison describes it as Remotion-based, and you asked for non-old tools. I did not open its page |
| editar-video | Not installed. I could not find any such repository |
| setor-reels | Not installed. I could not find any such repository. The closest found was charlie947's reels-scripting, which needs paid or keyed services (Apify, a Google key) |
| Scenario Agent Skills (scenario-labs/skills) | Not installed. It needs a Scenario account and MCP, and generation is billed in credits; it fails the zero-budget rule |

So no new install this round. Installed so far: HyperFrames (8 skills) and the 13 `ig-*` skills.

## 7. Daily routine (once reels are live)

1. Morning: check the comments on yesterday's reel; reply with `/ig-reply`; make sure each keyword got its DM.
2. Post the day's reel (the calendar publishes it).
3. Engage: leave 10 real comments on GATE accounts, written by you with `/ig-comment` as a helper. No bot comments.
4. Evening: note views, comments, DMs, sign-ups from the tag in `docs/growth/instagram/LOG.md` (I will create the file).
5. Weekly: `/ig-audit` on the numbers; keep the pattern that brought sign-ups.

## 8. Safety and trust

- No claims about the app that are not live. No "guaranteed rank". No fear lines.
- Real questions on screen, source named, counts from our own bank.
- Do not copy another account's video, words or layout.
- Voice: only a person who has said yes in writing.
- Keep tokens in GitHub secrets or local environment variables.

## 9. Next, in order

1. You: steps A and B, then tell me the practice page address you want in the bio.
2. Me: test render (HyperFrames, 9:16), week-1 drafts, Meta Business Suite check.
3. You: decide who records the voice.

---

## 10. Decisions and research, later on 4 Dec

### Account and bio link
- Account is already Professional (your answer). Step A is done.
- **Bio link (my pick):** the public PYQ page, which returned HTTP 200 on 4 Dec:
  `https://gate.renyxera.workers.dev/pyq?utm_source=instagram&utm_medium=social&utm_campaign=bio`
  Why: it is free to read, shows real questions, and matches every "PYQ" reel. The address is the free workers.dev one because the custom domain is deferred. Add it under Edit profile, Links.

### Voice-over, free
- I found no reliable data on what GATE creators use. Search returned only tool vendors' own pages, so I cannot say what others do.
- **Final voice: a real person, recorded on a phone, free.** Quiet room, phone about a hand's width from the mouth, one take per line. I clean the sound with ffmpeg (already installed).
- **Draft voice only for timing:** free web voices that claim Hinglish and no sign-up exist (VoiceGenerator.in, DMLAI and others). Their free terms, watermarks and commercial-use rights are not verified, so they are for drafts, never for published reels.
- The caption lines are typed by us in Roman Hindi and timed to the recorded voice. Whisper-type tools would give Devanagari, so we do not auto-caption.

### Comment-to-DM: the tool, and one DM per reel
**Pick: ReplyKaro** (replykaro.com), for these reasons from its own pages (self-reported, not independently checked):
- Free plan: 1 Instagram account, 3 active automations, 1,000 DMs a month, no card.
- Connects with Instagram's official login, "never asks for your password". Says "Verified by Meta as a Tech Provider".
- Choose a post or reel, set keywords, and it also posts a public comment reply.
- Hinglish spellings are added as separate keywords (for example PYQ, pyq, Pyq).
- Optional follow-gate: followers get the DM straight away, others get a nudge to follow.
- Mumbai company; support hello@replykaro.com.
- Instagram's own rule applies: one private reply per comment, within 7 days.

**Before you connect it (your steps, I will wait):**
1. Open replykaro.com/privacy and replykaro.com/verified and read them. Tell me anything odd.
2. Only if you are happy: sign in with Instagram's own login screen (not a password form on their site).
3. Never paste a token or password into chat.

**Alternatives if it fails:** ManyChat (can tie an automation to one reel; free tier reported as 25 active contacts, which is too small for us), SuperProfile (free, one keyword per automation), Meta Business Suite (free, desktop only, keywords case-sensitive, reported 15-minute delay, not confirmed from Meta's own page because I could not load it).

**Separating the reels (your requirement):**
- One automation per reel. Each has its own keyword, its own public reply and its own DM.
- The DM text names the reel's topic and gives the one link that belongs to it. A cache reel's DM points to cache questions; a scheduling reel's DM points to scheduling questions. Never a shared link.
- Name each automation `YYYY-MM-DD reel-slug` so we can tell them apart.
- **Limit:** free allows 3 active automations. So the 3 newest reels stay live; older reels get their link in a pinned comment. If we need more, the paid Starter plan is about ₹99 a month (price on its page looked garbled, so check).
- The DM link points to the matching public page in the app, for example `/pyq` or `/topics/<subject>`, with a tag per reel: `?utm_source=instagram&utm_medium=reel&utm_campaign=<reel-slug>`.
- **Rule:** the tool must never send a DM to someone who did not comment.

### Still to do
- Test render and week-one drafts (me).
- You: read ReplyKaro's privacy and verified pages; add the bio link; decide who records the voice.
