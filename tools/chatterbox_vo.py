"""Narrate a long video's voice/sections.json in Hammad's cloned voice with Chatterbox (Resemble AI, MIT, local, free).

Owner OK 2026-12-03 ("Yes, use it") after hearing the side-by-side test against his HeyGen voice.

Usage (Chatterbox lives in its own env):
  PYTORCH_ENABLE_MPS_FALLBACK=1 ~/tools/chatterbox/.venv/bin/python tools/chatterbox_vo.py <job dir> [--only 1,2] [--ref ref.wav]

Writes <job>/voice/chatterbox/sNN.wav (one per section, 24 kHz mono) and <job>/voice/chatterbox/report.json.
Skips sections already written, so a stopped run resumes. Words are checked afterwards with check_vo.py.
"""
import argparse, json, re, sys, time
from pathlib import Path

DEFAULT_REF = Path.home() / 'tools/chatterbox/ref_hammad_referral_v4.wav'
TEXT_KEYS = ('spoken_text', 'heygenText', 'heygen_text', 'tagged_text', 'text')
GAP = 0.16          # pause between chunks, seconds
MAX_CHARS = 220     # Chatterbox keeps its prosody best on short chunks


def spoken(sec, pron):
    t = next(sec[k] for k in TEXT_KEYS if sec.get(k))
    t = re.sub(r'\[[^\]]+\]\s*', '', t)                       # HeyGen v3 tags
    for k, v in sorted(pron.items(), key=lambda kv: -len(kv[0])):
        v = re.sub(r'\s*\(.*\)$', '', v)
        t = re.sub(r'(?<![\w.])' + re.escape(k) + r'(?![\w])', v, t)
    t = re.sub(r'\b([A-Z]{4,})\b', lambda m: m.group(1).capitalize(), t)   # shouty caps -> normal word
    return re.sub(r'\s+', ' ', t).strip()


def chunks(text):
    out, cur = [], ''
    for s in re.split(r'(?<=[.!?])\s+', text):
        if cur and len(cur) + len(s) + 1 > MAX_CHARS:
            out.append(cur); cur = s
        else:
            cur = (cur + ' ' + s).strip()
    if cur:
        out.append(cur)
    final = []
    for c in out:                                              # split any over-long sentence on commas
        while len(c) > MAX_CHARS + 80:
            cut = c.rfind(', ', 0, MAX_CHARS)
            if cut < 40:
                break
            final.append(c[:cut + 1]); c = c[cut + 2:]
        final.append(c)
    return final


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('job'); ap.add_argument('--only'); ap.add_argument('--ref', default=str(DEFAULT_REF))
    ap.add_argument('--exaggeration', type=float, default=0.7); ap.add_argument('--cfg', type=float, default=0.4)
    ap.add_argument('--expanded', action='store_true', help='read expand/sections.json (reference-length script), write voice/chatterbox_full/')
    a = ap.parse_args()
    job = Path(a.job); vs = json.load(open(job / 'voice/sections.json'))
    pron = vs.get('pronunciation') or {}
    if not isinstance(pron, dict):      # list form = already spelled out in heygenText
        pron = {}
    out = job / 'voice/chatterbox'
    if a.expanded:
        vs = json.load(open(job / 'expand/sections.json')); out = job / 'voice/chatterbox_full'
    out.mkdir(parents=True, exist_ok=True)
    only = {int(x) for x in a.only.split(',')} if a.only else None

    import torch, torchaudio as ta
    from chatterbox.tts import ChatterboxTTS
    dev = 'mps' if torch.backends.mps.is_available() else 'cpu'
    model = ChatterboxTTS.from_pretrained(device=dev)
    rep_p = out / 'report.json'
    rep = json.load(open(rep_p)) if rep_p.exists() else {}
    for sec in vs['sections']:
        i = sec['idx']
        if only and i not in only:
            continue
        f = out / f's{i:02d}.wav'
        if f.exists():
            continue
        text = spoken(sec, pron); t0 = time.time(); parts = []
        for c in chunks(text):
            for attempt in range(3):              # GPU memory is shared with Blender/renders: free and retry on OOM
                try:
                    torch.manual_seed(1234)
                    w = model.generate(c, audio_prompt_path=a.ref, exaggeration=a.exaggeration, cfg_weight=a.cfg)
                    break
                except RuntimeError as e:
                    if 'out of memory' not in str(e) or attempt == 2:
                        raise
                    if dev == 'mps':
                        torch.mps.empty_cache()
                    time.sleep(60)
            if dev == 'mps':
                torch.mps.empty_cache()
            parts += [w.cpu(), torch.zeros(1, int(model.sr * GAP))]
        wav = torch.cat(parts[:-1], 1)
        ta.save(str(f), wav, model.sr)
        target = sec.get('target_sec') or sec.get('targetSec') or sec.get('target_seconds')
        rep[str(i)] = {'file': f.name, 'sec': round(wav.shape[1] / model.sr, 2), 'target_sec': target,
                       'gen_sec': round(time.time() - t0, 1), 'spoken': text}
        json.dump(rep, open(rep_p, 'w'), indent=1)
        print(f'{job.name} s{i:02d}: {rep[str(i)]["sec"]} s (target {target}) in {rep[str(i)]["gen_sec"]} s', flush=True)


if __name__ == '__main__':
    sys.exit(main())
