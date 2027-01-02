---
name: elemental-design
description: One-shot UI builder skill for Elemental Design v3 (Luminous Obsidian): hard token and WCAG rules, anti-slop ban list, monochrome 1.5px Lucide icon rules, locked Pass 1 lighting stack, all 16 locked Pass 2 Taste Lab defaults, and copy-ready pattern recipes for all 32 React primitives and layout blocks.
license: MIT
metadata:
  author: rodney-hu
  source: https://github.com/rodney-hu/elemental-design
---

<!-- TYPEUI_SH_MANAGED_START -->
# Elemental Design v3 Builder Skill

## Mission
Build production-ready Elemental Design interfaces on the first pass: web apps, dashboards, landing pages, personal sites, and standalone drop-in UI blocks. Follow the locked v3 tokens, Pass 1 lighting stack, Pass 2 Taste Lab defaults, and 32 React primitives and blocks without asking to invent a visual direction.

## Brand
Elemental Design is a dark-first Luminous Obsidian design system built on five dark obsidian surface tiers (`void` to `overlay`), open negative space, sans-only `Inter` display typography, `JetBrains Mono` kickers and code, single-source CSS (`src/*.css` compiled into `design-system/styles.css`), monochrome `1.5px` `lucide-react` icons, and unified five-state energy motion. One dominant element governs each view (Fire `#aa0000` default, switchable to Water `#0088e0`, Earth `#27ae34`, Air `#e6bf00`, or Aether/avatar `#00ffff` for one focal transition) under a strict 90/8/2 color budget. Cross-element status signals sit on neutral pills with a `1px` elemental outline and no inner dot (`Badge` `dot`) or neutral obsidian panels with a `2px` left semantic bar (`Alert` `neutral`). Warm alabaster `.light` mode (`#f6f5f2` to `#ffffff`) preserves crisp contrast in daylight. Copy is direct, architectural, and systems-first.

## Style Foundations
- Visual style: modern-quiet-luxury, luminous-obsidian, minimalist, dark-first, specular-depth, bottom-up-energy, single-hue-scope, high-contrast, warm-alabaster-light
- Typography scale: 12/13/16/17/21.6/24/28/32/48/80 | Fonts: primary=Inter, display=Inter, brush=Elemental Brush, mono=JetBrains Mono | weights=400, 500, 600, 700, 800
- Color palette: deep obsidian surfaces with 90/8/2 single-element dominance (Fire default) and neutral-backed elemental-outline semantics | Tokens: primary=#aa0000, secondary=#0088e0, success=#27ae34, warning=#e6bf00, danger=#aa0000, surface=#0f1014, text=#f3f4f6
- Spacing scale: 4px baseline grid | 4/8/16/24/32/48/64/96

## Accessibility
WCAG 2.1 AA / 2.2 AA contrast (`>= 4.5:1` body text, `>= 4.5:1` solid button fills), native `<dialog>` top-layer focus management (`CommandPalette`, `Drawer`), keyboard-first roving `tabIndex` (`Tabs`, `SegmentedControl`, `Menu`), visible `2px` focus rings (`--color-fire-400`), semantic HTML before ARIA, `44px+` touch targets, `forced-colors` safe active indicators, and graceful `prefers-reduced-motion: reduce` degradation.

## Writing Tone
direct, architectural, systems-first, restrained, zero-filler

