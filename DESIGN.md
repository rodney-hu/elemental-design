---
version: alpha
name: Elemental Design
description: "Modern quiet-luxury Luminous Obsidian design system v3 for Tailwind CSS v4: single-source CSS, deep specular dark surfaces, crisp warm alabaster light mode, sans-only display, locked Pass 1/Pass 2 lighting and taste defaults, monochrome 1.5px Lucide icons, unified five-state energy motion, and 32 accessible React primitives and layout blocks."
colors:
  primary: "#aa0000"
  secondary: "#0088e0"
  tertiary: "#27ae34"
  neutral: "#969696"
  surface: "#0f1014"
  on-surface: "#f3f4f6"
  error: "#aa0000"
  surface-void: "#030304"
  surface-base: "#0f1014"
  surface-raised: "#181a20"
  surface-elevated: "#21242c"
  surface-overlay: "#2a2e38"
  light-surface-void: "#f6f5f2"
  light-surface-base: "#ffffff"
  light-surface-raised: "#efede9"
  light-surface-elevated: "#f8f7f4"
  light-surface-overlay: "#ffffff"
  light-text-primary: "#141416"
  light-text-secondary: "#4b4a50"
  light-text-muted: "#5c5b62"
  light-border-subtle: "#e8e6e2"
  light-border-default: "#d6d3ce"
  light-border-strong: "#a8a49e"
  light-air-text: "#6e5900"
  text-primary: "#f3f4f6"
  text-secondary: "#9ca3af"
  text-muted: "#969696"
  text-disabled: "#444444"
  border-subtle: "#1a1c22"
  border-default: "#282b34"
  border-strong: "#3a3e4a"
  on-fill: "#ffffff"
  ink: "#0d0d0d"
  fire-300: "#f76d6d"
  fire-400: "#dd3333"
  fire-500: "#aa0000"
  fire-600: "#8f0000"
  fire-glow: "#e01010"
  fire-text: "#dd3333"
  fire-link: "#dd3333"
  water-300: "#4db8ff"
  water-500: "#0088e0"
  water-600: "#006db3"
  water-700: "#005289"
  water-glow: "#00bfff"
  water-text: "#4db8ff"
  earth-300: "#4cd964"
  earth-500: "#27ae34"
  earth-600: "#1f8c2a"
  earth-700: "#186b20"
  earth-800: "#114e18"
  earth-glow: "#4cd964"
  earth-text: "#4cd964"
  air-400: "#ffd700"
  air-500: "#e6bf00"
  air-600: "#b89700"
  air-700: "#8a7100"
  air-glow: "#ffd700"
  air-text: "#ffd700"
  avatar-glow: "#00ffff"
  avatar-text: "#00ffff"
  avatar-amber: "#ffcc00"
  danger-text: "#dd3333"
typography:
  headline-display:
    fontFamily: Inter
    fontSize: 5rem
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: Inter
    fontSize: 3rem
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: -0.03em
  headline-md:
    fontFamily: Inter
    fontSize: 2rem
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.03em
  headline-sm:
    fontFamily: Inter
    fontSize: 1.5rem
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.03em
  headline-xs:
    fontFamily: Inter
    fontSize: 1.35rem
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.03em
  brush-heading:
    fontFamily: Elemental Brush
    fontSize: 1.75rem
    fontWeight: 400
    lineHeight: 1.18
    letterSpacing: 0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: Inter
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Inter
    fontSize: 0.8125rem
    fontWeight: 400
    lineHeight: 1.5
  label-md:
    fontFamily: Inter
    fontSize: 0.8125rem
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Inter
    fontSize: 0.75rem
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: 0.05em
  code:
    fontFamily: JetBrains Mono
    fontSize: 0.8125rem
    fontWeight: 400
    lineHeight: 1.5
  stat-value:
    fontFamily: Inter
    fontSize: 2rem
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.03em
    fontFeature: "tnum"
rounded:
  none: 0px
  sm: 4px
  md: 6px
  lg: 10px
  xl: 12px
  full: 9999px
spacing:
  xs: 0.25rem
  sm: 0.5rem
  md: 1rem
  lg: 1.5rem
  xl: 2rem
  2xl: 3rem
  3xl: 4rem
  section: 6rem
  gutter: 1.5rem
  max-width-content: 80rem
  max-width-prose: 680px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-fill}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 0.625rem
  button-primary-hover:
    backgroundColor: "{colors.fire-400}"
    textColor: "{colors.on-fill}"
  button-secondary:
    backgroundColor: "{colors.water-700}"
    textColor: "{colors.on-fill}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 0.625rem
  button-outline:
    backgroundColor: "{colors.surface-base}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 0.625rem
  button-ghost:
    backgroundColor: "{colors.surface-void}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 0.625rem
  button-danger:
    backgroundColor: "{colors.error}"
    textColor: "{colors.on-fill}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 0.625rem
  card:
    backgroundColor: "{colors.surface-base}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.lg}"
    padding: 1.5rem
  card-raised:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.lg}"
    padding: 1.5rem
  input:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 0.625rem
  badge:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-fill}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 0.25rem
  modal:
    backgroundColor: "{colors.surface-elevated}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.xl}"
    padding: 2rem
    width: 540px
  tooltip:
    backgroundColor: "{colors.surface-overlay}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: 0.375rem
  navbar:
    backgroundColor: "{colors.surface-base}"
    textColor: "{colors.text-primary}"
    padding: 1rem
  sidebar:
    backgroundColor: "{colors.surface-base}"
    textColor: "{colors.text-secondary}"
    padding: 1.5rem
    width: 260px
  stat-card:
    backgroundColor: "{colors.surface-base}"
    textColor: "{colors.text-primary}"
    typography: "{typography.stat-value}"
    rounded: "{rounded.lg}"
    padding: 1.25rem
