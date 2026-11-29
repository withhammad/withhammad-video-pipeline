import React from 'react';
import {AbsoluteFill, Composition, Still, registerRoot, staticFile} from 'remotion';
import {loadFont} from '@remotion/fonts';
import {YarnDefs} from '../asmaknit/AsmaKnit';
import {FRAMES, FPS, MuhammadKnit, Scene} from './MuhammadKnit';
// Public dir: studio/.local/jobs/deen-DgUlBFGIux-/knit/public (plates/, fonts/, audio.m4a, face.jpg, deenease-icon.png). DeenEase, not business accounts.
export const fontsReady = Promise.all([
  loadFont({family: 'MK1', url: staticFile('fonts/kufam-800.woff2'), weight: '400'}),
  loadFont({family: 'MK2', url: staticFile('fonts/el-messiri-700.woff2'), weight: '400'}),
  loadFont({family: 'MK3', url: staticFile('fonts/marhey-700.woff2'), weight: '400'}),
  loadFont({family: 'MK4', url: staticFile('fonts/reem-kufi-700.woff2'), weight: '400'}),
  loadFont({family: 'KnitSans', url: staticFile('fonts/fredoka-latin-700-normal.woff2'), weight: '400'}),
  loadFont({family: 'KnitSerif', url: staticFile('fonts/instrument-serif-latin-400-italic.woff2'), weight: '400', style: 'italic'}),
]);
const Cover: React.FC<{grid?: boolean}> = ({grid = false}) => <AbsoluteFill style={{overflow: 'hidden'}}><YarnDefs/>
  <div style={{position: 'absolute', left: 0, top: grid ? -330 : 0, width: 1080, height: 1920}}><Scene t={2} k={0} still/></div></AbsoluteFill>;
registerRoot(() => <>
  <Composition id="MUHAMMAD-KNIT" component={MuhammadKnit} width={1080} height={1920} fps={FPS} durationInFrames={FRAMES}/>
  <Still id="MUHAMMAD-COVER" component={Cover} width={1080} height={1920}/>
  <Still id="MUHAMMAD-THUMB45" component={Cover} width={1080} height={1350} defaultProps={{grid: true}}/>
</>);