## Rules: Do
- Use semantic tokens (`var(--color-*)`, `var(--surface-*)`, `var(--space-*)`, `var(--duration-*)`, `var(--ease-*)`) for every color, spacing, radius, and motion value.
- Enforce one dominant element per view (Fire default via `:root`; switch full view or section via `.element-water`, `.element-earth`, `.element-air`, or `.element-aether` / `avatar` alias) under the 90/8/2 color budget.
- Keep ~90% of every view obsidian and neutral ink, ~8% dominant element (aura, primary solid CTA, `2px` card top border, active kicker pill, single featured plane), and ~2% neutral-backed `1px` elemental-outline status badges (`Badge` `dot`) and `2px` left-edge alerts (`Alert` `neutral`).
- Limit any single view to two background surface tiers (`void` canvas plus `base` or `raised` floating planes). Keep resting card interiors pure dark obsidian; illuminate only the outer `1.5px` perimeter rim on hover.
- Reserve `.surface-radial-aura` + `.surface-subsurface` (or `.edge-light` / `featured`) for at most one featured surface per view.
- Enforce the WCAG AA Fire red rule: `--fire-text` (`#dd3333` on dark `surface-void` normal text or large display text on `base`..`elevated`; neutral `--color-text-primary` with `var(--color-fire-400)` underline for small links on raised dark cards; `fire-500` `#aa0000` on `.light` alabaster and dark solid CTA fills/borders).
- Default to locked v3 components and layouts (`Hero` `centered-aura` + `radial-aura`, `Navbar` `floating-pill`, `DashboardShell` `rail-canvas`, `BentoGrid` `asymmetric-2-1`, `Tabs`/`SegmentedControl` `pill-slide`, `Button` `status="idle|loading|complete"` inline-swap morph, `Skeleton` `calm` pace).
- Import `lucide-react` exclusively when iconography aids navigation or control clarity, with explicit `strokeWidth={1.5}`, monochrome color (`currentColor` or `var(--color-text-*)`), and `fill="none"` (or omitted `fill`).
- Keep frequent Product UI transitions under `300ms` (`--duration-instant` `120ms`, `--duration-fast` `240ms`), use `0ms` for keyboard/100+x/day actions, gate `:hover` transforms behind `@media (hover: hover) and (pointer: fine)`, and degrade gracefully under `prefers-reduced-motion: reduce`.
- Explicitly design empty (`EmptyState`), loading (`Skeleton`, `Button` `status="loading"`), and error (`Field` `error`, `Alert` `neutral`, static `data-energy-state="error"`) states for every interactive view.
- Run `npx elemental-check ./src` (or `npm run check` inside this repo) before calling any generated UI complete.

## Rules: Don't
- Never emit raw `#hex`, `rgb()`, or `rgba()` literals, `white/NN`, `black/NN`, or arbitrary Tailwind utilities (`bg-[#...]`, `p-[13px]`, `rounded-[7px]`, `shadow-[...]`) in component or page code.
- Never write `transition: all`, Tailwind `transition-all`, omitted transition properties, layout-property animations (`width`, `height`, `top`, `right`, `bottom`, `left`, `margin`, `padding`, `border-width`, `font-size`), or `scale(0)` / `scale-0` entrances.
- Never combine `.border-gradient`, `.edge-light`, and `[data-spotlight]` on one element (`::before` collision), apply `[data-spotlight]` to `.gradient-*` surfaces, or put `.edge-light` on more than one surface per view.
- Never use `fire-500` (`#aa0000`, `2.66:1` on `void`) as dark-mode text or `#dd3333` for small text on raised dark tiers (`base`..`overlay`).
- Never use `Elemental Brush` (`.brush`) in core product chrome, mix `<span className="brush">` inline inside an `Inter` heading, or render it below `1.75rem`.
- Never use legacy retired animations (`ember-flicker`, `ember-pulse`, `water-flow`, `earth-rumble`, `air-float`, `avatar-state-cycle`, `tide`) or click particle bursts on controls.
- Never apply `--ease-spring` to cards, modals, drawers, sections, page transitions, or error states. Reserve it for small tactile controls (`ToggleSwitch`, `Checkbox`, `StatCard` delta).
- Never drop below `>= 4.5:1` contrast, `44px` touch targets, or leave icon-only buttons without `aria-label`.

### Anti-Slop Ban List
Reject and replace any of the following generic AI template patterns before shipping:
- Decorative icon-in-a-colored-rounded-box pasted onto every feature card or bento tile.
- 3-column rainbow-tinted cards or mixed competing element halos in one viewport (e.g., Fire hero + Water CTA + Earth card glow).
- Purple/violet/indigo SaaS neon gradients or centered foggy radial mist directly behind dark headlines and primary CTAs.
- Multiple glowing "featured" cards per view; only one surface may carry the featured aura or `featured` prop.
- Card grids with colored gradient fills or heavy drop shadows instead of stepped obsidian luminance and `1px` specular edges.
- Unsolicited emojis anywhere in headings, nav items, buttons, badges, empty states, or code (`\p{Extended_Pictographic}` fails `elemental-check`).
- Disallowed icon libraries: `react-icons`, `@heroicons`, `@fortawesome`, `react-feather`, `@tabler/icons`, `@radix-ui/react-icons`, `phosphor-react`.
- Corporate buzzword filler ("seamlessly unlock", "supercharge your workflow", "elevate your journey") or literal fandom cosplay copy.
- Decorative icons added to headings or `EmptyState` blocks when crisp text + CTA communicate clearly on their own.

