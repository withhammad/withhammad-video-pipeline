// DeenEase knitted rebuild of "Each alone vs together" (reference DgQhb1xoc49, @riseofwithin, 37.8 s): two panels; top, the LIFE ball
// rolls back and crushes the house, the couple blame each other and he walls himself in; bottom, they hold it together, push it up the
// hill and reach a lit home. The husband is the owner's crochet likeness, the wife a knitted figure in a lime hijab. Audio untouched.
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import {Audio} from '@remotion/media';
import {Chip, Knit, SANS} from './Shared';
export const FPS = 30, DURATION = 37.78;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const io = Easing.inOut(Easing.cubic);
const lerp = (t: number, ks: [number, number][]) => interpolate(t, ks.map((k) => k[0]), ks.map((k) => k[1]), {...clamp, easing: io});
const W = 1080, H = 700, BR = 105;
const ground = (x: number) => (x < 500 ? 560 : x < 1500 ? 560 - (x - 500) * 0.45 : 110);

const Ball: React.FC<{x: number; rot: number; warm: boolean}> = ({x, rot, warm}) => <div style={{position: 'absolute', left: x - BR, top: ground(x) - 2 * BR + 6, width: 2 * BR, height: 2 * BR,
  borderRadius: BR, overflow: 'hidden', background: warm ? 'radial-gradient(circle at 35% 30%, #F3E3B6, #C7A66A 70%, #6E5530)' : 'radial-gradient(circle at 35% 30%, #E7A99A, #B2645A 70%, #5A2A26)',
  transform: `rotate(${rot}deg)`, boxShadow: '0 10px 20px #0008'}}>
  <Knit op={0.6} mode="multiply"/>
  <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontSize: 52, letterSpacing: 4,
    color: warm ? '#5A4422' : '#5A2420'}}>LIFE</div></div>;
const Doll: React.FC<{src: string; x: number; h?: number; flip?: boolean; op?: number; lean?: number}> = ({src, x, h = 230, flip = false, op = 1, lean = 0}) =>
  <Img src={staticFile(`poses/${src}.png`)} style={{position: 'absolute', left: x - h * 0.45, top: ground(x) - h + 8, height: h, opacity: op,
    transform: `scaleX(${flip ? -1 : 1}) rotate(${lean}deg)`, transformOrigin: '50% 100%', filter: 'drop-shadow(0 6px 6px #0008)'}}/>;
const House: React.FC<{x: number; crushed?: number; lit?: boolean; big?: boolean}> = ({x, crushed = 0, lit = false, big = false}) => { const w = big ? 300 : 180, h = big ? 200 : 120;
  return <div style={{position: 'absolute', left: x, top: ground(x) - h * (1 - 0.75 * crushed), width: w, height: h * (1 - 0.75 * crushed), transform: `skewX(${-12 * crushed}deg)`}}>
    <div style={{position: 'absolute', left: -14, right: -14, top: -h * 0.45, height: h * 0.5, background: lit ? '#8A6A3A' : '#8A3A30', clipPath: 'polygon(50% 0, 100% 100%, 0 100%)', opacity: 1 - crushed}}/>
    <div style={{position: 'absolute', inset: 0, background: lit ? '#E6D3A8' : '#B9938A', borderRadius: 6, overflow: 'hidden'}}>
      {[0.2, 0.62].map((p) => <div key={p} style={{position: 'absolute', left: `${p * 100}%`, top: '28%', width: '22%', height: '34%', background: lit ? '#FFE7A0' : '#5A3A30',
        boxShadow: lit ? '0 0 20px #FFD36A' : 'none'}}/>)}<Knit op={0.5} mode="multiply"/></div></div>; };
const Bubble: React.FC<{x: number; y: number; text: string; op: number}> = ({x, y, text, op}) => op > 0 ? <div style={{position: 'absolute', left: x, top: y, transform: 'translateX(-50%)', opacity: op,
  padding: '10px 18px', background: '#111', color: '#F3EBD8', border: '2px solid #F3EBD8', borderRadius: 10, fontFamily: SANS, fontSize: 30, letterSpacing: 2, whiteSpace: 'nowrap'}}>{text}</div> : null;
const win = (t: number, a: number, b: number) => interpolate(t, [a, a + 0.15, b - 0.15, b], [0, 1, 1, 0], clamp);

const Panel: React.FC<{warm: boolean; children: React.ReactNode; cam?: [number, number]; label: string}> = ({warm, children, cam = [0, 0], label}) =>
  <div style={{position: 'relative', width: W, height: H, overflow: 'hidden', background: '#0C0D10'}}>
    <div style={{position: 'absolute', left: W / 2 - 520, top: -40, width: 1040, height: 700, clipPath: 'polygon(42% 0, 58% 0, 100% 100%, 0 100%)',
      background: `linear-gradient(180deg, ${warm ? '#E8C36A' : '#C0302A'}88, transparent 85%)`}}/>
    <div style={{position: 'absolute', inset: 0, transform: `translate(${-cam[0]}px, ${-cam[1]}px)`}}>
      <svg width={3000} height={2000} style={{position: 'absolute', left: -400, top: -600}}>
        <path d={`M 0 ${ground(-400) + 600} ${Array.from({length: 60}, (_, i) => { const x = -400 + i * 50; return `L ${x + 400} ${ground(x) + 600}`; }).join(' ')} L 3000 2000 L 0 2000 Z`}
          fill="#17181C" stroke={warm ? '#C9A46E' : '#9A3A34'} strokeWidth={4}/></svg>
      {children}
    </div>
    <Knit op={0.35}/>
    <div style={{position: 'absolute', left: 0, right: 0, top: 18, textAlign: 'center', fontFamily: SANS, fontSize: 30, letterSpacing: 8, color: '#F3EBD8'}}>{label}</div>
  </div>;

