// DeenEase knitted rebuild of the "chained to social media" reel (reference DgCtex5swU6, 10 s): the owner's crochet likeness, held by
// knitted chains to floating app icons, reaches for the Quran; the chains snap and he reads. Reference audio untouched.
import React from 'react';
import {AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {Chip} from './Shared';
export const FPS = 30, DURATION = 10.0;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const SNAP = 5.2;
export const Chains: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS, free = interpolate(t, [SNAP, SNAP + 0.6], [0, 1], clamp);
  const tug = t < SNAP ? 6 * Math.sin(t * 7) * interpolate(t, [0, SNAP], [0.3, 1], clamp) : 0;
  const flash = Math.max(0, 1 - Math.abs(t - SNAP) / 0.25);
  return <AbsoluteFill style={{background: '#1A120C', overflow: 'hidden'}}>
    <AbsoluteFill style={{transform: `scale(${1.02 + 0.06 * (t / DURATION)}) translateX(${tug}px)`, transformOrigin: '45% 55%'}}>
      <Img src={staticFile('chains/chained.png')} style={{position: 'absolute', inset: 0, width: 1080, height: 1920}}/>
      <Img src={staticFile('chains/free.png')} style={{position: 'absolute', inset: 0, width: 1080, height: 1920, opacity: free}}/>
    </AbsoluteFill>
    {t >= SNAP && t < SNAP + 1.6 && Array.from({length: 18}, (_, i) => { const u = (t - SNAP) / 1.6, a = random(`a${i}`) * Math.PI * 2, d = 200 * u * (0.5 + random(`d${i}`));
      return <div key={i} style={{position: 'absolute', left: 560 + Math.cos(a) * d, top: 1050 + Math.sin(a) * d + 400 * u * u, width: 26, height: 16, borderRadius: 8,
        border: '5px solid #9AA0A6', opacity: 1 - u, transform: `rotate(${a * 57 + 300 * u}deg)`}}/>; })}
    <AbsoluteFill style={{background: '#FFF6DC', opacity: 0.55 * flash}}/>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 45% 50%, #FFE9A044, transparent 60%)', opacity: free}}/>
    <Chip/>
    <Audio src={staticFile('audio_chains.m4a')}/>
  </AbsoluteFill>;
};
