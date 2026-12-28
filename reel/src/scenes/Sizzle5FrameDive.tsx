import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { Badge, Button, Card } from '@ds/index.mjs';
import { EASE_ENTER, EASE_EXIT, EASE_STANDARD, camera3d, lerp, orbitAngle, progress } from '../motion';

const ThemeWall: React.FC<{ mode: 'dark' | 'light'; camTransform: string }> = ({
  mode,
  camTransform,
}) => {
  const isLight = mode === 'light';
  const bg = isLight ? '#f6f5f2' : '#030304';
  const cardBg = isLight ? '#ffffff' : '#0f1014';
  const raisedBg = isLight ? '#efede9' : '#181a20';
  const border = isLight ? '#d6d3ce' : '#282b34';
  const textPrimary = isLight ? '#141416' : '#f3f4f6';
  const textSecondary = isLight ? '#4b4a50' : '#9ca3af';
  const shadow = isLight
    ? 'inset 0 1px 0 rgba(255,255,255,0.92), 0 18px 44px rgba(20,20,24,0.10)'
    : 'inset 0 1px 0 rgba(255,255,255,0.12), 0 28px 68px rgba(0,0,0,0.82)';
  const halo = isLight
    ? 'radial-gradient(ellipse 64% 48% at 50% 88%, rgba(224,16,16,0.08) 0%, transparent 70%)'
    : 'radial-gradient(ellipse 64% 48% at 50% 88%, rgba(224,16,16,0.24) 0%, transparent 70%)';

  return (
    <div
      className={isLight ? 'light element-fire' : 'element-fire'}
      style={{ position: 'absolute', inset: 0, backgroundColor: bg, color: textPrimary, overflow: 'hidden' }}
    >
      <div className="reel-halo" style={{ background: halo }} />

      {/* Top corner theme labels anchored on their matching halves */}
      <div
        style={{
          position: 'absolute',
          top: 56,
          left: 96,
          right: 96,
          zIndex: 10,
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '10px 18px',
            borderRadius: 9999,
            backgroundColor: '#14161c',
            border: '1px solid #3a3e4a',
            fontFamily: 'var(--font-mono)',
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: '0.09em',
            color: '#f3f4f6',
            visibility: isLight ? 'hidden' : 'visible',
          }}
        >
          <span style={{ width: 7, height: 7, borderRadius: 9999, backgroundColor: '#e01010' }} />
          DARK OBSIDIAN · #030304
        </div>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '10px 18px',
            borderRadius: 9999,
            backgroundColor: '#ffffff',
            border: '1px solid #d6d3ce',
            fontFamily: 'var(--font-mono)',
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: '0.09em',
            color: '#141416',
            visibility: isLight ? 'visible' : 'hidden',
          }}
        >
          <span style={{ width: 7, height: 7, borderRadius: 9999, backgroundColor: '#aa0000' }} />
          WARM ALABASTER · #F6F5F2
        </div>
      </div>

      {/* 3D 2-column stage with generous 72px center gutter */}
      <div className="reel-3d-viewport">
        <div
          className="reel-3d-world"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: camTransform,
          }}
        >
          <div
            style={{
              width: 1480,
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              columnGap: 72,
              alignItems: 'stretch',
            }}
          >
            <Card
              style={{
                padding: 46,
                backgroundColor: cardBg,
                border: `1px solid ${border}`,
                borderRadius: 14,
                boxShadow: shadow,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 28,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, letterSpacing: '0.1em', color: isLight ? '#5c5b62' : '#b4b8c2', textTransform: 'uppercase' }}>
                  StatCard · Tabular
                </span>
                <Badge element="earth" dot style={{ backgroundColor: raisedBg, border: `1px solid ${border}`, color: textPrimary, fontSize: 12, padding: '5px 12px' }}>
                  WCAG AA
                </Badge>
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 96, fontWeight: 800, letterSpacing: '-0.035em', lineHeight: 1, color: textPrimary, fontVariantNumeric: 'tabular-nums' }}>
                99.94%
              </div>
              <span style={{ fontSize: 18, color: textSecondary }}>
                Same components across dark obsidian and daylight alabaster.
              </span>
            </Card>

            <Card
              style={{
                padding: 46,
                backgroundColor: cardBg,
                border: `1px solid ${border}`,
                borderRadius: 14,
                boxShadow: shadow,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 28,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 800, letterSpacing: '-0.03em', color: textPrimary }}>
                  Token Sync
                </span>
                <Badge element="fire" dot style={{ backgroundColor: raisedBg, border: `1px solid ${border}`, color: textPrimary, fontSize: 12, padding: '5px 12px' }}>
                  v2.0.1
                </Badge>
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {(['fire', 'water', 'earth', 'air'] as const).map((el) => (
                  <Badge key={el} element={el} dot style={{ backgroundColor: raisedBg, border: `1px solid ${border}`, color: textPrimary, fontSize: 12, padding: '6px 14px' }}>
                    {el[0].toUpperCase() + el.slice(1)}
                  </Badge>
                ))}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: isLight ? '#5c5b62' : '#b4b8c2' }}>
                  501 tokens · Zero drift
                </span>
                <Button element="fire" size="md" sheen={false} style={{ padding: '12px 24px', backgroundColor: '#aa0000', color: '#ffffff' }}>
                  Deploy
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Bottom ladder labels with crisp dark-side contrast (#b4b8c2) */}
      <div
        style={{
          position: 'absolute',
          left: 96,
          right: 96,
          bottom: 50,
          zIndex: 10,
          display: 'flex',
          justifyContent: 'space-between',
          fontFamily: 'var(--font-mono)',
          fontSize: 13,
          fontWeight: 500,
          letterSpacing: '0.09em',
          textTransform: 'uppercase',
        }}
      >
        <span style={{ color: '#b4b8c2', visibility: isLight ? 'hidden' : 'visible' }}>
          Dark Ladder · #030304 → #2A2E38
        </span>
        <span style={{ color: '#5c5b62', visibility: isLight ? 'visible' : 'hidden' }}>
          Light Ladder · #F6F5F2 → #FFFFFF
        </span>
      </div>
    </div>
  );
};

