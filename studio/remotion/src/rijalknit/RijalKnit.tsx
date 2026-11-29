// DeenEase (@deeneaseapp) knitted rebuild of "Rijal Al-Fajr - The Men of Fajr" (reference DgSMRZ-o0vi, 30.03 s, 3 x 10 s AI clips).
// Four Google Flow clips (Veo 3.1 Lite, knitted keyframes made in Flow) re-timed onto the reference clock: 0-10, 10-20, 20-25, 25-30.
// The reference's own voiceover and music are kept untouched. Calligraphy and titles are code-set in yarn so every letter is exact.
// Job studio/.local/jobs/deen-DgSMRZ-o0vi.
import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {YarnDefs} from '../asmaknit/AsmaKnit';

export const FPS = 30, DURATION = 30.03, FRAMES = Math.round(DURATION * FPS);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const LIME = '#D4FF5A', CREAM = '#F3EBD8';
const AR = 'AmiriQ, "Amiri Quran", serif';
const PUFF = 'url(#yarn) drop-shadow(0 4px 2px #000000cc) drop-shadow(0 12px 18px #000000aa)';
const GLOW = 'url(#yarn) drop-shadow(0 0 6px #FFF4B0) drop-shadow(0 0 22px #F6E27A) drop-shadow(0 0 60px #D4FF5A) drop-shadow(0 3px 3px #00000099)';
// [file, start s, end s, clip seconds used]
export const CLIPS: [string, number, number, number][] = [
  ['clips/c1.mp4', 0, 10, 8], ['clips/c2.mp4', 10, 20, 8], ['clips/c3.mp4', 20, 25, 8], ['clips/c4.mp4', 25, DURATION, 8],
];
const fade = (t: number, a: number, b: number, d = 0.4) => interpolate(t, [a, a + d, b - d, b], [0, 1, 1, 0], clamp);

export const RijalKnit: React.FC<{only?: string; at?: number}> = ({only, at}) => {
  const f = useCurrentFrame(), t = at ?? f / FPS;
  const show = (k: string) => !only || only === k;
  return <AbsoluteFill style={{background: only ? 'transparent' : '#141614'}}>
    <YarnDefs/>
    {!only && <OffthreadVideo src={staticFile('bg.mp4')} muted style={{width: 1080, height: 1920}}/>}
    {show('m') && <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: AR, fontSize: 170, color: '#FFE98A',
      WebkitTextStroke: '2px #FFF8D6', filter: GLOW, opacity: only ? 1 : fade(t, 0.2, 9.9, 0.6), direction: 'rtl'}}>مُحَمَّد ﷺ</div>}
    {show('f') && <div style={{position: 'absolute', left: 0, right: 0, top: 190, textAlign: 'center', fontFamily: 'KnitSerif', color: LIME, filter: PUFF,
      opacity: only ? 1 : fade(t, 18.4, 20.0, 0.35)}}>
      <div style={{fontSize: 92, letterSpacing: 3, color: CREAM}}>BE THE MAN OF</div>
      <div style={{fontSize: 210, lineHeight: 0.95}}>FAJR</div>
    </div>}
    {show('a') && <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: AR, fontSize: 240, color: '#FFE98A',
      WebkitTextStroke: '2px #FFF8D6', filter: GLOW, opacity: only ? 1 : fade(t, 25.2, DURATION + 1, 0.8)}}>ٱللَّٰه</div>}
    {show('r') && <div style={{position: 'absolute', left: 0, right: 0, top: 1290, textAlign: 'center', fontFamily: 'KnitSerif', color: LIME, filter: PUFF,
      opacity: only ? 1 : interpolate(t, [27.9, 28.4], [0, 1], clamp), fontSize: 130, lineHeight: 0.98}}>RIJAL<br/>AL-FAJR</div>}
    {show('c') && <div style={{position: 'absolute', left: 40, top: 60, display: 'flex', alignItems: 'center', gap: 12, padding: '6px 20px 6px 6px', borderRadius: 50,
      background: '#1E211Ccc', border: `3px dashed ${LIME}99`, opacity: only ? 1 : interpolate(t, [0.6, 1.0], [0, 1], clamp)}}>
      <Img src={staticFile('face.jpg')} style={{width: 56, height: 56, borderRadius: 28, objectFit: 'cover', border: `3px solid ${LIME}`}}/>
      <div style={{fontFamily: 'KnitSans', fontSize: 31, color: CREAM}}>@deeneaseapp</div>
    </div>}
    {!only && <Audio src={staticFile('audio.m4a')}/>}
  </AbsoluteFill>;
};
