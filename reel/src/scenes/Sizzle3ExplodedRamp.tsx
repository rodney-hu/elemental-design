import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { Badge, Button } from '@ds/index.mjs';
import { EASE_ENTER, EASE_EXIT, EASE_STANDARD, lerp, orbitAngle, progress } from '../motion';

export const Sizzle3ExplodedRamp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Dominant center-stage 4-layer stack choreography (408 frames | 10.0s - 16.8s):
  // 0-26:    Fast explosive burst out to full wide spread (0.35 -> 1.0)
  // 26-322:  Slow deliberate magnetic convergence (1.0 -> 0.22) under staggered specular sweeps
  // 322-344: Hard magnetic snap shut into a single solid card (0.22 -> 0.0)
  // 344-408: Clean resonant hold of the locked card with impact rim flash
  const burstP = progress(frame, 0, 26, EASE_ENTER);
  const mergeP = progress(frame, 26, 296, EASE_STANDARD);
  const snapP = progress(frame, 322, 22, EASE_EXIT);

  let explode = 1;
  if (frame < 26) {
    explode = lerp(0.35, 1.0, burstP);
  } else if (frame < 322) {
    explode = lerp(1.0, 0.22, mergeP);
  } else {
    explode = lerp(0.22, 0.0, snapP);
  }

  const rx = frame < 322 ? lerp(21, 8, mergeP) : lerp(8, 0, snapP);
  const ry = frame < 322 ? lerp(-25, -6, mergeP) : lerp(-6, 0, snapP);
  const edgeAngle = orbitAngle(frame, fps, 3.6);

  // Impact flash right when layers snap tightly shut at frame 344
  const flash = frame >= 342 && frame <= 368 ? 1 - (frame - 342) / 26 : 0;
  const labelOpacity = progress(frame, 14, 18, EASE_ENTER) * (1 - snapP);

  // Projected isometric separation wide enough to dominate the 1920x1080 canvas
  const planeTransform = (depth: number) => {
    const dx = depth * 116 * explode;
    const dy = -depth * 82 * explode;
    const sc = 1 + depth * 0.022 * explode;
    return `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) perspective(1700px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
  };

  // Staggered specular sweep glides across layers 0 -> 1 -> 2 -> 3 during slow convergence
  const layerSweep = (idx: number) => {
    const p = progress(frame, 48 + idx * 38, 165, EASE_STANDARD);
    return -130 + p * 270;
  };

  return (
    <AbsoluteFill
      className="reel-stage element-fire"
      style={{ backgroundColor: '#030304' }}
    >
      {/* Dynamic bottom-up Fire thermal bloom */}
      <div
        className="reel-halo"
        style={{
          opacity: 0.94,
          background:
            'radial-gradient(ellipse 74% 56% at 50% 72%, rgba(224, 16, 16, 0.34) 0%, rgba(170, 0, 0, 0.14) 44%, transparent 74%)',
        }}
      />

      {/* Compact minimal header pinned at top-left so 4 layers own the entire canvas */}
      <div
        style={{
          position: 'absolute',
          left: 84,
          top: 56,
          zIndex: 40,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          opacity: 1 - snapP * 0.5,
        }}
      >
        <span
          className="reel-kicker-dot"
          style={{ backgroundColor: '#e01010', boxShadow: '0 0 12px rgba(224,16,16,0.9)' }}
        />
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 14,
            fontWeight: 600,
            letterSpacing: '0.12em',
            color: '#f3f4f6',
            textTransform: 'uppercase',
          }}
        >
          Obsidian Depth · 4 Layers
        </span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: '#9ca3af', letterSpacing: '0.08em' }}>
          · 90 / 8 / 2
        </span>
      </div>

      {/* Dominant Centered 940x500 Projected Isometric 4-Layer Stack */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          marginLeft: -470,
          marginTop: -240,
          width: 940,
          height: 500,
          zIndex: 20,
        }}
      >
        {[
          {
            idx: 0,
            depth: -1.5,
            z: 1,
            label: '01 · THERMAL HALO',
            labelColor: '#f3f4f6',
            bg: 'radial-gradient(ellipse 88% 76% at 50% 94%, rgba(224,16,16,0.62) 0%, rgba(170,0,0,0.32) 46%, rgba(3,3,4,0.45) 100%)',
            border: '1px solid rgba(224,16,16,0.52)',
            shadow: '0 32px 96px rgba(0,0,0,0.78), 0 0 60px rgba(224,16,16,0.3)',
          },
          {
            idx: 1,
            depth: -0.5,
            z: 2,
            label: '02 · OBSIDIAN BASE (#0F1014)',
            labelColor: '#b4b8c2',
            bg: 'radial-gradient(110% 72% at 50% 106%, rgba(224,16,16,0.22) 0%, transparent 62%), rgba(15,16,20,0.95)',
            border: '1px solid #303440',
            shadow: 'inset 0 1px 0 rgba(255,255,255,0.2), 0 30px 78px rgba(0,0,0,0.72)',
          },
          {
            idx: 2,
            depth: 0.5,
            z: 3,
            label: '03 · ORBITING 1PX RIM',
            labelColor: '#f3f4f6',
            bg: 'rgba(170,0,0,0.08)',
            border: '1.5px solid rgba(224,16,16,0.75)',
            shadow: 'inset 0 0 28px rgba(224,16,16,0.2), 0 24px 66px rgba(0,0,0,0.6)',
          },
        ].map((l) => (
          <div
            key={l.idx}
            className={l.idx === 2 ? 'edge-light' : ''}
            style={
              {
                '--edge-angle': edgeAngle,
                '--edge-light-rgb': '224 16 16',
                position: 'absolute',
                inset: 0,
                zIndex: l.z,
                borderRadius: 16,
                transform: planeTransform(l.depth),
                background: l.bg,
                border: l.idx === 2 ? undefined : l.border,
                boxShadow: l.shadow,
                overflow: 'hidden',
              } as React.CSSProperties
            }
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                pointerEvents: 'none',
                background:
                  'linear-gradient(110deg, transparent 34%, rgba(255,255,255,0.2) 49%, transparent 64%)',
                transform: `translateX(${layerSweep(l.idx).toFixed(1)}%)`,
              }}
            />
            <span
              style={{
                position: 'absolute',
                left: 28,
                bottom: 20,
                fontFamily: 'var(--font-mono)',
                fontSize: 13,
                color: l.labelColor,
                letterSpacing: '0.11em',
                opacity: labelOpacity,
              }}
            >
              {l.label}
            </span>
          </div>
        ))}

        {/* LAYER 3: Elevated UI Content */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 4,
            borderRadius: 16,
            transform: planeTransform(1.5),
            padding: 46,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            background: 'linear-gradient(155deg, rgba(24,26,32,0.62) 0%, rgba(15,16,20,0.48) 100%)',
            border:
              flash > 0
                ? `2px solid rgba(255,255,255,${(0.35 + flash * 0.65).toFixed(2)})`
                : '1px solid rgba(255,255,255,0.22)',
            boxShadow: `inset 0 1px 0 rgba(255,255,255,0.26), 0 32px 76px rgba(0,0,0,0.62), 0 0 ${Math.round(flash * 110)}px rgba(224,16,16,${(flash * 0.85).toFixed(2)})`,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              background:
                'linear-gradient(110deg, transparent 34%, rgba(255,255,255,0.24) 49%, transparent 64%)',
              transform: `translateX(${layerSweep(3).toFixed(1)}%)`,
            }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, letterSpacing: '0.1em', color: '#d1d5db' }}>
              04 · .ELEMENT-FIRE
            </span>
            <Badge element="fire" dot style={{ fontSize: 13, padding: '6px 14px', fontFamily: 'var(--font-mono)' }}>
              Active
            </Badge>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 60, fontWeight: 800, color: '#f3f4f6', letterSpacing: '-0.035em', lineHeight: 1.02 }}>
              Release Pipeline
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 18, color: '#9ca3af' }}>
              Unified surface, halo, rim, and primitive stack
            </span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Button element="fire" size="lg" sheen={false} style={{ padding: '15px 32px', fontSize: 18, fontWeight: 700, backgroundColor: '#aa0000', color: '#ffffff' }}>
              Deploy Fire
            </Button>
            <div style={{ display: 'flex', gap: 10 }}>
              <Badge element="fire" dot style={{ fontSize: 12, padding: '5px 12px' }}>Fire</Badge>
              <Badge element="water" dot style={{ fontSize: 12, padding: '5px 12px' }}>Water</Badge>
              <Badge element="earth" dot style={{ fontSize: 12, padding: '5px 12px' }}>Earth</Badge>
              <Badge element="air" dot style={{ fontSize: 12, padding: '5px 12px' }}>Air</Badge>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
