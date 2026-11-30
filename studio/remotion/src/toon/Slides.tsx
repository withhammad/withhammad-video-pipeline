import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, staticFile} from 'remotion';
// "This cartoon style is about to take over YouTube" carousel (job post-DgVUeZ2EXYq).
// Paper-grid template measured off the reference slides (1080x1350): clip panel x310-770, y618-1192.
export const RED = '#E0322B', INK = '#141414', PAPER = '#F2EDE3';
const T = 'InterT', B = 'InterB', M = 'Mono', S = 'Didone';

const Paper: React.FC<{n: number; children: React.ReactNode; mark?: 'bar' | 'flag'}> = ({n, children, mark = 'bar'}) =>
  <AbsoluteFill style={{background: PAPER, overflow: 'hidden'}}>
    <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(0,0,0,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,.045) 1px,transparent 1px)', backgroundSize: '48px 48px'}}/>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 0%,rgba(255,255,255,.75),rgba(255,255,255,0) 60%)'}}/>
    {mark === 'bar' ? <div style={{position: 'absolute', left: 82, top: 92, width: 72, height: 8, background: RED}}/> :
      <svg style={{position: 'absolute', left: 82, top: 58}} width="36" height="50" viewBox="0 0 36 50"><path d="M0 0H36V50L18 37L0 50Z" fill={RED}/></svg>}
    <div style={{position: 'absolute', right: 80, top: 82, fontFamily: M, fontSize: 25, letterSpacing: 6, color: RED}}>{String(n).padStart(2, '0')} / 06</div>
    {children}
  </AbsoluteFill>;

const Head: React.FC<{num: string; kicker: string; title: string[]; body: string; icon?: 'play' | 'dot'}> = ({num, kicker, title, body, icon = 'play'}) => <>
  <div style={{position: 'absolute', left: 82, top: 232, fontFamily: S, fontSize: 118, lineHeight: 1, color: RED, letterSpacing: -4}}>{num}</div>
  <div style={{position: 'absolute', left: 288, top: 222, display: 'flex', alignItems: 'center', gap: 18}}>
    <div style={{width: 52, height: 52, borderRadius: 26, background: INK, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      {icon === 'play' ? <svg width="22" height="24" viewBox="0 0 22 24"><path d="M3 1L21 12L3 23Z" fill="#fff"/></svg> : <div style={{width: 14, height: 14, borderRadius: 7, background: '#fff'}}/>}</div>
    <div style={{fontFamily: M, fontSize: 25, letterSpacing: 3.2, color: '#3a3a3a'}}>{kicker}</div>
  </div>
  <div style={{position: 'absolute', left: 288, top: 284, fontFamily: T, fontSize: 82, lineHeight: 0.93, letterSpacing: -2.6, color: INK}}>{title.map((t) => <div key={t}>{t}</div>)}</div>
  <div style={{position: 'absolute', left: 82, top: 476, width: 860, fontFamily: B, fontSize: 32.5, lineHeight: 1.25, color: '#1c1c1c'}}>{body}</div>
</>;

const Pills: React.FC<{p: [string, string][]}> = ({p}) => <div style={{position: 'absolute', left: 82, top: 1224, display: 'flex', gap: 22}}>{p.map(([k, v]) => <Pill key={k} k={k} v={v}/>)}</div>;
const Pill: React.FC<{k: string; v: string}> = ({k, v}) =>
  <div style={{height: 72, padding: '0 24px', borderRadius: 18, background: 'rgba(225,215,195,.45)', display: 'flex', alignItems: 'center', gap: 16}}>
    <span style={{fontFamily: M, fontSize: 15, letterSpacing: 3.5, color: RED}}>{k}</span>
    <span style={{fontFamily: T, fontSize: 29, letterSpacing: -0.5, color: INK}}>{v}</span></div>;

const Panel: React.FC<{clip: string}> = ({clip}) =>
  <div style={{position: 'absolute', left: 310, top: 618, width: 460, height: 574, overflow: 'hidden', boxShadow: '0 18px 40px rgba(60,40,10,.22)'}}>
    <OffthreadVideo src={staticFile(clip)} muted style={{width: 460, height: 574, objectFit: 'cover'}}/></div>;

const VideoSlide: React.FC<{n: number; num: string; kicker: string; title: string[]; body: string; clip: string; pills: [string, string][]}> = (p) =>
  <Paper n={p.n}><Head {...p}/><Panel clip={p.clip}/>
    <Pills p={p.pills}/></Paper>;

export const S1: React.FC = () => <AbsoluteFill style={{background: '#0b1430', overflow: 'hidden'}}>
  <Img src={staticFile('cover.png')} style={{position: 'absolute', width: 1080, height: 1350, objectFit: 'cover'}}/>
  <AbsoluteFill style={{background: 'linear-gradient(180deg,rgba(8,14,36,0) 44%,rgba(8,14,36,.92) 60%,#070c1f 100%)'}}/>
  <div style={{position: 'absolute', right: 70, top: 72, fontFamily: B, fontSize: 30, color: '#fff', letterSpacing: 1}}>01 / 06 →</div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 868, textAlign: 'center', fontFamily: 'Archivo', fontSize: 76, lineHeight: 1.06, letterSpacing: -2.5, color: '#fff', textShadow: '0 4px 18px rgba(0,0,0,.5)'}}>
    <div>THIS CARTOON STYLE IS</div><div>ABOUT TO TAKE OVER</div><div style={{color: '#F7D21E'}}>YOUTUBE.</div>
    <div style={{fontSize: 58, letterSpacing: -2, marginTop: 6, textTransform: 'none'}}>Claude draws it for free.</div></div>
  <div style={{position: 'absolute', left: 72, right: 72, bottom: 64, display: 'flex', justifyContent: 'space-between', fontFamily: B, fontSize: 24, letterSpacing: 5, color: '#fff'}}>
    <span>@WITH.HAMMAD</span><span>SAVE FOR LATER</span></div>
