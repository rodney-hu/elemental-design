Calm framed empty state for zero-result filters, fresh dashboards, or unconfigured views. Omit `icon` when copy and CTA communicate clearly on their own; when using an icon, pass a monochrome `1.5px` Lucide glyph.

```jsx
<EmptyState
  element="fire"
  title="No matching tokens"
  description="Clear the active filter or create a new token group to inspect values."
  icon={<FolderOpen size={20} strokeWidth={1.5} aria-hidden="true" />}
  action={<Button size="sm" onClick={reset}>Reset Filter</Button>}
  secondaryAction={<Button size="sm" variant="ghost">View Docs</Button>}
/>
```

## Props
- `title`: short primary headline.
- `description`: concise explanation or next step.
- `icon`: optional icon node (monochrome `1.5px` Lucide only; never emoji).
- `action` / `secondaryAction`: primary and optional secondary action controls.
- `element`: scopes the subtle border accent on the icon frame (`fire` default).
- `compact`: tighter padding for cards and drawers (default `false`).
- `className`: optional extra class.