---

# Elemental Design

## Overview

Elemental Design is a **Luminous Obsidian Minimalism** design system for web apps, dashboards, landing pages, and standalone UI blocks. All authored CSS lives once in `src/*.css` (Tailwind CSS v4), and `npm run build:ds` generates the plain-CSS bundle at `design-system/styles.css` (`elemental-design/tokens.css`).

- **Visual philosophy (Obsidian & Energy):** Energy is never created or destroyed; it transforms, flows, and radiates. Deep obsidian surfaces and generous negative space carry ~90% of every view, while color behaves as contained bottom-up light (radial aura, subsurface scattering, crisp `1px` specular edges, and controlled perimeter glow) rather than flat paint or loud neon.
- **Audience & tone:** Builders, founders, and operators who want quiet, disciplined, architectural interfaces. Copy is direct, grounded, and systems-first ("Activate Core", "Read Spec", "Begin Sequence"), avoiding corporate filler and literal fandom cosplay.
- **Elemental modes (abstracted, single-scope):** **Fire** (`#aa0000`) is the default dominant element; **Water** (`#0088e0`), **Earth** (`#27ae34`), and **Air** (`#e6bf00`) act as switchable view scopes or micro-semantic status signals; **Aether** (also aliased as `avatar`, `#00ffff`) is reserved for one peak transition or focal moment per view.
- **Themes:** Dark obsidian is the default (`:root`). Adding `.light` switches surfaces to warm alabaster (`#f6f5f2` to `#ffffff`) with dark ink and airy soft-tinted washes so luminous energy stays crisp in daylight.

## Style Foundations

- **Visual style:** modern-quiet-luxury, luminous-obsidian, minimalist, dark-first, specular-depth, bottom-up-energy, single-hue-scope, high-contrast, warm-alabaster-light
- **Typography scale:** 12/13/16/17/21.6/24/28/32/48/80
- **Typography fonts:** primary=Inter, display=Inter, brush=Elemental Brush (optional accent extension), mono=JetBrains Mono
- **Typography weights:** 400, 500, 600, 700, 800
- **Color palette:** Deep obsidian surfaces with 90/8/2 single-element dominance (Fire default) and neutral-backed elemental-outline semantic badges
- **Spacing scale:** 4px baseline grid (4/8/16/24/32/48/64/96)

## Colors

All colors are authored ONCE as space-separated RGB channel triplets (`--fire-500-rgb: 170 0 0`) in `src/elemental-preset.css` (dark) and `src/index.css` (`.light`). `npm run build:ds` compiles them into `design-system/styles.css`, and `scripts/check-tokens.mjs` enforces 1:1 sync with zero raw `#hex` literals in CSS.

- **Primary (`#aa0000`, Fire, observed):** Brand anchor, primary CTA fills (`--color-fire-500` → `--color-fire-400`), active borders, and glows (`--color-fire-glow: #e01010`).
- **Secondary (`#0088e0`, Water, observed):** Informational accents, secondary badges, alerts, and `.element-water` scopes (`--color-water-glow: #00bfff`).
- **Tertiary (`#27ae34`, Earth, observed):** Success states, positive deltas, and `.element-earth` scopes (`--color-earth-glow: #4cd964`, toned down from legacy neon `#39ff14`).
- **Air (`#e6bf00`, observed):** Warning and highlight states; filled Air buttons use dark ink (`#0d0d0d`) on `#b89700`–`#e6bf00` for contrast.
- **Elemental State (`#00ffff`, Avatar / Aether, observed):** One restrained cyan highlight (`aether`) per view.
- **Neutral & Registry Aliases (`neutral: #969696`, `error: #aa0000`, `success` → `earth`, `warning` → `air`, `info` → `water`, derived):** Registry aliases mapped from `text-muted`, `fire-500`, and element tokens.
- **Surfaces (dark Deep Void Specular Obsidian → `.light` editorial warm alabaster, observed 5-tier luminance scale):**
  - `void` `#030304` → `#f6f5f2` (page canvas)
  - `base` `#0f1014` → `#ffffff` (resting cards, navbar, sidebar)
  - `raised` `#181a20` → `#efede9` (recessed inputs, wells, table headers)
  - `elevated` `#21242c` → `#f8f7f4` (modals, sheets, toggle tracks)
  - `overlay` `#2a2e38` → `#ffffff` (tooltips, popovers, mobile nav drawer)