## Expected Behavior
Follow this one-shot build order every time you generate Elemental UI:
1. **Confirm scope and imports:** Pick one dominant element (`fire` default), dark obsidian (`:root`) or warm alabaster (`.light`), and import `elemental-design` + `elemental-design/components` (plus optional `elemental-design/motion.js`).
2. **Pick the shell:** Full-page app uses `DashboardShell` (`layout="rail-canvas"` default); marketing/docs page uses `Navbar` (`variant="floating-pill"` default) + `Hero` (`layout="centered-aura"`, `lighting="radial-aura"` default); drop-in blocks pass `embedded` to `Hero`, `Navbar`, or `DashboardShell`.
3. **Assign one focal lighting surface:** Apply `featured` or `.surface-radial-aura` + `.surface-subsurface` to at most one hero or `BentoTile` per view. Keep sibling cards neutral obsidian.
4. **Compose with locked primitives:** Use the 32 exported components below for navigation, forms, data, overlays, and feedback instead of hand-rolling raw `<div>` modals, tab bars, or tables.
5. **Apply restrained iconography and copy:** Use monochrome `1.5px` `lucide-react` icons only for functional chrome (rails, command palette, button morphs, compact toggles). Write crisp, direct UI labels.
6. **Wire complete states:** Include `EmptyState`, `Skeleton`, `Button` `status`, `Field` `error`, and static `data-energy-state="error"` where data loads or mutates.
7. **Run static guards:** Execute `npx elemental-check ./src` (or `npm run check && npm run build && npm run check:a11y` inside this repo) and fix every violation before returning output.

### Package Imports (External Apps)
```css
@import "tailwindcss";
@import "elemental-design";
/* Optional brush accent only (never core UI): @import "elemental-design/brush.css"; */
/* Non-Tailwind apps: import "elemental-design/tokens.css"; */
```

```jsx
import { Button, Card, BentoGrid, BentoTile, DashboardShell, Hero, Navbar } from 'elemental-design/components';
import 'elemental-design/motion.js'; // optional scroll/pointer choreography (fail-open without it)
```

`lucide-react` (`>=0.400.0`) is an optional peer dependency.

## Quality Gates
- **Static guard pass:** `npx elemental-check ./src` returns exit code `0` with zero hex/rgb/rgba, arbitrary Tailwind, `transition-all`, layout animation, `scale-0`, emoji, banned icon pack, Lucide `strokeWidth`, inline `.brush`, or `::before` violations.
- **Single focal aura:** At most one `.surface-radial-aura` / `.edge-light` / `featured` surface per view; zero competing element halos.
- **WCAG AA contrast:** All body/control text and solid button fills clear `>= 4.5:1` in dark and `.light` themes; dark small links on raised cards use neutral primary ink + Fire underline.
- **Keyboard & native overlays:** `CommandPalette` and `Drawer` use native `<dialog>` `showModal()` with Escape and backdrop dismiss; `Tabs` and `SegmentedControl` support arrow/`Home`/`End` navigation and skip disabled items.
- **Motion discipline:** Frequent UI `< 300ms`, keyboard actions `0ms`, `prefers-reduced-motion: reduce` keeps opacity/border cues legible without travel or continuous sweeps, and `:hover` transforms are pointer-gated.
- **Icons verified:** Every `lucide-react` element sets `strokeWidth={1.5}` explicitly, uses `currentColor` or `var(--color-text-*)`, omits fill (or `fill="none"`), and adds `aria-hidden="true"` when decorative.
- **Repo build checks (inside `elemental-design`):** `npm run check && npm run build && npm run check:a11y` exit `0`.

<!-- TYPEUI_SH_MANAGED_END -->

## Extension: Monochrome 1.5px Lucide Icon Rules

