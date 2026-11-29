// Knitted dhikr counter (DeenEase). Plates: public/<key>/before.png + after.png (same framing, GPT Image 2); the object changes
// from before to after with each count through a soft radial reveal. Audio = the reference's own track. See reels.ts.
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {REELS} from './reels';

export const FPS = 30;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const LIME = '#D4FF5A', CREAM = '#F3EBD8', GOLD = '#E9C46A';
const AR = 'NaskhB, serif', SERIF = 'SrcSerif, serif', SANS = 'KnitSans, sans-serif';
const fadeIn = (t: number, a: number, d = 0.5) => interpolate(t, [a, a + d], [0, 1], clamp);
const win = (t: number, a: number, b: number, d = 0.45) => { const e = Math.min(d, (b - a) / 2.2); return interpolate(t, [a, a + e, b - e, b], [0, 1, 1, 0], clamp); };

const Quote: React.FC<{lead?: string; quote: string; src: string; top?: number; size?: number}> = ({lead, quote, src, top = 270, size = 40}) =>
  <div style={{position: 'absolute', left: 70, right: 70, top, textAlign: 'center', color: CREAM}}>
    {lead && <div style={{fontFamily: SERIF, fontSize: 64, marginBottom: 14}}>{lead}</div>}
    <div style={{fontFamily: SERIF, fontSize: size, lineHeight: 1.35, whiteSpace: 'pre-line', textShadow: '0 2px 4px #000c'}}>{quote}</div>
    <div style={{fontFamily: SANS, fontSize: 20, letterSpacing: 3, marginTop: 16, color: '#CFC8B5'}}>{src}</div>
  </div>;

const Ring: React.FC<{n: number; total: number; label?: string; top: number; t: number}> = ({n, total, label, top, t}) =>
  <div style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
    <div style={{position: 'relative', width: 190, height: 190}}>
      {Array.from({length: total}, (_, i) => { const a = -Math.PI / 2 + (i / total) * 2 * Math.PI, on = i < n;
        return <div key={i} style={{position: 'absolute', left: 95 + 82 * Math.cos(a) - 6, top: 95 + 82 * Math.sin(a) - 6, width: 12, height: 12, borderRadius: 6,
          background: on ? LIME : '#5B5E52', boxShadow: on ? `0 0 10px ${LIME}` : 'none'}}/>; })}
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, color: CREAM}}>
        <span style={{fontSize: 56}}>{n}</span><span style={{fontSize: 22, marginLeft: 4, marginTop: 22, color: '#CFC8B5'}}>/{total}</span></div>
    </div>
    {label && <div style={{fontFamily: SANS, fontSize: 24, letterSpacing: 4, color: LIME, marginTop: 18, opacity: 0.55 + 0.45 * Math.sin(t * 3) ** 2}}>{label}</div>}
  </div>;

