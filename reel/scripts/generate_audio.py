#!/usr/bin/env python3
"""Generate 120 BPM dark-luxury audio bed and sharp rhythmic SFX for the 32s Elemental Design sizzle reel.
Inputs: none (deterministic seeded numpy synthesis + ffmpeg mastering).
Outputs: 12 mastered 48kHz stereo WAV files in reel/public/audio/.
"""

import subprocess
import wave
from pathlib import Path
import numpy as np

SR = 48000
OUT_DIR = Path(__file__).resolve().parent.parent / "public" / "audio"
RAW_DIR = OUT_DIR / "_raw"


def ensure_dirs() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    RAW_DIR.mkdir(parents=True, exist_ok=True)


def write_wav(path: Path, stereo: np.ndarray) -> None:
    clipped = np.clip(stereo, -0.98, 0.98)
    pcm = (clipped * 32767.0).astype("<i2")
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())


def fft_lowpass(x: np.ndarray, cutoff_hz: float, order: float = 2.0) -> np.ndarray:
    n = x.shape[0]
    freqs = np.fft.rfftfreq(n, d=1.0 / SR)
    gain = 1.0 / np.sqrt(1.0 + (freqs / max(cutoff_hz, 1.0)) ** (2.0 * order))
    spec = np.fft.rfft(x, axis=0)
    return np.fft.irfft(spec * gain[:, None], n=n, axis=0)


def fft_bandpass(x: np.ndarray, low_hz: float, high_hz: float, order: float = 2.0) -> np.ndarray:
    n = x.shape[0]
    freqs = np.fft.rfftfreq(n, d=1.0 / SR)
    lp = 1.0 / np.sqrt(1.0 + (freqs / max(high_hz, 1.0)) ** (2.0 * order))
    hp = 1.0 / np.sqrt(1.0 + (max(low_hz, 1.0) / np.maximum(freqs, 1e-6)) ** (2.0 * order))
    hp[0] = 0.0
    spec = np.fft.rfft(x, axis=0)
    return np.fft.irfft(spec * (lp * hp)[:, None], n=n, axis=0)


def smooth_step(t: np.ndarray, t0: float, t1: float) -> np.ndarray:
    u = np.clip((t - t0) / max(t1 - t0, 1e-6), 0.0, 1.0)
    return u * u * (3.0 - 2.0 * u)


def normalize_peak(x: np.ndarray, target_db: float = -3.0) -> np.ndarray:
    peak = float(np.max(np.abs(x))) + 1e-9
    target = 10.0 ** (target_db / 20.0)
    return x * (target / peak)


def ffmpeg_master(src: Path, dst: Path, af: str) -> None:
    cmd = [
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
        "-i", str(src),
        "-af", af,
        "-ar", str(SR),
        "-ac", "2",
        "-c:a", "pcm_s16le",
        str(dst),
    ]
    subprocess.run(cmd, check=True)


