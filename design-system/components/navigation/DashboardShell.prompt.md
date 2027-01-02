Locked v3 application shell defaulting to the `rail-canvas` slim icon rail (`3.75rem` on desktop, compact horizontal strip below `768px`) with optional `sidebar-split` mode. Works full-page or inside another view with `embedded`.

```jsx
<DashboardShell
  embedded
  layout="rail-canvas"
  element="fire"
  aura
  brand={<span>E</span>}
  activeId={section}
  onNavigate={setSection}
  navItems={[
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard size={18} strokeWidth={1.5} aria-hidden="true" /> },
    { id: 'activity', label: 'Activity', icon: <Activity size={18} strokeWidth={1.5} aria-hidden="true" /> },
  ]}
  header={<strong>Workspace</strong>}
  actions={<Button size="sm">Deploy</Button>}
>
  <BentoGrid>...</BentoGrid>
</DashboardShell>
```

## Props
- `brand`: compact mark or wordmark at the start of the rail.
- `navItems`: `{ id, label, icon?, disabled? }` array. Pass monochrome `1.5px` Lucide icons.
- `activeId` / `onNavigate`: active destination state (`aria-current="page"`) and click handler.
- `header` / `actions`: top bar title and right-aligned controls.
- `layout`: `'rail-canvas'` (default) or `'sidebar-split'`.
- `element`: scopes active rail border and canvas aura (`fire` default).
- `aura`: enables the locked `.surface-radial-aura` canvas wash (default `true`).
- `embedded`: caps minimum height for standalone drop-in blocks (default `false`).
- `className`: optional extra class.
