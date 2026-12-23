# RENYXERA reels

- `final/`: the ten finished reels (1080x1920 MP4, silent masters). File names are `NN-title.mp4` where NN is the posting number (see `POSTING-ORDER.md`).
- `scripts/`: one file per reel: voice-over transcript (Roman Hindi, timed per scene), text on screen, Instagram caption, DM reply, and where every number comes from.
- `build.py` + `specs.py`: the generator. Edit a reel's text in `specs.py`, run `python reels/build.py`, then `bash reels/render-all.sh`.
- `_shared/`: logo mark, wordmark, font. `shots/`: real app screens used in the feature reels (dark theme, 390 px wide, test account).
- Each `reels/<slug>/` is a HyperFrames project (open it in the HyperFrames desktop app to edit by hand).

| # | Reel | Series | Comment word |
|---|---|---|---|
| 01 | Cache memory, 10 saal | Repeat PYQs | CACHE |
| 02 | Top 6 topics | Top topics | TOPICS |
| 03 | Cache tag, ek formula | Formula card | TAG |
| 04 | 8-way cache trap | Galat answer, sahi answer | TRAP |
| 05 | Study library | App in 20 seconds | STUDY |
| 06 | AI Mentor | App in 20 seconds | MENTOR |
| 07 | Build your own test | App in 20 seconds | TEST |
| 08 | Analytics | App in 20 seconds | STATS |
| 09 | Battles | App in 20 seconds | BATTLE |
| 10 | PYQ library | App in 20 seconds | PYQ |

Audio: none in the files. Either add Instagram's own audio when posting, or record the voice-over from the script. Counts are from `public/data/questions.json` (975 questions, 15 papers, 2017 to 2026) and say so on screen.