def make_ambient_bed(rng: np.random.Generator) -> None:
    dur = 36.0
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float64) / SR

    # Foundation drone (F1 = 43.65 Hz, C2 = 65.41 Hz)
    f1, c2 = 43.6535, 65.4064
    sub_l = 0.42 * np.sin(2 * np.pi * f1 * t) + 0.16 * np.sin(2 * np.pi * c2 * t + 0.14)
    sub_r = 0.42 * np.sin(2 * np.pi * f1 * t + 0.05) + 0.16 * np.sin(2 * np.pi * c2 * t - 0.1)
    sub_env = (0.45 + 0.55 * smooth_step(t, 0.0, 3.8)) * (1.0 - 0.72 * smooth_step(t, 29.95, 30.15))
    sub = fft_lowpass(np.stack([sub_l, sub_r], axis=1) * sub_env[:, None], 160.0, order=2.5)

    # Dark minor-9th pad (Fm9) shifting to warm sunlit Fmaj9 during Alabaster frame dive (21.1s - 25.2s)
    dark_freqs = [87.31, 103.83, 130.81, 155.56, 196.00]
    warm_freqs = [87.31, 110.00, 130.81, 164.81, 196.00]
    lift = smooth_step(t, 20.9, 22.1) * (1.0 - smooth_step(t, 25.0, 25.6))

    pad_l = np.zeros(n, dtype=np.float64)
    pad_r = np.zeros(n, dtype=np.float64)
    for i, (fd, fw) in enumerate(zip(dark_freqs, warm_freqs)):
        detune = (i - 2) * 0.19
        phase_l = rng.uniform(0, 2 * np.pi)
        phase_r = phase_l + 0.48 + 0.12 * i
        breath = 0.62 + 0.38 * np.sin(2 * np.pi * (0.08 + 0.015 * i) * t + phase_l)
        amp = (0.14 if i < 3 else 0.085) * breath
        d_l = np.sin(2 * np.pi * (fd - detune) * t + phase_l) + 0.24 * np.sin(2 * np.pi * 2 * (fd - detune) * t)
        d_r = np.sin(2 * np.pi * (fd + detune) * t + phase_r) + 0.24 * np.sin(2 * np.pi * 2 * (fd + detune) * t)
        w_l = np.sin(2 * np.pi * (fw - detune) * t + phase_l) + 0.26 * np.sin(2 * np.pi * 2 * (fw - detune) * t)
        w_r = np.sin(2 * np.pi * (fw + detune) * t + phase_r) + 0.26 * np.sin(2 * np.pi * 2 * (fw + detune) * t)
        pad_l += amp * ((1.0 - lift) * d_l + lift * w_l)
        pad_r += amp * ((1.0 - lift) * d_r + lift * w_r)
    pad = fft_lowpass(np.stack([pad_l, pad_r], axis=1), 900.0, order=2.0)

    # 120 BPM (0.50s) tight muted dark electronic kick + off-beat hat
    beat_p = 0.50
    phase_kick = (t - 4.0) % beat_p
    phase_hat = (t - 4.25) % beat_p
    phase_half = (t - 25.2) % 1.00

    # Active rhythm sections: 4.0-9.1s, 10.0-10.8s, 15.7-19.6s, 21.1-25.2s + half-time 25.2-30.0s
    def seg_mask(a: float, b: float) -> np.ndarray:
        return np.where((t >= a) & (t < b), 1.0, 0.0)

    kick_gate = seg_mask(4.0, 8.7) + 0.8 * seg_mask(9.5, 10.3) + 0.9 * seg_mask(15.8, 19.3) + seg_mask(20.8, 27.0)
    kick_env = np.exp(-phase_kick * 19.0) * kick_gate
    kick_pitch = 46.0 + 78.0 * np.exp(-phase_kick * 42.0)
    kick = 0.34 * np.sin(2 * np.pi * kick_pitch * phase_kick) * kick_env + 0.28 * np.sin(2 * np.pi * (44.0 + 52.0 * np.exp(-phase_half * 28.0)) * phase_half) * np.exp(-phase_half * 11.0) * seg_mask(25.2, 30.0)

    # Subtle high-passed crisp rim/hat on off-beats
    hat_noise = fft_bandpass(rng.normal(0.0, 1.0, (n, 2)), 4200.0, 9500.0, order=2.0)
    hat_gate = seg_mask(4.0, 9.1) + 0.78 * seg_mask(16.8, 19.6) + 0.32 * seg_mask(25.2, 30.0)
    hat_env = np.exp(-phase_hat * 56.0) * hat_gate
    hat = hat_noise * hat_env[:, None] * 0.06

    # Shimmering slow-mo atmospheric layer during 3D explosion (10.2-15.8s)
    air = fft_bandpass(rng.normal(0.0, 1.0, (n, 2)), 1100.0, 3400.0, order=2.0) * 0.036
    air_env = smooth_step(t, 10.0, 11.4) * (1.0 - smooth_step(t, 15.5, 16.4))
    air *= air_env[:, None]

    # Master envelope: sharp drop on Error (8.7-9.5s) and hard cut to stillness at 27.0s
    error_drop = 1.0 - 0.88 * (smooth_step(t, 9.08, 9.14) * (1.0 - smooth_step(t, 9.96, 10.02)))
    stillness_drop = 1.0 - 0.76 * smooth_step(t, 29.96, 30.06)
    fade_in = smooth_step(t, 0.0, 1.0)
    fade_out = 1.0 - smooth_step(t, 32.8, 35.1)

    mix = (sub + 0.86 * pad + np.stack([kick, kick], axis=1) + hat + air)
    mix *= (fade_in * fade_out * error_drop * stillness_drop)[:, None]

    raw = RAW_DIR / "ambient-bed.wav"
    dst = OUT_DIR / "ambient-bed.wav"
    write_wav(raw, normalize_peak(mix, -6.5))
    ffmpeg_master(
        raw, dst,
        "highpass=f=28,lowpass=f=9600,aecho=0.78:0.62:140|260:0.14|0.09,"
        "acompressor=threshold=-19dB:ratio=2.4:attack=18:release=180,"
        "alimiter=limit=0.84"
    )