- **Translucent theme tokens:** `--surface-nav`, `--surface-glass`, `--surface-glass-border`, and `--surface-scrim` derive from active surface triplets and flip automatically under `.light`.
- **WCAG AA Fire Text Rule:** `fire-500` (`#aa0000`) is reserved for solid button fills, light-mode `2px` card top borders, and `.light` alabaster text (`>= 6.0:1`). On dark surfaces, `--fire-text`, `--fire-link`, `--danger-text`, and `--danger-link` use true Fire red **`#dd3333`** (`221 51 51`, matching `fire-400`), eliminating salmon-pink shift. `#dd3333` clears WCAG 2.1 AA normal text (`4.51:1`) on `surface-void` (`#030304`) and AA large text (`>= 3.40:1`) on `surface-base` through `surface-elevated`; small text and inline links on raised dark cards/modals/tables stay neutral `--color-text-primary` (with a `var(--color-fire-400)` underline on inline links). Under `.light`, `--air-text` shifts to `#6e5900` (`>= 5.2:1` across all alabaster surfaces and tints).

## Element Scope & Color Budget

Every view enforces strict chromatic restraint so elemental colors never collide into rainbow clutter:

- **Single Dominant Element per View:** Views default to **Fire** (`:root`). A page or full-bleed section may declare one alternative dominant scope (`.element-water`, `.element-earth`, `.element-air`, or `.element-aether` / `.element-avatar`), which shifts its rising bottom-up ambient halo, featured plane rim, primary CTA, active kicker pill, and pointer-lit borders together.
- **90 / 8 / 2 Color Budget:**
  - **~90% Obsidian & Neutral Ink:** Deep void canvas, floating dark planes, crisp `1px` neutral/specular borders, and high-contrast typography. Resting cards never carry colored fills.
  - **~8% Single Dominant Element:** Rising bottom-up thermal halo, one primary `solid` CTA, active kicker/scope pill, and the single featured section's dual-layer glow.
  - **~2% Cross-Element Micro-Semantics (Neutral-Backed Elemental Outlines):** Status indicators for other elements (`Earth` success, `Water` info, `Air` warning, `Fire` danger) render on **neutral pills with a `1px` elemental outline and no inner dot** (`Badge` `dot`, prop name kept for backwards compatibility), and inline alerts stay on neutral obsidian with a `2px` left semantic edge (`Alert` `neutral`). Never paint competing colored card backgrounds, secondary halos, or mismatched hero + CTA elements in the same viewport.
- **Aether (`avatar`) Reserve:** Used for at most one radiant transition or peak focal state per view, never stacked with another element's halo.

## Typography

Core 2-font architectural stack (**Modern Quiet-Luxury Sans**): `Inter` (`400`-`800`, `-0.03em` display tracking) for hero authority, interface headings, body copy, and tabular stats, plus `JetBrains Mono` for uppercase metadata, kickers, and code. `Elemental Brush` remains an optional separate export (`elemental-design/brush.css`). `Inter` and `JetBrains Mono` load from Google Fonts.

- **Hero Display (`--font-hero`):** `Inter` `800` for `.hero-title` (sans-only). Uses fluid `clamp(2.75rem, 6.5vw, 5rem)` (`1.1` line-height, `-0.03em` tracking); `headline-display` in front matter captures the desktop `5rem` ceiling (derived).
- **Locked v3 Editorial Display & Helpers (Pass 2 Taste Lab defaults):**
  - `.display-editorial`: `clamp(1.75rem, 3.2vw, 2.25rem)`, `800` weight, compressed `-0.045em` tracking (also applied to embedded `Hero` blocks).
  - `.kicker-pill`: framed mono pill (`JetBrains Mono`, `0.75rem`, uppercase, active elemental tint, border, and subtle inner glow, `--radius-full`, white ink on dark and `--element-text` on `.light`). Applied automatically to string `Hero` `eyebrow` values.
  - `.kpi-sans`: Display Sans (`Inter`, `700`, `font-variant-numeric: tabular-nums`, `--tracking-display`) for clean KPI figures.
- **Headings & UI (`--font-display` / `--font-body`):** `Inter` (`400`-`800`). Section headings and tabular stat figures use `700` with `-0.03em` tracking; body prose defaults to `1rem` (`16px`) at `1.6` line-height.
- **Labels & Table Headers:** Uppercase `JetBrains Mono` or `Inter` at `0.75rem`-`0.8125rem` with `0.05em`-`0.08em` letter-spacing (`0.02em` on badges).
- **Code & Numerals (`--font-mono`):** `JetBrains Mono` for token names, kickers, and code blocks; stat figures use tabular numerals (`font-variant-numeric: tabular-nums`).
- **Optional Accent Extension (`--font-brush`):** `Elemental Brush` (`400`, `1.18` line-height, `0.01em` tracking) via `.brush` is demoted from core UI to an optional expressive editorial/brand accent. When opted in, restrict it to standalone single-line headings at `1.75rem` and up. Never bold, italic, use inside core SaaS chrome, or mix inline inside an `Inter` heading.

