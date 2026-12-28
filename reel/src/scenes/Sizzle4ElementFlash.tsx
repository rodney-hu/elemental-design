import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { Button } from '@ds/index.mjs';
import { EASE_ENTER, EASE_STANDARD, lerp, orbitAngle, progress } from '../motion';

const SEG = 42; // 0.70s per element @ 60fps

const ITEMS = [
  {
    id: 'fire' as const,
    name: 'FIRE',
    tag: 'PRIMARY FOCUS',
    fill: '#aa0000',
    glowRgb: '224, 16, 16',
    glowSp: '224 16 16',
    accent: '#ff6060',
    btnText: '#ffffff',
  },
  {
    id: 'water' as const,
    name: 'WATER',
    tag: 'CALM FLOW',
    fill: '#006db3',
    glowRgb: '0, 191, 255',
    glowSp: '0 191 255',
    accent: '#4db8ff',
    btnText: '#ffffff',
  },
  {
    id: 'earth' as const,
    name: 'EARTH',
    tag: 'GROUNDED STATE',
    fill: '#186b20',
    glowRgb: '76, 217, 100',
    glowSp: '76 217 100',
    accent: '#4cd964',
    btnText: '#ffffff',
  },
  {
    id: 'air' as const,
    name: 'AIR',
    tag: 'SHARP SIGNAL',
    fill: '#e6bf00',
    glowRgb: '255, 215, 0',
    glowSp: '255 215 0',
    accent: '#ffd700',
    btnText: '#0d0d0d',
  },
];

export const Sizzle4ElementFlash: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const idx = Math.min(3, Math.floor(frame / SEG));
  const f = frame - idx * SEG;
  const item = ITEMS[idx];

  const punch = lerp(1.09, 1.0, progress(f, 0, 22, EASE_ENTER));
  const sheenX = -125 + progress(f, 4, 28, EASE_STANDARD) * 265;
  const edgeAngle = orbitAngle(frame, fps, 1.8);

  return (
    <AbsoluteFill
      className={`reel-stage element-${item.id}`}
      style={{
        backgroundColor: '#030304',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        className="reel-halo"
        style={{
          opacity: 0.96,
          background: `radial-gradient(ellipse 68% 52% at 50% 76%, rgba(${item.glowRgb}, 0.42) 0%, rgba(${item.glowRgb}, 0.14) 44%, transparent 74%)`,
        }}
      />

      <div
        className="edge-light"
        style={
          {
            '--edge-angle': edgeAngle,
            '--edge-light-rgb': item.glowSp,
            position: 'relative',
            zIndex: 10,
            width: 1180,
            height: 520,
            borderRadius: 16,
            background: `radial-gradient(110% 78% at 50% 108%, rgba(${item.glowRgb}, 0.24) 0%, transparent 62%), #0f1014`,
            boxShadow: `inset 0 1px 0 rgba(255,255,255,0.16), 0 36px 100px rgba(0,0,0,0.88), 0 0 68px rgba(${item.glowRgb}, 0.26)`,
            transform: `perspective(1500px) rotateX(${lerp(12, 3, progress(f, 0, 32, EASE_ENTER)).toFixed(2)}deg) rotateY(${(idx % 2 === 0 ? -1 : 1) * lerp(10, 0, progress(f, 0, 32, EASE_ENTER))}deg) scale(${punch.toFixed(4)})`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 30,
            overflow: 'hidden',
          } as React.CSSProperties
        }
      >
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 16,
            fontWeight: 600,
            letterSpacing: '0.16em',
            color: item.accent,
          }}
        >
          0{idx + 1} / 04 · {item.tag}
        </span>

        <h1
          style={{
            margin: 0,
            fontFamily: 'var(--font-hero)',
            fontSize: 148,
            fontWeight: 800,
            lineHeight: 0.94,
            letterSpacing: '-0.04em',
            color: '#f3f4f6',
          }}
        >
          {item.name}
        </h1>

        <Button
          element={item.id}
          size="lg"
          sheen={false}
          className="reel-btn-sheen"
          style={
            {
              '--sheen-x': `${sheenX.toFixed(1)}%`,
              padding: '18px 42px',
              fontSize: 20,
              fontWeight: 700,
              backgroundColor: item.fill,
              color: item.btnText,
              boxShadow: `inset 0 1px 0 rgba(255,255,255,0.28), 0 0 38px rgba(${item.glowRgb}, 0.42)`,
            } as React.CSSProperties
          }
        >
          {item.name === 'EARTH' ? '99.94% Verified' : `Deploy ${item.name}`}
        </Button>
      </div>
    </AbsoluteFill>
  );
};
