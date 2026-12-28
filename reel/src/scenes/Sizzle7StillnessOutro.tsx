import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { Badge } from '@ds/index.mjs';
import { EASE_ENTER, EASE_EXIT, progress } from '../motion';

export const Sizzle7StillnessOutro: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeOut = progress(frame, durationInFrames - 26, 26, EASE_EXIT);
  const haloIn = progress(frame, 8, 70, EASE_ENTER);
  const badgeIn = progress(frame, 18, 30, EASE_ENTER);
  const titleIn = progress(frame, 26, 40, EASE_ENTER);
  const subIn = progress(frame, 52, 36, EASE_ENTER);
  const urlIn = progress(frame, 74, 34, EASE_ENTER);
  const breath = 0.88 + 0.12 * Math.sin((frame / fps) * 1.1);

  return (
    <AbsoluteFill
      className="reel-stage element-fire"
      style={{
        backgroundColor: '#030304',
        opacity: 1 - fadeOut,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Calm resolving bottom-up Fire halo (dithered via grain for zero banding) */}
      <div
        className="reel-halo"
        style={{
          opacity: haloIn * breath * 0.9,
          background:
            'radial-gradient(ellipse 58% 44% at 50% 82%, rgba(224, 16, 16, 0.30) 0%, rgba(170, 0, 0, 0.13) 42%, transparent 74%)',
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 26,
        }}
      >
        <div style={{ opacity: badgeIn, transform: `translate3d(0, ${(1 - badgeIn) * 10}px, 0)` }}>
          <Badge
            element="fire"
            dot
            style={{
              padding: '8px 18px',
              fontSize: 13,
              fontFamily: 'var(--font-mono)',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
          >
            v2.0.1 · Luminous Obsidian
          </Badge>
        </div>

        <h1
          style={{
            margin: 0,
            opacity: titleIn,
            transform: `translate3d(0, ${(1 - titleIn) * 20}px, 0)`,
            fontFamily: 'var(--font-hero)',
            fontSize: 118,
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: '-0.035em',
            color: '#f3f4f6',
            textShadow: 'none',
          }}
        >
          ELEMENTAL
          <br />
          DESIGN
        </h1>

        <p
          style={{
            margin: 0,
            maxWidth: 680,
            textWrap: 'balance',
            opacity: subIn,
            transform: `translate3d(0, ${(1 - subIn) * 12}px, 0)`,
            fontFamily: 'var(--font-body)',
            fontSize: 26,
            lineHeight: 1.45,
            color: '#9ca3af',
          }}
        >
          Tailwind CSS v4
          <br />
          24 React Primitives · Dark &amp; Warm Alabaster
        </p>

        <div
          style={{
            marginTop: 8,
            opacity: urlIn,
            transform: `translate3d(0, ${(1 - urlIn) * 10}px, 0)`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <div
            style={{
              padding: '13px 28px',
              borderRadius: 9999,
              backgroundColor: '#0f1014',
              border: '1px solid #282b34',
              fontFamily: 'var(--font-mono)',
              fontSize: 18,
              color: '#f3f4f6',
              letterSpacing: '0.02em',
            }}
          >
            github.com/rodney-hu/elemental-design
          </div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: '#b4b8c2', letterSpacing: '0.04em' }}>
            npm install github:rodney-hu/elemental-design#v2.0.1
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
