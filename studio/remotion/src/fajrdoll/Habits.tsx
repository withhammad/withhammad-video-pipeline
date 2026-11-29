// DeenEase knitted rebuild of "15 habits that can change your daily routine as a Muslim" (reference DgVPGZuCx3N, @laamquraan, 79.3 s):
// a navy knitted board, each habit pops in with its number, crochet icon and label as the voiceover says it (times from the voiceover).
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, spring} from 'remotion';
import {Audio} from '@remotion/media';
import {Chip, Knit, SANS} from './Shared';
export const FPS = 30, DURATION = 79.27;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const GOLD = '#F2C24E', CREAM = '#F3EBD8';
const ITEMS: [number, string, string, string][] = [
  [0.0, 'i01', 'Wake up for Salat al-Fajr', 'even when it’s difficult'], [4.62, 'i02', 'Protect all 5 daily prayers', 'all five daily prayers'],
  [8.44, 'i03', 'A healthy sleep routine', 'so you can wake up with energy'], [13.34, 'i04', 'At least 1 page of Quran daily', 'every day'],
  [17.76, 'i05', 'Time for istighfar', 'throughout your day'], [21.64, 'i06', 'Fast Mondays & Thursdays', 'when you’re able to'],
  [26.02, 'i07', 'Adhkar morning & evening', 'start and end your day'], [30.56, 'i08', 'Swap screen time for Quran', 'reminders or Islamic podcasts'],
  [37.76, 'i12', 'Exercise', 'part of your routine'], [41.36, 'i09', 'Eat well, care for your body', 'it’s an amanah from Allah'],
  [46.6, 'i10', 'Write what you’re grateful for', 'reflect on your day'], [51.32, 'i03', 'No endless night scrolling', 'don’t waste your nights'],
  [55.24, 'i13', 'Keep your room clean', 'and organized'], [60.32, 'i14', 'Mind how you spend money', 'be mindful of'],
  [64.08, 'i15', 'Forgive others', 'for the sake of Allah']];
const PAGES: [number, number, number][] = [[0, 6, 26.0], [6, 12, 55.2], [12, 15, 70.5]];
const REMEMBER = 70.56;

export const Habits: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const pg = PAGES.find(([a, b, end], i) => t < end && (i === 0 || t >= PAGES[i - 1][2])) ;
  const cur = ITEMS.reduce((k, [s], i) => (t >= s ? i : k), 0);
  return <AbsoluteFill style={{background: '#0E1A33'}}>
    <Img src={staticFile('habits/board.png')} style={{position: 'absolute', inset: 0, width: 1080, height: 1920}}/>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, transparent 40%, #0008 100%)'}}/>
    {pg && <>
      <div style={{position: 'absolute', left: 0, right: 0, top: 250, textAlign: 'center', fontFamily: 'KnitSerif', fontStyle: 'italic', fontSize: 54, color: CREAM,
        opacity: interpolate(t - ITEMS[cur][0], [0, 0.4], [0, 1], clamp)}}>{ITEMS[cur][3]}</div>
      {ITEMS.slice(pg[0], pg[1]).map(([s, ic, label], j) => { const i = pg[0] + j, col = j % 2, row = Math.floor(j / 2);
        const sp = spring({frame: f - Math.round(s * FPS), fps: FPS, config: {damping: 12}}), out = interpolate(t, [pg[2] - 0.4, pg[2]], [1, 0], clamp);
        if (t < s) return null;
        return <div key={i} style={{position: 'absolute', left: 70 + col * 480, top: 400 + row * 440, width: 460, height: 420, opacity: out, transform: `scale(${0.6 + 0.4 * sp})`}}>
          <div style={{position: 'absolute', left: 0, top: 10, fontFamily: 'KnitSerif', fontSize: 110, color: GOLD, lineHeight: 1}}>{i + 1}</div>
          <Img src={staticFile(`habits/${ic}.png`)} style={{position: 'absolute', left: 120, top: 0, width: 260, height: 260, objectFit: 'contain', filter: 'drop-shadow(0 8px 8px #0008)'}}/>
          <div style={{position: 'absolute', left: 0, right: 0, top: 285, textAlign: 'center', fontFamily: SANS, fontSize: 36, lineHeight: 1.2, color: i === cur ? GOLD : CREAM}}>{label}</div>
        </div>; })}
    </>}
    {t >= REMEMBER && <div style={{position: 'absolute', left: 60, right: 60, top: 640, textAlign: 'center'}}>
      <div style={{fontFamily: 'KnitSerif', fontStyle: 'italic', fontSize: 150, color: GOLD, opacity: interpolate(t, [REMEMBER, REMEMBER + 0.6], [0, 1], clamp),
        textShadow: `0 0 24px ${GOLD}88`}}>Remember:</div>
      {[[REMEMBER + 0.4, 'you don’t have to change everything overnight.'], [74.04, 'Start with one habit. Stay consistent.'], [76.4, 'Let small good deeds shape your life.']].map(([s, l]) =>
        <div key={l as string} style={{fontFamily: SANS, fontSize: 44, lineHeight: 1.3, color: CREAM, marginTop: 24, opacity: interpolate(t, [s as number, (s as number) + 0.5], [0, 1], clamp)}}>{l}</div>)}
    </div>}
    <Knit op={0.25}/>
    <Chip/>
    <Audio src={staticFile('audio_habits.m4a')}/>
  </AbsoluteFill>;
};
