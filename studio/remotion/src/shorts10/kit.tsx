// Shared motion kit for the With Hammad "one lesson" shorts (16 Dec 2026): a persistent 3D stage, a moving camera,
// word-timed captions, a two-line hook from frame 0 and one follow end card. Every reel brings its own colour and story.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
export const FPS = 30, END = 2.9;
export const F = 'CpInter, -apple-system, Arial', M = 'CpMono, Menlo, monospace', S = 'CpSerif, Georgia, serif';
export type Word = [string, number, number];
export const cl = (x: number) => Math.max(0, Math.min(1, x));
export const eo = (x: number) => 1 - Math.pow(1 - cl(x), 3);
export const io = (x: number) => { const c = cl(x); return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2; };
export const pop = (t: number, at: number, d = 0.34) => { const x = cl((t - at) / d); if (x <= 0) return 0; const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
export const slam = (t: number, at: number) => { const x = cl((t - at) / 0.2); return x <= 0 ? 0 : 2.6 - 1.6 * eo(x); };
export const key = (t: number, ks: [number, number][], d = 0.6) => { let v = ks[0][1]; for (let i = 1; i < ks.length; i++) if (t >= ks[i][0]) v = v + (ks[i][1] - v) * io((t - ks[i][0]) / d); return v; };
export type Cam = [number, number, number, number, number, number?]; // t, x, y, scale, rotateY, rotateX
export const Stage: React.FC<{t: number; cam: Cam[]; children: React.ReactNode; shake?: number[]}> = ({t, cam, children, shake = []}) => {
  const k = (i: number) => key(t, cam.map((c) => [c[0], (c[i] ?? 0) as number]), 0.75);
  const drift = Math.sin(t * 0.9) * 1.6; let sx = 0, sy = 0;
  shake.forEach((s) => { const a = t - s; if (a > 0 && a < 0.4) { sx += Math.sin(a * 90) * 16 * (1 - a / 0.4); sy += Math.cos(a * 70) * 12 * (1 - a / 0.4); } });
  return <AbsoluteFill style={{perspective: 2000, perspectiveOrigin: '50% 45%'}}>
    <div style={{position: 'absolute', left: 540, top: 860, width: 0, height: 0, transformStyle: 'preserve-3d',
      transform: `translate(${sx}px,${sy}px) scale(${k(3) + 0.004 * Math.sin(t * 1.3)}) rotateY(${k(4) + drift}deg) rotateX(${k(5) + Math.cos(t * 0.7)}deg) translate(${-k(1)}px,${-k(2)}px)`}}>{children}</div>
  </AbsoluteFill>;
};
// world coordinates: (0,0) is the centre of the stage
export const At: React.FC<{x: number; y: number; w: number; p?: number; z?: number; rot?: number; from?: [number, number]; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, p = 1, z = 0, rot = 0, from = [0, 90], style, children}) =>
  p <= 0 ? null : <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, opacity: cl(p * 1.6), transform: `translate3d(${from[0] * (1 - p)}px,${from[1] * (1 - p)}px,${z}px) rotate(${rot}deg) scale(${0.9 + 0.1 * p})`, ...style}}>{children}</div>;
export const Card: React.FC<{bg?: string; color?: string; pad?: string; r?: number; glow?: string; style?: React.CSSProperties; children?: React.ReactNode}> = ({bg = '#fff', color = '#10131c', pad = '34px 40px', r = 36, glow, style, children}) =>
  <div style={{background: bg, color, borderRadius: r, padding: pad, fontFamily: F, fontWeight: 700, boxShadow: `0 50px 100px #0007${glow ? `, 0 0 0 8px ${glow}, 0 0 90px ${glow}` : ''}`, ...style}}>{children}</div>;
