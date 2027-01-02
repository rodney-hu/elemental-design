Keyboard-first `Cmd/Ctrl+K` command palette built on the native `<dialog>` element (`showModal()`) with top-layer rendering, `closedby="any"` light dismiss plus bounding-rect fallback, grouped search filtering, and monochrome `1.5px` Lucide icons.

```jsx
<CommandPalette
  open={paletteOpen}
  onClose={() => setPaletteOpen(false)}
  onToggle={() => setPaletteOpen((prev) => !prev)}
  element="fire"
  title="Quick Jump"
  placeholder="Search commands..."
  emptyMessage="No commands found."
  shortcut
  items={[
    { id: 'overview', label: 'Go to Overview', description: 'Open landing view', group: 'Navigate', shortcut: 'G O', keywords: ['home'] },
    { id: 'drawer', label: 'Open Inspector Drawer', group: 'Actions', onSelect: () => setDrawerOpen(true), disabled: false },
  ]}
  onSelect={(item) => console.log(item.id)}
/>
```

## Props
- `open`, `onClose`, `onToggle`: controlled dialog visibility and keyboard toggle handler.
- `items`: `{ id, label, description?, group?, shortcut?, icon?, disabled?, keywords?, onSelect? }`.
- `onSelect`: called when an enabled item is chosen (click or Enter) right before `onClose`.
- `placeholder`, `emptyMessage`, `title`: customize search prompt, no-match status copy, and accessible dialog title.
- `element`: scopes the active row border accent (`fire` default).
- `shortcut`: binds global `Cmd+K` / `Ctrl+K` when `onToggle` is supplied (default `true`).
- `className`: optional extra class on `<dialog>`.

## Accessibility
Uses native `<dialog>` modality (no redundant `role="dialog"`, `aria-modal`, or body scroll lock). The combobox input manages `aria-activedescendant` across `role="option"` items with `ArrowUp`/`ArrowDown`/`Home`/`End`/`Enter`, and `Esc` returns focus to the invoker automatically.
