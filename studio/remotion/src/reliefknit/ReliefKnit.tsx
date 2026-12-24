// Knitted dua reel: a cup tied up in dark yarn comes free. One continuous shot, words stitched in on the voice.
// Dua "out of the tightest hardship into the widest relief" (reference Dgx0sl4MKGn, its original voice, first sentence cut because
// it names the first Friday of Rajab). One shot: a cup tied up in dark yarn comes free and the whole room blooms on "the widest relief".
// Picture = Flow clip as frames (clip/%04d.jpg), words = knitted PNGs from build/yarn.py, sharp 2K plates under the clip at both ends.
import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, random, staticFile, useCurrentFrame} from 'remotion';
import WORDS from '../../../.local/jobs/wife-IbsyDXuTF/build/words.json';
import CUT from '../../../.local/jobs/wife-IbsyDXuTF/build/cut.json';

export const FPS = 30, FRAMES = 356;
type W = {line: string; i: number; file: string; x: number; y: number; w: number; h: number};
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const spring = (t: number) => (t <= 0 ? 0 : 1 - Math.exp(-t * 11) * Math.cos(t * 15));
const word = (l: string, i = 0) => (WORDS as W[]).find((w) => w.line === l && w.i === i)!;

/** one knitted word: stitched in from the reading side (wipe) with a small bounce, hangs and sways a little, drops out quickly */
const Word: React.FC<{l: string; i?: number; at: number; out?: number; s: number; rtl?: boolean; now?: boolean}> = ({l, i = 0, at, out = 99, s, rtl = true, now = false}) => {
  const m = word(l, i); if (!m) return null;
  const t = s - at, o = c01((s - out) / 0.22); if (t < 0 || o >= 1) return null;
  const u = now ? 1 : interpolate(t, [0, 0.34], [0, 1], {...cl, easing: Easing.out(Easing.cubic)}), k = now ? 1 : 0.72 + 0.28 * spring(t);
  const sway = Math.sin(s * 1.7 + m.x * 0.004) * 0.5, e = 14 + 8 * (1 - u);
  const edge = rtl ? `linear-gradient(to left, #000 ${u * 124 - e}%, transparent ${u * 124}%)` : `linear-gradient(to right, #000 ${u * 124 - e}%, transparent ${u * 124}%)`;
  return <Img src={staticFile(`words/${m.file}`)} style={{position: 'absolute', left: m.x, top: m.y, width: m.w, height: m.h, transformOrigin: '50% 0%',
    transform: `translateY(${o * o * 150}px) scale(${k * (1 - 0.12 * o)}) rotate(${sway}deg)`, opacity: 1 - o,
    WebkitMaskImage: u < 1 ? edge : undefined, maskImage: u < 1 ? edge : undefined, filter: 'drop-shadow(0 16px 14px rgba(20,8,14,.50)) drop-shadow(0 3px 3px rgba(20,8,14,.45))'}}/>;
};

/** when each word is said, in the cut sound (reference time minus 2.10 s) */
export const T = {a: [0.22, 0.80, 1.05, 1.56, 1.84], b: [3.02, 3.68, 3.92, 4.34], c: [5.44, 5.84, 6.28], d: [7.38, 7.98, 8.36, 8.78, 9.24], end: 10.15};
const DARK_END = 5.36;

/** soft wool fluff that drifts up in the light after the knot opens */
const Fluff: React.FC<{s: number}> = ({s}) => { const a = c01((s - 5.5) / 1.2); if (a <= 0) return null;
  return <>{Array.from({length: 26}, (_, i) => { const r = (k: string) => random(`${k}${i}`), sp = 60 + r('v') * 120, y = 3500 - ((s * sp + r('y') * 3600) % 3500), x = r('x') * 2160 + Math.sin(s * (0.5 + r('f')) + i) * 60, d = 10 + r('d') * 20;
    return <div key={i} style={{position: 'absolute', left: x, top: y, width: d, height: d, borderRadius: '50%', opacity: a * (0.35 + 0.45 * r('o')) * c01(y / 500),
      background: i % 3 ? 'radial-gradient(circle, #FFF6DC 0%, #FFE7A8 45%, transparent 72%)' : 'radial-gradient(circle, #FFFFFF 0%, #FFD9E4 45%, transparent 72%)'}}/>; })}</>; };

const Picture: React.FC<{f: number}> = ({f}) => {
  const s = f / FPS, n = (CUT as {frames: number[]}).frames[Math.min(f, (CUT as {frames: number[]}).frames.length - 1)];
  // the camera leans in while the yarn is tight and falls back when it opens; a small shake on "the tightest hardship"
  const hook = 0.24 * (1 - Easing.out(Easing.cubic)(c01(s / 0.75)));  // opens tight on the tied cup, pulls back fast
  const z = hook + (s < DARK_END ? 1.03 + 0.10 * Easing.inOut(Easing.cubic)(c01(s / DARK_END)) : interpolate(s, [DARK_END, DARK_END + 0.9, 11.9], [1.13, 1.02, 1.05], {...cl, easing: Easing.out(Easing.cubic)}));
  const tight = c01((s - 4.0) / 0.5) * c01((DARK_END - s) / 0.15), sx = Math.sin(f * 2.3) * 7 * tight, sy = Math.cos(f * 2.9) * 6 * tight;
  return <AbsoluteFill style={{transform: `translate(${sx}px,${sy}px) scale(${z})`, transformOrigin: '50% 64%'}}>
    <Img src={staticFile(`clip/${String(n).padStart(4, '0')}.jpg`)} style={{position: 'absolute', width: 2160, height: 3840, objectFit: 'cover'}}/>
  </AbsoluteFill>;
};