## Layout

- **Page container:** Centered `80rem` (`--max-width-content`) max width with `1.5rem` (`--gutter-page`) horizontal gutters and `6rem` (`--gutter-section`) vertical rhythm between sections.
- **Prose & overlays:** Hero subtitles cap at `680px` (`--max-width-prose`); modals cap at `540px` (`90%` width on mobile).
- **Navigation chrome:** `Navbar` defaults to the locked v3 `floating-pill` translucent capsule on desktop (`>= 900px`), with `variant="full-bar"` sticky edge-to-edge mode (`top: 0; z-index: 50`, collapsing into a mobile drawer below `900px`). `DashboardShell` defaults to `rail-canvas` (`3.75rem` slim icon rail on desktop, compact horizontal strip below `768px`) with optional `sidebar-split` mode. Fixed `.sidebar` is `260px` wide at `100vh`. Overlays render at `z-index: 100` (and native `<dialog>` top layer for `CommandPalette` and `Drawer`).
- **Bento rhythm:** `BentoGrid` defaults to `asymmetric-2-1` layout and `standard` density; spans collapse cleanly to 1 column below `768px`.
- **Surface density:** Limit any single view to two surface tiers (`void` page background + `base` or `raised` cards).

## Elevation & Depth

Hierarchy relies on layered surfaces (`layered` obsidian default), colored two-stop halos, and crisp 1px top highlights rather than heavy opaque drop shadows.

- **Colored Halos (`.glow-*` / `--shadow-*`):** A tight `20px` core in the element's `-glow` step (`35%` alpha) plus a `60px` ambient bloom in its `500` step (`18%` alpha), scaled by `--glow-strength` (`1` dark, `0.55` light). In `.light` mode on warm alabaster, halos shift into airy soft-tinted washes with hairline neutral borders (`rgba(20, 20, 22, 0.08)`).
- **Elevation Scale (`.elevation-0` through `.elevation-4`):** Stacks a `1px` top inner highlight (`--edge-highlight`), a key shadow, and an ambient shadow: `0` flat, `1` resting card, `2` raised/hovered card (`.elevation-lift` animates `1` → `3` on hover), `3` popover/dropdown, `4` modal. Compose with element glows via `--elevation-glow`.
- **Glass Tiers:** `.glass-thin` (`8px` blur, chips/tooltips), `.glass` (`16px` blur, cards/nav), `.glass-thick` (`28px` blur, modals/sheets) with backdrop saturation.

## Shapes

- **Tight Radius Scale (`soft` default):** `4px` (`sm`, checkboxes/nav links/tooltips), `6px` (`md`, buttons/inputs), `10px` (`lg`, cards/stat cards/tables), `12px` (`xl`, modals/pricing cards). Only badges, kicker pills, and toggle switches use `9999px` (`full`). Never round cards past `12px`.
- **1px Border Cadence (`framed` default):** Neutral borders step from `--color-border-subtle` (`#1a1c22` dark / `#e8e6e2` light) to `default` (`#282b34` / `#d6d3ce`) and `strong` (`#3a3e4a` / `#a8a49e`). Elemental containers use `30%` alpha borders that brighten to `70%` on hover; solid buttons carry a `15%` white top/inner edge (`--fill-edge`).
- **Directional Accents:** Elemental cards carry a crisp `2px` top border (`--color-fire-400` dark / `--color-fire-500` light on `.card-fire` and `.card-danger`, mirrored across Water/Earth/Air/Aether). Left-border accents appear on `.sidebar-item-active` (`3px solid var(--color-fire-500)`) and neutral inline alerts/errors (`2px` semantic bar).

## Components

32 React primitives and layout blocks live in `design-system/components/`, each backed by a `.d.ts` props contract, a `.prompt.md` usage guide, and matching classes in `src/elemental-components.css` and `src/elemental-materials.css`.

| Group | Components |
| :--- | :--- |
| `core` (3) | `Button`, `Badge`, `Card` |
| `forms` (7) | `Field`, `Input`, `Textarea`, `Select`, `Checkbox`, `ToggleSwitch`, `SegmentedControl` |
| `navigation` (9) | `Navbar`, `NavLink`, `Menu`, `Sidebar`, `SidebarItem`, `Breadcrumb`, `Tabs`, `CommandPalette`, `DashboardShell` |
| `data` (3) | `StatCard`, `DataTable`, `BentoGrid` (`BentoTile`) |
| `feedback` (7) | `Alert`, `Toast` (`ToastStack`, `useToasts`), `Modal`, `Tooltip`, `Drawer`, `EmptyState`, `Skeleton` |
| `marketing` (3) | `Hero`, `PricingCard`, `TestimonialCard` |

