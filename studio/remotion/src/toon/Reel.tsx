import React from 'react';
import {AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {PAPER, S2, S3, S4, S5, S6} from './Slides';
// 9:16 Instagram reel of the carousel: each 4:5 slide sits at y 285 on a full paper canvas, push transitions.
const PUSH = 10;
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const Grid: React.FC = () => <AbsoluteFill style={{background: PAPER}}>
  <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(0,0,0,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,.045) 1px,transparent 1px)', backgroundSize: '48px 48px', backgroundPosition: '0 285px'}}/></AbsoluteFill>;
const Slot: React.FC<{C: React.FC}> = ({C}) => <AbsoluteFill><Grid/>
  <div style={{position: 'absolute', left: 0, top: 285, width: 1080, height: 1350}}><C/></div></AbsoluteFill>;
export const ReelCover: React.FC = () => <AbsoluteFill style={{background: '#070c1f', overflow: 'hidden'}}>
  <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 260, background: 'linear-gradient(180deg,#0e2a66 0%,rgb(26,70,148) 100%)'}}/>
  {[[120, 60], [330, 130], [610, 40], [880, 110], [990, 30], [460, 170], [60, 190]].map(([x, y]) => <div key={x} style={{position: 'absolute', left: x, top: y, width: 4, height: 4, borderRadius: 2, background: '#fff', opacity: .85}}/>)}
  <Img src={staticFile('cover.png')} style={{position: 'absolute', left: -20, top: 200, width: 1120}}/>
  <AbsoluteFill style={{background: 'linear-gradient(180deg,rgba(8,14,36,0) 0%,rgba(8,14,36,0) 55%,rgba(8,14,36,.95) 60%,#070c1f 100%)'}}/>
  <div style={{position: 'absolute', left: 0, right: 0, top: 1150, textAlign: 'center', fontFamily: 'Archivo', fontSize: 80, lineHeight: 1.06, letterSpacing: -2.5, color: '#fff', textShadow: '0 4px 18px rgba(0,0,0,.5)'}}>
    <div>THIS CARTOON STYLE IS</div><div>ABOUT TO TAKE OVER</div><div style={{color: '#F7D21E'}}>YOUTUBE.</div>
    <div style={{fontSize: 60, letterSpacing: -2, marginTop: 8}}>Claude draws it for free.</div></div>
</AbsoluteFill>;
const SEQ: [React.FC, number][] = [[ReelCover, 75], [() => <Slot C={S2}/>, 150], [() => <Slot C={S3}/>, 120], [() => <Slot C={S4}/>, 150], [() => <Slot C={S5}/>, 150], [() => <Slot C={S6}/>, 120]];
export const REEL_FRAMES = SEQ.reduce((a, [, d]) => a + d, 0);
const Pushed: React.FC<{C: React.FC; d: number; first: boolean; last: boolean}> = ({C, d, first, last}) => {
  const f = useCurrentFrame();
  const i = first ? 1 : ease(interpolate(f, [0, PUSH], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const o = last ? 0 : ease(interpolate(f, [d, d + PUSH], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  return <AbsoluteFill style={{transform: `translateX(${1080 * (1 - i) - 1080 * o}px)`}}><C/></AbsoluteFill>;
};
export const Reel: React.FC = () => { let t = 0; return <AbsoluteFill style={{background: PAPER}}>
  {SEQ.map(([C, d], k) => { const from = t; t += d; return <Sequence key={k} from={from} durationInFrames={d + PUSH}><Pushed C={C} d={d} first={k === 0} last={k === SEQ.length - 1}/></Sequence>; })}
</AbsoluteFill>; };
