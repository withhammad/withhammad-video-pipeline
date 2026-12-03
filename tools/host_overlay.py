"""Put the LEGO host on screen for a whole long video: the talking render final/avatar_full/sec_NN.mp4 (same length as
the section voice, from tools/host_render.sh) sits in a rounded, blue-edged window at the bottom right of every shot.

Usage: python3 tools/host_overlay.py <job dir> [--only 1,2]
Reads final/build_full/sec_NN_sync.mp4, writes final/build_host/sec_NN_sync.mp4 (picture + the untouched narration),
ready for tools/assemble_full.py <job> --src build_host.
Optional final/src/host.json:
  {"full": {"6": [27.22, 33.16]}       hide the window where the shot already is the full-screen host
   "corner_blur": [x, y, w, h]          blur an old corner wordmark before the window goes on top
   "wordmark": "final/build/wordmark.png", "wordmark_dy": -300}   re-stamp a full-frame wordmark PNG, moved up
"""
import argparse, json, subprocess
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

TAGS = ['-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709']
W, H, M, R, PAD = 512, 288, 40, 28, 18           # host window size, margin, corner radius, glow pad
X, Y = 1920 - W - M, 1080 - H - M


def assets(out):
    mask = Image.new('L', (W, H), 0); ImageDraw.Draw(mask).rounded_rectangle((0, 0, W - 1, H - 1), R, fill=255)
    mask.save(out / 'mask.png')
    glow = Image.new('RGBA', (W + 2 * PAD, H + 2 * PAD), (0, 0, 0, 0))
    ImageDraw.Draw(glow).rounded_rectangle((PAD - 4, PAD - 4, W + PAD + 3, H + PAD + 3), R + 4, fill=(40, 120, 255, 200))
    glow = glow.filter(ImageFilter.GaussianBlur(7))
    ImageDraw.Draw(glow).rounded_rectangle((PAD - 3, PAD - 3, W + PAD + 2, H + PAD + 2), R + 3,
                                           outline=(120, 180, 255, 255), width=3)
    glow.save(out / 'frame.png')


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('job'); ap.add_argument('--only'); a = ap.parse_args()
    J = Path(a.job).resolve(); BF, AV, OUT = J / 'final/build_full', J / 'final/avatar_full', J / 'final/build_host'
    OUT.mkdir(exist_ok=True); assets(OUT)
    cfg = json.load(open(J / 'final/src/host.json')) if (J / 'final/src/host.json').exists() else {}
    full = {int(k): v for k, v in cfg.get('full', {}).items()}
    idx = sorted(int(p.stem[4:6]) for p in BF.glob('sec_[0-9][0-9]_sync.mp4'))
    if a.only: idx = [i for i in idx if i in {int(x) for x in a.only.split(',')}]
    for i in idx:
        shot, host = BF / f'sec_{i:02d}_sync.mp4', AV / f'sec_{i:02d}.mp4'
        if not host.exists(): print('no host render for', i); continue
        hide = f":enable='not(between(t,{full[i][0]},{full[i][1]}))'" if i in full else ''
        ins = ['-i', str(shot), '-i', str(host), '-loop', '1', '-i', str(OUT / 'mask.png'), '-loop', '1', '-i', str(OUT / 'frame.png')]
        f, base = [], '[0:v]'
        if 'corner_blur' in cfg:
            x, y, w, h = cfg['corner_blur']
            f.append(f'[0:v]split[s0][s1];[s1]crop={w}:{h}:{x}:{y},gblur=sigma=13,'
                     f'colorchannelmixer=rr=.42:gg=.42:bb=.48[bl];[s0][bl]overlay={x}:{y}[cb]'); base = '[cb]'
        f.append(f'[1:v]fps=30,scale={W}:{H}:flags=lanczos,format=rgba[h];[2:v]format=gray,scale={W}:{H}[m];[h][m]alphamerge[hm]')
        f.append(f'{base}[3:v]overlay={X - PAD}:{Y - PAD}{hide}[b];[b][hm]overlay={X}:{Y}:eof_action=repeat{hide}[c]')
        last = '[c]'
        if 'wordmark' in cfg:
            ins += ['-loop', '1', '-i', str(J / cfg['wordmark'])]
            f.append(f"[c][4:v]overlay=0:{cfg.get('wordmark_dy', 0)}:shortest=1[d]"); last = '[d]'
        f.append(f'{last}format=yuv420p[v]')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', ';'.join(f), '-map', '[v]', '-map', '0:a',
                        '-c:v', 'libx264', '-preset', 'medium', '-crf', '15', '-pix_fmt', 'yuv420p', *TAGS, '-r', '30',
                        '-c:a', 'copy', '-shortest', str(OUT / f'sec_{i:02d}_sync.mp4')], check=True)
        print('host on', i, flush=True)


if __name__ == '__main__':
    main()