- **Locked v3 component defaults:** `Hero` (`layout="centered-aura"`, `lighting="radial-aura"`), `Navbar` (`variant="floating-pill"`), `DashboardShell` (`layout="rail-canvas"`), `BentoGrid` (`layout="asymmetric-2-1"`, `density="standard"`), `Tabs` (`variant="pill-slide"`), `SegmentedControl` (compositor-only sliding pill), `Button` (`status="idle|loading|complete"` inline-swap morph with `Loader2`/`Check`), and `Skeleton` (`calm` `500ms` pace).
- **Native `<dialog>` overlays:** `CommandPalette` (`Cmd/Ctrl+K` shortcut) and `Drawer` use native `showModal()` with `closedby="any"` plus a bounding-rect light-dismiss fallback and `overscroll-behavior: contain`.
- **Unified color API:** Pass `element="fire|water|earth|air|aether|avatar|success|warning|info|danger"` (`success` → `earth`, `warning` → `air`, `info` → `water`, `aether` → `avatar`). Colored-by-nature components (`Button`, `Badge`, `Alert`, `Hero`, `PricingCard`, form controls) default to `fire`; containers (`Card`, `StatCard`) default to neutral.
- **Style variants:** `Button` takes `variant="solid|outline|ghost"`; `Card` takes `variant="base|raised|glass"`.
- **Accessibility built in:** `Field` links labels, hints, and `aria-invalid` errors; `Button` `status="loading"` (or legacy `loading={true}`) sets `aria-busy` without losing focus; `Modal`, `Drawer`, and `CommandPalette` trap focus and close on `Escape`; focus-visible outlines use a `2px` fire ring (`--color-fire-400`).

## Do's and Don'ts

- **Do** enforce one dominant element per view (defaulting to Fire) under the `90/8/2` color budget: ~90% obsidian & neutral ink, ~8% active element, ~2% neutral-backed elemental-outline semantic signals. `[design-review]`
- **Do** keep one primary `solid` CTA per screen matching the active element scope; use `outline` or `ghost` for secondary actions. `[design-review]`
- **Do** use `void` for the page canvas and `base` or `raised` for floating planes (max two background surfaces per view, open negative space with no visible grid rails). `[design-review]`
- **Do** keep standard interactive card interiors pure dark obsidian and light only their outer `1.5px` perimeter rim on hover; reserve dual-layer (`.surface-radial-aura` + `.surface-subsurface` or `featured`) light for one featured section per view. `[design-review]`
- **Do** use `--fire-text` (`#dd3333` dark on `surface-void` or large text, neutral `--color-text-primary` for small text on raised dark cards; `#aa0000` light) and AA-compliant solid button fills (`>= 4.5:1`); reserve `fire-500` (`#aa0000`) on dark for solid CTA fills and structural borders. `[guard: check-design-md]`
- **Do** author every color once as an `--*-rgb` triplet in `src/`, generate `design-system/styles.css` via `npm run build:ds`, and keep `DESIGN.md` and `skills/elemental-design/SKILL.md` in 1:1 parity (`npm run build`). `[guard: check-tokens + check-design-md]`
- **Do** use `lucide-react` monochrome `1.5px` stroke icons only when functional chrome needs them (`strokeWidth={1.5}`, `currentColor` or `var(--color-text-*)`, no fill). `[guard: check-tokens + elemental-check]`
- **Do** keep frequent Product UI transitions under `300ms` (`--duration-instant` `120ms`, `--duration-fast` `240ms`), use `0ms` on keyboard-triggered or 100+x/day actions, and reserve `--duration-slow` (`560ms`) / `--duration-slower` (`1100ms`) for marketing reveals and heroes. `[design-review]`
- **Do** degrade motion gracefully under `prefers-reduced-motion: reduce`: keep opacity, color, and `data-energy-state` border cues while dropping spatial travel, stagger delays, parallax, tilt, scroll-scrubs, and continuous sweeps/orbits. `[design-review]`
- **Do** gate `:hover` transforms/lifts behind `@media (hover: hover) and (pointer: fine)` while keeping `:active` press feedback (`--ui-press-scale: 0.975`) ungated for touch devices. `[design-review]`
- **Don't** mix multiple dominant element halos, competing colored card fills, or mismatched hero + primary CTA elements in the same view. `[design-review]`
- **Don't** use `Elemental Brush` in core product chrome, mix `.brush` inline inside an `Inter` heading, or apply it to labels, body copy, numbers, or below `1.75rem`. `[guard: check-tokens]`
- **Don't** use jarring legacy animations (`steps(1)` `ember-flicker`, rainbow `avatar-state-cycle`, `earth-rumble` click shake, or particle bursts) on standard UI controls. `[design-review]`
- **Don't** combine `.border-gradient`, `.edge-light`, and `[data-spotlight]` on the same element (all three draw on `::before`). Never apply `[data-spotlight]` to `.gradient-*` backgrounds. `[guard: check-tokens]`
- **Don't** use `.edge-light` on more than one featured surface per view, or stack `data-reveal`, `data-tilt`, and `.motion-gradient-drift` on a single element. `[design-review]`
- **Don't** import other icon libraries (`react-icons`, `@heroicons`, `@fortawesome`, `react-feather`, `@tabler/icons`, `@radix-ui/react-icons`, `phosphor-react`), omit `strokeWidth={1.5}` on Lucide icons, add decorative icon-in-box grids on every card, or place emojis in UI labels. `[guard: check-tokens + elemental-check]`
- **Don't** write raw `ease`, `.3s`, or literal `#hex` / `rgba()` values inside component CSS/JSX or duplicate raw hexes in READMEs; reference tokens for all motion and color values. `[guard: check-tokens + check-docs]`
- **Don't** write `transition: all` (or omit the transitioned property), animate layout properties (`width`, `height`, `top`, `right`, `bottom`, `left`, `margin`, `padding`, `border-width`, `font-size`), or animate entrances from `scale(0)`. `[guard: check-tokens]`
- **Don't** apply `--ease-spring` to large surfaces (cards, modals, sections, page transitions, error states); reserve it for small tactile controls and rare state confirmations (`ToggleSwitch`, `Checkbox`, `StatCard` delta). `[design-review]`

