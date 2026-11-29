import React from 'react';
import {Composition, registerRoot, staticFile} from 'remotion';
import {loadFont} from '@remotion/fonts';
import {FajrNasheed, FPS, FRAMES} from './FajrNasheed';
// Public dir: studio/.local/jobs/deen-DgA1_2SMFra/knit/public (scene.png, people.png, fonts/, audio.m4a, face.jpg). DeenEase, not business accounts.
export const fontsReady = Promise.all([
  loadFont({family: 'NaskhB', url: staticFile('fonts/naskh-700.woff2'), weight: '400'}),
  loadFont({family: 'KnitSans', url: staticFile('fonts/fredoka-latin-700-normal.woff2'), weight: '400'}),
  loadFont({family: 'KnitSerif', url: staticFile('fonts/instrument-serif-latin-400-italic.woff2'), weight: '400', style: 'italic'}),
]);
registerRoot(() => <Composition id="FAJR-NASHEED" component={FajrNasheed} width={1080} height={1920} fps={FPS} durationInFrames={FRAMES}/>);
