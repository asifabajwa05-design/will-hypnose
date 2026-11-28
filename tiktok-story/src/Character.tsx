import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import type {Actor} from './data';

const LOOKS = {
  dad: {skin: '#e0a979', shirt: '#1d3557', pants: '#c8b79a', hair: '#2b1d14', star: true, glasses: false},
  eli: {skin: '#f1c27d', shirt: '#2a6fdb', pants: '#4a5a7a', hair: '#1a1a1a', star: false, glasses: false},
  boss: {skin: '#7a4a2e', shirt: '#161616', pants: '#222', hair: '#0a0a0a', star: false, glasses: false},
  grandma: {skin: '#f3d3b2', shirt: '#7b9acc', pants: '#555', hair: '#c9c9c9', star: false, glasses: true},
};

const Eye: React.FC<{emo: string}> = ({emo}) => (
  <div style={{width: 34, height: emo === 'shock' ? 46 : 36, borderRadius: '50%', background: '#fff', border: '4px solid #222',
    display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative'}}>
    <div style={{width: emo === 'shock' ? 10 : 16, height: emo === 'shock' ? 10 : 16, borderRadius: '50%', background: '#111'}} />
    {emo === 'angry' && <div style={{position: 'absolute', top: -14, width: 46, height: 8, background: '#222', transform: 'rotate(20deg)'}} />}
  </div>
);

export const Character: React.FC<{a: Actor}> = ({a}) => {
  const f = useCurrentFrame();
  const L = LOOKS[a.who];
  const emo = a.emotion ?? 'happy';
  const anim = a.anim ?? 'bob';
  let dy = 0, dx = 0, rot = 0;
  if (anim === 'bob') dy = Math.sin(f / 6) * 10;
  if (anim === 'shake') { dx = Math.sin(f * 1.7) * 8; dy = Math.sin(f / 4) * 5; }
  if (anim === 'run') { dy = Math.abs(Math.sin(f / 2)) * -30; rot = Math.sin(f / 2) * 6; dx = interpolate(f % 40, [0, 40], [-40, 40]); }
  const mouth = emo === 'happy'
    ? {width: 60, height: 30, borderRadius: '0 0 60px 60px', border: '6px solid #222', borderTop: 'none'}
    : emo === 'shock'
    ? {width: 34, height: 44, borderRadius: '50%', background: '#5a1d1d', border: '5px solid #222'}
    : emo === 'angry'
    ? {width: 60, height: 22, borderRadius: '60px 60px 0 0', border: '6px solid #222', borderBottom: 'none', marginTop: 8}
    : {width: 50, height: 22, borderRadius: '50px 50px 0 0', border: '6px solid #222', borderBottom: 'none', marginTop: 10};
  return (
    <div style={{position: 'absolute', left: `${a.x}%`, bottom: '24%', transform: `translateX(-50%) translate(${dx}px,${dy}px) rotate(${rot}deg) scale(${(a.scale ?? 1) * (a.flip ? -1 : 1)}, ${a.scale ?? 1})`,
      transformOrigin: 'bottom center', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      {/* Kopf */}
      <div style={{width: 230, height: 230, borderRadius: 38, background: L.skin, border: '6px solid rgba(0,0,0,.25)', position: 'relative',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14}}>
        <div style={{position: 'absolute', top: -34, width: 238, height: 70, background: L.hair, borderRadius: '36px 36px 8px 8px'}} />
        <div style={{display: 'flex', gap: 40, marginTop: 20}}><Eye emo={emo} /><Eye emo={emo} /></div>
        {L.glasses && <div style={{position: 'absolute', top: 76, width: 190, height: 60, border: '6px solid #333', borderRadius: 30, opacity: 0.8}} />}
        <div style={mouth} />
      </div>
      {/* Koerper */}
      <div style={{display: 'flex', alignItems: 'flex-start', marginTop: 6}}>
        <div style={{width: 60, height: 190, background: L.skin, borderRadius: 18, marginRight: 8, transform: anim === 'run' ? 'rotate(35deg)' : 'rotate(8deg)', transformOrigin: 'top'}} />
        <div style={{width: 200, height: 230, background: L.shirt, borderRadius: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 80, color: '#fff'}}>
          {L.star ? '★' : ''}
        </div>
        <div style={{width: 60, height: 190, background: L.skin, borderRadius: 18, marginLeft: 8, transform: anim === 'run' ? 'rotate(-35deg)' : 'rotate(-8deg)', transformOrigin: 'top'}} />
      </div>
      <div style={{display: 'flex', gap: 10, marginTop: -4}}>
        <div style={{width: 92, height: 140, background: L.pants, borderRadius: 14, transform: anim === 'run' ? `rotate(${Math.sin(f / 2) * 25}deg)` : 'none', transformOrigin: 'top'}} />
        <div style={{width: 92, height: 140, background: L.pants, borderRadius: 14, transform: anim === 'run' ? `rotate(${-Math.sin(f / 2) * 25}deg)` : 'none', transformOrigin: 'top'}} />
      </div>
    </div>
  );
};
