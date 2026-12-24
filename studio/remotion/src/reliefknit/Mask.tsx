// Glyph masks for the knitted lettering of the private reel IbsyDXuTF (wife, @heal.ingthroughquran): one word visible at a time,
// line layout kept, so every word can be stitched in on its own. Chrome does the Arabic shaping; build/yarn.py does the wool.
import React from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile} from 'remotion';

export type Line = {id: string; style: string; font: 'ar' | 'en'; size: number; y: number; w: string[]; ws?: number; ls?: number; weight?: number};
const load = (() => { let p: Promise<unknown> | null = null; return () => (p ??= Promise.all([
  new FontFace('AmiriB', `url(${staticFile('fonts/Amiri-Bold.ttf')})`).load(), new FontFace('FredokaB', `url(${staticFile('fonts/fredoka.woff2')})`).load(),
].map((f) => f.then((x) => document.fonts.add(x))))); })();

export const Mask: React.FC<{line: Line; only: number}> = ({line, only}) => {
  const [h] = React.useState(() => delayRender('fonts')); const [ok, setOk] = React.useState(false);
  React.useEffect(() => { load().then(() => { setOk(true); continueRender(h); }); }, [h]);
  const L = line.size * 2;
  return <AbsoluteFill style={{background: '#000'}}>{ok && <div dir={line.font === 'ar' ? 'rtl' : 'ltr'} style={{position: 'absolute', left: 0, width: 2160, top: line.y - L / 2,
    height: L, lineHeight: `${L}px`, textAlign: 'center', whiteSpace: 'nowrap', color: '#fff', fontWeight: line.weight ?? 700, fontSize: line.size,
    fontFamily: line.font === 'ar' ? 'AmiriB' : 'FredokaB', wordSpacing: line.ws ?? 0, letterSpacing: line.ls ?? 0}}>
    {line.w.map((w, i) => <React.Fragment key={i}><span style={{visibility: i === only ? 'visible' : 'hidden'}}>{w}</span>{i < line.w.length - 1 ? ' ' : ''}</React.Fragment>)}
  </div>}</AbsoluteFill>;
};