def make_hit(rng: np.random.Generator) -> None:
    dur = 0.34
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float64) / SR
    sub = 0.86 * np.sin(2 * np.pi * (46.0 + 115.0 * np.exp(-t * 36.0)) * t) * np.exp(-t * 14.0)
    click = fft_bandpass(rng.normal(0.0, 1.0, (n, 2)), 1100.0, 4600.0, order=2.0) * np.exp(-t * 95.0)[:, None] * 0.45
    stereo = np.stack([sub, sub], axis=1) + click
    raw = RAW_DIR / "sfx-hit.wav"
    dst = OUT_DIR / "sfx-hit.wav"
    write_wav(raw, normalize_peak(stereo, -3.5))
    ffmpeg_master(raw, dst, "highpass=f=30,lowpass=f=6000,alimiter=limit=0.85")


def make_slam(rng: np.random.Generator) -> None:
    dur = 0.46
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float64) / SR
    sub = 0.92 * np.sin(2 * np.pi * (40.0 + 140.0 * np.exp(-t * 28.0)) * t) * np.exp(-t * 9.5)
    body = fft_bandpass(rng.normal(0.0, 1.0, (n, 2)), 160.0, 2600.0, order=2.0) * np.exp(-t * 24.0)[:, None] * 0.48
    stereo = np.stack([sub, sub], axis=1) + body
    raw = RAW_DIR / "sfx-slam.wav"
    dst = OUT_DIR / "sfx-slam.wav"
    write_wav(raw, normalize_peak(stereo, -3.0))
    ffmpeg_master(raw, dst, "highpass=f=28,lowpass=f=4800,aecho=0.7:0.45:80:0.14,alimiter=limit=0.86")


def make_swell(rng: np.random.Generator) -> None:
    dur = 2.0
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float64) / SR
    env = (smooth_step(t, 0.0, 1.35) ** 1.4) * (1.0 - smooth_step(t, 1.35, 1.98))
    noise = fft_bandpass(rng.normal(0.0, 1.0, (n, 2)), 75.0, 620.0, order=2.0) * 0.48
    tone = 0.35 * np.sin(2 * np.pi * (55.0 + 38.0 * (t / dur) ** 1.6) * t)
    stereo = (noise + np.stack([tone, tone * 0.98], axis=1)) * env[:, None]
    raw = RAW_DIR / "sfx-swell.wav"
    dst = OUT_DIR / "sfx-swell.wav"
    write_wav(raw, normalize_peak(stereo, -4.5))
    ffmpeg_master(raw, dst, "highpass=f=35,lowpass=f=1800,aecho=0.7:0.55:110:0.2,alimiter=limit=0.84")


def make_whoosh(rng: np.random.Generator) -> None:
    dur = 0.72
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float64) / SR
    env = np.sin(np.pi * np.clip(t / dur, 0.0, 1.0)) ** 1.35
    noise = rng.normal(0.0, 1.0, (n, 2))
    lo = fft_bandpass(noise, 180.0, 820.0, order=2.0)
    hi = fft_bandpass(noise, 1000.0, 3800.0, order=2.0)
    blend = smooth_step(t, 0.06, 0.46)[:, None]
    pan_r = smooth_step(t, 0.0, dur)[:, None]
    pan = np.concatenate([1.15 - 0.72 * pan_r, 0.43 + 0.72 * pan_r], axis=1)
    air = ((1.0 - blend) * lo + blend * hi) * pan * 0.85
    sub = 0.36 * np.sin(2 * np.pi * (102.0 * np.exp(-t * 3.2) + 42.0) * t) * smooth_step(t, 0.0, 0.1) * np.exp(-t * 5.6)
    stereo = (air + np.stack([sub, sub], axis=1)) * env[:, None]
    raw = RAW_DIR / "sfx-whoosh.wav"
    dst = OUT_DIR / "sfx-whoosh.wav"
    write_wav(raw, normalize_peak(stereo, -4.0))
    ffmpeg_master(raw, dst, "highpass=f=42,lowpass=f=5000,aecho=0.72:0.5:65:0.14,alimiter=limit=0.84")