export const ReliefKnit: React.FC = () => {
  const f = useCurrentFrame(), s = f / FPS, L = 5.08, bright = s >= DARK_END;
  const flash = c01(1 - Math.abs(s - DARK_END - 0.05) / 0.28), ray = c01((s - DARK_END) / 0.4) * c01((7.6 - s) / 1.4);
  return <AbsoluteFill style={{background: '#2A2226', overflow: 'hidden'}}>
    <Picture f={f}/>
    <AbsoluteFill style={{background: 'radial-gradient(120% 70% at 50% 62%, transparent 40%, rgba(16,10,22,.55) 100%)', opacity: 0.9 * c01((DARK_END + 0.3 - s) / 0.35)}}/>
    <AbsoluteFill style={{background: 'radial-gradient(60% 42% at 50% 24%, rgba(255,232,170,.75), transparent 100%)', opacity: ray * 0.75, mixBlendMode: 'screen'}}/>
    <Fluff s={s}/>
    {/* the title: on screen from the very first frame */}
    {[0, 1].map((i) => <Word key={`t${i}`} l="t0" i={i} at={0} out={L} s={s} now/>)}
    {bright && [0, 1].map((i) => <Word key={`u${i}`} l="t1" i={i} at={DARK_END + 0.02 + i * 0.06} s={s}/>)}
    {[0, 1, 2].map((i) => <Word key={`a${i}`} l="a1" i={i} at={T.a[i] - 0.1} out={2.82} s={s}/>)}{[0, 1].map((i) => <Word key={`aa${i}`} l="a2" i={i} at={T.a[3 + i] - 0.1} out={2.82} s={s}/>)}
    {[0, 1].map((i) => <Word key={`b${i}`} l="b1" i={i} at={T.b[i] - 0.1} out={L} s={s}/>)}{[0, 1].map((i) => <Word key={`bb${i}`} l="b2" i={i} at={T.b[2 + i] - 0.1} out={L} s={s}/>)}
    {[0, 1].map((i) => <Word key={`c${i}`} l="c1" i={i} at={T.c[i] - 0.08} out={7.16} s={s}/>)}<Word l="c2" at={T.c[2] - 0.1} out={7.16} s={s}/>
    {[0, 1].map((i) => <Word key={`d${i}`} l="d1" i={i} at={T.d[i] - 0.1} s={s}/>)}{[0, 1, 2].map((i) => <Word key={`dd${i}`} l="d2" i={i} at={T.d[2 + i] - 0.1} s={s}/>)}
    <Word l="ea" at={0} out={2.82} s={s} rtl={false} now/><Word l="eb" at={3.1} out={L} s={s} rtl={false}/><Word l="ec" at={5.55} out={7.16} s={s} rtl={false}/><Word l="ed" at={7.5} out={T.end} s={s} rtl={false}/>
    <Word l="cta" at={T.end + 0.14} s={s} rtl={false}/>
    <AbsoluteFill style={{background: '#FFF3D2', opacity: flash * 0.34}}/>
  </AbsoluteFill>;
};

/** cover: the same cup, left half tied up tight, right half free, joined by a golden cross-stitch seam */
export const Cover: React.FC<{four: boolean}> = ({four}) => {
  const dy = four ? -470 : 0, top = 1240, bot = 920, X = (y: number) => top + ((bot - top) * y) / 3840, zoom: React.CSSProperties = {position: 'absolute', width: 2160, height: 3840, objectFit: 'cover'};
  const pic = <><Img src={staticFile('plates/relief_2k.jpg')} style={{...zoom, filter: 'saturate(1.18) contrast(1.04) brightness(1.03)'}}/>
    <Img src={staticFile('plates/tight_2k.jpg')} style={{...zoom, clipPath: `polygon(0 0, ${top}px 0, ${bot}px 3840px, 0 3840px)`, filter: 'contrast(1.10) brightness(.86) saturate(1.05)'}}/>
    <svg width={2160} height={3840} style={{position: 'absolute', filter: 'drop-shadow(0 10px 8px rgba(20,8,14,.6))'}}>
      {Array.from({length: 50}, (_, i) => { const y = i * 80, x = X(y); return <g key={i} strokeLinecap="round">{[[-1, 0], [1, 0]].map(([d]) => <g key={d}>
        <path d={`M ${x - 34 * d} ${y} L ${x + 34 * d} ${y + 62}`} stroke="#8A5A14" strokeWidth={24}/><path d={`M ${x - 34 * d} ${y} L ${x + 34 * d} ${y + 62}`} stroke="#F2BE55" strokeWidth={17}/>
        <path d={`M ${x - 32 * d - 3} ${y - 1} L ${x + 30 * d - 3} ${y + 57}`} stroke="#FFE7A6" strokeWidth={4} strokeDasharray="9 9"/></g>)}</g>; })}</svg></>;
  return <AbsoluteFill style={{overflow: 'hidden', background: '#2A2226'}}><div style={{position: 'absolute', left: 0, top: dy, width: 2160, height: 3840}}>
    <div style={{position: 'absolute', inset: 0, transform: 'scale(1.06)', transformOrigin: '50% 70%'}}>{pic}</div>
    {(['k1', 'k2', 'k3', 'k4', 'k5'] as const).flatMap((l) => (WORDS as W[]).filter((w) => w.line === l).map((m) => <Img key={m.file} src={staticFile(`words/${m.file}`)} style={{position: 'absolute', left: m.x, top: m.y - (l === 'k5' && four ? 170 : 0),
      width: m.w, height: m.h, filter: 'drop-shadow(0 18px 16px rgba(20,8,14,.55)) drop-shadow(0 4px 3px rgba(20,8,14,.5))'}}/>))}
  </div></AbsoluteFill>;
};
