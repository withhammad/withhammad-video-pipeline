// follow end cards for repaired older reels (no narration)
import React from 'react';
import {Spec} from './kit';
const None: React.FC<{t: number}> = () => null;
const base = {words: [], dur: 0, hook: ['', ''] as [string, string], hookEnd: -1, hot: /^$/, Scene: None};
export const HARVEYEND: Spec = {...base, id: 'HARVEYEND', bg: ['#2f7f9a', '#0d2b38', '#1fb6a6'], pill: '#ffd84a', pillInk: '#10131c', end: ['It writes.', 'You approve.'], why: 'Harvey is now called Sellbird. Free and open source.', ask: 'Would you let AI write your cold emails?'};
export const OPENEND: Spec = {...base, id: 'OPENEND', bg: ['#7c3aed', '#14082e', '#22d3ee'], pill: '#22d3ee', pillInk: '#10131c', end: ['The app is free.', 'The models are not.'], why: 'Search GitHub: Open-Generative-AI', ask: 'Which would you try first: image or video?'};
