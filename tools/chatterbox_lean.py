"""Hammad's cloned voice for one or more jobs, in steps that never hold both big models at once (16 GB Mac, often busy).

Same voice, same settings and same output files as chatterbox_vo.py, but the speech model runs in half precision
and is thrown away before the sound model loads.

  PYTORCH_ENABLE_MPS_FALLBACK=1 ~/tools/chatterbox/.venv/bin/python tools/chatterbox_lean.py <job dir>:1,4,6 [<job dir>:2,3 ...]

Writes <job>/voice/chatterbox/sNN.wav and report.json. Lines already written are skipped, so a stopped run resumes.
"""
import gc, json, os, sys, time
from pathlib import Path
os.environ.update(PYTORCH_ENABLE_MPS_FALLBACK='1', HF_HUB_OFFLINE='1', TRANSFORMERS_OFFLINE='1', TOKENIZERS_PARALLELISM='false')
sys.path.insert(0, str(Path(__file__).resolve().parent))
from chatterbox_vo import DEFAULT_REF, GAP, chunks, spoken

EXAGGERATION, CFG = 0.7, 0.4
T0 = time.time()
say = lambda *a: print(f'{time.time()-T0:7.1f}s', *a, flush=True)


def main():
    todo = []
    for arg in sys.argv[1:]:
        d, _, only = arg.partition(':'); job = Path(d); vs = json.load(open(job / 'voice/sections.json'))
        pron = vs.get('pronunciation') or {}; pron = pron if isinstance(pron, dict) else {}
        only = {int(x) for x in only.split(',')} if only else None
        out = job / 'voice/chatterbox'; (out / 'tokens').mkdir(parents=True, exist_ok=True)
        for s in vs['sections']:
            if (only is None or s['idx'] in only) and not (out / f"s{s['idx']:02d}.wav").exists():
                todo.append((job, out, s['idx'], spoken(s, pron)))
    if not todo:
        print('every line is already recorded'); return
    import numpy as np, torch, torch.nn.functional as F, torchaudio as ta
    from safetensors import safe_open
    from safetensors.torch import load_file
    from chatterbox.tts import Conditionals, punc_norm
    from chatterbox.models.t3.modules.cond_enc import T3Cond
    dev = 'mps' if torch.backends.mps.is_available() else 'cpu'
    ck = next((Path.home() / '.cache/huggingface/hub/models--ResembleAI--chatterbox/snapshots').glob('*/t3_cfg.safetensors')).parent
    cond = Path.home() / 'tools/chatterbox' / f'{DEFAULT_REF.stem}.conds.pt'

    def free():
        gc.collect(); dev == 'mps' and torch.mps.empty_cache()

    def sound_model():
        from chatterbox.models.s3gen import S3Gen
        m = S3Gen(); m.load_state_dict(load_file(ck / 's3gen.safetensors'), strict=False); return m.to(dev).eval()

    if not cond.exists():
        import librosa
        from chatterbox.models.voice_encoder import VoiceEncoder
        s = sound_model(); ve = VoiceEncoder(); ve.load_state_dict(load_file(ck / 've.safetensors')); ve.to(dev).eval()
        w, _ = librosa.load(DEFAULT_REF, sr=24000); w16 = librosa.resample(w, orig_sr=24000, target_sr=16000)
        with torch.inference_mode():
            g = s.embed_ref(w[:240000], 24000, device=dev); tk, _ = s.tokenizer.forward([w16[:96000]], max_len=150)
            emb = torch.from_numpy(ve.embeds_from_wavs([w16], sample_rate=16000)).mean(axis=0, keepdim=True)
        t3c = T3Cond(speaker_emb=emb, cond_prompt_speech_tokens=torch.atleast_2d(tk), emotion_adv=EXAGGERATION*torch.ones(1, 1, 1)).to(device='cpu')
        Conditionals(t3c, {k: (x.detach().cpu() if torch.is_tensor(x) else x) for k, x in g.items()}).save(cond)
        del s, ve; free(); say('voice profile saved')
    C = Conditionals.load(cond)

    def tokfile(out, i, k): return out / 'tokens' / f's{i:02d}-{k}.npy'
    need = [(out, i, k, c) for _, out, i, text in todo for k, c in enumerate(chunks(text)) if not tokfile(out, i, k).exists()]
    if need:
        from chatterbox.models.t3 import T3
        from chatterbox.models.tokenizers import EnTokenizer
        half = torch.float16; torch.set_default_dtype(half); t3 = T3(); torch.set_default_dtype(torch.float32)
        own = t3.state_dict()
        with safe_open(str(ck / 't3_cfg.safetensors'), framework='pt') as f:
            assert set(f.keys()) == set(own), 'model file does not match'
            for k in f.keys(): own[k].copy_(f.get_tensor(k))
        t3.to(dev).eval(); hd = t3.speech_head
        t3.speech_head = type('H', (torch.nn.Module,), {'forward': lambda self, x: hd(x).float(), 'weight': property(lambda self: hd.weight)})()
        tok = EnTokenizer(str(ck / 'tokenizer.json')); say('speech model ready,', len(need), 'takes to make')
        c0 = T3Cond(speaker_emb=C.t3.speaker_emb.to(half), cond_prompt_speech_tokens=C.t3.cond_prompt_speech_tokens, emotion_adv=(EXAGGERATION*torch.ones(1, 1, 1)).to(half)).to(device=dev)
        for out, i, k, text in need:
            t = time.time(); torch.manual_seed(1234)
            x = tok.text_to_tokens(punc_norm(text)).to(dev); x = torch.cat([x, x])
            x = F.pad(F.pad(x, (1, 0), value=t3.hp.start_text_token), (0, 1), value=t3.hp.stop_text_token)
            with torch.inference_mode():
                y = t3.inference(t3_cond=c0, text_tokens=x, max_new_tokens=600, temperature=.8, cfg_weight=CFG, repetition_penalty=1.2, min_p=.05, top_p=1.0)[0]
            np.save(tokfile(out, i, k), y.cpu().numpy()); free(); say(f's{i:02d}-{k}', len(y), 'tokens in', round(time.time()-t, 1), 's |', text)
        del t3, own, hd; free()
    import perth
    from chatterbox.models.s3tokenizer import drop_invalid_tokens
    s = sound_model(); wm = perth.PerthImplicitWatermarker(); say('sound model ready')
    ref = {k: (x.to(dev) if torch.is_tensor(x) else x) for k, x in C.gen.items()}
    for job, out, i, text in todo:
        t = time.time(); parts = []
        for k, _ in enumerate(chunks(text)):
            y = drop_invalid_tokens(torch.from_numpy(np.load(tokfile(out, i, k)))); y = y[y < 6561].to(dev)
            with torch.inference_mode(): w, _ = s.inference(speech_tokens=y, ref_dict=ref)
            w = wm.apply_watermark(w.squeeze(0).detach().cpu().numpy(), sample_rate=24000); parts += [torch.from_numpy(w).unsqueeze(0), torch.zeros(1, int(24000*GAP))]
        wav = torch.cat(parts[:-1], 1); ta.save(str(out / f's{i:02d}.wav'), wav, 24000); free()
        rp = out / 'report.json'; rep = json.load(open(rp)) if rp.exists() else {}
        rep[str(i)] = {'file': f's{i:02d}.wav', 'sec': round(wav.shape[1]/24000, 2), 'gen_sec': round(time.time()-t, 1), 'spoken': text}; json.dump(rep, open(rp, 'w'), indent=1)
        say(job.name, f's{i:02d}', rep[str(i)]['sec'], 's')
    print('DONE', flush=True)


if __name__ == '__main__':
    main()
