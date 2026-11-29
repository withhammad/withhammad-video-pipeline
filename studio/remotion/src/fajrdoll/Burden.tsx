// DeenEase knitted rebuild of the "lift my burden" dua reel (reference DgVIhD6NMaF, @7snaat_time, 49.4 s): the owner's crochet likeness
// carries a knitted burden ball through ten knitted scenes while the dua is recited; the ball unravels and is gone at the end.
// Line times from the reference subtitles. The Quran 46:15 part is api.quran.com text_uthmani (from «رَبِّ أَوْزِعْنِىٓ»); the rest is the
// reference's dua wording. English as the reference. Audio untouched.
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {AR, Chip, SANS} from './Shared';
export const FPS = 30, DURATION = 49.4;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const Q = 'AmiriQ, serif';
const LINES: [number, number, string, string, boolean?][] = [
  [0.0, 2.47, 'اللَّهُمَّ إِنِّي أَتَبَرَّأُ مِنْ حَوْلِي وَقُوَّتِي', 'O Allah, I disown my own power and strength'],
  [2.47, 5.2, 'وَأَلْتَجِئُ إِلَى حَوْلِكَ وَقُوَّتِكَ', 'and take refuge in Your power and strength.'],
  [5.2, 7.3, 'اللَّهُمَّ أَعِنِّي وَلَا تُعِنْ عَلَيَّ', 'O Allah, help me, and do not help others against me;'],
  [7.3, 9.13, 'وَانْصُرْنِي وَلَا تَنْصُرْ عَلَيَّ', 'grant me victory, and not victory over me;'],
  [9.13, 11.13, 'وَاهْدِنِي وَيَسِّرِ الْهُدَى لِي', 'guide me, and make guidance easy for me.'],
  [11.13, 14.23, 'اللَّهُمَّ أَرِنِي الْحَقَّ حَقًّا وَارْزُقْنِي اتِّبَاعَهُ', 'O Allah, show me the truth as truth, and grant me to follow it;'],
  [14.23, 16.97, 'وَأَرِنِي الْبَاطِلَ بَاطِلًا وَارْزُقْنِي اجْتِنَابَهُ', 'show me falsehood as falsehood, and grant me to shun it.'],
  [16.97, 19.2, 'اللَّهُمَّ يَا وَلِيَّ نِعْمَتِي', 'O Allah, Guardian of my every blessing,'],
  [19.2, 21.27, 'وَيَا مَلَاذِي عِنْدَ كُرْبَتِي', 'my refuge in my distress,'],
  [21.27, 24.83, 'اجْعَلْ مَا أَخَافُهُ وَأَحْذَرُهُ بَرْدًا وَسَلَامًا عَلَيَّ', 'make what I fear and dread cool and peaceful for me,'],
  [24.83, 28.6, 'كَمَا جَعَلْتَ النَّارَ بَرْدًا وَسَلَامًا عَلَى إِبْرَاهِيمَ عَلَيْهِ السَّلَامُ', 'as You made the fire cool and peaceful for Ibrahim (peace be upon him).'],
  [28.6, 32.97, 'رَبِّ أَوْزِعْنِىٓ أَنْ أَشْكُرَ نِعْمَتَكَ ٱلَّتِىٓ أَنْعَمْتَ عَلَىَّ وَعَلَىٰ وَٰلِدَىَّ', '“My Lord, enable me to be grateful for Your favour which You have bestowed upon me and upon my parents', true],
  [32.97, 35.23, 'وَأَنْ أَعْمَلَ صَـٰلِحًا تَرْضَىٰهُ', 'and to do righteousness of which You approve,', true],
  [35.23, 37.03, 'وَأَصْلِحْ لِى فِى ذُرِّيَّتِىٓ ۖ', 'and make righteous for me my offspring.', true],
  [37.03, 40.07, 'إِنِّى تُبْتُ إِلَيْكَ وَإِنِّى مِنَ ٱلْمُسْلِمِينَ', 'Indeed, I have repented to You, and indeed, I am of the Muslims.” (al-Ahqaf 46:15)', true],
  [40.07, 43.07, 'اللَّهُمَّ ارْفَعْ عَنِّي حِمْلَ التَّفْكِيرِ وَالتَّرْتِيبِ', 'O Allah, lift from me the burden of overthinking and planning,'],
  [43.07, 46.67, 'وَدَبِّرْ لِي أَمْرِي فَإِنِّي لَا أُحْسِنُ التَّدْبِيرَ', 'and arrange my affairs for me, for I do not know how to arrange them well.'],
];
const SCENES: [number, string][] = [[0, 's_room'], [5.2, 's_stairs'], [9.13, 's_signs'], [14.23, 's_arcade'], [24.83, 's_fire'], [28.6, 's_parents'], [35.23, 's_child'],
  [37.03, 's_sujood'], [40.07, 's_room'], [43.07, 's_end']];

export const Burden: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const si = SCENES.reduce((k, [s], i) => (t >= s ? i : k), 0), [ss, plate] = SCENES[si], se = SCENES[si + 1]?.[0] ?? DURATION;
  const prev = si > 0 ? SCENES[si - 1][1] : null, xf = interpolate(t - ss, [0, 0.45], [0, 1], clamp), u = (t - ss) / (se - ss);
  const line = LINES.find(([a, b]) => t >= a && t < b);
  return <AbsoluteFill style={{background: '#141018', overflow: 'hidden'}}>
    {prev && xf < 1 && <Img src={staticFile(`burden/${prev}.png`)} style={{position: 'absolute', inset: 0, width: 1080, height: 1920, transform: 'scale(1.08)'}}/>}
    <Img src={staticFile(`burden/${plate}.png`)} style={{position: 'absolute', inset: 0, width: 1080, height: 1920, opacity: xf,
      transform: `scale(${1.0 + 0.08 * u}) translateY(${-12 * u}px)`, transformOrigin: '50% 60%'}}/>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #0008 0%, #0000 40%)'}}/>
    {line && (() => { const [a, b, ar, en, quran] = line, op = interpolate(t, [a, a + 0.2, b - 0.15, b], [0, 1, 1, 0], clamp);
      return <div style={{position: 'absolute', left: 50, right: 50, top: 230, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, opacity: op}}>
        <div style={{padding: '8px 30px', borderRadius: 22, background: '#1B1A2Ae6', border: '2px solid #C9A46E88', fontFamily: quran ? Q : AR, fontSize: ar.length > 45 ? 46 : 56,
          lineHeight: quran ? 1.9 : 1.6, color: '#FBF3E2', direction: 'rtl', textAlign: 'center'}}>{ar}</div>
        <div style={{padding: '12px 26px', borderRadius: 18, background: '#1B1A2Ae6', border: '2px solid #C9A46E55', fontFamily: SANS, fontSize: 32, lineHeight: 1.3,
          color: '#F3EBD8', textAlign: 'center', maxWidth: 940}}>{en}</div>
      </div>; })()}
    <Chip/>
    <Audio src={staticFile('audio_burden.m4a')}/>
  </AbsoluteFill>;
};
