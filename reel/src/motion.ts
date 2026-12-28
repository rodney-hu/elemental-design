import { Easing, interpolate } from 'remotion';

/** Elemental Design canonical easing curves (mirrored from tokens/motion.css). */
export const EASE_ENTER = Easing.bezier(0.16, 1, 0.3, 1);
export const EASE_EXIT = Easing.bezier(0.7, 0, 0.84, 0);
export const EASE_STANDARD = Easing.bezier(0.65, 0, 0.35, 1);

export type RGB = [number, number, number];

export function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function lerpRgb(c1: RGB, c2: RGB, t: number): RGB {
  const u = clamp01(t);
  return [
    Math.round(lerp(c1[0], c2[0], u)),
    Math.round(lerp(c1[1], c2[1], u)),
    Math.round(lerp(c1[2], c2[2], u)),
  ];
}

export function rgbCsv(c: RGB): string {
  return `${c[0]}, ${c[1]}, ${c[2]}`;
}

export function rgbSpace(c: RGB): string {
  return `${c[0]} ${c[1]} ${c[2]}`;
}

export function progress(frame: number, start: number, duration: number, easing = EASE_ENTER): number {
  return interpolate(frame, [start, start + Math.max(duration, 1)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing,
  });
}

export function fadeSlide(
  frame: number,
  start: number,
  duration = 32,
  distance = 26,
): { opacity: number; transform: string } {
  const p = progress(frame, start, duration, EASE_ENTER);
  const y = (1 - p) * distance;
  return {
    opacity: p,
    transform: `translate3d(0, ${y.toFixed(2)}px, 0)`,
  };
}

/** Smooth scene opacity envelope with optional fade in / fade out. */
export function sceneEnvelope(
  frame: number,
  durationInFrames: number,
  fadeInFrames = 18,
  fadeOutFrames = 18,
): number {
  const fin = fadeInFrames > 0 ? progress(frame, 0, fadeInFrames, EASE_ENTER) : 1;
  const fout =
    fadeOutFrames > 0
      ? 1 - progress(frame, durationInFrames - fadeOutFrames, fadeOutFrames, EASE_EXIT)
      : 1;
  return fin * fout;
}

/** Deterministic angle (deg) for orbiting .edge-light comet rims. */
export function orbitAngle(frame: number, fps: number, periodSeconds = 6): string {
  const deg = ((frame / (fps * periodSeconds)) * 360) % 360;
  return `${deg.toFixed(2)}deg`;
}

/** Cubic-bezier interpolation between two points. */
export function movePoint(
  t: number,
  from: [number, number],
  to: [number, number],
): [number, number] {
  const u = EASE_STANDARD(clamp01(t));
  return [from[0] + (to[0] - from[0]) * u, from[1] + (to[1] - from[1]) * u];
}

export type CameraTransform = {
  x?: number;
  y?: number;
  z?: number;
  rx?: number;
  ry?: number;
  rz?: number;
  scale?: number;
};

/** Build a clean GPU-composited 3D camera transform string. */
export function camera3d({
  x = 0,
  y = 0,
  z = 0,
  rx = 0,
  ry = 0,
  rz = 0,
  scale = 1,
}: CameraTransform): string {
  return `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${z.toFixed(2)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
}
