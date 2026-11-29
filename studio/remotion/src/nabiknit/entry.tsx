import React from 'react';
import {Still, registerRoot, staticFile} from 'remotion';
import {loadFont} from '@remotion/fonts';
import {NabiState} from './NabiKnit';
// Public dir: studio/.local/jobs/deen-DgRS5x4u_pi/knit/public (astro.png, bg.png, fonts/, face.jpg). DeenEase, not business accounts.
export const fontsReady = Promise.all([
  loadFont({family: 'NaskhB', url: staticFile('fonts/naskh-700.woff2'), weight: '400'}),
  loadFont({family: 'AmiriQ', url: staticFile('fonts/AmiriQuran.ttf'), weight: '400'}),
  loadFont({family: 'KnitSans', url: staticFile('fonts/fredoka-latin-700-normal.woff2'), weight: '400'}),
  loadFont({family: 'KnitSerif', url: staticFile('fonts/instrument-serif-latin-400-italic.woff2'), weight: '400', style: 'italic'}),
  loadFont({family: 'SrcSerif', url: staticFile('fonts/source-serif-4-latin-400-normal.woff2'), weight: '400'}),
]);
registerRoot(() => <Still id="NABI-STATE" component={NabiState} width={1080} height={1920} defaultProps={{k: 0}}/>);
