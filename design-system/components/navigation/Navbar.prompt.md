Top-level site chrome; pair with `NavLink` children and `Button` actions. Defaults to the locked v3 `floating-pill` translucent capsule on desktop (`>= 900px`).

```jsx
<Navbar
  variant="floating-pill"
  brand={<span style={{ fontWeight: 800 }}>ELEMENTAL</span>}
  actions={<Button size="sm">Install</Button>}
>
  <NavLink href="#foundations" active>Foundations</NavLink>
  <NavLink href="#components">Components</NavLink>
</Navbar>
```

## Props
- `variant`: `'floating-pill'` (default, locked v3 capsule) or `'full-bar'` (edge-to-edge sticky header).
- `embedded`: renders non-sticky inside a standalone block or showcase frame (default `false`).
- `brand`, `brandHref`: wordmark and destination (default `'/'`).
- `glass`: applies `.glass-thick` backing (default `true`).
- `scrolled`: raises the bar to `elevation-2` once scrolled past `8px`.

## Small screens & Accessibility
Below `900px` links and actions fold behind a Menu button (`aria-expanded`, `aria-controls`, Escape closes and returns focus). Renders a `<header>` landmark containing `<nav>`.
