// DeenEase knitted rebuild of the Oman "Rijal al-Fajr" kids reel (reference DgVDFKXIr1q, 18 s): the owner's crochet likeness leads
// three crochet boys up a knitted street to the mosque, the rows inside, then the title. Shots on the reference's cuts (6.3, 9.07,
// 14.23 s); camera moves, lantern flicker and a walking bob animate the knitted plates. Audio untouched.
import React from 'react';
import {AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {AR, Chip, GOLD, LIME} from './Shared';
export const FPS = 30, DURATION = 18.03;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const SHOTS: [number, number, string, number, number, number][] = [ // start, end, plate, zoom from, zoom to, y drift
  [0, 6.3, 'street', 1.0, 1.14, -40], [6.3, 9.07, 'entrance', 1.08, 1.0, 0], [9.07, 14.23, 'inside', 1.0, 1.12, 30], [14.23, DURATION, 'entrance', 1.0, 1.06, 0]];

export const FajrWalk: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const sh = SHOTS.find(([a, b]) => t >= a && t < b) ?? SHOTS[3];
  const [a, b, plate, z0, z1, dy] = sh, u = (t - a) / (b - a);
  const z = interpolate(u, [0, 1], [z0, z1]), bob = plate === 'street' ? 5 * Math.abs(Math.sin(t * 5.2)) : 0;
  const flick = 0.85 + 0.15 * Math.sin(t * 9) * Math.sin(t * 3.7);
  const titleOp = interpolate(t, [14.5, 15.2], [0, 1], clamp);
  return <AbsoluteFill style={{background: '#0C1020'}}>
    <AbsoluteFill>
      <Img src={staticFile(`walk/${plate}.png`)} style={{position: 'absolute', inset: 0, width: 1080, height: 1920, transform: `scale(${z}) translateY(${dy * u - bob}px)`, transformOrigin: '50% 55%'}}/>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 70% 50% at 50% 45%, ${GOLD}22, transparent 70%)`, opacity: flick, mixBlendMode: 'screen'}}/>
    </AbsoluteFill>
    {t >= 14.23 && <div style={{position: 'absolute', left: 0, right: 0, top: 260, textAlign: 'center', fontFamily: AR, fontSize: 150, color: '#FFF3C4', direction: 'rtl',
      opacity: titleOp, textShadow: `0 0 24px ${GOLD}, 0 0 60px ${LIME}88, 0 4px 6px #000a`, transform: `scale(${0.92 + 0.08 * titleOp})`}}>رِجَالُ الْفَجْرِ</div>}
    {t >= 14.23 && Array.from({length: 40}, (_, i) => { const x = 160 + random(`x${i}`) * 760, y = 230 + random(`y${i}`) * 260, ph = (t * 1.3 + random(`p${i}`)) % 1;
      return <div key={i} style={{position: 'absolute', left: x, top: y + ph * 30, width: 6, height: 6, borderRadius: 3, background: '#FFF3C4', boxShadow: `0 0 10px ${GOLD}`,
        opacity: titleOp * Math.sin(Math.PI * ph)}}/>; })}
    <Chip/>
    <Audio src={staticFile('audio7.m4a')}/>
  </AbsoluteFill>;
};
