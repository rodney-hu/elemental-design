import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { Badge } from '@ds/index.mjs';
import { EASE_ENTER, EASE_STANDARD, camera3d, lerp, orbitAngle, progress } from '../motion';

const ROWS = 3;
const COLS = 4;

export const Sizzle1Ignition: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Continuous 3D camera leveling + fast-slow punch-in onto center vessel (125-240)
  const levelP = progress(frame, 0, 145, EASE_ENTER);
  const punchP = progress(frame, 128, 108, EASE_ENTER);
  const rx = lerp(24, 5, levelP) * (1 - punchP);
  const ry = lerp(-16, 0, levelP);
  const scale = lerp(0.92, 1.0, levelP) + lerp(0, 0.24, punchP);
  const tz = lerp(-90, 0, levelP) + lerp(0, 60, punchP);

  // Diagonal rising Fire wave sweeps bottom-left -> top-right
  const titleIn = progress(frame, 134, 34, EASE_ENTER);
  const pillIn = progress(frame, 118, 28, EASE_ENTER);
  const edgeAngle = orbitAngle(frame, fps, 3.6);
  const globalHalo = progress(frame, 54, 110, EASE_STANDARD);

  return (
    <AbsoluteFill
      className="reel-stage element-fire"
      style={{ backgroundColor: '#030304' }}
    >
      {/* Seam-free bottom-up Fire thermal bloom rising behind the grid */}
      <div
        className="reel-halo"
        style={{
          opacity: globalHalo * 0.92,
          background:
            'radial-gradient(ellipse 68% 48% at 50% 80%, rgba(224, 16, 16, 0.36) 0%, rgba(170, 0, 0, 0.16) 42%, transparent 74%)',
        }}
      />

      <div className="reel-3d-viewport">
        <div
          className="reel-3d-world"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: camera3d({ z: tz, rx, ry, scale }),
          }}
        >
          {/* 4x3 Sequential Ignition Obsidian Tile Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 320px)',
              gridTemplateRows: 'repeat(3, 180px)',
              gap: 24,
              position: 'relative',
            }}
          >
            {Array.from({ length: ROWS * COLS }).map((_, idx) => {
              const r = Math.floor(idx / COLS);
              const c = idx % COLS;
              const isCenter = r === 1 && (c === 1 || c === 2);
              const diag = (ROWS - 1 - r) + c; // bottom-left lights first
              const delay = diag * 11 + 6;
              const edgeOn = progress(frame, delay, 18, EASE_ENTER);
              const glowOn = progress(frame, delay + 10, 28, EASE_ENTER);
              const dimOthers = isCenter ? 0 : progress(frame, 128, 42, EASE_STANDARD) * 0.62;

              return (
                <div
                  key={idx}
                  className={isCenter && c === 1 ? 'edge-light' : ''}
                  style={
                    {
                      '--edge-angle': edgeAngle,
                      '--edge-light-rgb': '224 16 16',
                      position: 'relative',
                      borderRadius: 12,
                      background: `radial-gradient(120% 80% at 50% 108%, rgba(224, 16, 16, ${(0.34 * glowOn * (1 - dimOthers)).toFixed(3)}) 0%, transparent 66%), #0f1014`,
                      border: `1px solid rgba(255, 255, 255, ${(0.04 + 0.1 * edgeOn * (1 - dimOthers)).toFixed(3)})`,
                      borderTopColor: `rgba(255, 255, 255, ${(0.06 + 0.34 * edgeOn * (1 - dimOthers)).toFixed(3)})`,
                      boxShadow: `inset 0 1px 0 rgba(255, 255, 255, ${(0.05 + 0.24 * edgeOn).toFixed(3)}), 0 18px 46px rgba(0, 0, 0, 0.78), 0 0 ${Math.round(32 * glowOn)}px rgba(224, 16, 16, ${(0.18 * glowOn * (1 - dimOthers)).toFixed(3)})`,
                      opacity: Math.max(0.18, 0.25 + 0.75 * edgeOn - dimOthers * 0.7),
                      transform: `translate3d(0, ${(1 - edgeOn) * 14}px, 0)`,
                      overflow: 'hidden',
                    } as React.CSSProperties
                  }
                >
                  {/* Sharp 1px top specular ignition flash bar */}
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: 1.5,
                      background: `linear-gradient(90deg, transparent 0%, rgba(255,255,255,${(0.75 * edgeOn).toFixed(3)}) 50%, transparent 100%)`,
                      transform: `translateX(${lerp(-100, 100, edgeOn).toFixed(1)}%)`,
                    }}
                  />
                  {/* Subtle inner mono coordinate */}
                  <span
                    style={{
                      position: 'absolute',
                      left: 18,
                      top: 16,
                      fontFamily: 'var(--font-mono)',
                      fontSize: 11,
                      letterSpacing: '0.1em',
                      color: '#5c5b62',
                      opacity: edgeOn * (1 - dimOthers),
                    }}
                  >
                    0{r + 1}.0{c + 1}
                  </span>
                </div>
              );
            })}

            {/* Center ignited brand vessel locked over middle two tiles */}
            <div
              className="edge-light"
              style={
                {
                  '--edge-angle': edgeAngle,
                  '--edge-light-rgb': '224 16 16',
                  position: 'absolute',
                  left: 344,
                  top: 204,
                  width: 664,
                  height: 180,
                  borderRadius: 14,
                  background:
                    'radial-gradient(110% 80% at 50% 110%, rgba(224, 16, 16, 0.28) 0%, transparent 62%), rgba(12, 13, 17, 0.96)',
                  boxShadow:
                    'inset 0 1px 0 rgba(255,255,255,0.22), 0 32px 92px rgba(0,0,0,0.92), 0 0 60px rgba(224, 16, 16, 0.26)',
                  opacity: pillIn,
                  transform: `scale(${lerp(0.92, 1.0, pillIn).toFixed(4)})`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 12,
                } as React.CSSProperties
              }
            >
              <Badge
                element="fire"
                dot
                style={{
                  padding: '5px 14px',
                  fontSize: 11,
                  fontFamily: 'var(--font-mono)',
                  letterSpacing: '0.12em',
                  opacity: pillIn,
                }}
              >
                V2.0.1 · IGNITION
              </Badge>
              <span
                style={{
                  fontFamily: 'var(--font-hero)',
                  fontSize: 78,
                  fontWeight: 800,
                  letterSpacing: '-0.04em',
                  lineHeight: 1,
                  color: '#f3f4f6',
                  opacity: titleIn,
                  transform: `translate3d(0, ${(1 - titleIn) * 14}px, 0)`,
                }}
              >
                ELEMENTAL
              </span>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
