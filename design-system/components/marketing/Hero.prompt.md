Top-of-page unit for landing and marketing views; headlines are Inter 800. Do not mix the brush face into the title.

```jsx
<Hero element="fire" title={<>Harness the Elements<br/>in Your UI</>}
  subtitle="A complete dark-theme design system."
  eyebrow={<Badge element="fire">Fire Primary</Badge>}
  actions={<Button size="lg">Get Presets</Button>} />
```

96px vertical padding; swap `element` (fire, water, earth, air, avatar, or success/warning/info) to retheme the clean directional surface gradient and optional title glow. Display headlines render crisp and unblurred by default (`glowTitle={false}`); pass `glowTitle` to opt into text glow.

`parallaxHalo` is kept for backwards compatibility and gently drifts the hero content layer (0.08) when `assets/motion.js` is loaded, without rendering a radial halo wash behind the headline or CTA.