## Glows & Materials

All material utilities in `src/elemental-materials.css` (compiled into `design-system/styles.css`) are opt-in and follow the **Ascending Flame Core** light model:

- **Locked v3 Pass 1 Lighting Stack:**
  - **Primary default (max 1 featured surface per view):** `.surface-radial-aura` (bottom-up radial aura anchored at `50% 108%`) + `.surface-subsurface` (`1px` overhead white specular highlight + bottom subsurface glow). Used by default on `Hero` (`lighting="radial-aura"`) and `BentoTile` (`featured`).
  - **Alternate stack:** `.surface-plasma-mesh` (full-plane `color-mix` elemental fill with drifting radial lobes, tuned for `>= 4.5:1` contrast) + `.surface-subsurface` (`Hero` `lighting="plasma-mesh"`).
  - **Optional modifiers:** `.surface-backlit` (ambient drop glow) and `.surface-bloom` (inset + outer halation).
- **Classic Directional Hero & Backdrop Gradients:** `Hero` `lighting="directional"` and `.bg-halo-*` utilities use top-anchored vertical `linear-gradient` washes (`0.28` / `0.11` dark, `0.13` / `0.045` light) over stepped surface tiers (`surface-base` to `surface-void`), fading cleanly by `46%–48%`. Pair desktop full-bar hero views with `.navbar-blend` so the top bar merges seamlessly at scroll `0` and restores frosted glass on scroll (`.elevation-2`). Display headlines and KPI digits stay razor sharp with zero colored `text-shadow` bloom by default (`Hero` `glowTitle={false}`).
- **Split Flow Placement (Featured vs. Interactive):**
  - **Featured Section (max 1 per view):** Dual-layer physical light combining a breathing external under-aura, a subtle `7s` traveling `1px` outer perimeter rim, and a whisper-quiet `8-11%` internal bottom-up glass reflection.
  - **Standard Interactive Planes (cards, tiles):** External perimeter rim only. Card interiors remain pure calm dark obsidian for maximum legibility; hover illuminates only the outer `1.5px` border nearest the pointer (zero internal color wash).
- **Glass & Grain:** `.glass-thin` (`8px`), `.glass` (`16px`), `.glass-thick` (`28px`), and optional `.grain` (`7%` dark / `4%` light) for heroes and large panels.

## Motion & Interaction States

`src/elemental-motion.css`, `src/elemental-materials.css`, and `design-system/assets/motion.js` implement **one unified, calm, five-state energy flow** (`idle`, `focus`, `active`, `complete`, `error`). Element color scopes shift hue only; motion physics stay constant across Fire, Water, Earth, Air, and Aether. All motion fails open if JS is absent and degrades gracefully under `prefers-reduced-motion: reduce`: opacity, color, and `data-energy-state` border cues remain legible while spatial travel, stagger delays, parallax, 3D tilt, scroll-scrubs, and continuous sweeps/orbits collapse cleanly.

The `idle` breathing/sweep and `.edge-light` orbit are brand-signature exceptions restricted to at most **1 featured surface per view** (plus `active` loading states). Never apply infinite loops to repeating rows, badges, or standard resting cards.

| State | Trigger | Timing / Cycle | Behavior |
| :--- | :--- | :--- | :--- |
| **`idle`** | Resting featured surface | `6000ms` (`--duration-energy-idle`) | Calm bottom-up thermal halo (`50% 104%`, `luminous-breathe`); zero drift or float on resting cards. |
| **`focus`** | Hover, `focus-visible`, input focus | `4200ms` cycle / `240ms` lift (`--ease-enter`) | Outer `1.5px` perimeter rim lights nearest the pointer; `-2px` lift; diagonal specular sheen on primary CTA. |
| **`active`** | `aria-busy`, loading, async task | `2400ms` cycle / `2800ms` sweep | Soft internal diagonal luminous sweep (`energy-sweep`) while container stays anchored (no bounce or shake). |
| **`complete`** | Save/confirm success | `1100ms` settle (`--duration-energy-complete`) | Calm green border/dot confirmation easing back to `idle`. No confetti or burst particles. |
| **`error`** | Validation fail, failed request | Static (`240ms` color transition) | Border and `2px` left edge shift to `danger-text`. Zero shake (`earth-rumble` retired). |

