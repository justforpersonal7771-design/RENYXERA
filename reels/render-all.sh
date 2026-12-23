#!/bin/bash
# renders every reel into reels/final (about 1 to 2 minutes each)
cd "$(dirname "$0")"
i=0
for slug in cache topics formula trap study mentor test stats battles pyq; do
  i=$((i+1)); n=$(printf "%02d" $i)
  node /c/Users/Admin/.claude/skills/hyperframes/scripts/plugin-cli.mjs render $slug -o final/$n-$slug.mp4 --format mp4 -q delivery > final/$n-$slug.log 2>&1
  echo "$n-$slug done"
done
echo ALLDONE
