Plan tile for pricing grids — exactly one card per grid should be `featured`.

```jsx
<PricingCard featured tier={<Badge>Fire Master</Badge>} name="Fire Pro" price="$49"
  ribbon={<Badge>Most Popular</Badge>} action={<Button fullWidth>Unlock Full Power</Button>} />
```

`price` is the headline figure and `period` its suffix (default `/mo`). `description` is one muted line under the price; `features` is an array of nodes rendered as a list.

12px radius, 40px/32px padding; all tiers align cleanly with zero scale jump or orbiting border trace.

## Materials
The featured tier gets the locked Radial Aura + Subsurface depth with a subtle elemental border and no orbiting comet trace. Non-featured tiers rest at calm neutral obsidian with elevation 1 and lift on hover. `spotlight` defaults to `false` (pass `spotlight` explicitly and wrap the row in `<div data-spotlight-group>` with `assets/motion.js` to opt in). `element` tints the featured aura and optional spotlight.
