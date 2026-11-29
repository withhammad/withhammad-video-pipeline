import React from 'react';
import {Composition, registerRoot, staticFile} from 'remotion';
import {loadFont} from '@remotion/fonts';
import {FajrSecrets, DURATION as D5} from './FajrSecrets';
import {DuaCards, DURATION as D6} from './DuaCards';
import {FajrWalk, DURATION as D7} from './FajrWalk';
// Public dir: studio/.local/jobs/deen-doll/public (poses/*.png keyed, knit_grey.jpg, fonts/, face.jpg, audio5.m4a, audio6.m4a).
export const fontsReady = Promise.all([
  loadFont({family: 'NaskhB', url: staticFile('fonts/naskh-700.woff2'), weight: '400'}),
  loadFont({family: 'KnitSans', url: staticFile('fonts/fredoka-latin-700-normal.woff2'), weight: '400'}),
]);
registerRoot(() => <>
  <Composition id="FAJR-SECRETS" component={FajrSecrets} width={1080} height={1920} fps={30} durationInFrames={Math.round(D5 * 30)}/>
  <Composition id="DUA-CARDS" component={DuaCards} width={1080} height={1920} fps={30} durationInFrames={Math.round(D6 * 30)}/>
  <Composition id="FAJR-WALK" component={FajrWalk} width={1080} height={1920} fps={30} durationInFrames={Math.round(D7 * 30)}/>
</>);
