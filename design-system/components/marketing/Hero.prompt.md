Top-of-page hero defaulting to the locked v3 `centered-aura` composition with `radial-aura` + subsurface scattering lighting. String `eyebrow` values render automatically inside `.kicker-pill`.

```jsx
<Hero
  element="fire"
  layout="centered-aura"
  lighting="radial-aura"
  eyebrow="System v3"
  title="Build High-Taste Interfaces"
  subtitle="Single-source obsidian tokens, locked lighting, and accessible primitives."
  actions={<Button size="lg">Get Started</Button>}
/>
```

## Props
- `element`: fire (default), water, earth, air, aether/avatar, or success/warning/info.
- `layout`: `'centered-aura'` (default), `'split-stage'` (pairs copy with `media`), or `'editorial-left'`.
- `lighting`: `'radial-aura'` (default, locked Pass 1 stack), `'plasma-mesh'` (alternate), or `'directional'` (classic top-edge gradient).
- `eyebrow`, `title`, `subtitle`, `actions`, `media`: content slots.
- `embedded`: renders as a framed drop-in block with editorial `2.25rem` / `-0.045em` display sizing (default `false`).
- `glowTitle`: opt into text glow on the headline (default `false`).
- `parallaxHalo`: wraps content in a gentle parallax layer (`0.08`) when `assets/motion.js` is loaded.