### Product UI vs. Marketing Motion Matrix

| Context / Frequency | Duration Budget | Easing & Rules |
| :--- | :--- | :--- |
| **Keyboard & 100+x/day** (shortcuts, command palette, rapid tab/row switching) | `0ms` (no animation) | Instant state swap; never add open/close transitions or staggers. |
| **Product UI: frequent** (hover, press, tooltips, popovers, dropdowns, toggles) | `< 300ms`: `--duration-instant` (`120ms`), `--duration-fast` (`240ms`) | Enter and in-place exit use `--ease-enter` (`0.7x` on exit = `168ms`). Press scale (`--ui-press-scale: 0.975`) runs at `120ms`. |
| **Product UI: occasional overlays** (modals, drawers, toasts) | `--duration-base` (`320ms`) to `--duration-moderate` (`500ms`) | In-place modal exit uses `--ease-enter` (`0.7x` = `350ms`); off-screen departures (`toast-out`, `page-out`) use `--ease-exit` (`0.7x`). |
| **Marketing / editorial / rare moments** (hero entrances, scroll reveals, `[data-choreo]`, `[data-clip-reveal]`, `[data-scroll-reveal]`) | `--duration-slow` (`560ms`) to `--duration-slower` (`1100ms`) | `24px` rise, `75ms` choreographed cascade (`--choreo-step`), capped at 5 steps (`--i <= 5`). |

### Motion Engineering Rules

- **Interruptibility:** Rapidly toggled overlays (`.popover`, `.tooltip-text`, toggles) use CSS transitions + `@starting-style` so mid-flight reversals retarget from current values instead of restarting. Closed mounted overlays set `visibility: hidden` and `pointer-events: none`. Reserve `@keyframes` for one-shot or non-reversible motion (`btn-spin`, `field-bloom`, `stat-flash`, `energy-sweep`).
- **GPU-Composited Properties:** Animate `transform` and `opacity` by default. Ban `transition: all` (and omitted transition properties), `scale(0)` entrances (start from `scale(0.9-0.97)` + `opacity: 0`), and layout-property animations (`width`, `height`, `top`, `right`, `bottom`, `left`, `margin`, `padding`, `border-width`, `font-size`). Documented exceptions: `clip-path` reveals/holds, `grid-template-rows` toast-slot collapse or measured accordion height, `filter: blur()` capped at `<= 20px` (for example, `blur(2px)` crossfade masking), SVG `stroke-dashoffset` (`pathLength="100"`), `<= 240ms` color/border state transitions, and single featured/active `background-position` sweeps.
- **Origin & Physicality:** Popovers, dropdowns, menus, and tooltips anchor `transform-origin` to their trigger; modals stay centered.
- **Stagger & Choreography Caps:** One entrance per container (never animate a parent container and stagger its children). `--choreo-step` aligns at `75ms` (`1x --motion-stagger`), `[data-stagger]` caps child index `--i` at `5` (keeping product groups under `~300-375ms`), and exits run simultaneously with `0ms` stagger.
- **`--ease-spring` Scope:** Allowed only on small tactile controls and rare state confirmations (`ToggleSwitch` knob, `Checkbox` pop, `StatCard` delta nudge). Prohibited on cards, modals, sections, page transitions, and error states.
- **Scroll-Scrub `linear` Rule:** Scroll-linked / native `@supports (animation-timeline: view())` and `scroll()` primitives (`[data-scroll-progress]`, `[data-scroll-reveal]`, `[data-scroll-parallax]`) must use `linear` timing so scroll inertia is never double-eased. Hold-to-confirm fills (`[data-hold-fill]`) use asymmetric timing (`linear` during deliberate hold, `--duration-fast var(--ease-enter)` on cancel).
- **Touch & Pointer Gating:** Gate `:hover` transforms, lifts, and sheen behind `@media (hover: hover) and (pointer: fine)`. Keep `:focus-within` and `:active` press feedback ungated, and apply `touch-action: manipulation` + `-webkit-tap-highlight-color: transparent` to tappable controls.

Default click particle bursts and retired per-element motion personalities (`ember-pulse`, `water-flow`, `earth-rumble`, `air-float`, `avatar-state-cycle`, `tide`) are removed.

## Naming & Categorization

Tokens and stylesheets organize into five clear architectural categories:

