"""Assemble a long video from the voice-synced sections (voice_sync.py --expanded): chapter card before each chapter
section, the synced section (picture + voice), the end card; voice loudness to -14 LUFS / -1.5 dBTP; YouTube chapters
from the real durations.

Usage: python3 tools/assemble_full.py <job dir> [--src build_host]   (sections from final/<src>, default build_full)
Needs final/build_full/sec_NN_sync.mp4, final/build/card_sNN.mp4 + endcard.mp4, final/src/chapters.json
({before_section, title?, chapter?, card?}; card: false = chapter mark only, no card), expand/sections.json. Writes final/master_full_1080p.mp4 and final/chapters_full.txt.
"""
import json, subprocess, sys
from pathlib import Path

TAGS = ['-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709']


def dur(p):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(p)],
                                capture_output=True, text=True).stdout)


def with_silence(src, dst):
    """Cards are picture only: give them a silent 48 kHz stereo track so concat keeps the audio in step."""
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(src), '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo',
                    '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', str(dst)],
                   check=True)


def norm_section(src, dst):
    """Same audio format for every part (48 kHz stereo AAC) so the concat demuxer joins cleanly."""
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(src), '-map', '0:v', '-map', '0:a', '-c:v', 'copy',
                    '-af', 'aresample=48000', '-ac', '2', '-c:a', 'aac', '-b:a', '192k', str(dst)], check=True)


def ts(sec):
    sec = int(sec)
    return f'{sec // 60}:{sec % 60:02d}' if sec < 3600 else f'{sec // 3600}:{sec % 3600 // 60:02d}:{sec % 60:02d}'


def main():
    J = Path(sys.argv[1]).resolve(); BF = J / 'final/build_full'; B = J / 'final/build'
    SRC = J / 'final' / (sys.argv[sys.argv.index('--src') + 1] if '--src' in sys.argv else 'build_full'); P = SRC / 'parts'
    P.mkdir(exist_ok=True)
    secs = json.load(open(J / 'expand/sections.json'))['sections']
    CH = {c['before_section']: c for c in json.load(open(J / 'final/src/chapters.json'))}
    order, chapters, t = [], [], 0.0
    for s in secs:
        i = s['idx']
        if i in CH:
            chapters.append((t, CH[i].get('chapter') or CH[i].get('title') or s['title']))
            if CH[i].get('card', True):
                card = P / f'card_s{i:02d}.mp4'; with_silence(B / f'card_s{i:02d}.mp4', card); order.append(card); t += dur(card)
        elif i == 1:
            old = J / 'final/chapters.txt'      # the first chapter has no card: reuse its title from the earlier cut
            first = old.read_text().splitlines()[0].split(' ', 1)[1] if old.exists() else s['title']
            chapters.append((0.0, first))
        part = P / f'sec_{i:02d}.mp4'; norm_section(SRC / f'sec_{i:02d}_sync.mp4', part); order.append(part)
        t += dur(part)
    end = P / 'endcard.mp4'; with_silence(B / 'endcard.mp4', end); order.append(end)
    (BF / 'concat.txt').write_text(''.join(f"file '{p}'\n" for p in order))
    joined = BF / 'joined.mp4'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', str(BF / 'concat.txt'),
                    '-c', 'copy', str(joined)], check=True)
    out = J / 'final/master_full_1080p.mp4'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(joined), '-vf', 'fps=30,format=yuv420p',
                    '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '48000',
                    '-c:v', 'libx264', '-profile:v', 'high', '-level', '4.1', '-preset', 'slow', '-crf', '17',
                    '-pix_fmt', 'yuv420p', *TAGS, '-r', '30', '-g', '60', '-c:a', 'aac', '-b:a', '192k',
                    '-movflags', '+faststart', str(out)], check=True)
    lines = [f'{ts(a)} {b}' for a, b in chapters]
    (J / 'final/chapters_full.txt').write_text('\n'.join(lines) + '\n')
    print(f'master {out} {dur(out):.2f} s'); print('\n'.join(lines))


if __name__ == '__main__':
    main()
