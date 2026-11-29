// DeenEase knitted rebuild of "Tired? Just listen" (reference Ddo8zRmt43V, 20.6 s, al-Minshawi reciting Quran 2:286): the owner's
// crochet likeness sits tired in a knitted car in the rain and closes his eyes as the ayah is recited. Recitation untouched.
// Ayah text = api.quran.com text_uthmani for 2:286, cut at the reciter's stop (ٱكْتَسَبَتْ ۗ). Translation: Sahih International, brackets removed.
import React from 'react';
import {AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {AR, Chip} from './Shared';
export const FPS = 30, DURATION = 20.64;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const PARTS: [number, number, string, string][] = [
  [0.1, 10.0, 'لَا يُكَلِّفُ ٱللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ', 'Allah does not charge a soul except with that within its capacity.'],
  [10.0, 20.6, 'لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا ٱكْتَسَبَتْ ۗ', 'It will have what good it has gained, and it will bear what evil it has earned.']];

export const Car: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS, z = 1 + 0.16 * (t / DURATION), closed = interpolate(t, [3.0, 4.6], [0, 1], clamp);
  return <AbsoluteFill style={{background: '#0A0D14', overflow: 'hidden'}}>
    <AbsoluteFill style={{transform: `scale(${z})`, transformOrigin: '60% 40%'}}>
      <Img src={staticFile('car/open.png')} style={{position: 'absolute', inset: 0, width: 1080, height: 1920}}/>
      <Img src={staticFile('car/closed.png')} style={{position: 'absolute', inset: 0, width: 1080, height: 1920, opacity: closed}}/>
      {/* rain on the glass */}
      {Array.from({length: 70}, (_, i) => { const sp = 40 + random(`v${i}`) * 90, x = random(`x${i}`) * 1080, y = ((random(`y${i}`) * 900 + t * sp) % 900);
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: 3 + random(`w${i}`) * 4, height: 10 + random(`h${i}`) * 22, borderRadius: 4,
          background: 'linear-gradient(#FFFFFF00, #DCE8FF99)', opacity: 0.5}}/>; })}
    </AbsoluteFill>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #00000000 55%, #000000cc 85%)'}}/>
    <div style={{position: 'absolute', right: 60, top: 170, fontFamily: AR, fontSize: 54, color: '#F3EBD8', direction: 'rtl', textShadow: '0 2px 6px #000'}}>تعبت؟ 🤍</div>
    {PARTS.map(([a, b, ar, en]) => { const op = interpolate(t, [a, a + 0.6, b - 0.5, b], [0, 1, 1, 0], clamp);
      return op > 0 && <div key={a} style={{position: 'absolute', left: 50, right: 50, top: 1440, textAlign: 'center', opacity: op}}>
        <div style={{fontFamily: 'AmiriQ', fontSize: 58, lineHeight: 1.9, color: '#FBF3E2', direction: 'rtl', textShadow: '0 2px 8px #000'}}>{ar}</div>
        <div style={{fontFamily: 'SrcSerif', fontSize: 32, lineHeight: 1.35, color: '#E4DDCB', marginTop: 22, textShadow: '0 2px 6px #000'}}>{en}</div>
        <div style={{fontFamily: 'SrcSerif', fontSize: 24, color: '#BDB6A6', marginTop: 8}}>Al-Baqarah 2:286 · Shaykh al-Minshawi</div>
      </div>; })}
    <Chip/>
    <Audio src={staticFile('audio_car.m4a')}/>
  </AbsoluteFill>;
};
