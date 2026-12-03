"""Sync a long video's picture to the real narration, shot by shot (not one stretch per section).

For each section: transcribe voice/chatterbox/sNN.wav with word times, align it to each shot's "vo" line in
shotlist.json, start every shot on the moment its first word is spoken (0.12 s lead), then speed each shot clip to fill
its new slot (0.6x-1.25x, frozen last frame if still short). Writes final/build/sec_NN_sync.mp4 (picture + voice)
and final/build/sync_NN.json (the new shot times).

Usage: studio/.venv/bin/python tools/voice_sync.py <job dir> [--only 1,2]
Needs qa/clips.json ({id, file, frames}) and shotlist.json sections[].shots[] with id + vo (yt-USiUp4kF3yE layout).
"""
import argparse, difflib, json, re, subprocess
from pathlib import Path
import numpy as np
from faster_whisper import WhisperModel

FPS, LEAD, TAIL = 30, 0.12, 0.3
TAGS = ['-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709']
NUM = {'2025': 'twenty twenty five', '2026': 'twenty twenty six', '2027': 'twenty twenty seven'}


def norm(t):
    t = re.sub(r'\[[^\]]+\]', ' ', t).lower().replace('-', ' ')
    for k, v in NUM.items():
        t = t.replace(k, v)
    return re.findall(r"[a-z0-9']+", t)


def pcm(f):
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', str(f), '-ar', '16000', '-ac', '1', '-f', 's16le', '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.int16).astype('float32') / 32768


def dur(p):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(p)],
                                capture_output=True, text=True).stdout)


def shot_starts(model, wav, shots):
    segs, _ = model.transcribe(pcm(wav), word_timestamps=True, beam_size=5)
    heard, times = [], []
    for s in segs:
        for w in s.words:
            for tok in norm(w.word):
                heard.append(tok); times.append(w.start)
    script, owner = [], []
    for i, sh in enumerate(shots):
        toks = norm(sh.get('vo', ''))
        script += toks; owner += [i] * len(toks)
    m = {}
    for blk in difflib.SequenceMatcher(None, script, heard, autojunk=False).get_matching_blocks():
        for k in range(blk.size):
            m[blk.a + k] = times[blk.b + k]
    starts = []
    for i in range(len(shots)):
        idx = [j for j, o in enumerate(owner) if o == i]
        t = next((m[j] for j in idx if j in m), None)      # first matched word of this shot's line
        if t is not None and idx and idx[0] not in m:          # first word missed: back off by the words before it
            first = next(j for j in idx if j in m)
            t = max(0.0, t - 0.32 * (first - idx[0]))
        starts.append(t)
    total = dur(wav)
    for i, t in enumerate(starts):                             # fill any shot with no matched words
        if t is None:
            prev = starts[i - 1] if i else 0.0
            nxt = next((x for x in starts[i + 1:] if x is not None), total)
            starts[i] = (prev + nxt) / 2
    starts = [0.0] + [max(0.0, t - LEAD) for t in starts[1:]]
    for i in range(1, len(starts)):                            # keep every shot at least 0.5 s
        starts[i] = max(starts[i], starts[i - 1] + 0.5)
    return starts, total


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('job'); ap.add_argument('--only')
    ap.add_argument('--expanded', action='store_true',
                    help='reference-length script: shots from expand/sections.json (+ expand/clips_new.json), '
                         'voice from voice/chatterbox_full, output to final/build_full')
    a = ap.parse_args()
    J = Path(a.job); B = J / ('final/build_full' if a.expanded else 'final/build'); B.mkdir(parents=True, exist_ok=True)
    clips = {c['id']: c for c in json.load(open(J / 'qa/clips.json'))}
    vdir = J / 'voice/chatterbox'
    if a.expanded:
        clips.update({c['id']: c for c in json.load(open(J / 'expand/clips_new.json'))})
        SL = json.load(open(J / 'expand/sections.json')); vdir = J / 'voice/chatterbox_full'
    else:
        SL = json.load(open(J / 'shotlist.json'))
    only = {int(x) for x in a.only.split(',')} if a.only else None
    model = WhisperModel('small.en', compute_type='int8')
    for s in SL['sections']:
        if only and s['idx'] not in only:
            continue
        wav = vdir / f"s{s['idx']:02d}_fit.wav"      # fitted to the reference length (fit_vo.py)
        tail = 0.0
        if not wav.exists():
            wav, tail = vdir / f"s{s['idx']:02d}.wav", TAIL
        if not wav.exists():
            print(f"s{s['idx']:02d}: no voice yet"); continue
        starts, total = shot_starts(model, wav, s['shots'])
        ends = starts[1:] + [total + tail]
        frames = [round(e * FPS) - round(b * FPS) for b, e in zip(starts, ends)]
        args = ['ffmpeg', '-v', 'error', '-y']; filt = []
        for i, (sh, need) in enumerate(zip(s['shots'], frames)):
            c = clips[sh['id']]; have = c['frames']
            k = min(1.25, max(0.6, need / have))
            args += ['-i', c['file']]
            f = (f'[{i}:v]setsar=1,format=yuv420p,setpts=PTS-STARTPTS,setpts=PTS*{k:.5f},fps={FPS}'
                 f',tpad=stop_mode=clone:stop={need},trim=end_frame={need},setpts=PTS-STARTPTS[v{i}]')
            filt.append(f)
        n = len(frames)
        args += ['-i', str(wav)]
        filt.append(''.join(f'[v{i}]' for i in range(n)) + f'concat=n={n}:v=1:a=0[vo]')
        filt.append(f'[{n}:a]aresample=48000,apad=whole_dur={sum(frames) / FPS:.3f}[ao]')
        out = B / f"sec_{s['idx']:02d}_sync.mp4"
        args += ['-filter_complex', ';'.join(filt), '-map', '[vo]', '-map', '[ao]', '-c:v', 'libx264', '-preset', 'medium',
                 '-crf', '14', '-pix_fmt', 'yuv420p', *TAGS, '-r', str(FPS), '-c:a', 'aac', '-b:a', '192k', '-shortest', str(out)]
        subprocess.run(args, check=True)
        rec = [{'id': sh['id'], 'start': round(b, 2), 'end': round(e, 2), 'vo': sh.get('vo', '')}
               for sh, b, e in zip(s['shots'], starts, ends)]
        json.dump(rec, open(B / f"sync_{s['idx']:02d}.json", 'w'), indent=1)
        print(f"s{s['idx']:02d}: {n} shots synced, {sum(frames) / FPS:.1f} s -> {out.name}", flush=True)


if __name__ == '__main__':
    main()