def make_snap(rng: np.random.Generator) -> None:
    dur = 0.22
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float64) / SR
    imp = fft_bandpass(rng.normal(0.0, 1.0, (n, 2)), 1100.0, 4000.0, order=2.0) * np.exp(-t * 145.0)[:, None] * 0.65
    body = 0.56 * np.sin(2 * np.pi * (390.0 * np.exp(-t * 24.0) + 128.0) * t) * np.exp(-t * 42.0)
    stereo = imp + np.stack([body, body * 0.96], axis=1)
    raw = RAW_DIR / "sfx-snap.wav"
    dst = OUT_DIR / "sfx-snap.wav"
    write_wav(raw, normalize_peak(stereo, -4.0))
    ffmpeg_master(raw, dst, "highpass=f=85,lowpass=f=5000,alimiter=limit=0.82")


def make_click(rng: np.random.Generator) -> None:
    dur = 0.15
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float64) / SR
    imp = fft_bandpass(rng.normal(0.0, 1.0, (n, 2)), 1000.0, 3600.0, order=2.0) * np.exp(-t * 175.0)[:, None] * 0.58
    body = 0.52 * np.sin(2 * np.pi * (310.0 * np.exp(-t * 20.0) + 150.0) * t) * np.exp(-t * 62.0)
    stereo = imp + np.stack([body, body * 0.96], axis=1)
    raw = RAW_DIR / "sfx-click.wav"
    dst = OUT_DIR / "sfx-click.wav"
    write_wav(raw, normalize_peak(stereo, -4.5))
    ffmpeg_master(raw, dst, "highpass=f=90,lowpass=f=4500,alimiter=limit=0.82")


def make_sweep(rng: np.random.Generator) -> None:
    dur = 1.25
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float64) / SR
    env = np.sin(np.pi * np.clip(t / dur, 0.0, 1.0)) ** 1.5
    noise = rng.normal(0.0, 1.0, (n, 2))
    low = fft_bandpass(noise, 320.0, 1300.0, order=2.0)
    high = fft_bandpass(noise, 1400.0, 4600.0, order=2.0)
    blend = smooth_step(t, 0.08, 0.95)[:, None]
    pan = np.linspace(0.35, 1.0, n)[:, None]
    whoosh = ((1.0 - blend) * low + blend * high) * np.concatenate([1.2 - pan * 0.55, 0.65 + pan * 0.55], axis=1)
    glide = 0.1 * np.sin(2 * np.pi * (240.0 + 210.0 * (t / dur)) * t)
    stereo = (0.78 * whoosh + np.stack([glide, glide * 0.95], axis=1)) * env[:, None]
    raw = RAW_DIR / "sfx-sweep.wav"
    dst = OUT_DIR / "sfx-sweep.wav"
    write_wav(raw, normalize_peak(stereo, -5.0))
    ffmpeg_master(raw, dst, "highpass=f=180,lowpass=f=5400,aecho=0.7:0.48:85:0.15,alimiter=limit=0.82")


def make_complete() -> None:
    dur = 1.1
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float64) / SR
    e1 = smooth_step(t, 0.0, 0.012) * np.exp(-t * 4.2)
    t2 = np.maximum(t - 0.09, 0.0)
    e2 = np.where(t >= 0.09, smooth_step(t2, 0.0, 0.015) * np.exp(-t2 * 3.4), 0.0)
    n1 = (np.sin(2 * np.pi * 523.25 * t) + 0.2 * np.sin(2 * np.pi * 1046.5 * t)) * e1
    n2 = (np.sin(2 * np.pi * 783.99 * t2) + 0.16 * np.sin(2 * np.pi * 1567.98 * t2)) * e2
    stereo = np.stack([0.5 * n1 + 0.44 * n2, 0.46 * n1 + 0.48 * n2], axis=1)
    raw = RAW_DIR / "sfx-complete.wav"
    dst = OUT_DIR / "sfx-complete.wav"
    write_wav(raw, normalize_peak(stereo, -6.0))
    ffmpeg_master(raw, dst, "highpass=f=240,lowpass=f=4600,aecho=0.72:0.55:130|240:0.2|0.12,alimiter=limit=0.8")


