// DeenEase knitted rebuild of "the secret of Fajr" (reference DgUi-99iNIJ, 22 s): the stick figure becomes the owner's crochet doll,
// moving through qiyam, ruku, sujood and sitting as each line is said; dawn rises in a knitted window, icons collect, a day planner
// gets its Fajr tick, a door, a glowing finale. Line times = word timings of the reference audio (untouched).
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {AR, CREAM, Chip, GOLD, Knit, LIME, SANS} from './Shared';
export const FPS = 30, DURATION = 22.01;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const LINES: [number, string][] = [[0.04, 'سِرُّ النَّجَاحِ صَلَاةُ الْفَجْرِ'], [1.54, 'وَسِرُّ التَّوْفِيقِ صَلَاةُ الْفَجْرِ'], [3.32, 'وَسِرُّ السَّعَادَةِ صَلَاةُ الْفَجْرِ'],
  [5.32, 'وَسِرُّ رَاحَةِ الْقَلْبِ'], [6.63, 'صَلَاةُ الْفَجْرِ'], [7.9, 'اجْعَلِ الْفَجْرَ مَوْعِدَكَ'], [9.2, 'الْأَوَّلَ مَعَ اللَّهِ'], [10.36, 'وَسَتَجِدُ أَثَرَ ذَلِكَ'],
  [11.91, 'فِي كُلِّ مَوَاعِيدِ يَوْمِكَ'], [13.52, 'مَنْ حَافَظَ عَلَى الْفَجْرِ'], [14.9, 'رَأَى أَثَرَهَا فِي يَوْمِهِ وَقَلْبِهِ'], [17.61, 'وَحَيَاتِهِ'],
  [18.6, 'حَافِظْ عَلَى صَلَاةِ الْفَجْرِ'], [21.6, '']];
const POSE: [number, string][] = [[0, 'qiyam'], [1.6, 'ruku'], [3.4, 'sujood'], [6.0, 'sit'], [7.9, 'stand'], [14.9, 'joy'], [18.6, 'sujood']];
const ICONS: [number, string, string][] = [[0.2, '☀', 'النَّجَاح'], [1.9, '🔑', 'التَّوْفِيق'], [3.7, '☀', 'السَّعَادَة'], [5.7, '♥', 'رَاحَة الْقَلْب']];
const PLAN = ['الْفَجْر', 'الدِّرَاسَة', 'الْعَمَل', 'الْعَائِلَة', 'الرَّاحَة'];
const ease = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);

const Window: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => {
  const dawn = Math.min(1, ease(t / 7) + (t > 18.6 ? 1 : 0));
  return <div style={{position: 'absolute', left: x, top: y, width: 300, height: 400, borderRadius: '150px 150px 16px 16px', overflow: 'hidden',
    border: `10px solid #3E5A9A`, boxShadow: '0 10px 0 #2C4170, inset 0 0 30px #0008',
    background: `linear-gradient(180deg, ${dawn > 0.5 ? '#26305E' : '#141B3A'} 0%, ${interpolate(dawn, [0, 1], [0, 1]) > 0.5 ? '#E7A55C' : '#1E2A55'} 100%)`}}>
    <div style={{position: 'absolute', left: 60, top: 360 - 150 * dawn, width: 220, height: 220, borderRadius: 110, background: 'radial-gradient(circle, #FFD27A, #F2A23E)', boxShadow: '0 0 60px #FFC86688'}}/>
    <div style={{position: 'absolute', left: 30, bottom: 0, width: 26, height: 120, background: '#141B33', borderRadius: '13px 13px 0 0'}}/>
    <div style={{position: 'absolute', left: 120, bottom: 0, width: 160, height: 70, background: '#141B33', borderRadius: '80px 80px 0 0'}}/>
    <Knit op={0.5}/>
  </div>;
};

