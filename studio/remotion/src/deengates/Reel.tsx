import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {loadFont} from '@remotion/fonts';
loadFont({family: 'DgAmiri', url: staticFile('fonts/Amiri-Bold.ttf'), weight: '700'});
for (const w of ['500', '700', '800']) loadFont({family: 'DgInter', url: staticFile(`fonts/inter-latin-${w}-normal.woff2`), weight: w});
const AR = 'DgAmiri, "Geeza Pro", serif', SANS = 'DgInter, Arial, sans-serif', LIME = '#D4FF5A', INK = '#0B0D0C';
export const FRAMES = 1035;
// Sahih al-Bukhari 6306, phrase by phrase. The text is exact; each line starts as its phrase is recited and its gate is passed.
const LINES: [number, string, string][] = [
  [0.3, 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ', 'O Allah, You are my Lord. There is no god but You.'],
  [4.8, 'خَلَقْتَنِي وَأَنَا عَبْدُكَ', 'You created me, and I am Your servant.'],
  [7.0, 'وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ', 'I keep Your covenant and promise as best I can.'],
  [10.4, 'أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ', 'I seek refuge in You from the evil I have done.'],
  [13.0, 'أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ', 'I acknowledge Your favour upon me,'],
  [15.4, 'وَأَبُوءُ لَكَ بِذَنْبِي', 'and I acknowledge my sin.'],
  [17.6, 'فَاغْفِرْ لِي', 'So forgive me,'],
  [18.8, 'فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ', 'for none forgives sins but You.'],
];
const DONE = 22.3, CTA = 31.0;
const QUOTE: [number, string, boolean][] = [[24.3, 'Whoever says it at night', false], [26.0, 'with firm belief', true], [27.1, 'and dies before the morning', false], [28.7, 'will be among the people of Paradise', true]];
const eo = Easing.out(Easing.cubic);
const ease = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: eo});
const SH = '0 3px 4px rgba(0,0,0,0.55), 0 8px 34px rgba(0,0,0,0.75)';
const bg = (f: number) => staticFile(`bg/f_${String(f).padStart(4, '0')}.jpg`);
const Logo: React.FC<{s: number}> = ({s}) => <Img src={staticFile('deenarch/logo.png')} style={{width: s, height: s, borderRadius: s * 0.24}} />;

