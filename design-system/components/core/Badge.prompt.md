Uppercase pill for status, section numbers and element labels.

```jsx
<Badge element="water">Active Scope</Badge>
<Badge element="success" dot>Synced</Badge>
```

Always renders uppercase at 12px/600. By default uses a tinted 15% fill and 35% border; pass `dot` for a neutral-backed pill with a `1px` elemental outline and no inner dot (recommended for cross-element status badges under the 90/8/2 color budget; prop name kept for backwards compatibility). `element` takes any element (`fire`, `water`, `earth`, `air`, `aether`/`avatar`) or status name (`success`, `warning`, `info`, `danger`). Text reads the `--<element>-text` tokens, so it stays legible in both themes. `variant` is the old name for `element` and is deprecated.
