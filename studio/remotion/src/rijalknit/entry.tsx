import React from 'react';
import {AbsoluteFill, Composition, Still, registerRoot, staticFile, OffthreadVideo} from 'remotion';
import {loadFont} from '@remotion/fonts';
import {FRAMES, FPS, RijalKnit} from './RijalKnit';
// Public dir: studio/.local/jobs/deen-DgSMRZ-o0vi/knit/public (clips/, fonts/, audio.m4a, face.jpg). DeenEase, not business accounts.
export const fontsReady = Promise.all([
  loadFont({family: 'AmiriQ', url: staticFile('fonts/AmiriQuran.ttf'), weight: '400'}),
  loadFont({family: 'KnitSans', url: staticFile('fonts/fredoka-latin-700-normal.woff2'), weight: '400'}),
  loadFont({family: 'KnitSerif', url: staticFile('fonts/titan-one-latin-400-normal.woff2'), weight: '400'}),
]);
registerRoot(() => <>
  <Composition id="RIJAL-KNIT" component={RijalKnit} width={1080} height={1920} fps={FPS} durationInFrames={FRAMES}/>
</>);
