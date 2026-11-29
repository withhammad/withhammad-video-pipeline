// DeenEase knitted rebuild of the durood counter (reference DgT-cWRoHRa, 20 s): crochet tasbih beads fill around a large ﷺ as each
// salawat is counted; header «آج کا ذکر» and «صَلُّوا عَلَى النَّبِيِّ ﷺ» as in the reference. Count times detected from the reference.
import React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame, staticFile} from 'remotion';
import {Audio} from '@remotion/media';
import {AR, Chip, Knit, SANS} from './Shared';
export const FPS = 30, DURATION = 19.88;
const COUNTS = [0.6, 1.2, 1.77, 2.37, 2.93, 3.53, 4.1, 4.7, 5.27, 5.8, 6.4, 6.97, 7.57, 8.13, 8.73, 9.3, 9.9, 10.47, 11.07, 11.6, 12.2, 12.77, 13.37, 13.93, 14.53, 15.1, 15.7, 16.27, 16.8, 17.4, 17.97, 18.57, 19.13];
const N = 33, CX = 540, CY = 730, R = 235;
const mix = (u: number) => { const a = [242, 200, 90], b = [190, 40, 40]; return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * u)).join(',')})`; };

export const Durood: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS, n = COUNTS.filter((c) => t >= c).length, last = n ? COUNTS[n - 1] : -9;
  const pulse = Math.max(0, 1 - (t - last) / 0.35);
  return <AbsoluteFill style={{background: 'linear-gradient(180deg, #150606 0%, #3A0C0A 45%, #7A1A14 100%)'}}>
    <Knit op={0.5}/>
    {Array.from({length: 50}, (_, i) => <div key={i} style={{position: 'absolute', left: random(`sx${i}`) * 1080, top: random(`sy${i}`) * 1920, width: 4, height: 4, borderRadius: 2,
      background: '#FFF3D0', opacity: 0.3 + 0.5 * Math.abs(Math.sin(t * 1.5 + i))}}/>)}
    <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: AR, fontSize: 52, color: '#F6E27A', direction: 'rtl'}}>آج کا ذکر</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 250, textAlign: 'center', fontFamily: AR, fontSize: 96, color: '#FBF3E2', direction: 'rtl',
      textShadow: '0 0 20px #F6C85A66, 0 3px 4px #000c'}}>صَلُّوا عَلَى النَّبِيِّ <span style={{fontFamily: 'AmiriQ'}}>ﷺ</span></div>
    {/* crochet tasbih */}
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <path d={`M ${CX - 110} ${CY + R - 15} L ${CX} ${CY + 330} L ${CX + 110} ${CY + R - 15}`} stroke="#C9A46E" strokeWidth={3} fill="none"/>
      <line x1={CX} y1={CY + 330} x2={CX} y2={CY + 410} stroke="#C9A46E" strokeWidth={3}/>
    </svg>
    {Array.from({length: N}, (_, i) => { const a = Math.PI / 2 + 0.42 + (i / (N - 1)) * (2 * Math.PI - 0.84), x = CX + R * Math.cos(a), y = CY + R * Math.sin(a);
      const on = i < n, cur = i === n - 1, s = 34 * (cur ? 1 + 0.35 * pulse : 1);
      return <div key={i} style={{position: 'absolute', left: x - s / 2, top: y - s / 2, width: s, height: s, borderRadius: s / 2,
        background: on ? `radial-gradient(circle at 35% 30%, #FFF3C8, ${mix(i / N)} 60%, #3A0E08)` : 'radial-gradient(circle at 35% 30%, #4A2A22, #140806)',
        border: on ? 'none' : '2px solid #8A6A40', overflow: 'hidden', boxShadow: on ? `0 0 ${cur ? 18 : 8}px ${mix(i / N)}` : 'none'}}><Knit op={0.45} mode="multiply"/></div>; })}
    <div style={{position: 'absolute', left: CX - 60, top: CY + 380, width: 120, height: 40, borderRadius: 8, background: '#C9A46E'}}/>
    <div style={{position: 'absolute', left: 0, right: 0, top: CY - 150, textAlign: 'center', fontFamily: 'AmiriQ', fontSize: 230, color: '#FBF3E2', lineHeight: 1.2,
      textShadow: `0 0 ${16 + 30 * pulse}px #F6C85A, 0 3px 4px #000c`, transform: `scale(${1 + 0.04 * pulse})`}}>ﷺ</div>
    {t - last < 0.5 && <div style={{position: 'absolute', left: CX - 10, top: CY - 120 - 60 * (t - last), fontFamily: SANS, fontSize: 40, color: '#F6E27A', opacity: 1 - (t - last) * 2}}>+1</div>}
    {/* counter */}
    <div style={{position: 'absolute', left: CX - 145, top: 1220, width: 290, height: 290, borderRadius: 145, background: '#0E0606', boxShadow: '0 0 0 6px #3A1410, 0 12px 30px #000a', overflow: 'hidden',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
      <svg width={290} height={290} style={{position: 'absolute', inset: 0}}><circle cx={145} cy={145} r={138} stroke="#E2463A" strokeWidth={8} fill="none"
        strokeDasharray={`${(2 * Math.PI * 138 * n) / 99} 9999`} transform="rotate(-90 145 145)" strokeLinecap="round"/></svg>
      <div style={{fontFamily: SANS, fontSize: 110, color: '#FBF3E2', lineHeight: 1}}>{n}</div>
      <div style={{fontFamily: SANS, fontSize: 44, color: '#F07060'}}>/99</div>
      <Knit op={0.3}/>
    </div>
    <Chip/>
    <Audio src={staticFile('audio_durood.m4a')}/>
  </AbsoluteFill>;
};
