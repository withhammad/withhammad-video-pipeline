// DeenEase (@deeneaseapp) knitted rebuild of "Asma ul Nabi" (reference DgRS5x4u_pi, @deentrailapp, 178.8 s): the 99 names and titles
// of the Prophet ﷺ on a crocheted astrolabe, each lit as it is recited, with the reference's side panel (Arabic, transliteration,
// meaning, NN/99). Rendered as one still per name state (NABI-STATE, transparent) and composited over a drifting knitted sky with
// ffmpeg; the reference audio is untouched. Job studio/.local/jobs/deen-DgRS5x4u_pi.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {YarnDefs} from '../asmaknit/AsmaKnit';
import {NAMES} from './names';

const LIME = '#D4FF5A', CREAM = '#F3EBD8', GOLD = '#F2C24E';
const AR = 'NaskhB, serif', SAW = 'AmiriQ, serif';
export const CX = 540, CY = 1060;
const RADII = [122, 176, 230, 284, 336, 386];
const base = (s: string) => s.replace(/[ً-ٰٟۡ]/g, '').length;
// split the 99 names into rings, each ring filled in proportion to its circumference
export const RINGS: number[][] = (() => {
  const w = NAMES.map(([a]) => base(a) + 2.2), total = w.reduce((p, x) => p + x, 0);
  const circ = RADII.map((r) => 2 * Math.PI * r), csum = circ.reduce((p, x) => p + x, 0);
  const out: number[][] = RADII.map(() => []); let ring = 0, acc = 0, quota = total * circ[0] / csum;
  w.forEach((x, i) => { if (acc + x / 2 > quota && ring < RADII.length - 1) { ring++; acc = 0; quota = total * circ[ring] / csum; } out[ring].push(i); acc += x; });
  return out;
})();

const Ring: React.FC<{r: number; ids: number[]; k: number}> = ({r, ids, k}) => {
  const w = ids.map((i) => base(NAMES[i][0]) + 2.2), sum = w.reduce((p, x) => p + x, 0);
  const circ = 2 * Math.PI * r, unit = circ / sum, font = Math.min(34, unit * 1.9);
  let acc = 0;
  return <>{ids.map((i, j) => {
    const mid = acc + w[j] / 2; acc += w[j];
    const ang = -Math.PI / 2 + (mid / sum) * 2 * Math.PI; // clockwise from top
    const x = CX + r * Math.cos(ang), y = CY + r * Math.sin(ang);
    let rot = (ang * 180) / Math.PI + 90; if (Math.sin(ang) > 0.05) rot += 180; // keep the bottom half readable
    const lit = i < k, cur = i === k;
    return <div key={i} style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg)`, whiteSpace: 'nowrap',
      fontFamily: AR, fontSize: font, lineHeight: 1.1, direction: 'rtl',
      color: cur ? '#1B1F12' : lit ? LIME : '#BFD3CC', opacity: lit || cur ? 1 : 0.62,
      textShadow: lit ? `0 0 8px ${LIME}99, 0 2px 2px #000a` : '0 2px 2px #000a',
      ...(cur ? {background: `linear-gradient(#E9FF9A, ${LIME})`, padding: '0 8px', borderRadius: 8, boxShadow: `0 0 16px ${LIME}, 0 0 0 2px #2A3312`} : {})}}>
      {NAMES[i][0]}</div>;
  })}</>;
};

export const NabiState: React.FC<{k: number}> = ({k}) => {
  const final = k >= NAMES.length, n = final ? NAMES[0] : NAMES[k];
  return <AbsoluteFill style={{background: 'transparent'}}>
    <YarnDefs/>
    <Img src={staticFile('astro.png')} style={{position: 'absolute', left: -24, top: 447, width: 1137, height: 1137, filter: 'drop-shadow(0 18px 26px #000000cc)'}}/>
    {RINGS.map((ids, j) => <Ring key={j} r={RADII[j]} ids={ids} k={final ? 999 : k}/>)}
    {/* centre: محمد ﷺ */}
    <div style={{position: 'absolute', left: CX, top: CY, transform: 'translate(-50%,-55%)', textAlign: 'center', fontFamily: AR, color: GOLD,
      textShadow: `0 0 14px ${GOLD}88`}}>
      <div style={{fontSize: 66, lineHeight: 1.2}}>مُحَمَّدٌ</div><div style={{fontSize: 44, lineHeight: 1.1, fontFamily: SAW}}>ﷺ</div></div>
    {/* title, top-left (reference) */}
    <div style={{position: 'absolute', left: 60, top: 238, width: 380, textAlign: 'center', color: CREAM}}>
      <div style={{fontFamily: 'SrcSerif', fontSize: 44, letterSpacing: 4, color: LIME, filter: 'url(#yarn)'}}>ASMA UL NABI</div>
      <div style={{fontFamily: 'SrcSerif', fontSize: 26, lineHeight: 1.25, marginTop: 6}}>99 names &amp; titles of<br/>Prophet Muhammad ﷺ</div>
      <div style={{height: 2, background: `linear-gradient(90deg, transparent, ${LIME}aa, transparent)`, marginTop: 18}}/>
    </div>
    {/* panel, top-right (reference) */}
    <div style={{position: 'absolute', left: 600, width: 440, top: 200, textAlign: 'center', color: CREAM}}>
      <div style={{fontFamily: AR, fontSize: base(n[0]) > 8 ? 72 : 100, lineHeight: 1.45, color: '#FFF0B0', direction: 'rtl', whiteSpace: 'nowrap',
        filter: 'drop-shadow(0 3px 2px #000c)'}}>{n[0]}</div>
      <div style={{fontFamily: 'KnitSerif', fontStyle: 'italic', fontSize: 50, lineHeight: 1.05, color: LIME}}>{n[1]}</div>
      <div style={{fontFamily: 'SrcSerif', fontSize: 40, lineHeight: 1.15, marginTop: 6}}>{final ? <>Peace and blessings<br/>be upon him</> : n[2]}</div>
      {!final && <div style={{fontFamily: 'SrcSerif', fontSize: 26, marginTop: 8, color: '#D9D2C0'}}>{String(k + 1).padStart(2, '0')} / 99</div>}
    </div>
    {/* DeenEase chip */}
    <div style={{position: 'absolute', left: 40, top: 60, display: 'flex', alignItems: 'center', gap: 12, padding: '6px 20px 6px 6px', borderRadius: 50,
      background: '#1E211Ccc', border: `3px dashed ${LIME}99`}}>
      <Img src={staticFile('face.jpg')} style={{width: 56, height: 56, borderRadius: 28, objectFit: 'cover', border: `3px solid ${LIME}`}}/>
      <div style={{fontFamily: 'KnitSans', fontSize: 31, color: CREAM}}>@deeneaseapp</div>
    </div>
  </AbsoluteFill>;
};
