import React from 'react';
import {Img, staticFile} from 'remotion';
export const LIME = '#D4FF5A', CREAM = '#F3EBD8', GOLD = '#F2C24E';
export const AR = 'NaskhB, serif', SANS = 'KnitSans, sans-serif';
// knitted look: a wool stitch texture blended over flat shapes
export const Knit: React.FC<{op?: number; mode?: React.CSSProperties['mixBlendMode']}> = ({op = 0.35, mode = 'soft-light'}) =>
  <div style={{position: 'absolute', inset: 0, backgroundImage: `url(${staticFile('knit_grey.jpg')})`, backgroundSize: '220px 220px', mixBlendMode: mode, opacity: op, pointerEvents: 'none'}}/>;
export const Chip: React.FC<{dark?: boolean}> = ({dark = true}) => <div style={{position: 'absolute', left: 40, top: 60, display: 'flex', alignItems: 'center', gap: 12,
  padding: '6px 20px 6px 6px', borderRadius: 50, background: dark ? '#1E211Ccc' : '#FFFFFFcc', border: `3px dashed ${dark ? LIME + '99' : '#8DB82A99'}`}}>
  <Img src={staticFile('face.jpg')} style={{width: 56, height: 56, borderRadius: 28, objectFit: 'cover', border: `3px solid ${dark ? LIME : '#8DB82A'}`}}/>
  <div style={{fontFamily: SANS, fontSize: 31, color: dark ? CREAM : '#2B3A1E'}}>@deeneaseapp</div></div>;
