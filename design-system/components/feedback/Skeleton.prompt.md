Calm loading placeholder matching the locked v3 `calm` (`500ms`) entrance cadence. Uses a compositor-only `transform` shimmer sweep opted into `@media (prefers-reduced-motion: no-preference)`.

```jsx
<Skeleton variant="text" lines={3} announce label="Loading metrics" />
<Skeleton variant="card" />
<Skeleton variant="circle" width={40} height={40} />
```

## Props
- `variant`: `'text'` (default), `'heading'`, `'rect'`, `'circle'`, or `'card'`.
- `lines`: line count for multi-line `variant="text"` (last line tapers to `72%`).
- `width` / `height`: optional explicit dimensions.
- `announce`: when `true`, adds `role="status"` and screen-reader label text; otherwise `aria-hidden="true"`.
- `className`: optional extra class.
