import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { Badge, Button } from '@ds/index.mjs';
import { EASE_ENTER, EASE_STANDARD, lerp, movePoint, orbitAngle, progress } from '../motion';

export const Sizzle2MacroLight: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Cut 2A (0-72 | 1.2s): Macro 3D solid Fire button sheen + press + pulse
  if (frame < 72) {
    const f = frame;
    const zoom = lerp(1.08, 1.0, progress(f, 0, 28, EASE_ENTER));
    const sheenX = -125 + progress(f, 8, 36, EASE_STANDARD) * 265;
    const press = f >= 44 && f <= 56 ? 0.955 : 1.0;
    const ring = progress(f, 44, 28, EASE_ENTER);

    return (
      <AbsoluteFill
        className="reel-stage element-fire"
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
            opacity: 0.92,
            background:
              'radial-gradient(ellipse 56% 42% at 50% 62%, rgba(224, 16, 16, 0.34) 0%, transparent 70%)',
          }}
        />
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            transform: `perspective(1400px) rotateX(${lerp(18, 9, progress(f, 0, 68, EASE_STANDARD)).toFixed(2)}deg) rotateY(${lerp(-14, 8, progress(f, 0, 68, EASE_STANDARD)).toFixed(2)}deg) scale(${(zoom * 2.05).toFixed(4)})`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 22,
          }}
        >
          {ring > 0 && ring < 1 && (
            <div
              style={{
                position: 'absolute',
                width: 310,
                height: 86,
                borderRadius: 10,
                border: '1.5px solid #e01010',
                opacity: (1 - ring) * 0.9,
                transform: `scale(${(1 + ring * 0.34).toFixed(3)})`,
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
                width: 310,
                height: 86,
                fontSize: 22,
                fontWeight: 700,
                borderRadius: 8,
                background: 'linear-gradient(180deg, #cf1b1b 0%, #aa0000 100%)',
                border: '1px solid rgba(255,255,255,0.22)',
                transform: `scale(${press})`,
                boxShadow:
                  'inset 0 1px 0 rgba(255,255,255,0.34), 0 18px 46px rgba(170,0,0,0.45), 0 0 42px rgba(224,16,16,0.32)',
              } as React.CSSProperties
            }
          >
            Activate Core
          </Button>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.14em', color: '#9ca3af', textTransform: 'uppercase' }}>
            Specular Sheen · 240ms
          </span>
        </div>
      </AbsoluteFill>
    );
  }

  // Cut 2B (72-162 | 1.5s | 0:05.2-0:06.7): Centered Magnetic 3D Tilt Hero Card
  if (frame < 162) {
    const f = frame - 72;
    // Smooth pointer glide sweeping across the obsidian card surface
    let px = 0.25;
    let py = 0.28;
    if (f < 32) {
      [px, py] = movePoint(f / 32, [0.16, 0.26], [0.84, 0.36]);
    } else if (f < 62) {
      [px, py] = movePoint((f - 32) / 30, [0.84, 0.36], [0.22, 0.78]);
    } else {
      [px, py] = movePoint((f - 62) / 28, [0.22, 0.78], [0.76, 0.28]);
    }

    const tiltY = (px - 0.5) * 22;
    const tiltX = (0.5 - py) * 18;
    const cometAngle = `${lerp(18, 178, progress(f, 0, 90, EASE_STANDARD)).toFixed(1)}deg`;
    const cardW = 900;
    const cardH = 490;
    const cursorX = px * cardW;
    const cursorY = py * cardH;

    return (
      <AbsoluteFill
        className="reel-stage element-fire"
        style={{
          backgroundColor: '#030304',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Warm bottom-up Fire halo */}
        <div
          className="reel-halo"
          style={{
            opacity: 0.88,
            background:
              'radial-gradient(ellipse 64% 48% at 50% 66%, rgba(224, 16, 16, 0.32) 0%, rgba(170, 0, 0, 0.12) 44%, transparent 74%)',
          }}
        />

        {/* Tilted magnetic obsidian hero card */}
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            width: cardW,
            height: cardH,
            transform: `perspective(1200px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) scale(${lerp(0.94, 1.0, progress(f, 0, 22, EASE_ENTER)).toFixed(4)})`,
          }}
        >
          <div
            className="edge-light"
            style={
              {
                '--edge-angle': cometAngle,
                '--edge-light-rgb': '224 16 16',
                position: 'absolute',
                inset: 0,
                borderRadius: 16,
                background:
                  'radial-gradient(110% 74% at 50% 108%, rgba(224, 16, 16, 0.22) 0%, transparent 62%), #0f1014',
                boxShadow:
                  'inset 0 1px 0 rgba(255,255,255,0.18), 0 42px 110px rgba(0,0,0,0.9), 0 0 60px rgba(224,16,16,0.22)',
                overflow: 'hidden',
                padding: 56,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              } as React.CSSProperties
            }
          >
            {/* Dynamic radial specular glass reflection following the pointer */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                pointerEvents: 'none',
                background: `radial-gradient(520px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(255,255,255,0.17) 0%, rgba(224,16,16,0.11) 36%, transparent 68%)`,
              }}
            />

            <div style={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, letterSpacing: '0.14em', color: '#b4b8c2', textTransform: 'uppercase' }}>
                Magnetic Tilt · Specular
              </span>
              <Badge element="fire" dot style={{ fontSize: 12, padding: '6px 14px', fontFamily: 'var(--font-mono)' }}>
                Fire
              </Badge>
            </div>

            <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <h2
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-hero)',
                  fontSize: 74,
                  fontWeight: 800,
                  letterSpacing: '-0.035em',
                  lineHeight: 1.0,
                  color: '#f3f4f6',
                }}
              >
                Tactile Glass.
              </h2>
              <span style={{ fontSize: 22, color: '#9ca3af' }}>
                Pointer-tracked 3D tilt with moving specular sheen.
              </span>
            </div>

            <div
              style={{
                position: 'relative',
                zIndex: 2,
                paddingTop: 22,
                borderTop: '1px solid rgba(255,255,255,0.08)',
                display: 'flex',
                justifyContent: 'space-between',
                fontFamily: 'var(--font-mono)',
                fontSize: 14,
                color: '#b4b8c2',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              <span>
                rotateX {tiltX >= 0 ? '+' : ''}
                {tiltX.toFixed(1)}° · rotateY {tiltY >= 0 ? '+' : ''}
                {tiltY.toFixed(1)}°
              </span>
              <span>.edge-light · 1px orbit</span>
            </div>
          </div>

          {/* Crisp gliding vector cursor */}
          <svg
            className="reel-cursor"
            viewBox="0 0 28 34"
            style={{
              left: cursorX - 4,
              top: cursorY - 4,
              transform: 'scale(1.05)',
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

  // Cut 2C (162-246 | 1.4s | 0:06.7-0:08.1): Unclipped glowing crimson perimeter light across card gap
  if (frame < 246) {
    const f = frame - 162;
    const [cx, cy] = movePoint(f / 80, [460, 415], [1460, 395]);
    const zoom = lerp(1.05, 1.0, progress(f, 0, 26, EASE_ENTER));

    return (
      <AbsoluteFill
        className="reel-stage element-fire"
        style={{
          backgroundColor: '#030304',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Warm bottom-up Fire ambient backdrop so dark scene has dimension */}
        <div
          className="reel-halo"
          style={{
            opacity: 0.78,
            background:
              'radial-gradient(ellipse 68% 46% at 50% 74%, rgba(224, 16, 16, 0.24) 0%, rgba(170, 0, 0, 0.08) 46%, transparent 74%)',
          }}
        />

        <div
          style={{
            position: 'relative',
            zIndex: 10,
            display: 'flex',
            gap: 28,
            transform: `scale(${zoom.toFixed(4)})`,
          }}
        >
          {[0, 1].map((i) => {
            const cardLeft = i === 0 ? 186 : 974;
            const localX = (cx - cardLeft).toFixed(1);
            const localY = (cy - 315).toFixed(1);
            return (
              <div
                key={i}
                className="reel-perimeter-wrap"
                style={
                  {
                    '--pointer-x': `${localX}px`,
                    '--pointer-y': `${localY}px`,
                    width: 760,
                    height: 450,
                  } as React.CSSProperties
                }
              >
                {/* Unclipped blurred outer Fire rim aura */}
                <div className="reel-perimeter-aura" />
                {/* Unclipped 2px crimson-to-white perimeter highlight */}
                <div className="reel-perimeter-ring" />

                {/* Pure calm obsidian card interior (zero wash) */}
                <div
                  style={{
                    position: 'relative',
                    zIndex: 3,
                    width: '100%',
                    height: '100%',
                    borderRadius: 16,
                    backgroundColor: '#0f1014',
                    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.12), 0 32px 90px rgba(0,0,0,0.86)',
                    padding: 48,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, letterSpacing: '0.12em', color: '#b4b8c2', textTransform: 'uppercase' }}>
                      {i === 0 ? 'Outer 1.5px Rim' : 'Calm Interior'}
                    </span>
                    <Badge element="fire" dot style={{ fontSize: 12, padding: '5px 12px', fontFamily: 'var(--font-mono)' }}>
                      {i === 0 ? 'Rim Lit' : 'Obsidian'}
                    </Badge>
                  </div>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: 48, fontWeight: 800, letterSpacing: '-0.03em', color: '#f3f4f6' }}>
                    {i === 0 ? 'Perimeter Light' : 'Zero Wash'}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: '#9ca3af' }}>
                    --spotlight-size: 420px · Pure #0f1014 fill
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Glowing traveling pointer light orb crossing the gap */}
        <div
          style={{
            position: 'absolute',
            left: cx - 22,
            top: cy - 22,
            width: 44,
            height: 44,
            borderRadius: 9999,
            background:
              'radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(224,16,16,0.75) 30%, rgba(224,16,16,0.0) 72%)',
            filter: 'blur(1px)',
            zIndex: 30,
            pointerEvents: 'none',
          }}
        />
      </AbsoluteFill>
    );
  }

  // Cut 2D (246-360 | 1.9s | 0:08.1-0:10.0): Rapid 3-beat energy flash (Active -> Complete -> Static Error)
  const f = frame - 246;
  const isError = f >= 72;
  const isComplete = f >= 42 && f < 72;
  const sweepPos = 145 - progress(f, 0, 38, EASE_STANDARD) * 200;
  const edgeAngle = orbitAngle(frame, fps, 2.2);

  return (
    <AbsoluteFill
      className="reel-stage element-fire"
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
          opacity: isError ? 0 : isComplete ? 0.85 : 0.96,
          background: `radial-gradient(ellipse 58% 46% at 50% 66%, rgba(${isComplete ? '76,217,100' : '224,16,16'}, 0.34) 0%, transparent 70%)`,
        }}
      />

      <div
        className={isError ? '' : 'edge-light'}
        style={
          {
            '--edge-angle': edgeAngle,
            '--edge-light-rgb': isComplete ? '76 217 100' : '224 16 16',
            position: 'relative',
            width: 1120,
            height: 440,
            borderRadius: 14,
            backgroundColor: '#0f1014',
            border: isError ? '1px solid #282b34' : undefined,
            borderLeft: isError ? '2px solid #e01010' : undefined,
            boxShadow: isError
              ? '0 24px 64px rgba(0, 0, 0, 0.82)'
              : isComplete
                ? 'inset 0 1px 0 rgba(255,255,255,0.14), inset 0 0 38px rgba(76,217,100,0.26), 0 0 54px rgba(76,217,100,0.24)'
                : 'inset 0 1px 0 rgba(255,255,255,0.16), inset 0 0 48px rgba(224,16,16,0.34), 0 0 60px rgba(224,16,16,0.28)',
            overflow: 'hidden',
            padding: 64,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          } as React.CSSProperties
        }
      >
        {!isError && !isComplete && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              background:
                'linear-gradient(115deg, transparent 22%, rgba(224,16,16,0.32) 46%, rgba(255,255,255,0.18) 51%, transparent 74%)',
              backgroundSize: '240% 240%',
              backgroundPosition: `${sweepPos.toFixed(1)}% 50%`,
            }}
          />
        )}

        <div style={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Badge
            element={isComplete ? 'earth' : 'fire'}
            dot
            style={{ fontSize: 13, padding: '6px 14px', fontFamily: 'var(--font-mono)', letterSpacing: '0.1em' }}
          >
            {isError ? 'ERROR · STATIC' : isComplete ? 'COMPLETE · 1100MS' : 'ACTIVE · 2800MS'}
          </Badge>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: '#969696' }}>
            data-energy-state=&quot;{isError ? 'error' : isComplete ? 'complete' : 'active'}&quot;
          </span>
        </div>

        <h2
          style={{
            position: 'relative',
            zIndex: 2,
            margin: 0,
            fontFamily: 'var(--font-hero)',
            fontSize: 88,
            fontWeight: 800,
            letterSpacing: '-0.035em',
            color: '#f3f4f6',
          }}
        >
          {isError ? 'Dead Stop.' : isComplete ? 'Verified.' : 'Energy Sweep.'}
        </h2>

        <span style={{ position: 'relative', zIndex: 2, fontFamily: 'var(--font-mono)', fontSize: 15, color: '#9ca3af' }}>
          {isError
            ? 'Zero glow · Zero bounce · 2px crimson edge'
            : isComplete
              ? 'Emerald settle · Zero particle bursts'
              : 'Diagonal luminance sweep · 2800ms'}
        </span>
      </div>
    </AbsoluteFill>
  );
};