- **Allowed library:** `lucide-react` only (optional peer dependency). All other icon libraries and emojis are banned and fail `check-tokens` and `elemental-check`.
- **Mandatory attributes:** Every rendered icon must explicitly pass `strokeWidth={1.5}` (Lucide defaults to `2`) and stay monochrome outline (`color="currentColor"` or omitted/inherited, or `var(--color-text-*)`; omit `fill` or pass `fill="none"`). Never pass hex colors, semantic accent colors, or filled icon styles.
- **Decorative vs. accessible:** Add `aria-hidden="true"` when paired with text labels. On icon-only buttons (`Button` `iconOnly`), provide `aria-label` on the button.
- **Placement discipline:** Use icons inside navigation rails (`DashboardShell`), `CommandPalette` rows, `Button` status morphs (`Loader2`, `Check` built in), compact search/close controls, and sparingly inside `EmptyState`, `Tabs`, or `SegmentedControl`. Omit icons on standard cards and headings when copy alone is clear.

```jsx
import { LayoutDashboard, FolderOpen } from 'lucide-react';

// Valid
<LayoutDashboard size={18} strokeWidth={1.5} aria-hidden="true" />
<FolderOpen size={20} strokeWidth={1.5} color="currentColor" fill="none" aria-hidden="true" />

// Invalid (fails elemental-check)
// <LayoutDashboard size={18} />                          missing strokeWidth={1.5}
// <LayoutDashboard size={18} strokeWidth={2} />          wrong stroke weight
// <LayoutDashboard size={18} strokeWidth={1.5} color="red" />  non-monochrome
```

## Extension: Locked Pass 1 Lighting Stack

Use the exact locked v3 material classes from `src/elemental-materials.css`:

| Role | Classes / Props | Usage Cap |
| :--- | :--- | :--- |
| **Primary Stack (Default)** | `.surface-radial-aura` + `.surface-subsurface` (or `Hero` `lighting="radial-aura"`, `BentoTile` `featured`) | Max 1 featured surface per view |
| **Alternate Stack** | `.surface-plasma-mesh` + `.surface-subsurface` (or `Hero` `lighting="plasma-mesh"`) | Optional swap for hero or showcase stage |
| **Optional Backlighting** | `.surface-backlit` | Subtle ambient drop glow on elevated focal planes |
| **Optional Bloom / Halation** | `.surface-bloom` | Soft inset + outer halation on key featured cards |
| **Classic Directional Hero** | `Hero` `lighting="directional"` + `Navbar` `variant="full-bar"` `className="navbar-blend"` | Full-bleed hero view merging desktop header at scroll `0` |

## Extension: Locked Pass 2 Taste Lab Defaults

All 16 Taste Lab picks are locked as the v3 baseline. Apply them directly without re-asking:

| Category | Setting | Locked Default | Implementation |
| :--- | :--- | :--- | :--- |
| Surface & Geometry | Corners | `soft` (8/12px aesthetic; `4/6/10/12px` tokens) | `--radius-sm/md/lg/xl` |
| Surface & Geometry | Borders | `framed` (Defined Frame) | `1px` `--color-border-default` / `--color-border-strong` |
| Surface & Geometry | Elevation Depth | `layered` (Layered Obsidian) | Stepped `--color-surface-*` + `--elevation-1..4` |
| Surface & Geometry | Density | `standard` | `BentoGrid` `density="standard"` |
| Typography & Hierarchy | Display Scale | `editorial` (`2.25rem`) | `.display-editorial` (`clamp(1.75rem, 3.2vw, 2.25rem)`) |
| Typography & Hierarchy | Tight Tracking | `compressed` (`-0.045em`) | `.display-editorial` / `Hero` `embedded` |
| Typography & Hierarchy | Mono Kickers | `pill` (Framed Pill) | `.kicker-pill` (auto on string `Hero` `eyebrow`) |
| Typography & Hierarchy | Tabular KPI Styling | `sans-clean` (Display Sans) | `.kpi-sans` (`font-variant-numeric: tabular-nums`) |
| Motion & Micro-Interactions | Hover/Press Snap | `fluid` (`240ms`) | `--duration-fast` lift + `120ms` `scale(0.975)` press |
| Motion & Micro-Interactions | Sliding Tabs | `pill-slide` | `Tabs` `variant="pill-slide"` / `SegmentedControl` |
| Motion & Micro-Interactions | Morphing Button | `inline-swap` | `Button` `status="idle|loading|complete"` |
| Motion & Micro-Interactions | Skeleton/Entrance Pace | `calm` (`500ms`) | `Skeleton` + `--duration-moderate` |
| Block Layouts | Hero | `centered-aura` | `Hero` `layout="centered-aura"` `lighting="radial-aura"` |
| Block Layouts | Dashboard Shell | `rail-canvas` | `DashboardShell` `layout="rail-canvas"` |
| Block Layouts | Bento Grid | `asymmetric-2-1` | `BentoGrid` `layout="asymmetric-2-1"` |
| Block Layouts | Navigation Chrome | `floating-pill` | `Navbar` `variant="floating-pill"` |

