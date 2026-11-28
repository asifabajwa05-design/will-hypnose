import React from 'react';
import {Composition} from 'remotion';
import {Story, totalFrames, FPS} from './Story';

export const Root: React.FC = () => (
  <Composition id="Story" component={Story} durationInFrames={totalFrames} fps={FPS} width={1080} height={1920} />
);
