import React from 'react';
import {Composition, registerRoot, staticFile} from 'remotion';
import {loadFont} from '@remotion/fonts';
import {FajrSecrets, DURATION as D5} from './FajrSecrets';
import {DuaCards, DURATION as D6} from './DuaCards';
import {FajrWalk, DURATION as D7} from './FajrWalk';
import {Durood, DURATION as DD} from './Durood';
import {Stages, DURATION as DS} from './Stages';
import {Car, DURATION as DC} from './Car';
import {Chains, DURATION as DCH} from './Chains';
import {Together, DURATION as DT} from './Together';
import {Habits, DURATION as DH} from './Habits';
import {Burden, DURATION as DB} from './Burden';
import {Tangle, DURATION as DTA} from './Tangle';
import {Quiet, DURATION as DQ} from './Quiet';
// Public dir: studio/.local/jobs/deen-doll/public (poses/*.png keyed, knit_grey.jpg, fonts/, face.jpg, audio5.m4a, audio6.m4a).
export const fontsReady = Promise.all([
  loadFont({family: 'NaskhB', url: staticFile('fonts/naskh-700.woff2'), weight: '400'}),
  loadFont({family: 'AmiriQ', url: staticFile('fonts/AmiriQuran.ttf'), weight: '400'}),
  loadFont({family: 'SrcSerif', url: staticFile('fonts/source-serif-4-latin-400-normal.woff2'), weight: '400'}),
  loadFont({family: 'KnitSerif', url: staticFile('fonts/instrument-serif-latin-400-italic.woff2'), weight: '400', style: 'italic'}),
  loadFont({family: 'KnitSerif', url: staticFile('fonts/instrument-serif-latin-400-normal.woff2'), weight: '400'}),
  loadFont({family: 'KnitSans', url: staticFile('fonts/fredoka-latin-700-normal.woff2'), weight: '400'}),
]);
registerRoot(() => <>
  <Composition id="FAJR-SECRETS" component={FajrSecrets} width={1080} height={1920} fps={30} durationInFrames={Math.round(D5 * 30)}/>
  <Composition id="DUA-CARDS" component={DuaCards} width={1080} height={1920} fps={30} durationInFrames={Math.round(D6 * 30)}/>
  <Composition id="FAJR-WALK" component={FajrWalk} width={1080} height={1920} fps={30} durationInFrames={Math.round(D7 * 30)}/>
  <Composition id="DUROOD" component={Durood} width={1080} height={1920} fps={30} durationInFrames={Math.round(DD * 30)}/>
  <Composition id="STAGES" component={Stages} width={1080} height={1920} fps={30} durationInFrames={Math.round(DS * 30)}/>
  <Composition id="CAR" component={Car} width={1080} height={1920} fps={30} durationInFrames={Math.round(DC * 30)}/>
  <Composition id="CHAINS" component={Chains} width={1080} height={1920} fps={30} durationInFrames={Math.round(DCH * 30)}/>
  <Composition id="TOGETHER" component={Together} width={1080} height={1920} fps={30} durationInFrames={Math.round(DT * 30)}/>
  <Composition id="HABITS" component={Habits} width={1080} height={1920} fps={30} durationInFrames={Math.round(DH * 30)}/>
  <Composition id="BURDEN" component={Burden} width={1080} height={1920} fps={30} durationInFrames={Math.round(DB * 30)}/>
  <Composition id="TANGLE" component={Tangle} width={1080} height={1920} fps={30} durationInFrames={Math.round(DTA * 30)}/>
  <Composition id="QUIET" component={Quiet} width={1080} height={1920} fps={30} durationInFrames={Math.round(DQ * 30)}/>
</>);
