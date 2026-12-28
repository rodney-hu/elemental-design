import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { Alert, Badge, Button, Card, Input, ToggleSwitch } from '@ds/index.mjs';
import { EASE_ENTER, EASE_STANDARD, lerp, movePoint, orbitAngle, progress } from '../motion';

// Beat 6: Three silky 1.60s (96-frame) cinematic macro component beats (288 frames total | 25.2s - 30.0s)
const BEAT = 96;

export const Sizzle6Cinematic: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const edgeAngle = orbitAngle(frame, fps, 4.0);

  // Beat 6A (0-96 | 1.6s): Tactile Controls — ToggleSwitch + glowing Input focus underline
  if (frame < BEAT) {
    const f = frame;
    const enter = progress(f, 0, 16, EASE_ENTER);
    const rx = lerp(12, 4, progress(f, 0, 96, EASE_STANDARD));
    const ry = lerp(-10, 4, progress(f, 0, 96, EASE_STANDARD));
    const sc = lerp(0.96, 1.04, progress(f, 0, 96, EASE_STANDARD));
    const toggled = f >= 38;
    const lineW = progress(f, 44, 42, EASE_STANDARD) * 100;

    let cx = 620;
    let cy = 110;
    if (f < 38) {
      [cx, cy] = movePoint(f / 38, [180, 180], [670, 98]);
    } else {
      [cx, cy] = movePoint((f - 38) / 48, [670, 98], [480, 250]);
    }
    const pressing = f >= 36 && f <= 44;

    return (
      <AbsoluteFill
        className="reel-stage element-fire"
        style={{
          backgroundColor: '#030304',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: enter,
        }}
      >
        <div
          className="reel-halo"
          style={{
            opacity: 0.78,
            background:
              'radial-gradient(ellipse 62% 48% at 50% 68%, rgba(224, 16, 16, 0.24) 0%, transparent 72%)',
          }}
        />
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            width: 820,
            transform: `perspective(1500px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${sc.toFixed(4)})`,
          }}
        >
          <Card
            element="fire"
            className="edge-light"
            style={
              {
                '--edge-angle': edgeAngle,
                '--edge-light-rgb': '224 16 16',
                padding: 54,
                borderRadius: 16,
                backgroundColor: '#0f1014',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.16), 0 40px 100px rgba(0,0,0,0.88)',
                display: 'flex',
                flexDirection: 'column',
                gap: 40,
              } as React.CSSProperties
            }
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, letterSpacing: '0.12em', color: '#b4b8c2', textTransform: 'uppercase' }}>
                Forms · Tactile Controls
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 600, color: toggled ? '#4cd964' : '#969696' }}>
                {toggled ? 'SYNCED · ON' : 'OFF'}
              </span>
            </div>

            <div style={{ transform: 'scale(1.32)', transformOrigin: 'left center', display: 'flex', alignItems: 'center', justifyContent: 'space-between', maxWidth: 530 }}>
              <ToggleSwitch element="fire" label="Auto-sync tokens" checked={toggled} readOnly />
            </div>

            <div style={{ position: 'relative' }}>
              <Input
                label="Workspace Scope"
                element="fire"
                defaultValue="elemental-prod-v2"
                readOnly
                style={{ fontSize: 20, padding: '14px 18px', backgroundColor: '#181a20', borderColor: '#282b34', color: '#f3f4f6' }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  bottom: 0,
                  height: 2,
                  width: `${lineW.toFixed(1)}%`,
                  backgroundColor: '#e01010',
                  boxShadow: '0 0 14px rgba(224,16,16,0.9)',
                }}
              />
            </div>
          </Card>

          <svg
            className="reel-cursor"
            viewBox="0 0 28 34"
            style={{
              left: cx,
              top: cy,
              transform: `scale(${pressing ? 0.85 : 1})`,
            }}
          >
            <path
              d="M3 2L3 28L9.6 22.1L14.8 31.8L19.1 29.5L13.9 19.9L23.5 19.2L3 2Z"
              fill="#f3f4f6"
              stroke="#030304"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </AbsoluteFill>
    );
  }

  // Beat 6B (96-192 | 1.6s): Tabular StatCard count-up + Micro-Dot Pills + Neutral Alert
  if (frame < BEAT * 2) {
    const f = frame - BEAT;
    const enter = progress(f, 0, 14, EASE_ENTER);
    const rx = lerp(8, 2, progress(f, 0, 96, EASE_STANDARD));
    const ry = lerp(9, -3, progress(f, 0, 96, EASE_STANDARD));
    const num = (98.4 + 1.54 * progress(f, 6, 56, EASE_ENTER)).toFixed(2);
    const pillsIn = progress(f, 16, 26, EASE_ENTER);

    return (
      <AbsoluteFill
        className="reel-stage element-fire"
        style={{
          backgroundColor: '#030304',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: enter,
        }}
      >
        <div
          className="reel-halo"
          style={{
            opacity: 0.72,
            background:
              'radial-gradient(ellipse 64% 48% at 50% 68%, rgba(76, 217, 100, 0.16) 0%, rgba(224, 16, 16, 0.10) 48%, transparent 74%)',
          }}
        />
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            width: 960,
            transform: `perspective(1500px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`,
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
          }}
        >
          <Card
            element="earth"
            className="edge-light"
            style={
              {
                '--edge-angle': edgeAngle,
                '--edge-light-rgb': '76 217 100',
                padding: '44px 52px',
                borderRadius: 16,
                backgroundColor: '#0f1014',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.16), 0 36px 94px rgba(0,0,0,0.88)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              } as React.CSSProperties
            }
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, letterSpacing: '0.12em', color: '#b4b8c2', textTransform: 'uppercase' }}>
                Uptime SLA · Tabular Numerals
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 108,
                  fontWeight: 800,
                  letterSpacing: '-0.04em',
                  lineHeight: 1,
                  color: '#f3f4f6',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {num}%
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 16 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 22, color: '#4cd964', fontWeight: 600 }}>
                +0.12% QoQ
              </span>
              <div style={{ display: 'flex', gap: 10, opacity: pillsIn }}>
                <Badge element="fire" dot>Fire</Badge>
                <Badge element="water" dot>Water</Badge>
                <Badge element="earth" dot>Earth</Badge>
                <Badge element="air" dot>Air</Badge>
              </div>
            </div>
          </Card>

          <Alert
            element="earth"
            neutral
            title="Guards Passing"
            style={{
              padding: '22px 28px',
              fontSize: 16,
              backgroundColor: '#0f1014',
              border: '1px solid #282b34',
              borderLeft: '2px solid #4cd964',
              borderRadius: 12,
            }}
          >
            501 tokens verified · 90 WCAG AA contrast checks clear.
          </Alert>
        </div>
      </AbsoluteFill>
    );
  }

  // Beat 6C (192-288 | 1.6s): Tactile Hero Button Motion — Sheen, Press & Rebound
  const f = frame - BEAT * 2;
  const enter = progress(f, 0, 14, EASE_ENTER);
  const rx = lerp(14, 5, progress(f, 0, 96, EASE_STANDARD));
  const ry = lerp(-12, 6, progress(f, 0, 96, EASE_STANDARD));
  const sheenX = -125 + progress(f, 24, 42, EASE_STANDARD) * 265;
  const press = f >= 54 && f <= 66 ? 0.96 : 1.0;
  const liftZ = f >= 42 && f < 54 ? 14 : f >= 54 && f <= 66 ? 0 : 6;
  const ring = progress(f, 54, 34, EASE_ENTER);
  const [cx, cy] = movePoint(f / 46, [440, 260], [210, 62]);

  return (
    <AbsoluteFill
      className="reel-stage element-fire"
      style={{
        backgroundColor: '#030304',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: enter,
      }}
    >
      <div
        className="reel-halo"
        style={{
          opacity: 0.92,
          background:
            'radial-gradient(ellipse 58% 44% at 50% 62%, rgba(224, 16, 16, 0.34) 0%, transparent 72%)',
        }}
      />
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          transform: `perspective(1400px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(1.78)`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 20,
        }}
      >
        {ring > 0 && ring < 1 && (
          <div
            style={{
              position: 'absolute',
              width: 320,
              height: 86,
              borderRadius: 10,
              border: '1.5px solid #e01010',
              opacity: (1 - ring) * 0.9,
              transform: `scale(${(1 + ring * 0.38).toFixed(3)})`,
              pointerEvents: 'none',
            }}
          />
        )}
        <Button
          element="fire"
          size="lg"
          sheen={false}
          className="reel-btn-sheen"
          style={
            {
              '--sheen-x': `${sheenX.toFixed(1)}%`,
              width: 320,
              height: 86,
              fontSize: 22,
              fontWeight: 700,
              borderRadius: 8,
              background: 'linear-gradient(180deg, #cf1b1b 0%, #aa0000 100%)',
              border: '1px solid rgba(255,255,255,0.24)',
              transform: `translateY(${(-liftZ * 0.35).toFixed(1)}px) scale(${press})`,
              boxShadow:
                'inset 0 1px 0 rgba(255,255,255,0.34), 0 18px 46px rgba(170,0,0,0.48), 0 0 48px rgba(224,16,16,0.36)',
            } as React.CSSProperties
          }
        >
          Deploy v2.0.1
        </Button>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.14em', color: '#b4b8c2', textTransform: 'uppercase' }}>
          Press · Rebound · Sheen
        </span>

        <svg
          className="reel-cursor"
          viewBox="0 0 28 34"
          style={{
            left: cx,
            top: cy,
            transform: `scale(${f >= 54 && f <= 66 ? 0.56 : 0.66})`,
          }}
        >
          <path
            d="M3 2L3 28L9.6 22.1L14.8 31.8L19.1 29.5L13.9 19.9L23.5 19.2L3 2Z"
            fill="#f3f4f6"
            stroke="#030304"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </AbsoluteFill>
  );
};