export const Sizzle5FrameDive: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const edgeAngle = orbitAngle(frame, fps, 2.8);

  // Phase A (0 - 92): Camera dives straight through a glowing Fire-rimmed obsidian frame into Alabaster!
  if (frame < 92) {
    const diveP = progress(frame, 8, 84, EASE_EXIT);
    const portalScale = lerp(0.92, 5.4, diveP);
    const portalRx = lerp(10, 0, diveP);

    return (
      <AbsoluteFill className="reel-stage element-fire" style={{ backgroundColor: '#030304' }}>
        <div
          className="reel-halo"
          style={{
            opacity: 0.9,
            background:
              'radial-gradient(ellipse 62% 48% at 50% 56%, rgba(224, 16, 16, 0.34) 0%, transparent 72%)',
          }}
        />
        <div className="reel-3d-viewport">
          <div
            className="reel-3d-world"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: camera3d({ rx: portalRx, scale: portalScale }),
            }}
          >
            {/* Glowing obsidian outer frame */}
            <div
              className="edge-light"
              style={
                {
                  '--edge-angle': edgeAngle,
                  '--edge-light-rgb': '224 16 16',
                  width: 900,
                  height: 520,
                  borderRadius: 20,
                  backgroundColor: '#0f1014',
                  padding: 28,
                  boxShadow:
                    'inset 0 1px 0 rgba(255,255,255,0.18), 0 0 80px rgba(224,16,16,0.34), 0 40px 100px rgba(0,0,0,0.9)',
                } as React.CSSProperties
              }
            >
              {/* Bright Warm Alabaster portal aperture inside the dark frame */}
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: 12,
                  backgroundColor: '#f6f5f2',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: 'inset 0 0 48px rgba(224, 16, 16, 0.14)',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 18,
                    fontWeight: 600,
                    letterSpacing: '0.14em',
                    color: '#141416',
                    opacity: 1 - progress(frame, 48, 30, EASE_ENTER),
                  }}
                >
                  WARM ALABASTER · #F6F5F2
                </span>
              </div>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // Phase B (92-248): Pure Warm Alabaster glide; Phase C (248-336): Crisp 50/50 razor wipe
  const f = frame - 92;
  const glideP = progress(f, 0, 156, EASE_STANDARD);
  const ry = lerp(-10, 2, glideP);
  const rx = lerp(8, 2, glideP);
  const tz = lerp(-120, 0, progress(f, 0, 42, EASE_ENTER));
  const camTransform = camera3d({ z: tz, rx, ry });

  const splitPct = frame < 248 ? 0 : progress(frame, 248, 52, EASE_STANDARD) * 50;

  return (
    <AbsoluteFill className="reel-stage" style={{ backgroundColor: '#f6f5f2' }}>
      {/* Base Dark Obsidian layer (isolated z-1) */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1, isolation: 'isolate' }}>
        <ThemeWall mode="dark" camTransform={camTransform} />
      </div>

      {/* Clipped Warm Alabaster layer (isolated z-20) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 20,
          isolation: 'isolate',
          clipPath: `inset(0 0 0 ${splitPct.toFixed(2)}%)`,
        }}
      >
        <ThemeWall mode="light" camTransform={camTransform} />
      </div>

      {/* Razor crimson divider strictly above both layers */}
      {splitPct > 0.5 && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: `${splitPct.toFixed(2)}%`,
            width: 2,
            marginLeft: -1,
            zIndex: 40,
            backgroundColor: '#e01010',
            boxShadow: '0 0 20px rgba(224,16,16,0.85), 0 0 6px #ffffff',
            pointerEvents: 'none',
          }}
        />
      )}
    </AbsoluteFill>
  );
};
