// DeenEase (@deeneaseapp) knitted rebuild of the "Muhammad" calligraphy reel (reference DgUlBFGIux-, @nazar_calligraphy, 12.03 s).
// Same flow and clock as the reference: four 3 s beats, each one the name محمد in a new style, wiped in right-to-left through
// smoke at +0.17..+0.85 s while the letter border blurs into focus; the lanterns drop in once at the start. The nasheed is the
// reference's own audio, untouched. Recoloured from mint/navy to DeenEase charcoal + lime, all in knitted yarn (GPT Image 2 plates,
// code-set Arabic so every letter is exact). Job studio/.local/jobs/deen-DgUlBFGIux-.
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {YarnDefs} from '../asmaknit/AsmaKnit';

export const FPS = 30, DURATION = 12.028, FRAMES = Math.round(DURATION * FPS), BEAT = 3;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
const LIME = '#D4FF5A', CREAM = '#F3EBD8';
// one style per beat, closest open fonts to the reference's four styles
export const STYLES = [
  {family: 'MK1', size: 250, y: 0},
  {family: 'MK2', size: 260, y: -4},
  {family: 'MK3', size: 255, y: 6},
  {family: 'MK4', size: 285, y: -10},
];
export const NAME = 'محمد';
const PUFF = 'url(#yarn) drop-shadow(0 4px 2px #000000cc) drop-shadow(0 14px 18px #000000aa)';

// lanterns: drop from above with a small bounce, once (ref 0.07..0.35 s)
const lanternY = (t: number) => {
  if (t < 0.03) return -520;
  const u = (t - 0.03) / 0.3;
  if (u >= 1) return 0;
  return -520 * Math.pow(1 - u, 3) + 26 * Math.sin(u * Math.PI) * (u > 0.5 ? 1 : 0);
};

const Name: React.FC<{t: number; k: number; still?: boolean}> = ({t, k, still}) => {
  const st = STYLES[k];
  const p = still ? 1.2 : interpolate(t, [0.17, 0.85], [0, 1.2], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 2)});
  // wipe edge moves right -> left; text right of the edge is shown
  const edge = 100 - p * 100; // percent from left
  const sharp = `linear-gradient(to right, transparent ${edge - 2}%, #000 ${edge + 14}%)`;
  const smoke = `linear-gradient(to right, transparent ${edge - 22}%, #000 ${edge - 6}%, #000 ${edge + 6}%, transparent ${edge + 20}%)`;
  const text: React.CSSProperties = {position: 'absolute', left: 0, right: 0, top: 0, textAlign: 'center', direction: 'rtl', whiteSpace: 'nowrap',
    fontFamily: st.family, fontSize: st.size, lineHeight: '420px', color: LIME};
  return <div style={{position: 'absolute', left: 150, width: 860, top: 820 + st.y, height: 420}}>
    {!still && p < 1.15 && <div style={{...text, color: '#BFC7B4', filter: 'blur(14px)', opacity: 0.75,
      WebkitMaskImage: smoke, maskImage: smoke}}>{NAME}</div>}
    <div style={{WebkitMaskImage: still ? undefined : sharp, maskImage: still ? undefined : sharp, position: 'absolute', inset: 0,
      filter: 'drop-shadow(0 5px 2px #000000dd) drop-shadow(0 16px 20px #000000aa)'}}>
      <div style={{...text, color: 'transparent', backgroundImage: `url(${staticFile('plates/knit_lime.jpg')})`, backgroundSize: '440px 440px',
        WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextStroke: '3px #8DB82Aaa', filter: 'url(#yarn) brightness(1.02)'}}>{NAME}</div>
    </div>
  </div>;
};

export const Scene: React.FC<{t: number; k: number; still?: boolean; chip?: boolean}> = ({t, k, still = false, chip = true}) => {
  const blur = still ? 0 : interpolate(t, [0, 0.22], [16, 0], clamp);
  const T = k * BEAT + t;
  const ly = still ? 0 : lanternY(T);
  const chipO = still ? 1 : interpolate(T, [1.0, 1.4], [0, 1], clamp);
  return <AbsoluteFill style={{background: '#141614', overflow: 'hidden'}}>
    <Img src={staticFile('plates/bg.png')} style={{position: 'absolute', inset: 0, width: 1080, height: 1920}}/>
    {/* letter border blurs into focus at every beat */}
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 540, overflow: 'hidden', filter: `blur(${blur}px)`}}>
      <Img src={staticFile('plates/bg.png')} style={{position: 'absolute', left: 0, bottom: 0, width: 1080, height: 1920}}/>
    </div>
    <Img src={staticFile('plates/lanterns.png')} style={{position: 'absolute', left: 0, top: ly, width: 1080, height: 1920,
      opacity: still ? 1 : interpolate(T, [0.03, 0.14], [0, 1], clamp), filter: 'drop-shadow(0 16px 18px #000000aa)'}}/>
    {/* DeenEase badge, top-left (reference logo position) */}
    <div style={{position: 'absolute', left: 52, top: 70, display: 'flex', alignItems: 'center', gap: 20}}>
      <Img src={staticFile('deenease-icon.png')} style={{width: 112, height: 112, borderRadius: 28, border: `5px dashed ${LIME}88`,
        boxShadow: '0 8px 16px #000000aa'}}/>
      <div style={{fontFamily: 'KnitSans', fontSize: 62, color: CREAM, filter: PUFF, lineHeight: 1}}>DeenEase</div>
    </div>
    <Name t={t} k={k} still={still}/>
    {/* divider + label, as in the reference */}
    <div style={{position: 'absolute', left: 0, right: 0, top: 1238, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18, filter: 'url(#yarn)'}}>
      <div style={{width: 120, height: 7, borderRadius: 4, background: LIME}}/>
      <div style={{width: 16, height: 16, borderRadius: 8, background: CREAM}}/>
      <div style={{width: 120, height: 7, borderRadius: 4, background: LIME}}/>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1268, textAlign: 'center', fontFamily: 'KnitSerif', fontStyle: 'italic',
      fontSize: 78, color: CREAM, filter: PUFF}}>Muhammad ﷺ</div>
    {chip && <div style={{position: 'absolute', left: 52, top: 214, display: 'flex', opacity: chipO}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '6px 20px 6px 6px', borderRadius: 50, background: '#1E211Ccc',
        border: `3px dashed ${LIME}99`}}>
        <Img src={staticFile('face.jpg')} style={{width: 56, height: 56, borderRadius: 28, objectFit: 'cover', border: `3px solid ${LIME}`}}/>
        <div style={{fontFamily: 'KnitSans', fontSize: 31, color: CREAM}}>@deeneaseapp</div>
      </div>
    </div>}
  </AbsoluteFill>;
};

export const MuhammadKnit: React.FC = () => {
  const f = useCurrentFrame(), s = f / FPS;
  const k = Math.min(3, Math.floor(s / BEAT)), t = s - k * BEAT;
  return <AbsoluteFill style={{background: '#141614'}}>
    <YarnDefs/>
    <Scene t={t} k={k}/>
    <Audio src={staticFile('audio.m4a')}/>
  </AbsoluteFill>;
};
