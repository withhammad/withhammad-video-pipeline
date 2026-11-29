// DeenEase (@deeneaseapp) knitted rebuild of the "Rijal al-Fajr" nasheed (reference DgA1_2SMFra, @mohammad.k.words, 106.3 s, 16:9),
// made 9:16 for Reels: a knitted night mosque whose door pours light, crochet fathers and children walking into it, the sky warming
// from night to dawn, and the reference's own lyric lines and English translation at the reference's times. Audio untouched.
// Job studio/.local/jobs/deen-DgA1_2SMFra.
import React from 'react';
import {AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';

export const FPS = 30, DURATION = 106.33, FRAMES = Math.round(DURATION * FPS);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const LIME = '#D4FF5A', CREAM = '#F3EBD8';
const AR = 'NaskhB, serif';
const DOOR_X = 572, DOOR_Y = 1190, GROUND = 1338;
// [start, end, arabic, english]; english '' = no translation shown (as in the reference)
const LINES: [number, number, string, string][] = [
  [0.3, 7.33, 'رِجَالُ الْفَجْرِ', 'Men of the Dawn'],
  [7.33, 11.3, 'إِلَى رَبِّهِمْ يَحُثُّونَ الْخُطَى', 'Hastening their steps toward their Lord'],
  [11.3, 16.33, 'بِرُوحٍ مُشْرِقَةٍ وَشَوْقٍ لِلِّقَا', 'With a radiant spirit and a longing to meet Him'],
  [16.33, 19.7, 'غَايَتُهُمْ رِضَا الْإِلَهِ رَبِّنَا', 'Their goal is the pleasure of God, our Lord'],
  [19.7, 23.27, 'وَأَنْ يُصْلِحُوا الْقَلْبَ الْوَلِيدَا', 'And to set right the tender young heart'],
  [32.87, 39.13, 'اسْتَجَابُوا لِنِدَاءِ رَبِّهِمْ عَزْمًا', 'They answered their Lord’s call with resolve'],
  [39.13, 43.3, 'مِنْ كُلِّ أَرْضٍ صِدْقًا وَوَفَا', 'From every land, in sincerity and loyalty'],
  [43.3, 45.6, 'هَا هُمْ بُنَاةُ مُسْتَقْبَلِنَا', 'Here they are, the builders of our future'],
  [45.6, 50.9, 'سَوَادُ الْعَيْنِ وَالْفُؤَادُ الْفِدَا', 'The apple of our eye; our hearts are their ransom'],
  [50.9, 54.0, 'وَالْفُؤَادُ الْفِدَا', ''],
  [61.33, 63.87, 'مِنَ الْفَجْرِ انْطَلَقُوا', 'From the dawn they set out'],
  [63.87, 69.2, 'يَرْسُمُونَ حَيَاةَ الصَّالِحِينَ لِلْعُلَا', 'Drawing the life of the righteous toward the heights'],
  [69.2, 72.5, 'لِيَعْمُرُوا الْأَرْضَ بِصَلَاحِهِمْ', 'To build up the earth with their righteousness'],
  [72.5, 79.33, 'وَيَنْشُرُوا عِفَّةً وَطُهْرًا وَسَلَامًا', 'And to spread chastity, purity and peace'],
  [79.33, 82.33, 'رِجَالُ الْفَجْرِ هُمْ أَطْفَالُنَا', 'The Men of the Dawn are our children'],
  [82.33, 89.33, 'بِصَلَاحِهِمْ تُشْرِقُ لَنَا أَمْجَادُ أُمَّتِنَا', 'Through their righteousness, our nation’s glories shine upon us'],
  [89.33, 91.07, 'تُشْرِقُ لَنَا', ''],
];
// big sliding words and the floating "Rijal al-Fajr" choruses
const BIG: [number, number, string][] = [[23.27, 27.13, 'الْقَلْبَ الْوَلِيـــدَا']];
const CHORUS: [number, number][] = [[27.13, 32.87], [54.0, 61.33], [91.07, 105.6]];

const Rays: React.FC<{t: number}> = ({t}) => {
  const p = 0.55 + 0.25 * Math.sin(t * 1.3) + 0.2 * Math.sin(t * 0.37);
  return <div style={{position: 'absolute', left: DOOR_X - 900, top: DOOR_Y - 900, width: 1800, height: 1800, opacity: p, mixBlendMode: 'screen',
    background: `repeating-conic-gradient(from ${t * 4}deg at 50% 50%, #F6FFD022 0deg 3deg, transparent 3deg 14deg)`,
    WebkitMaskImage: 'radial-gradient(circle at 50% 50%, #000 0%, #0008 28%, transparent 60%)', maskImage: 'radial-gradient(circle at 50% 50%, #000 0%, #0008 28%, transparent 60%)'}}/>;
};

const People: React.FC<{t: number}> = ({t}) => {
  const H = 236, W = Math.round(1623 * H / 503), speed = 34, span = W + 60;
  const off = (t * speed) % span;
  return <div style={{position: 'absolute', left: 0, top: GROUND - H, width: DOOR_X + 40, height: H + 10, overflow: 'hidden',
    WebkitMaskImage: `linear-gradient(90deg, #000 0%, #000 ${((DOOR_X - 120) / (DOOR_X + 40)) * 100}%, transparent 100%)`,
    maskImage: `linear-gradient(90deg, #000 0%, #000 ${((DOOR_X - 120) / (DOOR_X + 40)) * 100}%, transparent 100%)`}}>
    {[-2, -1, 0].map((k) => <Img key={k} src={staticFile('people.png')} style={{position: 'absolute', top: 2 * Math.sin(t * 6 + k), left: off + k * span,
      width: W, height: H, filter: 'drop-shadow(0 6px 6px #000a) brightness(0.9)'}}/>)}
  </div>;
};

const fade = (t: number, a: number, b: number, d = 0.35) => { const e = Math.min(d, (b - a) / 2.2); return interpolate(t, [a, a + e, b - e, b], [0, 1, 1, 0], clamp); };

export const FajrNasheed: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const dawn = interpolate(t, [0, 30, 106], [0, 0.45, 1], clamp);
  const line = LINES.find(([a, b]) => t >= a && t < b);
  const big = BIG.find(([a, b]) => t >= a && t < b);
  const ch = CHORUS.find(([a, b]) => t >= a && t < b);
  const open = interpolate(t, [0, 1.2], [0, 1], clamp);
  return <AbsoluteFill style={{background: '#0E1220'}}>
    <AbsoluteFill style={{opacity: open}}>
      <Img src={staticFile('scene.png')} style={{position: 'absolute', inset: 0, width: 1080, height: 1920, transform: `scale(${1.0 + t * 0.0006})`, transformOrigin: `${DOOR_X}px ${DOOR_Y}px`}}/>
      {/* night -> dawn: plum warmth rising from the horizon (reference sky shift) */}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #2A1F4A00 0%, #6B3F7A 55%, #C07A9A 70%, #00000000 72%)', mixBlendMode: 'soft-light', opacity: dawn}}/>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #3A2A5A 0%, #00000000 60%)', mixBlendMode: 'color', opacity: dawn * 0.8}}/>
      <Rays t={t}/>
      <div style={{position: 'absolute', left: DOOR_X - 260, top: DOOR_Y - 120, width: 520, height: 420, borderRadius: '50%',
        background: `radial-gradient(ellipse at 50% 45%, ${LIME}55, transparent 65%)`, mixBlendMode: 'screen', opacity: 0.7 + 0.3 * Math.sin(t * 1.3)}}/>
      <People t={t}/>
    </AbsoluteFill>
    {line && <div style={{position: 'absolute', left: 40, right: 40, top: 1395, textAlign: 'center', opacity: fade(t, line[0], line[1])}}>
      <div style={{fontFamily: AR, fontSize: line[2].length > 34 ? 52 : 62, lineHeight: 1.6, color: CREAM, direction: 'rtl',
        textShadow: `0 0 18px #FFF6D088, 0 3px 4px #000c`}}>{line[2]}</div>
      {line[3] && <><div style={{width: 120, height: 1.5, margin: '6px auto 10px', background: `${LIME}aa`}}/>
        <div style={{fontFamily: 'KnitSerif', fontStyle: 'italic', fontSize: 34, color: '#E8E2D2', textShadow: '0 2px 3px #000c'}}>{line[3]}</div></>}
    </div>}
    {big && <div style={{position: 'absolute', left: 0, right: 0, top: 1410, textAlign: 'center', fontFamily: AR, fontSize: 92, color: CREAM, direction: 'rtl',
      opacity: fade(t, big[0], big[1], 0.5), transform: `translateX(${interpolate(t, [big[0], big[1]], [-60, 60])}px)`,
      textShadow: `0 0 22px #FFF6D099, 0 3px 4px #000c`}}>{big[2]}</div>}
    {ch && Array.from({length: Math.ceil((ch[1] - ch[0]) / 1.1)}, (_, i) => {
      const a = ch[0] + i * 1.1, b = Math.min(ch[1], a + 2.6);
      if (t < a || t > b) return null;
      const x = 120 + random(`x${ch[0]}${i}`) * 680, y = 1380 + random(`y${ch[0]}${i}`) * 260, s = 44 + random(`s${ch[0]}${i}`) * 46;
      return <div key={i} style={{position: 'absolute', left: x, top: y, fontFamily: AR, fontSize: s, color: CREAM, direction: 'rtl', whiteSpace: 'nowrap',
        opacity: fade(t, a, b, 0.7) * (0.55 + 0.45 * random(`o${ch[0]}${i}`)), transform: `translateX(${(t - a) * 14}px)`,
        textShadow: `0 0 14px #FFF6D077, 0 2px 3px #000c`}}>رِجَالُ الْفَجْرِ</div>;
    })}
    <div style={{position: 'absolute', left: 40, top: 60, display: 'flex', alignItems: 'center', gap: 12, padding: '6px 20px 6px 6px', borderRadius: 50,
      background: '#1E211Ccc', border: `3px dashed ${LIME}99`, opacity: interpolate(t, [0.8, 1.4], [0, 1], clamp)}}>
      <Img src={staticFile('face.jpg')} style={{width: 56, height: 56, borderRadius: 28, objectFit: 'cover', border: `3px solid ${LIME}`}}/>
      <div style={{fontFamily: 'KnitSans', fontSize: 31, color: CREAM}}>@deeneaseapp</div>
    </div>
    <Audio src={staticFile('audio.m4a')}/>
  </AbsoluteFill>;
};
