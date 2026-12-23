# Reels design research (23 Dec 2026)

Done before upgrading the reels. Sources are marketing and tool-vendor blogs, so every number is a claim, not a measured fact. Nothing here was checked against Meta's own documentation.

## What the sources agree on
| Finding | Source | What we did |
|---|---|---|
| Watch time, completion, shares and saves drive reach; the first 1 to 2 seconds decide whether people stay. | [Hootsuite guide via search summary], [Metricool](https://metricool.com/instagram-reels-guide/), [Later](https://later.com/blog/instagram-reels-algorithm/) | The hook (number or problem) is on screen at frame 0, which is also the thumbnail. |
| Sends per reach count more than likes for reaching new people; saves give content a long life. Educational, step-by-step content gets saved. | [Metricool](https://metricool.com/instagram-reels-guide/), [Buffer](https://buffer.com/resources/instagram-reels-instructions-and-ideas-for-small-businesses/) | Reference content (formula, rules) carries a "Save kar lo" line. Every end card says "Save karo, dost ko bhejo". |
| Many people watch on mute; on-screen text helps retention. | [Captions.ai](https://captions.ai/blog/how-to-make-instagram-reels), [Submagic](https://www.submagic.co/blog/instagram-reels-statistics) | All meaning is in the text. Reels are silent masters; voice-over scripts are provided. |
| Educational reels need longer holds than entertainment; music can compete with the information. | [Opus Pro](https://www.opus.pro/blog/ideal-instagram-reels-length) | 21 to 32 s, one idea, text held about 1 s per 3 words. No music bed. |
| A vague "comment below" underperforms. One capitalised keyword and one named benefit, in the video and in the caption. | [Wati](https://www.wati.io/en/blog/instagram-comment-automation/), [Chatplace](https://blog.chatplace.io/en/from-scroll-to-sale-how-smart-creators-turn-instagram-commenters-into-customers/) | End card: "Comment karo KEYWORD" in a large box, then the benefit line. Caption repeats it. |
| Short, unique keywords; include variants and typos in the trigger. | [SocialPilot](https://www.socialpilot.co/strategy/instagram-comment-to-dm-automation), [Chatplace](https://blog.chatplace.io/en/from-scroll-to-sale-how-smart-creators-turn-instagram-commenters-into-customers/) | One keyword per reel (CACHE, TOPICS, TAG, TRAP, STUDY, MENTOR, TEST, STATS, BATTLE, PYQ). Add lower-case and common typos in the tool. |
| The first DM delivers the promised thing and asks for one next step. | [Wati](https://www.wati.io/en/blog/instagram-comment-automation/), [ManyChat](https://manychat.com/blog/the-ultimate-guide-for-instagram-comment-automation/) | DM text in each script: the link, plus one line to make an account so progress saves. |

## Design upgrades over reel 1 (v1)
1. A thin progress bar across the top of the safe area: shows how far the reel is, encourages watching to the end.
2. Brand end card with the real mark and wordmark (the app's own SVGs, recoloured paper on deep green), then the comment box. v1 had a text-only box.
3. Real app screens in a phone frame with a slow push-in (feature reels), so the viewer sees the product, not a description.
4. Ranked list scene with growing bars for the "top topics" reel; the counter and bars animate in a fixed order.
5. Hook lines are fitted to the safe width automatically; nothing is cut by the platform's own buttons.
6. One shared builder (`reels/build.py`) so all ten reels share type, colour, motion and timing.

## Open points
- Meta's comment-to-DM rules (7-day window for private replies, one message) come from vendor pages. Check Meta's developer docs before relying on them.
- Whether the Instagram login in use can run a public keyword funnel is still unverified (see docs/growth/instagram/03-REELS-PLAN-2026-12-04.md, section 3). A tool that already holds Meta's approval is the safe route.
