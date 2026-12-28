import React from 'react';
import { Composition } from 'remotion';
import { ElementalReel } from './ElementalReel';
import './fonts';
import './reel.css';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="ElementalReel"
      component={ElementalReel}
      durationInFrames={2100}
      fps={60}
      width={1920}
      height={1080}
    />
  );
};
