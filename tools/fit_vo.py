"""Fit each section's narration so the finished video runs exactly as long as the reference.

Owner 2026-12-03: "per video should be same duration as reference".
Section slot = target_sec x (reference length - cards/end card) / sum(target_sec). The voice is slowed gently
(atempo, never below 0.92x), then the rest of the gap goes into the natural pauses between sentences (longer pauses
get more, each at most +1.0 s); anything left is silence at the very end. Too long: sped up to at most 1.10x.

Usage: python3 tools/fit_vo.py <job dir> --ref 834.2 --other 26.5 [--only 1,2]
Writes voice/chatterbox/sNN_fit.wav (exactly the slot length) and voice/chatterbox/fit.json.
"""
import argparse, json, subprocess
from pathlib import Path
import numpy as np

SR = 24000


def load(f, tempo=1.0):
    af = ['-af', f'atempo={tempo:.5f}'] if abs(tempo - 1) > 1e-4 else []
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', str(f), *af, '-ar', str(SR), '-ac', '1', '-f', 's16le', '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.int16).astype('float32') / 32768


def save(f, x):
    pcm = (np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes()
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', str(f)],
                   input=pcm, check=True)


def pauses(x, win=0.02, db=-40, min_len=0.1):
    n = int(SR * win); k = len(x) // n
    rms = 20 * np.log10(np.sqrt((x[:k * n].reshape(k, n) ** 2).mean(1)) + 1e-9)
    quiet = rms < db; out = []; i = 0
    while i < k:
        if quiet[i]:
            j = i
            while j < k and quiet[j]:
                j += 1
            if (j - i) * win >= min_len and i > 0 and j < k:      # interior pauses only
                out.append(((i + j) // 2 * n, (j - i) * win))
            i = j
        else:
            i += 1
    return out


def fit(src, slot):
    D = len(load(src)) / SR
    tempo = min(1.10, D / slot) if D > slot else max(0.92, D / slot)
    x = load(src, tempo); extra = slot - len(x) / SR
    if extra > 0:
        ps = pauses(x)
        if ps:
            w = np.array([p[1] for p in ps]); add = np.minimum(extra * w / w.sum(), 1.0)
            parts, last = [], 0
            for (at, _), a in zip(ps, add):
                parts += [x[last:at], np.zeros(int(a * SR), 'float32')]; last = at
            parts.append(x[last:]); x = np.concatenate(parts)
    n = int(round(slot * SR))
    x = np.concatenate([x, np.zeros(max(0, n - len(x)), 'float32')])[:n]
    return x, {'voice_sec': round(D, 2), 'slot_sec': round(slot, 2), 'tempo': round(tempo, 3)}


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('job'); ap.add_argument('--ref', type=float, required=True)
    ap.add_argument('--other', type=float, default=0.0); ap.add_argument('--only'); a = ap.parse_args()
    J = Path(a.job); d = J / 'voice/chatterbox'
    secs = json.load(open(J / 'voice/sections.json'))['sections']
    tg = {s['idx']: s.get('target_sec') or s.get('targetSec') or s.get('target_seconds') for s in secs}
    scale = (a.ref - a.other) / sum(tg.values())
    only = {int(x) for x in a.only.split(',')} if a.only else None
    fp = d / 'fit.json'; rep = json.load(open(fp)) if fp.exists() else {}
    for i, t in tg.items():
        src = d / f's{i:02d}.wav'
        if (only and i not in only) or not src.exists():
            continue
        x, r = fit(src, t * scale); save(d / f's{i:02d}_fit.wav', x); rep[str(i)] = r
        print(f's{i:02d}: voice {r["voice_sec"]} s -> {r["slot_sec"]} s (tempo {r["tempo"]})', flush=True)
    json.dump(rep, open(fp, 'w'), indent=1)


if __name__ == '__main__':
    main()
