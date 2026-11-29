// DeenEase knitted rebuild of the "save me from my own thoughts" dua (reference Df5itAYNvSP, @7snaat_time, 32.4 s): the owner's crochet
// likeness prays at night with a tangled yarn ball of thoughts round his head; it unravels through the dua into a calm morning.
// Line times = word timings of the reference audio (untouched). Arabic as recited; English as the reference subtitles.
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {AR, Chip, SANS} from './Shared';
export const FPS = 30, DURATION = 32.4;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const LINES: [number, number, string, string][] = [
  [0.16, 2.5, 'يَا رَبِّ نَجِّنِي مِنْ نَفْسِي', 'O my Lord, save me from my own self…'], [2.5, 4.74, 'وَمِنْ ثِقَلِ أَفْكَارِي', 'from my heavy thoughts…'],
  [4.74, 8.08, 'وَمِنْ قَلَقٍ لَا يَهْدَأُ فِي صَدْرِي', 'and from a worry that won’t rest in my chest…'], [8.08, 10.24, 'اهْدِنِي حِينَ أَتِيهُ', 'Guide me when I am lost,'],
  [10.24, 15.0, 'وَخَفِّفْ عَنْ صَدْرِي حِمْلًا لَا أَسْتَطِيعُ حَمْلَهُ', 'and ease from my chest a load I cannot bear.'],
  [15.0, 18.48, 'اللَّهُمَّ إِنِّي لَا أُحْسِنُ التَّدْبِيرَ', 'O Allah, I cannot plan things well,'], [18.48, 21.16, 'فَدَبِّرْ لِي أَمْرِي بِرَحْمَتِكَ', 'so arrange my affairs by Your mercy,'],
  [21.16, 23.76, 'وَاخْتَرْ لِي مَا فِيهِ خَيْرٌ لِي', 'and choose for me what is best for me,'], [23.76, 26.52, 'وَطَمْئِنِّي بِمَا تَرَاهُ لِي', 'and give my heart peace in what You choose for me,'],
  [26.52, 29.4, 'لَا بِمَا أَرَاهُ أَنَا', 'not in what I choose for myself.'], [29.4, 32.4, 'قُلْ: آمِين', 'Say: Ameen']];
const SCENES: [number, string, number][] = [[0, 'stand', 1], [4.74, 'kneel', 1], [8.08, 'kneel', 1.6], [10.24, 'kneel', 1.15], [15.0, 'dua', 1], [18.48, 'sujood', 1],
  [22.5, 'calm', 1], [24.0, 'window', 1], [26.52, 'calm', 1.05], [29.4, 'stand', 1]];

export const Tangle: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const si = SCENES.reduce((k, [s], i) => (t >= s ? i : k), 0), [ss, plate, zoom] = SCENES[si], se = SCENES[si + 1]?.[0] ?? DURATION, u = (t - ss) / (se - ss);
  const prev = si > 0 ? SCENES[si - 1] : null, xf = interpolate(t - ss, [0, 0.4], [0, 1], clamp);
  const dark = plate === 'kneel' && zoom > 1.5 ? 0.45 : 0;
  const line = LINES.find(([a, b]) => t >= a && t < b);
  return <AbsoluteFill style={{background: '#120E16', overflow: 'hidden'}}>
    {prev && xf < 1 && <Img src={staticFile(`tangle/${prev[1]}.png`)} style={{position: 'absolute', inset: 0, width: 1080, height: 1920, transform: `scale(${prev[2] * 1.05})`, transformOrigin: '50% 55%'}}/>}
    <Img src={staticFile(`tangle/${plate}.png`)} style={{position: 'absolute', inset: 0, width: 1080, height: 1920, opacity: xf,
      transform: `scale(${zoom * (1 + 0.05 * u)}) rotate(${zoom > 1.5 ? 2 * Math.sin(t * 2) : 0}deg)`, transformOrigin: '50% 55%'}}/>
    <AbsoluteFill style={{background: '#000', opacity: dark}}/>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #0009 0%, #0000 38%)'}}/>
    {line && (() => { const [a, b, ar, en] = line, op = interpolate(t, [a, a + 0.2, b - 0.15, b], [0, 1, 1, 0], clamp);
      return <div style={{position: 'absolute', left: 50, right: 50, top: 230, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, opacity: op}}>
        <div style={{padding: '8px 30px', borderRadius: 22, background: '#1B1A2Ae6', border: '2px solid #C9A46E88', fontFamily: AR, fontSize: 58, lineHeight: 1.6,
          color: '#FBF3E2', direction: 'rtl', textAlign: 'center'}}>{ar}</div>
        <div style={{padding: '10px 24px', borderRadius: 18, background: '#1B1A2Ae6', border: '2px solid #C9A46E55', fontFamily: SANS, fontSize: 32, lineHeight: 1.3,
          color: '#F3EBD8', textAlign: 'center', maxWidth: 940}}>{en}</div></div>; })()}
    <Chip/>
    <Audio src={staticFile('audio_tangle.m4a')}/>
  </AbsoluteFill>;
};
