import React from 'react';
import {Composition, registerRoot, staticFile} from 'remotion';
import {loadFont} from '@remotion/fonts';
import {DhikrKnit, FPS} from './DhikrKnit';
import {REELS} from './reels';
// Public dir: studio/.local/jobs/deen-dhikr/public (<key>/before.png, after.png, audio.m4a; fonts/, face.jpg, deenease-icon.png).
export const fontsReady = Promise.all([
  loadFont({family: 'NaskhB', url: staticFile('fonts/naskh-700.woff2'), weight: '400'}),
  loadFont({family: 'KnitSans', url: staticFile('fonts/fredoka-latin-700-normal.woff2'), weight: '400'}),
  loadFont({family: 'SrcSerif', url: staticFile('fonts/source-serif-4-latin-400-normal.woff2'), weight: '400'}),
]);
registerRoot(() => <>{Object.entries(REELS).map(([k, r]) =>
  <Composition key={k} id={`DHIKR-${k}`} component={DhikrKnit} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(r.duration * FPS)} defaultProps={{reel: k}}/>)}</>);