## Extension: Named Pattern Recipes (All 32 Primitives & Blocks)

Every pattern works full-page or as a standalone drop-in block (`embedded` on `Hero`, `Navbar`, and `DashboardShell`).

### Recipe 1: Marketing Hero + Floating Pill Navigation
Components used: `Navbar`, `NavLink`, `Menu`, `Hero`, `Button`, `Badge`, `Breadcrumb`.
```jsx
<>
  <Navbar
    variant="floating-pill"
    glass
    scrolled={scrolled}
    brand={<span style={{ fontWeight: 800 }}>ELEMENTAL</span>}
    actions={<>
      <Menu
        label="Specs"
        items={[
          { label: 'DESIGN.md', onSelect: openDesign },
          { label: 'Decisions', onSelect: openDecisions },
        ]}
      />
      <Button size="sm">Install</Button>
    </>}
  >
    <NavLink href="#foundations" active>Foundations</NavLink>
    <NavLink href="#components">Components</NavLink>
  </Navbar>

  <Hero
    element="fire"
    layout="centered-aura"
    lighting="radial-aura"
    eyebrow="System v3"
    title="Build High-Taste Interfaces"
    subtitle="Single-source obsidian tokens, locked lighting, and accessible primitives."
    actions={<>
      <Button size="lg">Get Started</Button>
      <Button size="lg" variant="outline">Read Spec</Button>
    </>}
  />
</>
```
Use `embedded` on `Hero` or `Navbar` inside preview frames or split panels. Use `layout="split-stage"` with `media` for a 2-column showcase or `layout="editorial-left"` for left-aligned docs headers. Swap `lighting="plasma-mesh"` for the alternate Pass 1 stack, or `lighting="directional"` with `Navbar variant="full-bar" className="navbar-blend"`. Place `Breadcrumb` (`items={[{ label, href }]}`) above sub-page headers.

### Recipe 2: Dashboard Shell + Asymmetric Bento Grid
Components used: `DashboardShell`, `BentoGrid`, `BentoTile`, `StatCard`, `DataTable`, `Badge`, `Button`, `Sidebar`, `SidebarItem`.
```jsx
<DashboardShell
  layout="rail-canvas"
  element="fire"
  aura
  brand={<span>E</span>}
  activeId={section}
  onNavigate={setSection}
  navItems={[
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard size={18} strokeWidth={1.5} aria-hidden="true" /> },
    { id: 'logs', label: 'Activity', icon: <Activity size={18} strokeWidth={1.5} aria-hidden="true" /> },
  ]}
  header={<strong>Workspace</strong>}
  actions={<Button size="sm" status={saveStatus} loadingLabel="Syncing..." completeLabel="Synced">Sync</Button>}
>
  <BentoGrid layout="asymmetric-2-1" density="standard" element="fire">
    <BentoTile span="wide" featured kicker="Primary" title="Conversion Lift" metric="4.82%" delta="+0.6% vs 30d" />
    <BentoTile kicker="Latency" title="Edge P95" metric="42ms" delta="Calm baseline" />
    <BentoTile span="full" title="Recent Deployments">
      <DataTable
        caption="Recent deployments"
        columns={['Service', 'Status', 'Duration']}
        rows={[
          ['API', <Badge element="success" dot>Healthy</Badge>, '42ms'],
          ['Worker', <Badge element="warning" dot>Queued</Badge>, '118ms'],
        ]}
      />
    </BentoTile>
  </BentoGrid>
</DashboardShell>
```
Use `DashboardShell layout="sidebar-split"` when persistent text labels are needed, or compose manually with `Sidebar` + `SidebarItem` (`active`, `icon`). Use `StatCard` (`label`, `value`, `delta`, `countUp`, `flash`) for standalone KPI strips. Keep `featured` on at most one `BentoTile` per view. `BentoGrid` also supports `layout="balanced-3"` and `"hero-strip"`, and `BentoTile` supports `span="default|wide|tall|full"`.