export const Reel: React.FC = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig(); const t = frame / fps;
  let cur = -1; LINES.forEach(([s], i) => { if (t >= s) cur = i; });
  const hook = 1 - ease(t, 4.4, 4.8), mid = ease(t, 4.7, 5.1) * (1 - ease(t, DONE, DONE + 0.4)), dua = 1 - ease(t, DONE, DONE + 0.4);
  const q = ease(t, 23.7, 24.2) * (1 - ease(t, CTA - 0.3, CTA)), cta = ease(t, CTA, CTA + 0.35);
  return (
    <AbsoluteFill style={{background: INK, overflow: 'hidden', fontFamily: SANS}}>
      <Img src={bg(Math.min(FRAMES, frame + 1))} style={{width: '100%', height: '100%'}} />
      {/* night slowly warms towards the dawn, with a soft pulse as each gate is passed */}
      <AbsoluteFill style={{mixBlendMode: 'screen', opacity: interpolate(t, [5, 20.5, 23], [0, 0.75, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), background: 'radial-gradient(90% 42% at 50% 60%, rgba(255,140,70,0.5) 0%, rgba(190,70,140,0.32) 45%, rgba(60,30,110,0) 100%)'}} />
      <AbsoluteFill style={{mixBlendMode: 'screen', opacity: LINES.slice(1).reduce((m, [s]) => Math.max(m, t >= s - 0.12 ? Math.exp(-(t - s + 0.12) * 3.2) * 0.4 : 0), 0), background: 'radial-gradient(75% 45% at 50% 45%, rgba(255,190,100,0.7) 0%, rgba(255,150,60,0) 100%)'}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(3,6,18,0) 48%, rgba(3,6,18,0.82) 64%, rgba(3,6,18,0.86) 78%, rgba(3,6,18,0.3) 100%)', opacity: dua}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(3,6,18,0.78) 0%, rgba(3,6,18,0.45) 25%, rgba(3,6,18,0) 40%)', opacity: Math.max(hook * 0.9, q * 0.8, cta * 0.8)}} />
      {/* hook, readable on frame 0 */}
      <div style={{position: 'absolute', top: 236, left: 50, right: 50, textAlign: 'center', opacity: hook, transform: `translateY(${-24 * (1 - hook)}px)`, fontWeight: 800, color: '#fff', textShadow: SH, letterSpacing: -2}}>
        <div style={{fontSize: 104, lineHeight: 1.04}}>Say this dua</div>
        <div style={{fontSize: 104, lineHeight: 1.04, color: LIME}}>before you sleep</div>
      </div>
      {/* running title */}
      <div style={{position: 'absolute', top: 240, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: mid}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '14px 28px 14px 16px', borderRadius: 60, background: 'rgba(6,10,26,0.72)', border: '1.5px solid rgba(255,255,255,0.2)', color: '#fff', fontWeight: 700, fontSize: 31}}><Logo s={44} />Dua before sleeping</div>
      </div>
      {/* dua, one line per gate */}
      {LINES.map(([s, ar, en], i) => {
        const end = LINES[i + 1]?.[0] ?? DONE; if (t < s - 0.35 && i > 0) return null; if (t > end + 0.1) return null;
        const a = i === 0 ? 1 : ease(t, s - 0.2, s + 0.15), o = 1 - ease(t, end - 0.2, end), long = ar.length > 44;
        return <div key={i} style={{position: 'absolute', left: 56, right: 56, top: 1130, height: 330, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', opacity: a * o, transform: `translateY(${(1 - a) * 34}px)`}}>
          <div style={{fontFamily: AR, fontWeight: 700, direction: 'rtl', fontSize: long ? 76 : 88, lineHeight: 1.5, color: LIME, textShadow: '0 0 34px rgba(212,255,90,0.35), 0 4px 18px rgba(0,0,0,0.9)'}}>{ar}</div>
          <div style={{fontWeight: 700, fontSize: 42, lineHeight: 1.22, color: '#fff', marginTop: 8, textWrap: 'balance', textShadow: SH}}>{en}</div>
        </div>;
      })}
      <div style={{position: 'absolute', top: 1476, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 12, opacity: dua}}>
        {LINES.map(([s], i) => <div key={i} style={{width: i === cur ? 46 : 16, height: 16, borderRadius: 8, background: i <= cur ? LIME : 'rgba(255,255,255,0.3)'}} />)}
      </div>
      {/* the promise, with its condition */}
      <div style={{position: 'absolute', top: 250, left: 70, right: 70, textAlign: 'center', opacity: q, color: '#fff', textShadow: SH}}>
        <div style={{fontWeight: 700, fontSize: 32, marginBottom: 22}}>The Prophet ﷺ said:</div>
        {QUOTE.map(([s, x, hi], i) => <div key={i} style={{fontWeight: 800, fontSize: hi ? 68 : 56, lineHeight: 1.16, color: hi ? LIME : '#fff', opacity: ease(t, s - 0.1, s + 0.25), transform: `translateY(${(1 - ease(t, s - 0.1, s + 0.3)) * 22}px)`, letterSpacing: -1, textWrap: 'balance'}}>{x}</div>)}
        <div style={{fontWeight: 700, fontSize: 28, marginTop: 24, opacity: ease(t, 24.3, 24.8)}}>Sahih al-Bukhari 6306</div>
      </div>
      {/* call to action */}
      <div style={{position: 'absolute', top: 262, left: 60, right: 60, textAlign: 'center', opacity: cta, transform: `translateY(${(1 - cta) * 30}px)`, color: '#fff', textShadow: SH}}>
        <div style={{fontWeight: 800, fontSize: 88, lineHeight: 1.06, letterSpacing: -2}}>Save it.<br />Say it tonight.</div>
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 20, marginTop: 40, padding: '20px 40px 20px 22px', borderRadius: 70, background: LIME, color: INK, textShadow: 'none', fontWeight: 800, fontSize: 43, transform: `scale(${1 + 0.035 * Math.sin((t - CTA) * 5) * ease(t, CTA + 0.4, CTA + 0.8)})`, boxShadow: '0 16px 50px rgba(0,0,0,0.4)'}}><Logo s={66} />Follow @deeneaseapp</div>
        <div style={{fontWeight: 700, fontSize: 38, marginTop: 28}}>for a dua every night</div>
      </div>
    </AbsoluteFill>
  );
};

export const Cover: React.FC<{tall?: boolean}> = ({tall}) => (
  <AbsoluteFill style={{background: INK, overflow: 'hidden', fontFamily: SANS}}>
    <Img src={staticFile('bg/cover.jpg')} style={{position: 'absolute', left: 0, width: 1080, height: 1920, top: tall ? 0 : -285}} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(3,6,18,0.75) 0%, rgba(3,6,18,0) 42%, rgba(3,6,18,0) 52%, rgba(3,6,18,0.9) 74%, rgba(3,6,18,0.9) 100%)'}} />
    <div style={{position: 'absolute', left: 40, right: 40, top: tall ? 340 : 70, textAlign: 'center', fontWeight: 800, color: '#fff', fontSize: 122, lineHeight: 1.02, letterSpacing: -4, textShadow: SH}}>Say this dua<br /><span style={{color: LIME}}>before you sleep</span></div>
    <div style={{position: 'absolute', left: 60, right: 60, top: tall ? 1330 : 1035, textAlign: 'center'}}>
      <div style={{fontFamily: AR, direction: 'rtl', fontWeight: 700, fontSize: 92, lineHeight: 1.4, color: LIME, textShadow: SH}}>سَيِّدُ الِاسْتِغْفَارِ</div>
      <div style={{fontWeight: 700, fontSize: 42, color: '#fff', textShadow: SH}}>The master of seeking forgiveness</div>
    </div>
  </AbsoluteFill>
);
