"""Check Chatterbox narration word by word against the script (faster-whisper small.en, local).

Usage: studio/.venv/bin/python tools/check_vo.py <job dir> [--only 1,2]
Prints each section's word match % and the words that differ; writes <job>/voice/chatterbox/check.json.
"""
import argparse, difflib, json, re, subprocess, wave
from pathlib import Path
import numpy as np
from faster_whisper import WhisperModel

NUM = {'2026': 'twenty twenty six', '2027': 'twenty twenty seven', '2031': 'twenty thirty one'}


def norm(t):
    t = t.lower().replace('-', ' ')
    for k, v in NUM.items():
        t = t.replace(k, v)
    return re.findall(r"[a-z0-9']+", t)


def load(f):
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', str(f), '-ar', '16000', '-ac', '1', '-f', 's16le', '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.int16).astype('float32') / 32768


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('job'); ap.add_argument('--only'); ap.add_argument('--dir', default='voice/chatterbox')
    a = ap.parse_args()
    d = Path(a.job) / a.dir; rep = json.load(open(d / 'report.json'))
    only = {x for x in a.only.split(',')} if a.only else None
    m = WhisperModel('small.en', compute_type='int8'); res = {}
    for k, r in sorted(rep.items(), key=lambda kv: int(kv[0])):
        if only and k not in only:
            continue
        segs, _ = m.transcribe(load(d / r['file']), beam_size=5)
        heard = ' '.join(s.text for s in segs)
        A, B = norm(r['spoken']), norm(heard)
        sm = difflib.SequenceMatcher(None, A, B)
        diffs = [(' '.join(A[i1:i2]), ' '.join(B[j1:j2])) for op, i1, i2, j1, j2 in sm.get_opcodes() if op != 'equal']
        res[k] = {'match': round(sm.ratio() * 100, 1), 'diffs': diffs}
        print(f"s{int(k):02d} {res[k]['match']}%  {diffs[:8]}")
    json.dump(res, open(d / 'check.json', 'w'), indent=1)


if __name__ == '__main__':
    main()
