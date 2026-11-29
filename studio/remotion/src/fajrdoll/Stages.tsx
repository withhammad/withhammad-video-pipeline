// DeenEase knitted rebuild of the 8-stage istighfar counter (reference DgVHxmezBub, 62.5 s): Astaghfirullah x 33, the scene changes
// colour every 4 counts, the owner's crochet doll walks along knitted dunes and ends in a glowing sujood. Count times from the reference.
import React from 'react';
import {AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {AR, Chip, Knit, SANS} from './Shared';
export const FPS = 30, DURATION = 62.5;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const COUNTS = [0.1, 2.0, 3.93, 5.6, 7.5, 9.43, 11.1, 13.0, 14.93, 16.6, 18.5, 20.43, 22.1, 24.0, 25.93, 27.6, 29.5, 31.43, 33.1, 35.0, 36.93, 38.6, 40.5,
  42.43, 44.1, 46.0, 47.93, 49.6, 51.5, 53.43, 55.1, 57.0, 58.93];
const STAGES: [string, string, string][] = [['DEEP SAPPHIRE', '#1B3478', '#5B8BEA'], ['WARM CEDAR', '#5A2E18', '#D08A5A'], ['GOLDEN AMBER', '#6E4A0C', '#F2B640'],
  ['EMERALD', '#0B4A34', '#4FD69A'], ['SOFT PEARL', '#57506E', '#E8E4F2'], ['MIDNIGHT ONYX', '#14161F', '#8C93B5'], ['SILVER MIST', '#3E4C5E', '#C9D6E4'], ['RADIANT GOLD', '#7A5410', '#FFD35A']];
const SUJOOD = 59.9, OUTRO = 60.5;

export const Stages: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS, n = COUNTS.filter((c) => t >= c).length, last = n ? COUNTS[n - 1] : 0;
  const stageOf = (c: number) => Math.min(7, Math.floor((c - 1) / 4));
  const st = n === 0 ? 0 : stageOf(n) > stageOf(Math.max(1, n - 1)) && t - last < 0.4 ? stageOf(n - 1) : stageOf(n);
  const [name, bg, acc] = STAGES[st], pop = Math.max(0, 1 - (t - last) / 0.3);
  const sj = t >= SUJOOD, glow = interpolate(t, [SUJOOD, SUJOOD + 0.8], [0, 1], clamp);
  return <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 35%, ${acc}33, ${bg} 60%, #0A0A0E 120%)`}}>
    <AbsoluteFill style={{background: bg, opacity: 0.55}}/>
    <Knit op={0.45}/>
    {Array.from({length: 24}, (_, i) => <div key={i} style={{position: 'absolute', left: random(`bx${i}`) * 1080, top: random(`by${i}`) * 1500, width: 40 + random(`bs${i}`) * 90,
      height: 40 + random(`bs${i}`) * 90, borderRadius: '50%', background: acc, opacity: 0.06 + 0.06 * Math.sin(t + i), filter: 'blur(8px)'}}/>)}
    <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', color: '#F3EBD8'}}>
      {t < OUTRO ? <>
        <div style={{fontFamily: SANS, fontSize: 26, letterSpacing: 6, color: `${acc}`}}>ISTIGHFAR · 33 COUNT</div>
        <div style={{fontFamily: AR, fontSize: 104, lineHeight: 1.45, direction: "rtl", marginTop: 24}}>أَسْتَغْفِرُ اللَّهَ</div>
        <div style={{fontFamily: SANS, fontSize: 48, color: acc}}>Astaghfirullah</div>
        <div style={{fontFamily: 'SrcSerif', fontStyle: 'italic', fontSize: 30, color: '#DCD5C4'}}>I seek Allah’s forgiveness</div>
      </> : <div style={{fontFamily: SANS, fontSize: 56, lineHeight: 1.3, padding: '40px 80px 0', opacity: interpolate(t, [OUTRO, OUTRO + 0.4], [0, 1], clamp)}}>
        Once finished reciting, write <span style={{color: acc}}>Alhamdulillah</span> in the comments.</div>}
      <div style={{fontFamily: SANS, marginTop: 10}}><span style={{fontSize: 130, color: acc, display: 'inline-block', transform: `scale(${1 + 0.15 * pop})`}}>{n}</span>
        <span style={{fontSize: 56, color: '#BDB6A6'}}> / 33</span></div>
    </div>
    {/* tasbih ellipse */}
    {Array.from({length: 33}, (_, i) => { const a = -Math.PI / 2 + (i / 33) * 2 * Math.PI, x = 540 + 360 * Math.cos(a), y = 950 + 190 * Math.sin(a), on = i < n, cur = i === n - 1;
      const c = on ? STAGES[stageOf(i + 1)][2] : '#FFFFFF33', s = cur ? 40 + 10 * pop : 30;
      return <div key={i} style={{position: 'absolute', left: x - s / 2, top: y - s / 2, width: s, height: s, borderRadius: s / 2, overflow: 'hidden',
        background: on ? `radial-gradient(circle at 35% 30%, #FFFFFF, ${c} 55%, #00000066)` : '#FFFFFF22', boxShadow: cur ? `0 0 20px ${c}` : 'none',
        border: cur ? '3px solid #FFF' : 'none'}}><Knit op={0.4} mode="multiply"/></div>; })}
    <div style={{position: 'absolute', left: 540 - 50, top: 860, width: 100, height: 100, borderRadius: 50, background: `radial-gradient(circle at 35% 30%, #FFFFFF, ${acc} 60%, #00000055)`,
      boxShadow: `0 0 40px ${acc}`}}/>
    <div style={{position: 'absolute', left: 0, right: 0, top: 985, textAlign: 'center', fontFamily: SANS, color: '#F3EBD8'}}>
      <div style={{fontSize: 44, letterSpacing: 4}}>{name}</div>
      <div style={{fontSize: 24, letterSpacing: 4, color: '#CFC8B5'}}>STAGE {st + 1} / 8</div>
      <div style={{display: 'flex', gap: 10, justifyContent: 'center', marginTop: 10}}>{STAGES.map((_, i) => <div key={i} style={{width: 10, height: 10, borderRadius: 5,
        background: i <= st ? acc : '#FFFFFF44'}}/>)}</div>
    </div>
    {/* knitted dunes, road and lamps */}
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <path d={`M 0 1560 ${Array.from({length: 13}, (_, i) => { const x = i * 90, y = 1530 + 40 * Math.sin(i * 0.9 + t * 0.6); return `L ${x} ${y}`; }).join(' ')} L 1080 1620 L 0 1620 Z`} fill={acc} opacity={0.35}/>
      <rect x={0} y={1620} width={1080} height={60} fill="#3A3346"/><rect x={0} y={1620} width={1080} height={4} fill={acc} opacity={0.6}/>
      {[140, 520, 900].map((x) => <g key={x}><rect x={x} y={1470} width={6} height={150} fill="#BDB6A6"/><circle cx={x + 3} cy={1468} r={12} fill="#FFE9A0"/></g>)}
    </svg>
    {[140, 520, 900].map((x) => <div key={x} style={{position: 'absolute', left: x - 50, top: 1418, width: 106, height: 100, borderRadius: '50%', background: 'radial-gradient(circle, #FFE9A066, transparent 70%)'}}/>)}
    <div style={{position: 'absolute', left: 0, right: 0, top: 1680, height: 240, background: '#2A1E14'}}><Knit op={0.5}/></div>
    {sj && <div style={{position: 'absolute', left: 540 - 420, top: 1300, width: 840, height: 500, opacity: glow, mixBlendMode: 'screen',
      background: `repeating-conic-gradient(from ${t * 10}deg at 50% 55%, #FFE9A0aa 0deg 4deg, transparent 4deg 16deg)`,
      WebkitMaskImage: 'radial-gradient(ellipse at 50% 55%, #000 10%, transparent 60%)', maskImage: 'radial-gradient(ellipse at 50% 55%, #000 10%, transparent 60%)'}}/>}
    {sj && <div style={{position: 'absolute', left: 540 - 200, top: 1590, width: 400, height: 40, borderRadius: 20, background: '#FFE9A0', opacity: glow, boxShadow: '0 0 40px #FFD35A'}}/>}
    {!sj ? <Img src={staticFile('poses/walk.png')} style={{position: 'absolute', left: 300 + 4 * Math.sin(t * 6), top: 1620 - 330 - 6 * Math.abs(Math.sin(t * 6)), height: 330,
        filter: 'drop-shadow(0 8px 8px #0008)'}}/>
      : <Img src={staticFile('poses/sujood.png')} style={{position: 'absolute', left: 540 - 220, top: 1610 - 200, width: 440, height: 200, objectFit: 'contain',
        filter: `drop-shadow(0 0 ${30 * glow}px #FFD35A)`}}/>}
    <Chip/>
    <Audio src={staticFile('audio_stages.m4a')}/>
  </AbsoluteFill>;
};