export const Lab: React.FC<{c: string; children: React.ReactNode; s?: number}> = ({c, children, s = 30}) => <div style={{fontSize: s, fontWeight: 800, letterSpacing: 2, color: c, marginBottom: 12}}>{children}</div>;
export const Stamp: React.FC<{t: number; at: number; x: number; y: number; c: string; rot?: number; size?: number; z?: number; children: React.ReactNode}> = ({t, at, x, y, c, rot = -9, size = 130, z = 60, children}) => {
  const s = slam(t, at); if (!s) return null;
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate3d(-50%,-50%,${z}px) rotate(${rot}deg) scale(${s})`, opacity: cl((t - at) / 0.08), fontFamily: F, fontWeight: 800, fontSize: size, letterSpacing: -2, color: '#fff', background: c, border: '8px solid #fff', borderRadius: 30, padding: '10px 44px 16px', whiteSpace: 'nowrap', boxShadow: `0 30px 70px #0009, 0 0 100px ${c}`}}>{children}</div>;
};
export const Hi: React.FC<{p: number; c: string; on?: string; children: React.ReactNode}> = ({p, c, on = '#fff', children}) => // marker that wipes in behind the words
  <span style={{backgroundImage: `linear-gradient(${c},${c})`, backgroundRepeat: 'no-repeat', backgroundSize: `${cl(p) * 100}% 100%`, color: p > 0.5 ? on : undefined, borderRadius: 12, padding: '0 10px', margin: '0 -6px', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>{children}</span>;
export const Mark: React.FC<{ok: boolean; p: number; s?: number}> = ({ok, p, s = 90}) => <div style={{width: s, height: s, borderRadius: s, background: ok ? '#12b76a' : '#f0322e', transform: `scale(${p})`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 12px 30px #0006'}}>
  <svg width={s * 0.56} height={s * 0.56} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={4.2} strokeLinecap="round" strokeLinejoin="round">{ok ? <path d="M4 13l5 5L20 6" /> : <path d="M5 5l14 14M19 5L5 19" />}</svg></div>;
export const Cursor: React.FC<{x: number; y: number; down?: number}> = ({x, y, down = 0}) => <svg width={96} height={96} viewBox="0 0 24 24" style={{position: 'absolute', left: x, top: y, transform: `translateZ(90px) scale(${1 - 0.2 * down})`, filter: 'drop-shadow(0 12px 14px #0008)'}}><path d="M4 2l15 11-7 1-3.6 7z" fill="#111" stroke="#fff" strokeWidth={1.6} strokeLinejoin="round" /></svg>;
export const typed = (s: string, t: number, at: number, d: number) => s.slice(0, Math.floor(cl((t - at) / d) * s.length));
export const Bg: React.FC<{t: number; a: string; b: string; c: string}> = ({t, a, b, c}) => <AbsoluteFill style={{background: b}}>
  <div style={{position: 'absolute', width: 1500, height: 1500, left: -300 + Math.sin(t * 0.5) * 160, top: 60 + Math.cos(t * 0.4) * 120, borderRadius: 1500, background: `radial-gradient(closest-side, ${a}, transparent)`}} />
  <div style={{position: 'absolute', width: 1200, height: 1200, left: 200 - Math.sin(t * 0.4) * 200, top: 980 + Math.sin(t * 0.6) * 100, borderRadius: 1200, background: `radial-gradient(closest-side, ${c}, transparent)`}} />
  <AbsoluteFill style={{backgroundImage: 'linear-gradient(#ffffff0d 2px,transparent 2px),linear-gradient(90deg,#ffffff0d 2px,transparent 2px)', backgroundSize: '90px 90px', backgroundPosition: `0 ${(t * 22) % 90}px`}} />
</AbsoluteFill>;
export type Spec = {id: string; words: Word[]; dur: number; bg: [string, string, string]; hook: [string, string]; hookEnd: number; pill: string; pillInk?: string; hot: RegExp; fix?: Record<number, string>; end: [string, string]; why: string; ask: string; Scene: React.FC<{t: number}>};
const Hook: React.FC<{t: number; s: Spec}> = ({t, s}) => { const o = cl((s.hookEnd - t) / 0.18); if (o <= 0) return null; const sz = (x: string, m: number) => Math.min(m, 1660 / x.length);
  return <div style={{position: 'absolute', top: 232, left: 0, right: 0, textAlign: 'center', opacity: o, transform: `translateY(${-60 * (1 - o)}px) scale(${1 + 0.02 * Math.sin(t * 4)})`, fontFamily: F, fontWeight: 800, letterSpacing: -4, lineHeight: 1}}>
    <div style={{fontSize: sz(s.hook[0], 132), color: '#fff', textShadow: '0 8px 40px #000b'}}>{s.hook[0]}</div>
    <div style={{display: 'inline-block', marginTop: 18, fontSize: sz(s.hook[1], 126), background: s.pill, color: s.pillInk ?? '#fff', borderRadius: 30, padding: '10px 38px 20px', transform: `rotate(-2deg) scale(${0.94 + 0.06 * pop(t + 0.2, 0)})`, boxShadow: '0 24px 60px #0008'}}>{s.hook[1]}</div>
  </div>; };
const Caps: React.FC<{t: number; s: Spec}> = ({t, s}) => {
  const W = s.words.map((w, i) => [s.fix?.[i] ?? w[0], w[1], w[2]] as Word).filter((w) => w[0] !== ''); const g: Word[][] = []; let c: Word[] = [];
  W.forEach((w, i) => { c.push(w); const len = c.map((x) => x[0]).join(' ').length; const nx = W[i + 1]; if (c.length >= 4 || len > 17 || (nx && len + 1 + nx[0].length > 22) || /[.,!?:]$/.test(w[0]) || !nx || nx[1] - w[2] > 0.45) { g.push(c); c = []; } });
  const i = g.findIndex((x, k) => t >= x[0][1] - 0.06 && t < (g[k + 1] ? Math.min(g[k + 1][0][1] - 0.06, x[x.length - 1][2] + 0.7) : x[x.length - 1][2] + 0.3)); if (i < 0) return null; const x = g[i]; const a = eo((t - x[0][1] + 0.06) / 0.12);
  return <div style={{position: 'absolute', top: 1392, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}><div style={{transform: `scale(${0.9 + 0.1 * a})`, background: '#0a0c14e8', borderRadius: 28, padding: '16px 34px 20px', fontFamily: F, fontWeight: 800, fontSize: Math.min(70, 1500 / Math.max(1, x.map((w) => w[0]).join(' ').length)), letterSpacing: -1.5, display: 'flex', gap: 18, whiteSpace: 'nowrap'}}>
    {x.map((w, k) => <span key={k} style={{color: t >= w[1] - 0.04 ? (s.hot.test(w[0]) ? '#ffd84a' : '#fff') : '#ffffff70'}}>{w[0].replace(/[.,]$/, '')}</span>)}</div></div>; };
const EndCard: React.FC<{t: number; s: Spec}> = ({t, s}) => { const k = t - s.dur; if (k < 0) return null; const tap = k > 1.5 && k < 1.72; const done = k >= 1.66;
  return <AbsoluteFill style={{background: `${s.bg[1]}f2`, opacity: eo(k / 0.18), fontFamily: F, fontWeight: 800, textAlign: 'center', color: '#fff'}}>
    <div style={{position: 'absolute', top: 420, left: 50, right: 50, fontSize: 104, lineHeight: 1.04, letterSpacing: -4, transform: `translateY(${50 * (1 - eo(k / 0.35))}px)`}}>{s.end[0]}<br /><span style={{color: '#ffd84a'}}>{s.end[1]}</span></div>
    <div style={{position: 'absolute', top: 800, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}><div style={{transform: `scale(${pop(k, 0.45) * (tap ? 0.93 : 1)})`, background: done ? '#fff' : s.pill, color: done ? '#10131c' : (s.pillInk ?? '#fff'), fontSize: 80, letterSpacing: -2, padding: '34px 66px 40px', borderRadius: 90, boxShadow: '0 30px 80px #0008'}}>{done ? 'Following ✓' : '+ Follow With Hammad'}</div></div>
    <Cursor x={interpolate(eo((k - 0.8) / 0.7), [0, 1], [980, 700])} y={interpolate(eo((k - 0.8) / 0.7), [0, 1], [1400, 890])} down={tap ? 1 : 0} />
    <div style={{position: 'absolute', top: 1010, left: 70, right: 70, fontSize: 50, fontWeight: 700, lineHeight: 1.25, color: '#ffffffd9', opacity: eo((k - 0.6) / 0.3)}}>{s.why}</div>
    <div style={{position: 'absolute', top: 1240, left: 90, right: 90, opacity: eo((k - 0.95) / 0.3)}}><div style={{background: '#ffffff1c', border: '3px solid #ffffff40', borderRadius: 34, padding: '28px 34px', fontSize: 50, lineHeight: 1.2}}>{s.ask}</div></div>
  </AbsoluteFill>; };
export const Short: React.FC<{s: Spec; mix?: boolean}> = ({s, mix}) => { const t = useCurrentFrame() / FPS;
  return <AbsoluteFill style={{background: s.bg[1]}}><Bg t={t} a={s.bg[0]} b={s.bg[1]} c={s.bg[2]} />
    <div style={{position: 'absolute', top: 150, left: 0, right: 0, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 30, letterSpacing: 7, color: '#ffffffb0'}}>WITHHAMMAD</div>
    <s.Scene t={t} /><Hook t={t} s={s} />
    <Caps t={t} s={s} /><EndCard t={t} s={s} />{s.words.length > 0 && <Audio src={staticFile(`shorts10/${s.id}${mix ? "_mix" : ""}.wav`)} />}</AbsoluteFill>; };