def make_error() -> None:
    dur = 0.26
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float64) / SR
    env = smooth_step(t, 0.0, 0.004) * np.exp(-t * 24.0)
    freq = 92.0 * np.exp(-t * 16.0) + 46.0
    sig = 0.88 * np.sin(2 * np.pi * freq * t) + 0.16 * np.sin(2 * np.pi * (freq * 1.49) * t)
    stereo = fft_lowpass(np.stack([sig, sig], axis=1) * env[:, None], 240.0, order=2.5)
    raw = RAW_DIR / "sfx-error.wav"
    dst = OUT_DIR / "sfx-error.wav"
    write_wav(raw, normalize_peak(stereo, -4.0))
    ffmpeg_master(raw, dst, "highpass=f=32,lowpass=f=280,alimiter=limit=0.85")


def make_wipe(rng: np.random.Generator) -> None:
    dur = 1.25
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float64) / SR
    env = np.sin(np.pi * np.clip(t / dur, 0.0, 1.0)) ** 1.35
    noise = fft_bandpass(rng.normal(0.0, 1.0, (n, 2)), 260.0, 2900.0, order=2.0)
    pan_r = smooth_step(t, 0.05, dur - 0.05)[:, None]
    pan = np.concatenate([1.15 - 0.65 * pan_r, 0.5 + 0.65 * pan_r], axis=1)
    chord = 0.1 * np.sin(2 * np.pi * 261.63 * t) + 0.08 * np.sin(2 * np.pi * 329.63 * t) + 0.06 * np.sin(2 * np.pi * 392.0 * t)
    stereo = (0.64 * noise * pan + np.stack([chord, chord * 0.96], axis=1)) * env[:, None]
    raw = RAW_DIR / "sfx-wipe.wav"
    dst = OUT_DIR / "sfx-wipe.wav"
    write_wav(raw, normalize_peak(stereo, -4.8))
    ffmpeg_master(raw, dst, "highpass=f=120,lowpass=f=4800,aecho=0.72:0.5:100:0.16,alimiter=limit=0.82")


def make_resolve() -> None:
    dur = 3.2
    n = int(SR * dur)
    t = np.arange(n, dtype=np.float64) / SR
    env = smooth_step(t, 0.0, 0.12) * np.exp(-t * 1.1) * (1.0 - smooth_step(t, 2.5, 3.18))
    freqs = [87.31, 130.81, 174.61, 196.00]
    l = np.zeros(n, dtype=np.float64)
    r = np.zeros(n, dtype=np.float64)
    for i, f in enumerate(freqs):
        w = 0.34 if i < 2 else 0.18
        l += w * np.sin(2 * np.pi * (f - 0.1 * i) * t)
        r += w * np.sin(2 * np.pi * (f + 0.1 * i) * t + 0.18)
    stereo = fft_lowpass(np.stack([l, r], axis=1), 920.0, order=2.0) * env[:, None]
    raw = RAW_DIR / "sfx-resolve.wav"
    dst = OUT_DIR / "sfx-resolve.wav"
    write_wav(raw, normalize_peak(stereo, -5.8))
    ffmpeg_master(raw, dst, "highpass=f=36,lowpass=f=2400,aecho=0.8:0.65:220|380:0.24|0.15,alimiter=limit=0.82")


def main() -> None:
    ensure_dirs()
    rng = np.random.default_rng(20261228)
    make_ambient_bed(rng)
    make_hit(rng)
    make_slam(rng)
    make_swell(rng)
    make_whoosh(rng)
    make_snap(rng)
    make_click(rng)
    make_sweep(rng)
    make_complete()
    make_error()
    make_wipe(rng)
    make_resolve()
    for f in RAW_DIR.glob("*.wav"):
        f.unlink()
    RAW_DIR.rmdir()
    print(f"Generated 12 mastered audio files in {OUT_DIR}")


if __name__ == "__main__":
    main()
