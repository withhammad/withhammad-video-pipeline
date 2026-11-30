import React from 'react';
import {Composition, Still, registerRoot, staticFile, continueRender, delayRender} from 'remotion';
import {loadFont} from '@remotion/fonts';
import {S1, S2, S3, S4, S5, S6} from './Slides';
import {REEL_FRAMES, Reel, ReelCover} from './Reel';
// Public dir: studio/.local/jobs/post-DgVUeZ2EXYq/public (fonts/, clips, cover.png, Zelva thumbnails).
const h = delayRender('fonts');
Promise.all([
  loadFont({family: 'InterT', url: staticFile('fonts/inter-tight-latin-900-normal.woff2')}),
  loadFont({family: 'InterB', url: staticFile('fonts/inter-latin-400-normal.woff2')}),
  loadFont({family: 'Mono', url: staticFile('fonts/courier-prime-latin-400-normal.woff2')}),
  loadFont({family: 'Didone', url: staticFile('fonts/bodoni-moda-latin-500-normal.woff2')}),
  loadFont({family: 'Archivo', url: staticFile('fonts/archivo-black-latin-400-normal.woff2')}),
]).then(() => continueRender(h));
const V = {fps: 30, width: 1080, height: 1350, durationInFrames: 600};
registerRoot(() => <>
  <Still id="TOON1" component={S1} width={1080} height={1350}/>
  <Composition id="TOON2" component={S2} {...V}/>
  <Still id="TOON3" component={S3} width={1080} height={1350}/>
  <Composition id="TOON4" component={S4} {...V}/>
  <Composition id="TOON5" component={S5} {...V}/>
  <Still id="TOON6" component={S6} width={1080} height={1350}/>
  <Composition id="TOON2S" component={S2} {...V}/>
  <Composition id="TOON4S" component={S4} {...V}/>
  <Composition id="TOON5S" component={S5} {...V}/>
  <Composition id="TOONREEL" component={Reel} fps={30} width={1080} height={1920} durationInFrames={REEL_FRAMES}/>
  <Still id="TOONCOVER" component={ReelCover} width={1080} height={1920}/>
</>);
