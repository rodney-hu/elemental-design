Accessible sliding segmented control (`role="radiogroup"`) using the same GPU-composited `transform`-only pill indicator as `Tabs`.

```jsx
<SegmentedControl
  ariaLabel="View density"
  element="fire"
  size="md"
  options={[
    { value: 'compact', label: 'Compact' },
    { value: 'standard', label: 'Standard' },
    { value: 'spacious', label: 'Spacious' },
  ]}
  value={density}
  onChange={setDensity}
/>
```

## Props
- `options`: array of `{ value, label, icon?, disabled? }`.
- `value` / `defaultValue` / `onChange`: controlled or uncontrolled selection.
- `ariaLabel`: accessible name for the radiogroup.
- `element`: scopes the active pill accent (`fire` default).
- `size`: `'sm'` or `'md'` (default).
- `fullWidth`: distributes options evenly across the container (default `false`).
- `className`: optional extra class.

## Accessibility
Renders `role="radiogroup"` with `role="radio"`, `aria-checked`, roving `tabIndex`, and arrow/`Home`/`End` selection-follows-focus skipping `disabled` options.