### Recipe 3: Forms, Settings & View Controls
Components used: `Card`, `Field`, `Input`, `Textarea`, `Select`, `Checkbox`, `ToggleSwitch`, `SegmentedControl`, `Tabs`, `Button`.
```jsx
<Card variant="base" elevation={1}>
  <Tabs
    element="fire"
    variant="pill-slide"
    ariaLabel="Settings sections"
    items={[
      {
        id: 'profile',
        label: 'Profile',
        content: (
          <form onSubmit={onSave}>
            <SegmentedControl
              ariaLabel="Density"
              options={[
                { value: 'compact', label: 'Compact' },
                { value: 'standard', label: 'Standard' },
                { value: 'spacious', label: 'Spacious' },
              ]}
              value={density}
              onChange={setDensity}
            />
            <Input label="Project Name" required value={name} onChange={onName} hint="Shown in nav chrome." />
            <Select label="Element Scope" options={[{ value: 'fire', label: 'Fire' }, { value: 'water', label: 'Water' }]} />
            <Textarea label="Notes" rows={3} />
            <Field label="Custom control" error={err}>
              <input type="text" />
            </Field>
            <Checkbox label="Enable keyboard shortcuts" />
            <ToggleSwitch label="Warm alabaster mode" />
            <Button type="submit" status={status} loadingLabel="Saving..." completeLabel="Saved">Save</Button>
          </form>
        ),
      },
      { id: 'audit', label: 'Audit', content: <p>Guard status and history.</p> },
    ]}
  />
</Card>
```
`Card` accepts `variant="base|raised|glass"`, `elevation={0..4}`, `lift`, `spotlight`, `edgeLight`, `featured`, `grain`. Never combine `spotlight` and `edgeLight` on the same element.

### Recipe 4: Overlays, Feedback & Async States
Components used: `CommandPalette`, `Drawer`, `Modal`, `Tooltip`, `Alert`, `Toast` (`ToastStack`, `useToasts`), `EmptyState`, `Skeleton`.
```jsx
const { toasts, push, dismiss } = useToasts({ duration: 3500 });

<>
  <CommandPalette
    open={paletteOpen}
    onClose={() => setPaletteOpen(false)}
    onToggle={() => setPaletteOpen((p) => !p)}
    shortcut
    items={[
      { id: 'home', label: 'Go to Overview', group: 'Navigate', shortcut: 'G O' },
      { id: 'inspect', label: 'Open Inspector', group: 'Actions', onSelect: () => setDrawerOpen(true) },
    ]}
    onSelect={(item) => push({ title: item.label, message: 'Executed command.' })}
  />

  <Drawer
    open={drawerOpen}
    onClose={() => setDrawerOpen(false)}
    title="Inspector"
    description="Review active scope and token health."
    side="right"
    size="md"
    footer={<Button size="sm" onClick={() => setDrawerOpen(false)}>Done</Button>}
  >
    <Alert element="info" neutral title="Token Parity">All CSS layers match src/.</Alert>
    <Skeleton variant="text" lines={3} announce label="Loading metrics" />
    <EmptyState
      title="No warnings"
      description="Every guard check passed."
      icon={<FolderOpen size={20} strokeWidth={1.5} aria-hidden="true" />}
      action={<Button size="sm" variant="outline">Run Check</Button>}
    />
  </Drawer>

  <Modal
    open={modalOpen}
    title="Confirm Scope Update"
    onClose={() => setModalOpen(false)}
    footer={<>
      <Button variant="ghost" size="sm" onClick={() => setModalOpen(false)}>Cancel</Button>
      <Button size="sm" onClick={confirm}>Apply</Button>
    </>}
  >
    <Tooltip text="Applies across both themes"><span tabIndex={0}>Scope changes propagate globally.</span></Tooltip>
  </Modal>

  <ToastStack toasts={toasts} onDismiss={dismiss} />
</>
```

