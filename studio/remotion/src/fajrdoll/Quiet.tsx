// DeenEase knitted rebuild of "keep your blessings quiet" (reference DgK06qZxKVO, @selima.niqab, 14.65 s): the owner's crochet likeness and
// his wife save money, get a new home and a new car, and each time tape their mouths shut. Hard cuts on the reference clock, audio untouched.
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {AR, Chip, LIME, SANS} from './Shared';
export const FPS = 30, DURATION = 14.65;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
// [start, plate, zoom from, zoom to, origin]
const SHOTS: [number, string, number, number, string][] = [[0, 'money', 1.08, 1.0, '50% 60%'], [0.7, 'smile', 1.0, 1.08, '50% 40%'],
  [2.1, 'table', 1.0, 1.06, '50% 45%'], [3.83, 'tapeshh', 1.08, 1.0, '50% 40%'], [5.03, 'flat', 1.0, 1.12, '50% 55%'], [6.97, 'tapecity', 1.0, 1.07, '50% 40%'],
  [8.67, 'shhcity', 1.07, 1.0, '50% 40%'], [10.03, 'keys', 1.0, 1.08, '50% 55%'], [11.97, 'tapecar', 1.0, 1.06, '50% 45%'], [13.37, 'shhcar', 1.06, 1.0, '50% 45%']];
const TOPS: [number, number, string][] = [[0, 5.03, 'Got savings?'], [5.03, 10.03, 'New home?'], [10.03, 11.97, 'New car?']];
export const Quiet: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const si = SHOTS.reduce((k, [s], i) => (t >= s ? i : k), 0), [ss, plate, z0, z1, org] = SHOTS[si], se = SHOTS[si + 1]?.[0] ?? DURATION;
  const z = interpolate(t, [ss, se], [z0, z1], clamp);
  const top = TOPS.find(([a, b]) => t >= a && t < b);
  const end = interpolate(t, [11.97, 12.3], [0, 1], clamp);
  return <AbsoluteFill style={{background: '#1E211C', overflow: 'hidden'}}>
    <Img src={staticFile(`quiet/${plate}.png`)} style={{position: 'absolute', inset: 0, width: 1080, height: 1920, transform: `scale(${z})`, transformOrigin: org}}/>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #000a 0%, #0000 34%)'}}/>
    {top && <div style={{position: 'absolute', left: 60, right: 60, top: 250, textAlign: 'center', opacity: interpolate(t, [top[0], top[0] + 0.15], [0.6, 1], clamp)}}>
      <div style={{fontFamily: SANS, fontSize: 92, lineHeight: 1.05, color: '#FBF3E2', textShadow: '0 4px 18px #000c'}}>{top[2]}</div>
      <div style={{display: 'inline-block', marginTop: 16, padding: '6px 30px', borderRadius: 40, background: LIME, fontFamily: SANS, fontSize: 64, color: '#1E211C'}}>Keep it quiet</div></div>}
    {end > 0 && <div style={{position: 'absolute', left: 50, right: 50, top: 1110, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, opacity: end}}>
      <div style={{padding: '6px 28px', borderRadius: 22, background: '#1E211Ce6', border: `2px solid ${LIME}88`, fontFamily: AR, fontSize: 50, lineHeight: 1.7,
        color: '#FBF3E2', direction: 'rtl', textAlign: 'center'}}>اسْتَعِينُوا عَلَى إِنْجَاحِ الْحَوَائِجِ بِالْكِتْمَانِ<br/>فَإِنَّ كُلَّ ذِي نِعْمَةٍ مَحْسُودٌ</div>
      <div style={{padding: '10px 24px', borderRadius: 18, background: '#1E211Ce6', border: `2px solid ${LIME}55`, fontFamily: SANS, fontSize: 34, lineHeight: 1.3,
        color: '#F3EBD8', textAlign: 'center', maxWidth: 940}}>“Seek help in fulfilling your needs by keeping them private, for every person with a blessing is envied.”<br/>
        <span style={{fontSize: 27, color: LIME}}>Hadith · Sahih al-Jami’ 943</span></div></div>}
    <Chip/>
    <Audio src={staticFile('audio_quiet.m4a')}/>
  </AbsoluteFill>;
};
