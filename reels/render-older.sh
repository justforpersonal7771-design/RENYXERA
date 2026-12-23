#!/bin/bash
# renders the earlier topic reels with the new look; seven-topics keeps its voice-over
cd "$(dirname "$0")"
CLI=/c/Users/Admin/.claude/skills/hyperframes/scripts/plugin-cli.mjs
for s in seven-topics cache-tag-test dfa parsing ieee heap paging gantt; do
  (cd $s && node $CLI render -o ../final-older/$s.mp4 --format mp4 -q delivery > ../final-older/$s.log 2>&1); echo "$s done"
done
echo ALLDONE
