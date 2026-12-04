#!/bin/zsh
# Sharp full-screen LEGO host for vertical videos (owner 2026-12-04: "better video clarity, at least 4K").
# The old full-screen host was a centre crop of a 960x540 render, upscaled ~7x. This renders the hook and CTA
# windows natively vertical (1440x2560, full samples) and builds one full-length host_v.mp4 (black in between)
# that a composition shows instead of host.mp4 whenever the host is full screen.
# Usage: tools/host_fullscreen_v.sh <voice.wav> <hook_end_s> <cta_start_s> <out_dir> [WxH]
R=/Users/hammad/withhammad-video-pipeline; A=$R/studio/.local/avatar-lego
W=$1; HE=$2; CS=$3; O=$4; RES=${5:-1440x2560}; mkdir -p $O
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $W)
E1=$(( HE + 0.4 )); S2=$(( CS - 0.4 ))
render() { # start end out
  [ -s $3 ] && return 0
  $R/studio/heavy.sh /Applications/Blender.app/Contents/MacOS/Blender --background $A/avatar_v2.blend --python $A/render_talk_v3.py -- \
    --audio $W --start $1 --end $2 --out $3 --percent 100 --samples 32 --res $RES --seed 7 > $3.log 2>&1
  echo "render $3 exit $?"
}
render 0 $E1 $O/hv_hook.mp4
sleep 40
render $S2 $D $O/hv_cta.mp4
WH=(${(s:x:)RES}); FR=$(ffprobe -v error -select_streams v:0 -show_entries stream=r_frame_rate -of csv=p=0 $O/hv_hook.mp4)
GAP=$(( S2 - $(ffprobe -v error -show_entries format=duration -of csv=p=0 $O/hv_hook.mp4) ))
ffmpeg -v error -y -i $O/hv_hook.mp4 -f lavfi -i "color=black:s=${WH[1]}x${WH[2]}:r=$FR:d=$GAP" -i $O/hv_cta.mp4 \
  -filter_complex "[0:v]setsar=1[a];[1:v]setsar=1[b];[2:v]setsar=1[c];[a][b][c]concat=n=3:v=1:a=0,format=yuv420p[v]" \
  -map "[v]" -c:v libx264 -crf 14 -preset slow -g 15 -movflags +faststart $O/host_v.mp4
echo "host_v $(ffprobe -v error -show_entries format=duration -of csv=p=0 $O/host_v.mp4)s (voice ${D}s)"