export const Together: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  // top: alone
  const ax = lerp(t, [[0, 950], [2.5, 560], [5.6, 380], [6.6, 150], [40, 150]]), arot = -(950 - ax) * 0.55;
  const crush = interpolate(t, [6.0, 6.6], [0, 1], clamp);
  const himX = t < 2.5 ? lerp(t, [[0, 380], [2.5, 330]]) : t < 5.6 ? ax - 200 : lerp(t, [[5.6, 560], [6.6, 600], [14, 540], [15, 540]]);
  const wifeX = t < 7 ? 200 : lerp(t, [[7, 820], [10.5, 820], [13.5, 1250], [30, 1250], [31.2, 760], [34.2, 760], [36.5, 1300]]);
  const bricks = Math.floor(interpolate(t, [15, 31], [0, 30], clamp));
  // bottom: together
  const bx = lerp(t, [[0, 950], [2.5, 640], [5.5, 640], [25, 1520], [26.2, 1900], [40, 1900]]), brot = (bx - 950) * 0.5;
  const camX = Math.max(0, Math.min(1300, bx - 640)), camY = Math.min(0, ground(Math.min(bx, 1600)) - 560);
  const atTop = t >= 26;
  return <AbsoluteFill style={{background: '#08090B'}}>
    <div style={{position: 'absolute', left: 0, top: 230}}>
      <Panel warm={false} label="EACH ALONE">
        <House x={40} crushed={crush}/>
        {t < 6.6 && <Ball x={ax} rot={arot} warm={false}/>}
        {t >= 6.6 && <Ball x={150} rot={arot} warm={false}/>}
        {/* the wall he builds alone */}
        {Array.from({length: bricks}, (_, i) => { const row = Math.floor(i / 5), col = i % 5; return <div key={i} style={{position: 'absolute', left: 310 + col * 44 + (row % 2) * 22,
          top: 560 - 30 * (row + 1), width: 42, height: 28, background: '#9A4A3A', borderRadius: 4, overflow: 'hidden'}}><Knit op={0.6} mode="multiply"/></div>; })}
        <Doll src={t < 2.5 || (t >= 5.6) ? 'joy' : 'push'} x={himX} flip={false} h={t >= 2.5 && t < 5.6 ? 210 : 230} op={t > 5.9 && t < 6.6 ? 0.4 : 1}/>
        <Doll src="push_wife" x={wifeX} flip={t >= 7 && !(t > 10.5 && t < 30) && t < 34.2} h={t < 7 ? 150 : 210} op={t < 7 ? interpolate(t, [3.8, 4.2, 5.9, 6.2], [0, 1, 1, 0], clamp) : 1}/>
        <Bubble x={himX} y={300} text="HELP ME!" op={win(t, 4.0, 6.0)}/>
        <Bubble x={wifeX} y={300} text="YOU COULDN'T EVEN HOLD IT." op={win(t, 7.0, 8.4)}/>
        <Bubble x={himX} y={300} text="YOU WERE ON YOUR PHONE!" op={win(t, 8.4, 9.6)}/>
        <Bubble x={wifeX} y={300} text="..." op={win(t, 9.6, 10.4)}/>
        <Bubble x={wifeX} y={300} text="CAN WE START OVER?" op={win(t, 32.0, 33.3)}/>
        <Bubble x={himX} y={300} text="NO." op={win(t, 33.3, 34.3)}/>
      </Panel>
    </div>
    <div style={{position: 'absolute', left: 0, top: 940, width: W, height: 3, background: '#F3EBD8'}}/>
    <div style={{position: 'absolute', left: 0, top: 950}}>
      <Panel warm label="TOGETHER" cam={[camX, camY]}>
        <House x={40} lit/>
        <House x={1700} lit big/>
        {!atTop && <Ball x={bx} rot={brot} warm/>}
        {!atTop ? <>
          <Doll src="push_wife" x={(t < 2.5 ? 300 : bx - 330)} h={200} op={t < 2.5 ? interpolate(t, [0, 0.3], [0, 1], clamp) : 1} lean={t < 2.5 ? 0 : -8}/>
          <Doll src={t < 2.5 ? 'joy' : 'push'} x={t < 2.5 ? 420 : bx - 215} h={t < 2.5 ? 230 : 210} lean={t < 2.5 ? 0 : -8}/>
        </> : <>
          <Doll src="joy" x={1640} h={230}/><Doll src="push_wife" x={1560} h={200} op={1}/>
        </>}
        <Bubble x={bx - 215} y={ground(bx) - 300} text="I GOT YOU." op={win(t, 18.8, 20.4)}/>
      </Panel>
    </div>
    <Chip/>
    <Audio src={staticFile('audio_together.m4a')}/>
  </AbsoluteFill>;
};
