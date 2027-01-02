Slide-over modal sheet built on native `<dialog>` (`showModal()`) with `overscroll-behavior: contain`, light-dismiss backdrop handling, and reduced-motion-safe transform entrance.

```jsx
<Drawer
  open={open}
  onClose={() => setOpen(false)}
  title="Token Inspector"
  description="Review surface separation and active element scope."
  side="right"
  size="md"
  element="fire"
  footer={<Button size="sm" onClick={() => setOpen(false)}>Done</Button>}
>
  <p>Layered obsidian panel content.</p>
</Drawer>
```

## Props
- `open` / `onClose`: controlled visibility and dismiss callback (fires on Escape, backdrop click, or close button).
- `title` / `description`: accessible heading (`aria-labelledby`) and supporting line (`aria-describedby`).
- `side`: `'right'` (default) or `'left'`.
- `size`: `'sm'` (`22rem`), `'md'` (`28rem`, default), or `'lg'` (`36rem`).
- `footer`: optional action row pinned at the bottom of the sheet.
- `element`: scopes the drawer accent (`fire` default).
- `className`: optional extra class on `<dialog>`.

## Accessibility
Uses native `<dialog>` top-layer focus management with automatic focus return on close and a native `Close drawer` button carrying `autoFocus`.