export const DhikrKnit: React.FC<{reel: string}> = ({reel}) => {
  const R = REELS[reel], f = useCurrentFrame(), t = f / FPS;
  const n = R.counts.filter((c) => t >= c).length;
  const last = n > 0 ? R.counts[n - 1] : -9, pop = 1 + 0.18 * Math.max(0, 1 - (t - last) / 0.25);
  // object progress: eases to n/total after each count
  const prevN = Math.max(0, n - 1), prog = (prevN + interpolate(t, [last, last + 0.9], [n > 0 ? 0 : 0, 1], clamp)) / R.total;
  const p = t >= R.loop.from ? interpolate(t, [R.loop.from, R.loop.from + 0.4], [1, 0], clamp) : Math.min(1, n === 0 ? 0 : prog);
  const ph = [...R.phrases].reverse().find((x) => n >= x.from) ?? R.phrases[0];
  const counting = t >= R.counterFrom && t < R.fadeAt + 0.6, cOp = counting ? Math.min(fadeIn(t, R.counterFrom, 0.4), interpolate(t, [R.fadeAt, R.fadeAt + 0.6], [1, 0], clamp)) : 0;
  const segs = R.labels?.length ?? 4, done = n / R.total;
  const rad = p * 760 - 90, reveal = `radial-gradient(circle at 540px ${R.center ?? 1380}px, #000 ${Math.max(0, rad)}px, transparent ${Math.max(0, rad) + 170}px)`;
  const z = 1 + t * 0.0004;
  return <AbsoluteFill style={{background: '#171915'}}>
    <Img src={staticFile(`${reel}/before.png`)} style={{position: 'absolute', inset: 0, width: 1080, height: 1920, filter: 'blur(18px) brightness(0.8)', transform: 'scale(1.1)'}}/>
    <AbsoluteFill style={{transform: `scale(${0.9 * z})`, transformOrigin: '50% 100%', WebkitMaskImage: 'radial-gradient(ellipse 75% 70% at 50% 62%, #000 70%, transparent 100%)', maskImage: 'radial-gradient(ellipse 75% 70% at 50% 62%, #000 70%, transparent 100%)'}}>
      <Img src={staticFile(`${reel}/before.png`)} style={{position: 'absolute', inset: 0, width: 1080, height: 1920}}/>
      {p > 0.001 && <Img src={staticFile(`${reel}/after.png`)} style={{position: 'absolute', inset: 0, width: 1080, height: 1920, WebkitMaskImage: reveal, maskImage: reveal}}/>}
    </AbsoluteFill>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #121410ee 0%, #12141099 30%, #12141000 48%)'}}/>
    {R.intro && t < R.intro.to + 0.4 && <div style={{opacity: 1 - fadeIn(t, R.intro.to, 0.35)}}>
      <Quote lead={R.intro.lead} quote={R.intro.quote} src={R.intro.src} top={230}/>
      <Ring n={0} total={R.total} top={600} t={t}/></div>}
    {cOp > 0 && <div style={{opacity: cOp}}>
      <div style={{position: 'absolute', left: 140, right: 140, top: 285, height: 4, background: '#4A4C42', borderRadius: 2}}>
        <div style={{width: `${done * 100}%`, height: 4, background: `linear-gradient(90deg, ${GOLD}, ${LIME})`, borderRadius: 2, boxShadow: `0 0 10px ${LIME}88`}}/>
        {Array.from({length: segs + 1}, (_, i) => <div key={i} style={{position: 'absolute', left: `${(i / segs) * 100}%`, top: -9, width: 22, height: 22, marginLeft: -11,
          borderRadius: 11, border: `3px solid ${i / segs <= done ? LIME : '#6A6C60'}`, background: '#1E211C'}}/>)}
        {R.labels && R.labels.map((l, i) => <div key={l} style={{position: 'absolute', left: `${((i + 0.5) / segs) * 100}%`, top: 24, transform: 'translateX(-50%)',
          fontFamily: SANS, fontSize: 22, letterSpacing: 2, color: R.phrases[i] === ph ? CREAM : '#8C8E80'}}>{l}</div>)}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 350, textAlign: 'center'}}>
        <div style={{fontFamily: AR, fontSize: ph.ar.length > 22 ? 96 : 110, lineHeight: 1.5, color: CREAM, direction: 'rtl', textShadow: '0 3px 6px #000c'}}>{ph.ar}</div>
        <div style={{fontFamily: SERIF, fontSize: 40, color: '#E5DECB', marginTop: -6}}>{ph.tr}</div>
        <div style={{fontFamily: SANS, color: CREAM, marginTop: 4}}><span style={{fontSize: 104, display: 'inline-block', transform: `scale(${pop})`,
          color: t - last < 0.3 ? LIME : CREAM}}>{n}</span><span style={{fontSize: 40, color: '#CFC8B5'}}> /{R.total}</span></div>
      </div>
    </div>}
    {t >= R.hadith.from && t < R.card.from && <div style={{opacity: win(t, R.hadith.from, R.card.from)}}>
      <Quote quote={R.hadith.quote} src={R.hadith.src} top={250} size={R.hadith.quote.length > 160 ? 34 : 40}/></div>}
    {t >= R.hadith.from && t < R.card.from && <div style={{opacity: win(t, R.hadith.from + 0.5, R.card.from)}}>
      <Ring n={Math.min(R.total, Math.floor(interpolate(t, [R.hadith.from + 0.5, R.card.from - 0.6], [0, R.total], clamp)))} total={R.total} top={560} t={t}/></div>}
    {t >= R.card.from && t < R.card.to && <div style={{position: 'absolute', left: 0, right: 0, top: 470, display: 'flex', flexDirection: 'column', alignItems: 'center',
      opacity: win(t, R.card.from, R.card.to), color: CREAM}}>
      <Img src={staticFile('deenease-icon.png')} style={{width: 120, height: 120, borderRadius: 30, boxShadow: `0 0 40px ${LIME}55, 0 10px 20px #000c`, border: `4px dashed ${LIME}88`}}/>
      <div style={{fontFamily: SANS, fontSize: 52, marginTop: 20}}>DeenEase</div>
      <div style={{fontFamily: SERIF, fontSize: 30, color: '#D9D2C0', marginTop: 4}}>Quran · dhikr counter · daily reminders</div>
      <div style={{fontFamily: SANS, fontSize: 26, color: '#141614', background: LIME, padding: '10px 26px', borderRadius: 40, marginTop: 22}}>Early access soon · @deeneaseapp</div>
    </div>}
    {t >= R.loop.from && <div style={{opacity: fadeIn(t, R.loop.from, 0.3)}}>
      <Quote lead={R.loop.lead} quote={R.loop.quote} src={R.loop.src} top={230}/>
      <Ring n={0} total={R.total} label={R.loop.ring} top={600} t={t}/></div>}
    <div style={{position: 'absolute', left: 40, top: 60, display: 'flex', alignItems: 'center', gap: 12, padding: '6px 20px 6px 6px', borderRadius: 50,
      background: '#1E211Ccc', border: `3px dashed ${LIME}99`}}>
      <Img src={staticFile('face.jpg')} style={{width: 56, height: 56, borderRadius: 28, objectFit: 'cover', border: `3px solid ${LIME}`}}/>
      <div style={{fontFamily: SANS, fontSize: 31, color: CREAM}}>@deeneaseapp</div>
    </div>
    <Audio src={staticFile(`${reel}/audio.m4a`)}/>
  </AbsoluteFill>;
};
