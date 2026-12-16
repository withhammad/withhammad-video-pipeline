// entry for the fourth batch only
import React from 'react';
import {Composition, registerRoot} from 'remotion';
import '../careerpages/fonts';
import {END, FPS, Short, Spec} from './kit';
import * as A from './g';
import * as B from './h';
const ALL = ([...Object.values(A), ...Object.values(B)] as any[]).filter((x) => x && x.Scene) as Spec[];
const Play: React.FC<{s: string; mix?: boolean}> = ({s, mix}) => <Short s={ALL.find((x) => x.id === s)!} mix={mix} />;
const Root: React.FC = () => <>{ALL.map((s) => <Composition key={s.id} id={s.id} component={Play as any} defaultProps={{s: s.id} as any} durationInFrames={Math.round((s.dur + END) * FPS)} fps={FPS} width={1080} height={1920} />)}</>;
registerRoot(Root);
