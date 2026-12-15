import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {Reel, Cover, FRAMES} from './Reel';
registerRoot(() => <>
  <Composition id="DeenGates" component={Reel} durationInFrames={FRAMES} fps={30} width={1080} height={1920} />
  <Composition id="Cover9" component={Cover} defaultProps={{tall: true}} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="Cover4" component={Cover} defaultProps={{tall: false}} durationInFrames={1} fps={30} width={1080} height={1350} />
</>);
