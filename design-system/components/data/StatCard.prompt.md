KPI tile for dashboard headers.

```jsx
<StatCard element="fire" label="Deploy Success" value="98.4%" delta="+14.2% vs 30d" />
```

Neutral by default. `element` (any element or status name) applies the locked bottom-up radial aura and subsurface depth in that element's color, with a tinted border and crisp white/charcoal value ink.

## Micro-interactions
- **Count-up:** numeric values count up from 0 the first time the card scrolls into view. Turn it off with `countUp={false}` for static reports. `duration` sets the count-up length in ms (default 1100); change rolls run at 64% of it.
- **Change:** when `value` changes, the figure rolls to the new number and the card flashes earth green (up) or fire red (down). `delta` nudges in the same direction. Turn off the flash with `flash={false}`.
- **Formatting:** pass values as display strings (`"$1,420"`, `"98.4%"`). Formatting is preserved.

## Accessibility
Value text uses neutral primary ink (`--color-text-primary`), which clears WCAG AA contrast in both themes. With reduced motion on, the count-up and roll are skipped and the final value shows at once.