export const FajrSecrets: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const li = LINES.reduce((k, [s], i) => (t >= s ? i : k), 0), [ls, text] = LINES[li], le = LINES[li + 1]?.[0] ?? DURATION;
  const tOp = interpolate(t, [ls, ls + 0.2, le - 0.12, le], [0, 1, 1, 0], clamp);
  const pose = POSE.reduce((p, [s, n]) => (t >= s ? n : p), 'qiyam'), poseStart = POSE.reduce((p, [s]) => (t >= s ? s : p), 0);
  const pIn = ease((t - poseStart) / 0.25);
  const prayerScene = t < 7.9 || t >= 18.6, planScene = t >= 7.9 && t < 13.52, doorScene = t >= 13.52 && t < 14.9, glowScene = t >= 14.9 && t < 18.6;
  const end = interpolate(t, [21.0, 22.0], [1, 0], clamp);
  const dollH = pose === 'qiyam' || pose === 'stand' || pose === 'joy' ? 880 : pose === 'ruku' ? 640 : pose === 'sit' ? 600 : 470;
  return <AbsoluteFill style={{background: 'linear-gradient(180deg, #0F1630 0%, #18224A 70%, #101731 100%)'}}>
    <Knit op={0.45}/>
    <AbsoluteFill style={{opacity: end}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1500, height: 6, background: '#2E447E'}}/>
      <div style={{position: 'absolute', left: 60, right: 60, top: 250, textAlign: 'center', fontFamily: AR, fontSize: li === 4 ? 96 : 70, lineHeight: 1.5,
        color: li === 4 ? GOLD : CREAM, direction: 'rtl', opacity: tOp, textShadow: '0 3px 6px #000a'}}>{text}</div>
      {prayerScene && <Window t={t} x={700} y={560}/>}
      {t < 7.9 && <div style={{position: 'absolute', left: 50, top: 450, display: 'flex', gap: 22}}>
        {ICONS.filter(([s]) => t >= s).map(([s, ic, lab]) => <div key={lab} style={{textAlign: 'center', transform: `scale(${ease((t - s) / 0.3)})`}}>
          <div style={{width: 74, height: 74, borderRadius: 37, background: '#22305E', border: `3px dashed ${GOLD}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 40, color: GOLD}}>{ic}</div>
          <div style={{fontFamily: AR, fontSize: 22, color: CREAM, marginTop: 4}}>{lab}</div></div>)}
      </div>}
      {planScene && <div style={{position: 'absolute', left: 560, top: 640, width: 460, padding: 24, borderRadius: 26, background: '#2A3F7A', border: `4px dashed ${LIME}66`,
        opacity: ease((t - 7.9) / 0.4), boxShadow: '0 16px 30px #0008'}}>
        <div style={{fontFamily: AR, fontSize: 34, color: CREAM, textAlign: 'center', marginBottom: 14}}>مَوَاعِيدُ يَوْمِكَ</div>
        {PLAN.map((p, i) => { const on = i === 0 ? t >= 9.3 : t >= 10.6 + i * 0.35; return <div key={p} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          height: 74, margin: '10px 0', padding: '0 18px', borderRadius: 16, background: i === 0 && on ? GOLD : '#34508F', direction: 'rtl'}}>
          <span style={{fontFamily: AR, fontSize: 30, color: i === 0 && on ? '#1A2030' : CREAM}}>{p}</span>
          <span style={{width: 40, height: 40, borderRadius: 20, background: on ? '#1A2030' : 'transparent', border: `3px solid ${on ? '#1A2030' : '#6E86C0'}`, color: LIME,
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28}}>{on ? '✓' : ''}</span></div>; })}
        <Knit op={0.4}/>
      </div>}
      {t >= 11.91 && t < 13.52 && <div style={{position: 'absolute', left: 120, top: 470, display: 'flex', gap: 24}}>
        {[0, 1, 2, 3].map((i) => <div key={i} style={{fontSize: 56, opacity: ease((t - 11.95 - i * 0.25) / 0.2), color: CREAM}}>⏰<span style={{fontSize: 30, color: LIME}}>✓</span></div>)}</div>}
      {doorScene && <div style={{position: 'absolute', left: 660, top: 930, width: 300, height: 570, borderRadius: '150px 150px 0 0', background: '#2E4E9E', border: `12px solid ${GOLD}`,
        overflow: 'hidden', opacity: ease((t - 13.52) / 0.3)}}>
        <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 30%, #FFE7A0, #F2C24E00 70%)', opacity: ease((t - 13.9) / 0.8)}}/>
        <Knit op={0.45}/></div>}
      {glowScene && <div style={{position: 'absolute', left: 540 - 300, top: 420, width: 600, height: 900, borderRadius: '50%',
        background: `radial-gradient(circle, ${GOLD}55, transparent 65%)`, opacity: ease((t - 14.9) / 0.6)}}/>}
      {glowScene && <div style={{position: 'absolute', left: 540 - 55, top: 450, fontSize: 110, color: GOLD, textShadow: `0 0 30px ${GOLD}`}}>☀</div>}
      {t >= 17.61 && t < 18.6 && [200, 300, 780, 880].map((x, i) => <div key={x} style={{position: 'absolute', left: x, top: 1420 - 50 * ease((t - 17.7 - i * 0.1) / 0.4), fontSize: 64}}>🌼</div>)}
      {/* the owner's crochet doll */}
      <div style={{position: 'absolute', left: glowScene ? 540 - 300 : planScene || doorScene ? 40 : 60, width: 640, top: 1506 - dollH, height: dollH, display: 'flex', justifyContent: 'center', alignItems: 'flex-end',
        opacity: pIn}}>
        <Img src={staticFile(`poses/${pose === 'stand' ? 'joy' : pose}.png`)} style={{maxWidth: 640, maxHeight: dollH, objectFit: 'contain', filter: 'drop-shadow(0 10px 10px #0009)'}}/>
      </div>
    </AbsoluteFill>
    <Chip/>
    <Audio src={staticFile('audio5.m4a')}/>
  </AbsoluteFill>;
};