1. **01 Foundations:** Typography scale, 2-font core (`Inter`, `JetBrains Mono`), spacing ladder (`4px` baseline), radii (`4px`-`12px` + `9999px` pills).
2. **02 Surfaces & Ink:** 5-tier dark obsidian ladder (`void` to `overlay`), 5-tier `.light` alabaster ladder, neutral text & border steps.
3. **03 Elements:** Single-source RGB triplets for `fire` (default), `water`, `earth`, `air`, and `aether` (with `avatar` retained as a backwards-compatible alias).
4. **04 Materials & Light:** Elevation shadows, `1px` top specular highlights, radial aura, subsurface scattering, plasma mesh, backlighting, bloom, external perimeter rims, glass tiers, grain (`src/elemental-materials.css`).
5. **05 Motion & Interaction:** Duration/easing tokens and unified five-state energy flow (`src/elemental-motion.css`).

**Shipped Packaging & Module Layout:**
- Canonical **`aether`** tokens and scopes (`--aether-glow-rgb`, `--aether-text`, `.element-aether`, `element="aether"`) are synced 1:1 with backwards-compatible `avatar` aliases and enforced by `scripts/check-tokens.mjs`.
- `Elemental Brush` (`--font-brush`, `.brush`) ships as an optional accent export (`elemental-design/brush.css` / `src/elemental-brush.css`) outside the core 2-font bundle.
- Single authored CSS lives in `src/*.css` and compiles into `design-system/styles.css` via `npm run build:ds`.

## Iconography & Voice

- **Monochrome `1.5px` Lucide icons only:** `lucide-react` (`>=0.400.0`, optional peer dependency) is the only permitted icon library. Every rendered icon must explicitly pass `strokeWidth={1.5}` (Lucide defaults to `2`), stay monochrome outline (`currentColor` or `var(--color-text-*)`, omit `fill` or pass `fill="none"`), and include `aria-hidden="true"` when paired with text. Reserve icons for functional chrome (navigation rails, command palette, button status morphs, compact controls, and optional `EmptyState`/`Tabs` cues). Never place decorative icon boxes on every card in a grid. Emojis and all other icon packs are banned and fail `check-tokens` and `elemental-check`.
- **Voice & microcopy:** Direct, architectural, and systems-first ("Activate Core", "Inspect Spec", "Begin Sequence"). Avoid corporate buzzwords and literal fandom phrases.
- **System lockup vs. personal brand:** Elemental Design itself renders as plain `Inter` type (`ELEMENTAL DESIGN`). Rodney Hu's personal brand assets and guidelines live separately in `05 Brand assets/` (`rodney-hu/brand-assets`), outside this repo.

## Agent Quick-Start

Install via a versioned tag (`npm install github:rodney-hu/elemental-design#v3.0.0`), import the stylesheet in Tailwind v4, and import React primitives from `elemental-design/components`:

```css
@import "tailwindcss";
@import "elemental-design";
```

```js
import { Button, Card, Badge, BentoGrid, BentoTile, DashboardShell, Hero } from "elemental-design/components";
import "elemental-design/motion.js"; // optional scroll/pointer choreography
```

Or import plain-CSS tokens via `elemental-design/tokens.css`, and opt into the optional brush accent via `elemental-design/brush.css`. Validate any consuming repo with `npx elemental-check ./src`. Load [`skills/elemental-design/SKILL.md`](skills/elemental-design/SKILL.md) for the action-first one-shot UI builder spec, locked Pass 1/Pass 2 defaults, and pattern recipes for all 32 primitives and blocks. Run `npm run check && npm run build && npm run check:a11y` before committing to validate token sync, single-source RGB authoring, motion JS/CSS parity, Lucide `1.5px` monochrome rules, glow/gradient caps, `DESIGN.md` + `SKILL.md` parity, WCAG AA contrast, surface separation, and prop/doc checks.

## Source & Provenance

- **Mode:** Authored System + Token Spec Audit
- **Source:** `https://github.com/rodney-hu/elemental-design` (`src/elemental-preset.css`, `src/elemental-materials.css`, `src/elemental-motion.css`, `src/elemental-components.css`, `src/index.css`, `design-system/components/`)
- **Date:** 2027-01-02
- **Notes:**
  - **Observed (authored source tokens):** All four 10-step element ramps (`fire`, `water`, `earth`, `air`) + `-glow` steps, `avatar-glow` / `avatar-amber`, 5-tier dark & `.light` surfaces, dark/light text & border scales, type faces (`Inter`, `JetBrains Mono`, optional `Elemental Brush`), spacing, radii, lighting stacks, and motion durations/easings are directly authored as single-source tokens in `src/`.
  - **Derived / Inferred aliases:** Front-matter Stitch compatibility keys (`primary`, `secondary`, `tertiary`, `neutral`, `surface`, `on-surface`, `error`), component status aliases (`success`, `warning`, `info`, `danger`), and static `headline-display` (`5rem` ceiling from `clamp(2.75rem, 6.5vw, 5rem)`) are derived from the observed base tokens above.
  - **History:** Architectural changes and superseded decisions live newest-first in [`decisions.md`](decisions.md).
