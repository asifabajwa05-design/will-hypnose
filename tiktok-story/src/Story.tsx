import React from 'react';
import {AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {scenes, Scene} from './data';
import {Character} from './Character';

export const FPS = 30;
const WORD_SEC = 0.36; // Sprechtempo (Wörter/Sek ~2.8) -> passt zu TikTok-Stimmen
const words = (t: string) => t.split(/\s+/).filter(Boolean);
export const sceneFrames = (s: Scene) => Math.round((words(s.text).length * WORD_SEC + 0.35) * FPS);
export const totalFrames = scenes.reduce((n, s) => n + sceneFrames(s), 0);

const Captions: React.FC<{text: string}> = ({text}) => {
  const f = useCurrentFrame();
  const w = words(text);
  const idx = Math.min(w.length - 1, Math.floor(f / (WORD_SEC * FPS)));
  // Chunks aus max. 3 Wörtern
  const chunk = Math.floor(idx / 3) * 3;
  const shown = w.slice(chunk, chunk + 3);
  const pop = spring({frame: f - chunk * WORD_SEC * FPS, fps: FPS, config: {damping: 12}, durationInFrames: 10});
  return (
    <div style={{position: 'absolute', left: 40, right: 40, top: '63%', textAlign: 'center', transform: `scale(${0.85 + 0.15 * pop})`,
      fontFamily: 'Impact, "Arial Black", "DejaVu Sans", sans-serif', fontWeight: 900, fontSize: 104, lineHeight: 1.05, textTransform: 'uppercase',
      WebkitTextStroke: '10px #000', paintOrder: 'stroke fill', textShadow: '0 8px 0 rgba(0,0,0,.5)'}}>
      {shown.map((word, i) => (
        <span key={i} style={{color: chunk + i === idx ? '#ffe600' : '#fff', marginRight: 22}}>{word}</span>
      ))}
    </div>
  );
};

const SceneView: React.FC<{s: Scene}> = ({s}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const zoom = interpolate(f, [0, durationInFrames], [1, s.zoom ?? 1.08]);
  return (
    <AbsoluteFill style={{background: `linear-gradient(${s.bg[0]}, ${s.bg[1]})`, overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${zoom})`}}>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: '30%', background: s.ground ?? '#555'}} />
        {s.props?.map((p, i) => (
          <div key={i} style={{position: 'absolute', left: `${p.x}%`, top: `${p.y}%`, fontSize: p.size, transform: `translate(-50%,-50%) rotate(${p.spin ? Math.sin(f / 8) * 14 : 0}deg)`}}>{p.emoji}</div>
        ))}
        {s.big && (
          <div style={{position: 'absolute', left: 80, right: 80, top: '12%', padding: 40, background: '#fff', border: '14px solid #d00', borderRadius: 24, textAlign: 'center',
            fontFamily: 'Impact, "Arial Black", "DejaVu Sans", sans-serif', fontSize: 92, fontWeight: 900, color: '#d00', whiteSpace: 'pre-line', transform: `rotate(-3deg)`}}>{s.big}</div>
        )}
        {s.actors.map((a, i) => <Character key={i} a={a} />)}
      </AbsoluteFill>
      <Captions text={s.text} />
    </AbsoluteFill>
  );
};

export const Story: React.FC = () => {
  let from = 0;
  return (
    <AbsoluteFill>
      {scenes.map((s, i) => {
        const d = sceneFrames(s);
        const el = <Sequence key={i} from={from} durationInFrames={d}><SceneView s={s} /></Sequence>;
        from += d;
        return el;
      })}
    </AbsoluteFill>
  );
};
