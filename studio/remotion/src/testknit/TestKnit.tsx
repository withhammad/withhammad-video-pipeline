// DeenEase knitted rebuild of "The true test of life" (reference DdDzwz0uMRJ, @smartdoctor3d, 8 s loop): the owner's crochet likeness
// strains toward a glowing «الله» while yarn ropes tie him back to four knitted weights: money, zina, diversion, suspicions.
// Quran 29:2 in Uthmani script (api.quran.com text_uthmani, same as Tanzil); English as the reference, with its duplicated line removed.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
export const FPS = 30, DURATION = 8.02;
const LIME = '#8DB82A', INK = '#4A3B28', GOLD = '#E6B23A';
const AYAH = 'أَحَسِبَ ٱلنَّاسُ أَن يُتْرَكُوٓا۟ أَن يَقُولُوٓا۟ ءَامَنَّا وَهُمْ لَا يُفْتَنُونَ';
const LABELS: [string, string, number, string][] = [['الْمَالَ', 'Money', 250, '#C99A2E'], ['الزِّنَا', 'Zina', 410, '#A3222E'], ['اللَّهْوَ', 'Diversion', 570, '#4F8FC4'], ['الظُّنُونَ', 'Suspicions', 730, '#4A5058']];

export const TestKnit: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS, w = Math.sin((2 * Math.PI * t) / (DURATION / 2)); // seamless loop
  const pull = 14 * w, glow = 0.7 + 0.3 * Math.sin((2 * Math.PI * t) / (DURATION / 4));
  const waist = {x: 520 + pull, y: 640};
  return <AbsoluteFill style={{background: '#EFE6D3'}}>
    <Img src={staticFile('bg.png')} style={{position: 'absolute', inset: 0, width: 1080, height: 1920}}/>
    {/* yarn ropes */}
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      {LABELS.map(([, , y, c], i) => { const x0 = 360 - pull * 0.5, y0 = y + 55, mx = (x0 + waist.x) / 2, sag = 22 * (1 - Math.abs(w)) + 6;
        return <g key={i}>{[-6, 0, 6].map((o) => <path key={o} d={`M ${x0} ${y0 + o} Q ${mx} ${(y0 + waist.y) / 2 + sag + o} ${waist.x} ${waist.y + o * 0.4}`}
          stroke={c} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.9} strokeDasharray="10 4"/>)}</g>; })}
    </svg>
    {/* the four knitted weights */}
    {LABELS.map(([, , y], i) => <Img key={i} src={staticFile(`w${i}.png`)} style={{position: 'absolute', left: 255 - pull * 0.5, top: y - 25, height: 150, width: 112, objectFit: 'contain',
      transform: `rotate(${(i % 2 ? 3 : -3) * w}deg)`, filter: 'drop-shadow(0 6px 6px #0003)'}}/>)}
    {LABELS.map(([ar, en, y]) => <div key={en} style={{position: 'absolute', left: 30, width: 210, top: y, textAlign: 'right', color: INK}}>
      <div style={{fontFamily: 'NaskhB', fontSize: 50, lineHeight: 1.2, direction: 'rtl'}}>{ar}</div>
      <div style={{fontFamily: 'SrcSerif', fontSize: 32}}>{en}</div></div>)}
    {/* glowing Allah on a knitted stand */}
    <div style={{position: 'absolute', left: 930 - 230, top: 600 - 230, width: 460, height: 460, borderRadius: 230, opacity: glow,
      background: 'radial-gradient(circle, #FFFBE6 0%, #FFE58AEE 22%, #F6C85A99 42%, #F6C85A33 60%, transparent 72%)', mixBlendMode: 'screen'}}/>
    <div style={{position: 'absolute', left: 930 - 300, top: 600 - 300, width: 600, height: 600, opacity: glow * 0.8, mixBlendMode: 'screen',
      background: `repeating-conic-gradient(from ${t * 12}deg at 50% 50%, #FFF1B0aa 0deg 4deg, transparent 4deg 18deg)`,
      WebkitMaskImage: 'radial-gradient(circle, #000 15%, transparent 60%)', maskImage: 'radial-gradient(circle, #000 15%, transparent 60%)'}}/>
    <div style={{position: 'absolute', left: 918, top: 700, width: 24, height: 160, background: 'linear-gradient(90deg, #9C7A4E, #C9A46E, #9C7A4E)', borderRadius: 10}}/>
    <div style={{position: 'absolute', left: 790, width: 280, top: 480, textAlign: 'center', fontFamily: 'AmiriQ', fontSize: 150, color: '#D99A1E',
      textShadow: `0 0 ${20 + 30 * glow}px #FFD970, 0 0 8px #FFF6C8, 0 2px 2px #8A6420`}}>ٱللَّٰهُ</div>
    {/* the owner, straining forward */}
    <Img src={staticFile('him.png')} style={{position: 'absolute', left: 360 + pull, top: 470, width: 560, height: 368, transform: `rotate(${1.5 * w}deg)`, transformOrigin: '30% 95%',
      filter: 'drop-shadow(0 12px 10px #0004)'}}/>
    {/* ayah */}
    <div style={{position: 'absolute', left: 40, right: 40, top: 1010, textAlign: 'center', fontFamily: 'AmiriQ', fontSize: 52, lineHeight: 1.9, color: INK, direction: 'rtl'}}>﴿{AYAH}﴾</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1150, textAlign: 'center', fontFamily: 'NaskhB', fontSize: 34, color: '#7A6A52'}}>(الْعَنْكَبُوت ٢)</div>
    <div style={{position: 'absolute', left: 320, right: 320, top: 1250, height: 2, background: '#CDBB98'}}/>
    <div style={{position: 'absolute', left: 90, right: 90, top: 1300, textAlign: 'center', fontFamily: 'SrcSerif', fontSize: 36, lineHeight: 1.45, color: INK}}>
      Do people think once they say, <span style={{color: LIME}}>“We believe,”</span> that they will be left without being put to the test?</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1475, textAlign: 'center', fontFamily: 'SrcSerif', fontSize: 30, color: '#7A6A52'}}>Al-ʿAnkabut [29:2]</div>
    <div style={{position: 'absolute', left: 320, right: 320, top: 1545, height: 2, background: '#CDBB98'}}/>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1600, textAlign: 'center', fontFamily: 'SrcSerif', fontSize: 32, color: INK}}>Share the benefit ➤</div>
    <div style={{position: 'absolute', left: 40, top: 60, display: 'flex', alignItems: 'center', gap: 12, padding: '6px 20px 6px 6px', borderRadius: 50, background: '#FFFFFFcc', border: `3px dashed ${LIME}99`}}>
      <Img src={staticFile('face.jpg')} style={{width: 56, height: 56, borderRadius: 28, objectFit: 'cover', border: `3px solid ${LIME}`}}/>
      <div style={{fontFamily: 'KnitSans', fontSize: 31, color: '#2B3A1E'}}>@deeneaseapp</div></div>
    <Audio src={staticFile('audio.m4a')}/>
  </AbsoluteFill>;
};
