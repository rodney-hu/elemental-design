Accessible tabbed interface defaulting to the locked `pill-slide` indicator (GPU-composited `transform` only, zero layout transitions) and a forced-colors-safe bottom border cue on the active tab.

```jsx
<Tabs
  element="fire"
  variant="pill-slide"
  ariaLabel="View sections"
  items={[
    { id: 'overview', label: 'Overview', content: <p>System summary.</p> },
    { id: 'tokens', label: 'Tokens', content: <p>Color and spacing rules.</p> },
    { id: 'audit', label: 'Audit', content: <p>Locked.</p>, disabled: true },
  ]}
/>
```

## Props
- `items`: array of `{ id, label, content, disabled?, icon? }` objects. Keep `icon` optional and monochrome `1.5px` Lucide only.
- `value` / `defaultValue` / `onChange`: use `value` + `onChange` for controlled state or `defaultValue` for uncontrolled.
- `element`: scopes the active indicator accent (`fire` default, `water`, `earth`, `air`, `aether`, or status aliases).
- `variant`: `'pill-slide'` (default) or `'underline'`.
- `activation`: `'auto'` (default, selection follows focus) or `'manual'` (arrow keys move focus, Enter/Space selects).
- `ariaLabel`: accessible name for the `tablist`.
- `className`: optional extra class on the outer container.

## Accessibility
Renders a single horizontal scrollable `role="tablist"` with roving `tabIndex`, `ArrowLeft`/`ArrowRight`/`Home`/`End` skipping `disabled` tabs, and `role="tabpanel"` nodes linked via `aria-labelledby` (no `aria-controls`). Panel styling lives on `.tabs-panel-body` so hidden panels keep clean geometry.
