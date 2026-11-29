import React from 'react';
import {Composition, registerRoot, staticFile} from 'remotion';
import {loadFont} from '@remotion/fonts';
import {TestKnit, FPS, DURATION} from './TestKnit';
// Public dir: studio/.local/jobs/deen-DdDzwz0uMRJ/public (bg.png, him.png, weights.png, fonts/, face.jpg, audio.m4a).
export const fontsReady = Promise.all([
  loadFont({family: 'NaskhB', url: staticFile('fonts/naskh-700.woff2'), weight: '400'}),
  loadFont({family: 'AmiriQ', url: staticFile('fonts/AmiriQuran.ttf'), weight: '400'}),
  loadFont({family: 'SrcSerif', url: staticFile('fonts/source-serif-4-latin-400-normal.woff2'), weight: '400'}),
  loadFont({family: 'KnitSans', url: staticFile('fonts/fredoka-latin-700-normal.woff2'), weight: '400'}),
]);
registerRoot(() => <Composition id="TEST-KNIT" component={TestKnit} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURATION * FPS)}/>);
