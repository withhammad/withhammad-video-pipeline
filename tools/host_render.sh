#!/bin/zsh
# Render the LEGO host (v3 lively movement, owner 2026-12-04) speaking every section of a long video (draft quality: 50% / 16 samples, upscaled).
# Usage: tools/host_render.sh <job dir>   -> <job>/final/avatar_full/sec_NN.mp4 (one per voice/chatterbox_full/sNN_fit.wav)
R=/Users/hammad/withhammad-video-pipeline; A=$R/studio/.local/avatar-lego; J=$1
V=$J/voice/chatterbox_full; O=$J/final/avatar_full; mkdir -p $O
for w in $V/s[0-9][0-9]_fit.wav; do
  i=${${w:t}[2,3]}; [ -s $O/sec_$i.mp4 ] && continue
  d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $w); g=$(( ${d%.*} > 30 ? 2 : 1 )); t=$(date +%s)
  $R/studio/heavy.sh /Applications/Blender.app/Contents/MacOS/Blender --background $A/avatar_v2.blend --python $A/render_talk_v3.py -- \
    --audio $w --start 0 --end $d --out $O/sec_$i.mp4 --percent 50 --samples 16 --gestures $g --seed $((10#$i+3)) > $O/sec_$i.log 2>&1
  echo "${J:t} sec $i exit $? ${d}s in $(( $(date +%s)-t ))s"
  sleep 40   # let other sessions' heavy jobs (they poll the lock every 15 s) take a turn between sections
done