### Recipe 5: Pricing & Social Proof
Components used: `PricingCard`, `TestimonialCard`, `Button`.
```jsx
<PricingCard
  element="fire"
  featured
  ribbon="Recommended"
  tier="System"
  name="Studio"
  price="$49"
  period="/mo"
  description="Single-source design system for production teams."
  features={['32 accessible primitives', 'Dark and light parity', 'Consumer guard CLI']}
  action={<Button fullWidth>Start Building</Button>}
/>

<TestimonialCard
  quote="Cut our dashboard build time in half without generic template drift."
  author="Alex Rivera"
  role="Design Engineer"
/>
```

### Complete 32-Component Reference

| Group | Component | Key Props / Notes |
| :--- | :--- | :--- |
| **Core (3)** | `Badge` | `element`, `dot` (neutral pill with `1px` elemental outline, no inner dot) |
| | `Button` | `element`, `variant` (`solid|outline|ghost`), `size`, `status` (`idle|loading|complete`), `loadingLabel`, `completeLabel`, `iconOnly`, `fullWidth`, `sheen`, `as` |
| | `Card` | `variant` (`base|raised|glass`), `elevation`, `lift`, `spotlight`, `edgeLight`, `featured`, `grain`, `element` |
| **Data (3)** | `BentoGrid` / `BentoTile` | `layout` (`asymmetric-2-1|balanced-3|hero-strip`), `density`; tile `span`, `featured`, `kicker`, `title`, `metric`, `delta` |
| | `DataTable` | `columns`, `rows`, `caption`, `empty` |
| | `StatCard` | `label`, `value`, `delta`, `element`, `countUp`, `flash`, `duration` |
| **Feedback (7)** | `Alert` | `element`, `neutral` (`2px` left semantic edge), `icon`, `title`, `role`, `onDismiss` |
| | `Drawer` | Native `<dialog>`; `open`, `onClose`, `title`, `description`, `side` (`right|left`), `size` (`sm|md|lg`), `footer`, `element` |
| | `EmptyState` | `title`, `description`, `icon` (optional `1.5px` Lucide), `action`, `secondaryAction`, `element`, `compact` |
| | `Modal` | `open`, `title`, `onClose`, `footer`, `glass` |
| | `Skeleton` | `variant` (`text|heading|rect|circle|card`), `lines`, `width`, `height`, `announce`, `label` |
| | `Toast` (`ToastStack`, `useToasts`) | `useToasts({ duration })` returns `{ toasts, push, dismiss }`; `ToastStack` renders `toasts` + `onDismiss` |
| | `Tooltip` | `text`, `side` (`top|bottom`) |
| **Forms (7)** | `Checkbox` | `label`, `element` |
| | `Field` | `label`, `hint`, `error`, `required`, `element`, `underline`, `id` |
| | `Input` | `label`, `hint`, `error`, `required`, `element`, `underline` |
| | `SegmentedControl` | `options`, `value`, `defaultValue`, `onChange`, `ariaLabel`, `element`, `size` (`sm|md`), `fullWidth` |
| | `Select` | `label`, `options`, `hint`, `error`, `required`, `element`, `underline` |
| | `Textarea` | `label`, `rows`, `hint`, `error`, `required`, `element`, `underline` |
| | `ToggleSwitch` | `label`, `element`, `id` |
| **Marketing (3)** | `Hero` | `layout` (`centered-aura|split-stage|editorial-left`), `lighting` (`radial-aura|plasma-mesh|directional`), `eyebrow`, `title`, `subtitle`, `actions`, `media`, `embedded`, `glowTitle`, `parallaxHalo` |
| | `PricingCard` | `tier`, `name`, `price`, `period`, `description`, `features`, `action`, `featured`, `spotlight`, `ribbon`, `element` |
| | `TestimonialCard` | `quote`, `author`, `role`, `avatar` |
| **Navigation (9)** | `Breadcrumb` | `items` (`{ label, href? }[]`), `separator` |
| | `CommandPalette` | Native `<dialog>`; `open`, `onClose`, `onToggle`, `items`, `onSelect`, `placeholder`, `emptyMessage`, `title`, `element`, `shortcut` |
| | `DashboardShell` | `layout` (`rail-canvas|sidebar-split`), `navItems`, `activeId`, `onNavigate`, `brand`, `header`, `actions`, `aura`, `embedded`, `element` |
| | `Menu` | `label`, `items`, `element`, `side` (`bottom|top`), `align` (`start|end`), `trigger` |
| | `NavLink` | `active`, `href` |
| | `Navbar` | `variant` (`floating-pill|full-bar`), `brand`, `brandHref`, `actions`, `glass`, `scrolled`, `embedded` |
| | `Sidebar` | `as` (`aside|nav|div`), `header`, `footer` |
| | `SidebarItem` | `active`, `icon`, `href` |
| | `Tabs` | `items`, `value`, `defaultValue`, `onChange`, `element`, `variant` (`pill-slide|underline`), `activation` (`auto|manual`), `ariaLabel` |

