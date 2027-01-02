The action control. A solid fire button is the single primary CTA on a view; use `variant="outline"` or `"ghost"` for everything secondary.

```jsx
<Button size="lg" onClick={start}>Activate System</Button>
<Button element="water">Inspect Spec</Button>
<Button element="danger" variant="outline">Delete Entry</Button>
<Button status={morph} loadingLabel="Saving..." completeLabel="Saved">Save Changes</Button>
```

`element` picks the color: fire (default), water, earth, air, aether/avatar (reserve for one hero moment), or a status name (success, warning, info, danger). `variant` picks the style: `solid` (default), `outline`, or `ghost`. Sizes sm/md/lg. `fullWidth` stretches it to its container.

## Micro-interactions
- **Sheen:** every button gets a light sweep on hover (`sheen={false}` disables it).
- **Press:** calm tactile press (`120ms`, `scale(0.975)`, `--ease-enter`).
- **`burst`:** deprecated and defaults to `false`.

## Inline-Swap Status Morph
Use `status` (`'idle'`, `'loading'`, or `'complete'`) for the locked v3 inline icon/label swap (`Loader2` during busy, `Check` during complete). `loadingLabel` customizes the busy label and `completeLabel` defaults to `'Done'`. Legacy `loading={true}` maps directly to `status="loading"`, sets `aria-busy`, and blocks duplicate clicks/submits while keeping focus.

## Accessibility
Keyboard focus shows a 2px fire ring. Icon-only buttons (`iconOnly`) must have an `aria-label`.
