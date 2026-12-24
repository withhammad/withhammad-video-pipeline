import {Composition, registerRoot} from 'remotion';
import {Mask} from './Mask';
import {ReliefKnit, Cover, FPS, FRAMES} from './ReliefKnit';
registerRoot(() => <>
  <Composition id="MASK" component={Mask as never} width={2160} height={3840} fps={30} durationInFrames={1} defaultProps={{line: {id: 'x', style: 'dark', font: 'ar', size: 200, y: 600, w: ['x']}, only: 0} as never}/>
  <Composition id="RELIEF" component={ReliefKnit} width={2160} height={3840} fps={FPS} durationInFrames={FRAMES}/>
  <Composition id="COVER" component={Cover as never} width={2160} height={3840} fps={30} durationInFrames={1} defaultProps={{four: false} as never}/>
  <Composition id="THUMB" component={Cover as never} width={2160} height={2700} fps={30} durationInFrames={1} defaultProps={{four: true} as never}/>
</>);