## Extension: Motion Matrix & Skill Precedence

All elements share one calm, five-state energy flow (`data-energy-state="idle|focus|active|complete|error"`, fail-open without JS). Motion degrades gracefully under `prefers-reduced-motion: reduce`: keep opacity, color, and `data-energy-state` border cues while dropping spatial travel, stagger delays, parallax, tilt, scroll-scrubs, and continuous sweeps/orbits.

| Context / Frequency | Duration Budget | Easing & Rules |
| :--- | :--- | :--- |
| **Keyboard & 100+x/day** | `0ms` | Instant state swap; no transitions or staggers. |
| **Product UI: frequent** (hover, press, tooltips, popovers, dropdowns, toggles) | `< 300ms`: `--duration-instant` (`120ms`), `--duration-fast` (`240ms`) | Enter and in-place exit use `--ease-enter` (`0.7x` on exit = `168ms`). |
| **Product UI: occasional overlays** (modals, drawers, toasts) | `--duration-base` (`320ms`) to `--duration-moderate` (`500ms`) | In-place exits use `--ease-enter` (`0.7x`); off-screen exits (`toast-out`, `page-out`) use `--ease-exit` (`0.7x`). |
| **Marketing / rare moments** (heroes, scroll reveals, `[data-choreo]`, `[data-clip-reveal]`, `[data-scroll-reveal]`) | `--duration-slow` (`560ms`) to `--duration-slower` (`1100ms`) | `24px` rise, `75ms` `--choreo-step`, capped at 5 steps (`--i <= 5`). |

- **GPU-composited only:** Animate `transform` and `opacity` by default. Exceptions: `clip-path`, `grid-template-rows` / measured accordion height, `filter: blur()` (`<= 20px`), SVG `stroke-dashoffset`, `<= 240ms` color/border cues, and single featured/active `background-position` sweeps.
- **Scroll-scrub & hold rules:** Native `@supports (animation-timeline: view())` and `scroll()` primitives must use `linear`. `[data-hold-fill]` uses `linear` during hold and `--duration-fast var(--ease-enter)` on cancel.
- **Skill precedence:** When global QA or motion skills (`improve-animations`, `mobile-native`, `fix-layout-shift`, `break-ui`, `animation-vocabulary`, `gsap`) run inside an Elemental Design repo, Elemental tokens (`--duration-*`, `--ease-*`, `--travel-*`, `[data-choreo]`, `data-energy-state`, max 1 `.edge-light` per view) win over external curves, raw durations, or blanket loop removals.
- **Canonical `aether` alias:** Prefer `aether` (`--aether-glow-rgb`, `--aether-text`, `.element-aether`, `element="aether"`); `avatar` stays synced as a backwards-compatible alias.

## Repository Reference

Read only what the current task requires:
- [`DESIGN.md`](../../DESIGN.md): single source of truth for Stitch YAML tokens, Luminous Obsidian rules, locked v3 defaults, provenance, and system governance.
- [`decisions.md`](../../decisions.md): newest-first log of architectural decisions and shipped slices.
- [`design-system/components/`](../../design-system/components/): `.d.ts` props contracts and `.prompt.md` notes for all 32 primitives and layout blocks.
- [`src/index.css`](../../src/index.css) and `src/*.css`: single authored CSS source of truth (Tailwind v4 + materials + motion).
- [`design-system/styles.css`](../../design-system/styles.css) and `design-system/assets/motion.js`: generated plain-CSS bundle (`npm run build:ds`) and fail-open motion runtime.
- [`site/`](../../site/): React showcase and Taste Lab (`/`, `/foundations`, `/components`, `/taste`).
