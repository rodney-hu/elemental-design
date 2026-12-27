The action control. A solid fire button is the single primary CTA on a view; use `variant="outline"` or `"ghost"` for everything secondary.

```jsx
<Button size="lg" onClick={start}>Activate System</Button>
<Button element="water">Inspect Spec</Button>
<Button element="danger" variant="outline">Delete Entry</Button>
```

`element` picks the color: fire (default), water, earth, air, avatar (animated cyan cycle — reserve for one hero moment), or a status name (success, warning, info, danger). `variant` picks the style: `solid` (default), `outline` (takes the element color on hover) or `ghost`. Sizes sm/md/lg. `fullWidth` stretches it to its container (pricing cards, mobile forms). Buttons are label-only — the system ships no icons, so avoid `iconOnly`. Solid buttons lift 1px on hover and settle on active.

`variant="water"` (a color in `variant`) is the old API. It still works but warns once; use `element`.

## Micro-interactions
- **Sheen:** every button gets a light sweep on hover. It's faint on outline and ghost and brighter on air. Turn it off with `sheen={false}`.
- **Press:** all elements share one calm tactile press (`120ms`, `scale(0.975)`, `--ease-enter`).
- **Burst:** `burst` is deprecated and defaults to `false`; click particle bursts are retired in v2.0.0 in favor of the unified five-state energy flow (`idle`, `focus`, `active`, `complete`, `error`).

## Loading
`loading` swaps the label for a spinner while keeping the button's width and accessible name. It sets `aria-busy`, ignores clicks (including form submits) and skips the burst, but stays focusable so keyboard users don't lose their place.

```jsx
<Button loading={saving} onClick={save}>Save Profile</Button>
```

## Accessibility
Keyboard focus shows a 2px fire ring. Icon-only buttons (`iconOnly`) must have an `aria-label`; the component warns in the console when one is missing.
