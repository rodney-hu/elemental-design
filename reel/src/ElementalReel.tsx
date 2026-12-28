import React from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { EASE_STANDARD, progress } from './motion';
import { Sizzle1Ignition } from './scenes/Sizzle1Ignition';
import { Sizzle2MacroLight } from './scenes/Sizzle2MacroLight';
import { Sizzle3ExplodedRamp } from './scenes/Sizzle3ExplodedRamp';
import { Sizzle4ElementFlash } from './scenes/Sizzle4ElementFlash';
import { Sizzle5FrameDive } from './scenes/Sizzle5FrameDive';
import { Sizzle6Cinematic } from './scenes/Sizzle6Cinematic';
import { Sizzle7StillnessOutro } from './scenes/Sizzle7StillnessOutro';

export const TOTAL_FRAMES = 2100; // 35.0s @ 60fps (120 BPM grid)

export const ElementalReel: React.FC = () => {
  const frame = useCurrentFrame();

  // Suppress or clip dark vignette strictly off Warm Alabaster during Beat 5 (frames 1268 - 1512)
  let vigOpacity = 1;
  let vigClipRight = 0;
  if (frame >= 1268 && frame < 1424) {
    vigOpacity = 0; // Pure full-screen Warm Alabaster post-dive
  } else if (frame >= 1424 && frame < 1512) {
    const splitPct = progress(frame, 1424, 52, EASE_STANDARD) * 50;
    vigClipRight = Math.max(0, 100 - splitPct);
  }

  return (
    <AbsoluteFill className="reel-root reel-no-anim">
      {/* Master 120 BPM dark-luxury audio bed (35.0s) */}
      <Audio
        src={staticFile('audio/ambient-bed.wav')}
        volume={(f) => {
          const fin = interpolate(f, [0, 36], [0, 0.78], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const fout = interpolate(f, [2000, 2098], [1, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          return fin * fout;
        }}
      />

      {/* Beat 1: Sequential Diagonal Ignition (0:00.0 - 0:04.0 | 0-240) */}
      <Sequence from={0} durationInFrames={240} name="S1 - Ignition">
        <Sizzle1Ignition />
      </Sequence>
      <Sequence from={4} durationInFrames={120} name="SFX - Opening Swell">
        <Audio src={staticFile('audio/sfx-swell.wav')} volume={0.62} />
      </Sequence>
      {[14, 30, 46, 62, 78].map((f, i) => (
        <Sequence key={f} from={f} durationInFrames={12} name={`SFX - Ignition Tick ${i + 1}`}>
          <Audio src={staticFile('audio/sfx-click.wav')} volume={0.22 + i * 0.04} />
        </Sequence>
      ))}
      <Sequence from={124} durationInFrames={22} name="SFX - Brand Lock Hit">
        <Audio src={staticFile('audio/sfx-hit.wav')} volume={0.56} />
      </Sequence>

      {/* Beat 2: Macro Sheen, Magnetic Tilt, Lit Perimeter & Error Stop (0:04.0 - 0:10.0 | 240-600) */}
      <Sequence from={240} durationInFrames={360} name="S2 - Macro Light">
        <Sizzle2MacroLight />
      </Sequence>
      <Sequence from={240} durationInFrames={22} name="SFX - Cut 2A Hit">
        <Audio src={staticFile('audio/sfx-hit.wav')} volume={0.54} />
      </Sequence>
      <Sequence from={248} durationInFrames={80} name="SFX - CTA Sheen">
        <Audio src={staticFile('audio/sfx-sweep.wav')} volume={0.44} />
      </Sequence>
      <Sequence from={284} durationInFrames={14} name="SFX - CTA Press">
        <Audio src={staticFile('audio/sfx-click.wav')} volume={0.52} />
      </Sequence>
      <Sequence from={312} durationInFrames={22} name="SFX - Magnetic Tilt Hit">
        <Audio src={staticFile('audio/sfx-hit.wav')} volume={0.46} />
      </Sequence>
      <Sequence from={332} durationInFrames={76} name="SFX - Tilt Glass Sweep">
        <Audio src={staticFile('audio/sfx-sweep.wav')} volume={0.36} />
      </Sequence>
      <Sequence from={402} durationInFrames={46} name="SFX - Perimeter Light Whoosh">
        <Audio src={staticFile('audio/sfx-whoosh.wav')} volume={0.48} />
      </Sequence>
      <Sequence from={486} durationInFrames={76} name="SFX - Active Sweep">
        <Audio src={staticFile('audio/sfx-sweep.wav')} volume={0.54} />
      </Sequence>
      <Sequence from={528} durationInFrames={70} name="SFX - Complete Chime">
        <Audio src={staticFile('audio/sfx-complete.wav')} volume={0.52} />
      </Sequence>
      <Sequence from={558} durationInFrames={20} name="SFX - Error Dead Stop">
        <Audio src={staticFile('audio/sfx-error.wav')} volume={0.68} />
      </Sequence>

      {/* Beat 3: Center-Stage 4-Layer Spread -> Slow Merge -> Snap (0:10.0 - 0:16.8 | 600-1008) */}
      <Sequence from={600} durationInFrames={408} name="S3 - Exploded Ramp">
        <Sizzle3ExplodedRamp />
      </Sequence>
      <Sequence from={600} durationInFrames={22} name="SFX - Wide Burst Snap">
        <Audio src={staticFile('audio/sfx-snap.wav')} volume={0.62} />
      </Sequence>
      <Sequence from={600} durationInFrames={24} name="SFX - Wide Burst Sub Hit">
        <Audio src={staticFile('audio/sfx-hit.wav')} volume={0.58} />
      </Sequence>
      <Sequence from={670} durationInFrames={80} name="SFX - Slow Merge Sweep">
        <Audio src={staticFile('audio/sfx-sweep.wav')} volume={0.42} />
      </Sequence>
      <Sequence from={942} durationInFrames={34} name="SFX - Hard Snap Slam">
        <Audio src={staticFile('audio/sfx-slam.wav')} volume={0.74} />
      </Sequence>

      {/* Beat 4: Rapid 4-Element Macro Cuts (0:16.8 - 0:19.6 | 1008-1176, 0.70s each) */}
      <Sequence from={1008} durationInFrames={168} name="S4 - Element Flash">
        <Sizzle4ElementFlash />
      </Sequence>
      {[1008, 1050, 1092, 1134].map((f, i) => (
        <Sequence key={f} from={f} durationInFrames={22} name={`SFX - Element Hit ${i + 1}`}>
          <Audio src={staticFile('audio/sfx-hit.wav')} volume={0.58} />
        </Sequence>
      ))}

      {/* Beat 5: Frame Dive Obsidian -> Warm Alabaster (0:19.6 - 0:25.2 | 1176-1512) */}
      <Sequence from={1176} durationInFrames={336} name="S5 - Frame Dive">
        <Sizzle5FrameDive />
      </Sequence>
      <Sequence from={1210} durationInFrames={48} name="SFX - Frame Dive Whoosh">
        <Audio src={staticFile('audio/sfx-whoosh.wav')} volume={0.62} />
      </Sequence>
      <Sequence from={1260} durationInFrames={80} name="SFX - Alabaster Bloom">
        <Audio src={staticFile('audio/sfx-wipe.wav')} volume={0.52} />
      </Sequence>
      <Sequence from={1424} durationInFrames={76} name="SFX - Split Wipe">
        <Audio src={staticFile('audio/sfx-wipe.wav')} volume={0.48} />
      </Sequence>

      {/* Beat 6: Cinematic Macro Component Beats (0:25.2 - 0:30.0 | 1512-1800, 3 x 1.60s) */}
      <Sequence from={1512} durationInFrames={288} name="S6 - Cinematic Components">
        <Sizzle6Cinematic />
      </Sequence>
      <Sequence from={1550} durationInFrames={16} name="SFX - Toggle Click">
        <Audio src={staticFile('audio/sfx-click.wav')} volume={0.46} />
      </Sequence>
      <Sequence from={1616} durationInFrames={42} name="SFX - Metrics Soft Glide">
        <Audio src={staticFile('audio/sfx-whoosh.wav')} volume={0.34} />
      </Sequence>
      <Sequence from={1726} durationInFrames={76} name="SFX - Button Hero Sheen">
        <Audio src={staticFile('audio/sfx-sweep.wav')} volume={0.44} />
      </Sequence>
      <Sequence from={1758} durationInFrames={18} name="SFX - Button Hero Press">
        <Audio src={staticFile('audio/sfx-click.wav')} volume={0.52} />
      </Sequence>

      {/* Beat 7: Stillness & Final Mark (0:30.0 - 0:35.0 | 1800-2100) */}
      <Sequence from={1800} durationInFrames={300} name="S7 - Stillness Outro">
        <Sizzle7StillnessOutro durationInFrames={300} />
      </Sequence>
      <Sequence from={1802} durationInFrames={195} name="SFX - Final Resolve">
        <Audio src={staticFile('audio/sfx-resolve.wav')} volume={0.62} />
      </Sequence>

      {/* Vignette clipped / hidden strictly away from Warm Alabaster */}
      <div
        className="reel-subtle-vignette"
        style={{
          opacity: vigOpacity,
          clipPath: vigClipRight > 0 ? `inset(0 ${vigClipRight.toFixed(2)}% 0 0)` : undefined,
        }}
      />
      <div className="reel-grain" />
    </AbsoluteFill>
  );
};