</AbsoluteFill>;

export const S2: React.FC = () => <VideoSlide n={2} num="01" kicker="Made with one free Claude prompt" title={['Claude drew', 'every frame.']}
  body="No animator, no AI video tool, no stock art. Claude writes the story, designs the cast and draws every frame in code. One prompt, one 90-second cartoon."
  clip="clip1.mp4" pills={[['LENGTH', '90 sec'], ['ANIMATOR', 'None']]}/>;

const Thumb: React.FC<{id: string; title: string; views: string; x: number}> = ({id, title, views, x}) =>
  <div style={{position: 'absolute', left: x, top: 196, width: 156}}>
    <Img src={staticFile(`t_${id}.jpg`)} style={{width: 156, height: 262, objectFit: 'cover', borderRadius: 6, display: 'block'}}/>
    <div style={{fontFamily: B, fontSize: 11.5, lineHeight: 1.25, color: '#0f0f0f', marginTop: 9, height: 29, overflow: 'hidden'}}>{title}</div>
    <div style={{fontFamily: B, fontSize: 10.5, color: '#606060', marginTop: 4}}>{views} views</div></div>;

export const S3: React.FC = () => <Paper n={3}>
  <Head num="02" kicker="youtube.com/@ZelvaStudio" title={['13 shorts.', '9.7M views.']} icon="dot"
    body="This channel started posting the style less than two weeks ago. Every short is one true story, told in about a minute."/>
  <div style={{position: 'absolute', left: 270, top: 612, width: 520, height: 572}}>
    <div style={{position: 'absolute', inset: 0, background: '#fff', borderRadius: 6, boxShadow: '0 18px 40px rgba(60,40,10,.18)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 14, top: 14, display: 'flex', gap: 14}}>
        <Img src={staticFile('zavatar.jpg')} style={{width: 76, height: 76, borderRadius: 38}}/>
        <div><div style={{fontFamily: T, fontSize: 26, color: '#0f0f0f'}}>Zelva</div>
          <div style={{fontFamily: B, fontSize: 10, color: '#606060', marginTop: 4}}><b style={{color: '#0f0f0f'}}>@ZelvaStudio</b> · 30.1K subscribers · 13 videos</div>
          <div style={{fontFamily: B, fontSize: 9.5, color: '#606060', marginTop: 5}}>Filmmaker and animator by trade. Too scared of AI taking my job… so here we are</div>
          <div style={{marginTop: 9, display: 'inline-block', background: '#0f0f0f', color: '#fff', fontFamily: B, fontSize: 10, padding: '6px 12px', borderRadius: 14}}>Subscribe</div></div></div>
      <div style={{position: 'absolute', left: 14, right: 14, top: 118, display: 'flex', gap: 22, fontFamily: B, fontSize: 11, color: '#606060', borderBottom: '1px solid #e5e5e5', paddingBottom: 8}}>
        <span>Videos</span><span style={{color: '#0f0f0f', fontWeight: 700, borderBottom: '2px solid #0f0f0f', paddingBottom: 6, marginBottom: -9}}>Shorts</span><span>Playlists</span></div>
      <div style={{position: 'absolute', left: 14, top: 150, display: 'flex', gap: 8, fontFamily: B, fontSize: 9.5}}>
        {['Latest', 'Popular', 'Oldest'].map((t) => <span key={t} style={{padding: '4px 9px', borderRadius: 6, background: t === 'Popular' ? '#0f0f0f' : '#f2f2f2', color: t === 'Popular' ? '#fff' : '#0f0f0f'}}>{t}</span>)}</div>
      <Thumb id="TeyquR714aM" title="Why Millions Cheer A Real Killer 🤔" views="2.6M" x={16}/>
      <Thumb id="J7AQB3W_VWY" title="He Paid To Feed His Killers 🤔" views="2.1M" x={182}/>
      <Thumb id="RJj3416ss34" title="How He Became California’s First Millionaire 💰" views="1.3M" x={348}/>
    </div></div>
  <Pills p={[['TOP SHORT', '2.6M views'], ['SUBSCRIBERS', '30,100']]}/>
</Paper>;

export const S4: React.FC = () => <VideoSlide n={4} num="03" kicker="Another creator’s Opus 5.5 run" title={['Any story.', 'A new cast.']}
  body="Paste one true story. Claude writes the script, designs a brand new cast and sets, then animates every shot with camera moves and captions."
  clip="clip3.mp4" pills={[['LENGTH', '60-90 sec'], ['MODEL', 'Opus 5.5']]}/>;

export const S5: React.FC = () => <VideoSlide n={5} num="04" kicker="Same prompt, a founder story" title={['Your brand', 'story fits too.']}
  body="One creator pasted the prompt and added the Zerodha founder story. Client wins, founder stories and your own origin story all work in the same format."
  clip="clip4.mp4" pills={[['STORY', 'Zerodha'], ['INPUT', 'Paste a story']]}/>;

export const S6: React.FC = () => <Paper n={6} mark="flag">
  <div style={{position: 'absolute', left: 0, right: 0, top: 360, textAlign: 'center', fontFamily: T, fontSize: 118, lineHeight: 0.98, letterSpacing: -2.5, color: INK}}>
    <div>COMMENT</div><div>“CARTOON”</div><div style={{color: RED}}>FOR THE</div><div style={{color: RED}}>PROMPT.</div></div>
  <div style={{position: 'absolute', left: 120, right: 120, top: 900, textAlign: 'center', fontFamily: B, fontSize: 36, lineHeight: 1.3, color: '#2a2a2a'}}>
    I’ll send you the full prompt, the story types that get views and how to post them as YouTube Shorts.</div>
  <div style={{position: 'absolute', left: 82, right: 82, top: 1180, borderTop: '1.5px solid rgba(0,0,0,.12)'}}/>
  <div style={{position: 'absolute', left: 82, right: 82, top: 1214, display: 'flex', justifyContent: 'space-between', fontFamily: M, fontSize: 24, letterSpacing: 5, color: '#555'}}>
    <span>@WITH.HAMMAD</span><span>SAVE THIS →</span></div>
</Paper>;
