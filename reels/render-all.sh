#!/bin/bash
# renders every reel into reels/final, file name = posting number + title (about 1 to 2 minutes each)
cd "$(dirname "$0")"
render() { node /c/Users/Admin/.claude/skills/hyperframes/scripts/plugin-cli.mjs render $1 -o final/$2.mp4 --format mp4 -q delivery > final/$2.log 2>&1; echo "$2 done"; }
  render cache 01-cache-memory-10-saal
  render topics 02-sabse-zyada-poochhe-gaye-6-topics
  render formula 03-cache-tag-ek-formula
  render trap 04-galat-answer-sahi-answer-8-way-cache
  render study 05-study-materials-padho-phir-lab
  render mentor 06-ai-mentor-aaj-kya-padhna-hai
  render test 07-apna-test-khud-banao
  render stats 08-analytics-kahan-khade-ho
  render battles 09-battles-sawaal-solve-karo-citadel-banao
  render pyq 10-975-sawaal-15-papers
echo ALLDONE
