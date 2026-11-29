// DeenEase knitted rebuild of the dua cards reel (reference DgD8u5LIUiB, 13.8 s): six knitted arch cards light up word by word,
// the praying boy becomes the owner's crochet doll making dua; then the hadith line and "your deen and your dunya".
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {AR, Chip, Knit, SANS} from './Shared';
export const FPS = 30, DURATION = 13.84;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const INK = '#24452E';
const HEAD: [number, string][] = [[0.09, '«رَبِّ اغْفِرْ لِي'], [1.04, 'وَارْحَمْنِي'], [2.16, 'وَاهْدِنِي'], [3.12, 'وَعَافِنِي'], [4.14, 'وَاجْبُرْنِي'], [5.09, 'وَارْزُقْنِي»'],
  [6.1, 'قَالَ النَّبِيُّ ﷺ'], [7.94, 'فَهَذِهِ الْكَلِمَاتُ'], [9.16, 'يَجْمَعُ اللَّهُ عَزَّ وَجَلَّ لَكَ بِهَا'], [11.77, 'دِينَكَ وَدُنْيَاكَ']];
const CARDS: [string, number, string][] = [['اغْفِرْ لِي', 0.27, '#CFE9D2'], ['ارْحَمْنِي', 1.04, '#FBE6B5'], ['اهْدِنِي', 2.16, '#CFE0F4'],
  ['عَافِنِي', 3.12, '#F6D3CB'], ['اجْبُرْنِي', 4.14, '#E2D6F2'], ['ارْزُقْنِي', 5.09, '#D9EFC6']];
const ease = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);

const Arch: React.FC<{label: string; on: number; col: string; w?: number; h?: number; size?: number}> = ({label, on, col, w = 270, h = 300, size = 44}) =>
  <div style={{position: 'relative', width: w, height: h, borderRadius: `${w / 2}px ${w / 2}px 24px 24px`, background: on > 0 ? col : '#F4EFE2', border: `5px dashed ${on > 0 ? '#7FA65A' : '#D9D2BF'}`,
    boxShadow: on > 0 ? `0 0 ${30 * on}px #F6D36A88` : 'none', overflow: 'hidden', opacity: 0.45 + 0.55 * on}}>
    <div style={{position: 'absolute', left: w / 2 - 34, top: 40, width: 68, height: 68, borderRadius: 34, background: 'radial-gradient(circle, #FFE58A, #F2B640)', opacity: 0.3 + 0.7 * on, transform: `scale(${0.8 + 0.2 * on})`}}/>
    <div style={{position: 'absolute', left: 0, right: 0, top: h * 0.5, textAlign: 'center', fontFamily: AR, fontSize: size, color: INK, direction: 'rtl'}}>{label}</div>
    <Knit op={0.35} mode="multiply"/>
  </div>;

export const DuaCards: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const hi = HEAD.reduce((k, [s], i) => (t >= s ? i : k), 0), [hs, ht] = HEAD[hi], he = HEAD[hi + 1]?.[0] ?? DURATION;
  const hOp = interpolate(t, [hs, hs + 0.18, he - 0.1, he], [0, 1, 1, 0], clamp);
  const gather = ease((t - 9.2) / 1.6), split = ease((t - 11.77) / 0.5);
  return <AbsoluteFill style={{background: 'linear-gradient(180deg, #F7F2E4 0%, #EFE7D2 100%)'}}>
    <Knit op={0.28} mode="multiply"/>
    <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', fontFamily: SANS, fontSize: 30, color: '#6E8B4E'}}>DeenEase</div>
    <div style={{position: 'absolute', left: 50, right: 50, top: 250, textAlign: 'center', fontFamily: AR, fontSize: hi === 8 ? 70 : 88, lineHeight: 1.5, color: INK, direction: 'rtl', opacity: hOp}}>{ht}</div>
    {t < 11.6 && <div style={{position: 'absolute', left: 0, right: 0, top: 470, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 26, direction: 'rtl', padding: '0 70px',
      transform: `scale(${1 - 0.55 * gather}) translateY(${120 * gather}px)`, opacity: 1 - interpolate(t, [10.9, 11.6], [0, 1], clamp)}}>
      {CARDS.map(([l, s, c]) => <Arch key={l} label={l} on={ease((t - s) / 0.35)} col={c}/>)}
    </div>}
    {t >= 11.6 && <div style={{position: 'absolute', left: 0, right: 0, top: 520, display: 'flex', justifyContent: 'center', gap: 40, direction: 'rtl', opacity: split}}>
      <Arch label="دِينُكَ" on={split} col="#CFE9D2" w={330} h={380} size={58}/><Arch label="دُنْيَاكَ" on={split} col="#FBE6B5" w={330} h={380} size={58}/></div>}
    {/* the owner's crochet doll making dua */}
    <Img src={staticFile('poses/dua.png')} style={{position: 'absolute', left: 540 - 190, top: 1130, width: 380, height: 560, objectFit: 'contain', filter: 'drop-shadow(0 10px 10px #0004)',
      transform: `translateY(${4 * Math.sin(t * 2)}px)`}}/>
    <div style={{position: 'absolute', left: 120, right: 120, top: 1700, height: 3, background: '#C9D8B0'}}/>
    <Chip dark={false}/>
    <Audio src={staticFile('audio6.m4a')}/>
  </AbsoluteFill>;
};
