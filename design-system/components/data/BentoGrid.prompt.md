Responsive Bento layout block defaulting to the locked `asymmetric-2-1` rhythm and `standard` density. Keep `featured` on at most one `BentoTile` per view to apply the locked Radial Aura + Subsurface Scattering stack.

```jsx
<BentoGrid layout="asymmetric-2-1" density="standard" element="fire">
  <BentoTile span="wide" featured kicker="Primary" title="Conversion Lift" metric="4.82%" delta="+0.6% vs last 30d" />
  <BentoTile kicker="Latency" title="Edge P95" metric="42ms" delta="Calm baseline" />
  <BentoTile span="full" title="System Note">
    <p>Neutral resting tiles keep the focal surface distinct.</p>
  </BentoTile>
</BentoGrid>
```

## Props
### `BentoGrid`
- `layout`: `'asymmetric-2-1'` (default), `'balanced-3'`, or `'hero-strip'`.
- `density`: `'standard'` (default), `'compact'`, or `'spacious'`.
- `element`: element accent scope inherited by tiles (`fire` default).
- `className`: optional extra class.

### `BentoTile`
- `span`: `'default'`, `'wide'` (2 columns), `'tall'` (2 rows), or `'full'`. All collapse cleanly to 1 column below `768px`.
- `featured`: applies `surface-radial-aura surface-subsurface` and accent border (max 1 per view).
- `kicker`: optional framed pill label (`.kicker-pill`).
- `title`, `metric`, `delta`: optional heading, Display Sans tabular KPI, and caption.
- `element`: optional per-tile element override.
