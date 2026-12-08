---
version: alpha
name: Elemental Design
description: "Dark-first elemental design system for Tailwind CSS v4 (Fire, Water, Earth, Air, Elemental State) with warm parchment light mode."
colors:
  primary: "#aa0000"
  secondary: "#0088e0"
  tertiary: "#27ae34"
  neutral: "#969696"
  surface: "#141414"
  on-surface: "#f0f0f0"
  error: "#aa0000"
  surface-void: "#060606"
  surface-base: "#141414"
  surface-raised: "#1e1e1e"
  surface-elevated: "#272727"
  surface-overlay: "#2f2f2f"
  light-surface-void: "#e4dcd2"
  light-surface-base: "#eee8e0"
  light-surface-raised: "#f6f2ec"
  light-surface-elevated: "#fbf9f6"
  light-surface-overlay: "#ffffff"
  light-text-primary: "#1a1a1a"
  light-text-secondary: "#505050"
  light-text-muted: "#5c5c5c"
  light-border-subtle: "#d9d1c7"
  light-border-default: "#c5bbb0"
  light-border-strong: "#9e9488"
  light-air-text: "#6e5900"
  text-primary: "#f0f0f0"
  text-secondary: "#a0a0a0"
  text-muted: "#969696"
  text-disabled: "#444444"
  border-subtle: "#1f1f1f"
  border-default: "#2a2a2a"
  border-strong: "#3a3a3a"
  on-fill: "#ffffff"
  ink: "#0d0d0d"
  fire-300: "#f76d6d"
  fire-400: "#dd3333"
  fire-500: "#aa0000"
  fire-600: "#8f0000"
  fire-glow: "#e01010"
  fire-text: "#ff6060"
  fire-link: "#ff6060"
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
  earth-glow: "#39ff14"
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
  danger-text: "#ff6060"
typography:
  headline-display:
    fontFamily: Cinzel
    fontSize: 5rem
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 3rem
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 2rem
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.02em
  headline-sm:
    fontFamily: Inter
    fontSize: 1.5rem
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.02em
  headline-xs:
    fontFamily: Inter
    fontSize: 1.35rem
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.02em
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
    letterSpacing: -0.02em
    fontFeature: "tnum"
rounded:
  none: 0px
  sm: 4px
  md: 6px
  lg: 8px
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
    textColor: "{colors.fire-text}"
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

Elemental Design is a dark-first design system for web apps, landing pages, and SaaS tools built on Tailwind CSS v4 (`src/`) and plain CSS custom properties (`design-system/tokens/`). Depth comes from five near-black surface tiers and colored elemental halos rather than heavy drop shadows.

- **Audience & tone:** Builders and operators who want disciplined, cinematic interfaces. Copy is direct, imperative, and lightly in-world ("Unleash Fire", "Visit Sanctuary"), avoiding corporate filler.
- **Elemental system:** **Fire** (`#aa0000`) is the primary brand and CTA accent; **Water** (`#0088e0`, info), **Earth** (`#27ae34`, success), and **Air** (`#e6bf00`, warning) carry semantic states; **Elemental State** (`avatar`, `#00ffff`) is reserved for one hero moment per view.
- **Themes:** Dark mode is the default (`:root`). Adding `.light` switches surfaces to warm parchment (`#e4dcd2` → `#ffffff`) with dark ink and earth-toned borders.

## Colors

All colors are authored ONCE as space-separated RGB channel triplets (`--fire-500-rgb: 170 0 0`) in `src/elemental-preset.css` (mirrored 1:1 in `design-system/tokens/colors.css` and `surfaces.css` and enforced by `npm run build`). Every solid `rgb(var(--*-rgb))` token, semantic `-text` step, and translucent surface derives from those triplets with zero raw `#hex` literals in CSS.

- **Primary (`#aa0000`, Fire, observed):** Brand anchor, primary CTA fills (`--color-fire-500` → `--color-fire-400`), active borders, and glows (`--color-fire-glow: #e01010`).
- **Secondary (`#0088e0`, Water, observed):** Informational accents, secondary badges, alerts, and `.element-water` scopes (`--color-water-glow: #00bfff`).
- **Tertiary (`#27ae34`, Earth, observed):** Success states, positive deltas, and `.element-earth` scopes (`--color-earth-glow: #39ff14`).
- **Air (`#e6bf00`, observed):** Warning and highlight states; filled Air buttons use dark ink (`#0d0d0d`) on `#b89700`–`#e6bf00` for contrast.
- **Elemental State (`#00ffff`, Avatar, observed):** One animated cyan cycle (`avatar-state-cycle`) per view.
- **Neutral & Registry Aliases (`neutral: #969696`, `error: #aa0000`, `success` → `earth`, `warning` → `air`, `info` → `water`, derived):** Registry aliases mapped from `text-muted`, `fire-500`, and element tokens.
- **Surfaces (dark → `.light` parchment, observed 5-tier luminance scale):**
  - `void` `#060606` → `#e4dcd2` (page canvas)
  - `base` `#141414` → `#eee8e0` (resting cards, navbar, sidebar)
  - `raised` `#1e1e1e` → `#f6f2ec` (inputs, table headers, hover surfaces)
  - `elevated` `#272727` → `#fbf9f6` (modals, toggle tracks)
  - `overlay` `#2f2f2f` → `#ffffff` (tooltips, mobile nav drawer)
- **Translucent theme tokens:** `--surface-nav`, `--surface-glass`, `--surface-glass-border`, and `--surface-scrim` derive from active surface triplets and flip automatically under `.light`.
- **WCAG AA Fire Text Rule:** `fire-500` (`#aa0000`) is `2.38:1` on dark `base` (`#141414`, `2.61:1` on `void`) and is reserved for fills, borders, glows, and `.light` parchment text (`>= 5.7:1`). On dark surfaces, `--fire-text`, `--fire-link`, `--danger-text`, and `--danger-link` use **`#ff6060`** — the darkest pure-red crimson clearing WCAG 2.1 AA (`>= 4.5:1`) across all five dark surface tiers (`6.14:1` on base, `5.55:1` on raised, `5.04:1` on elevated, `4.52:1` on overlay, `4.55:1` on badge tints over overlay). Under `.light`, `--air-text` shifts to `#6e5900` (`>= 4.78:1` across all parchment surfaces and tints).

## Typography

Three display/interface faces plus monospace. `Cinzel` and `Elemental Brush` are vendored locally in `src/fonts/` and `design-system/assets/fonts/`; `Inter` and `JetBrains Mono` load from Google Fonts.

- **Hero Display (`--font-hero`):** `Cinzel` `800` for `.hero-title` only (observed). Uses fluid `clamp(2.75rem, 6.5vw, 5rem)` (`1.1` line-height, `-0.02em` tracking); `headline-display` in front matter captures the desktop `5rem` ceiling (derived).
- **Headings & UI (`--font-display` / `--font-body`):** `Inter` (`300`–`800`). Headings use `700`–`800` with `-0.02em` tracking; body prose defaults to `1rem` (`16px`) at `1.6` line-height.
- **Brush Accent (`--font-brush`):** `Elemental Brush` (`400`, `1.18` line-height, `0.01em` tracking) via `.brush` on standalone single-line headings at `1.75rem` and up. Never bold, italic, or mixed inline inside an `Inter` heading.
- **Labels & Table Headers:** Uppercase `Inter` at `0.75rem`–`0.875rem` with `0.05em` letter-spacing (`0.02em` on badges).
- **Code & Numerals (`--font-mono`):** `JetBrains Mono` for token names and code blocks; stat figures use tabular numerals (`font-variant-numeric: tabular-nums`).

## Layout

- **Page container:** Centered `80rem` (`--max-width-content`) max width with `1.5rem` (`--gutter-page`) horizontal gutters and `6rem` (`--gutter-section`) vertical rhythm between sections.
- **Prose & overlays:** Hero subtitles cap at `680px` (`--max-width-prose`); modals cap at `540px` (`90%` width on mobile).
- **Navigation chrome:** Sticky `.navbar` at `top: 0; z-index: 50` (`1rem 2rem` padding, collapsing into a mobile drawer below `900px`). Fixed `.sidebar` is `260px` wide at `100vh`. Modals render at `z-index: 100`.
- **Surface density:** Limit any single view to two surface tiers (`void` page background + `base` or `raised` cards).

## Elevation & Depth

Hierarchy relies on layered surfaces, colored two-stop halos, and crisp 1px top highlights rather than heavy opaque drop shadows.

- **Colored Halos (`.glow-*` / `--shadow-*`):** A tight `20px` core in the element's `-glow` step (`35%` alpha) plus a `60px` ambient bloom in its `500` step (`18%` alpha), scaled by `--glow-strength` (`1` dark, `0.8` light). In `.light` mode, halos convert to soft colored drop shadows so parchment stays clean.
- **Elevation Scale (`.elevation-0` through `.elevation-4`):** Stacks a `1px` top inner highlight (`--edge-highlight`), a key shadow, and an ambient shadow: `0` flat, `1` resting card, `2` raised/hovered card (`.elevation-lift` animates `1` → `3` on hover), `3` popover/dropdown, `4` modal. Compose with element glows via `--elevation-glow`.
- **Glass Tiers:** `.glass-thin` (`8px` blur, chips/tooltips), `.glass` (`16px` blur, cards/nav), `.glass-thick` (`28px` blur, modals/sheets) with backdrop saturation.

## Shapes

- **Tight Radius Scale:** `4px` (`sm`, checkboxes/nav links/tooltips), `6px` (`md`, buttons/inputs), `8px` (`lg`, cards/stat cards/tables), `12px` (`xl`, modals/pricing cards). Only badges and toggle switches use `9999px` (`full`). Never round cards past `12px`.
- **1px Border Cadence:** Neutral borders step from `--color-border-subtle` (`#1f1f1f` dark / `#d9d1c7` light) to `default` (`#2a2a2a` / `#c5bbb0`) and `strong` (`#3a3a3a` / `#9e9488`). Elemental containers use `30%` alpha borders that brighten to `70%` on hover; solid buttons carry a `15%` white top/inner edge (`--fill-edge`).
- **Directional Accents:** Left-border accents appear in one place only — `.sidebar-item-active` (`3px solid var(--color-fire-500)`).

## Components

24 React primitives live in `design-system/components/`, each backed by a `.d.ts` props contract, a `.prompt.md` usage guide, and matching classes in `src/elemental-components.css`.

| Group | Components |
| :--- | :--- |
| `core` | `Button`, `Badge`, `Card` |
| `forms` | `Field`, `Input`, `Textarea`, `Select`, `Checkbox`, `ToggleSwitch` |
| `navigation` | `Navbar`, `NavLink`, `Menu`, `Sidebar`, `SidebarItem`, `Breadcrumb` |
| `data` | `StatCard`, `DataTable` |
| `feedback` | `Alert`, `Toast`, `Modal`, `Tooltip` |
| `marketing` | `Hero`, `PricingCard`, `TestimonialCard` |

- **Unified color API:** Pass `element="fire|water|earth|air|avatar|success|warning|info|danger"` (`success` → `earth`, `warning` → `air`, `info` → `water`). Colored-by-nature components (`Button`, `Badge`, `Alert`, `Hero`, `PricingCard`, form controls) default to `fire`; containers (`Card`, `StatCard`) default to neutral.
- **Style variants:** `Button` takes `variant="solid|outline|ghost"`; `Card` takes `variant="base|raised|glass"`.
- **Accessibility built in:** `Field` links labels, hints, and `aria-invalid` errors; `Button` supports `loading` (`aria-busy` without losing focus); `Modal` traps focus and closes on `Escape`; focus-visible outlines use a `2px` fire ring (`--color-fire-400`).

## Do's and Don'ts

- **Do** keep one primary `solid` Fire button per screen; use `outline` or `ghost` for secondary actions. `[design-review]`
- **Do** use `void` for the page canvas and `base` or `raised` for cards (max two background surfaces per view). `[design-review]`
- **Do** use `--fire-text` (`#ff6060` dark / `#aa0000` light) for readable red text and links and AA-compliant button fills (`>= 4.5:1`); reserve `fire-500` (`#aa0000`) on dark for fills, borders, and glows. `[guard: check-design-md]`
- **Do** author every color once as an `--*-rgb` triplet in `:root`, derive `rgb(var(--*-rgb))` tokens, and keep `src/`, `design-system/tokens/`, `DESIGN.md`, and `skills/elemental-design/SKILL.md` in 1:1 parity (`npm run build`). `[guard: check-tokens + check-design-md]`
- **Don't** mix `.brush` (`Elemental Brush`) inline inside an `Inter` heading, or use it on labels, body copy, or numbers, or below `1.75rem`. `[guard: check-tokens]`
- **Don't** combine `.border-gradient`, `.edge-light`, and `[data-spotlight]` on the same element — all three draw on `::before`. Never apply `[data-spotlight]` to `.gradient-*` backgrounds. `[guard: check-tokens]`
- **Don't** use `.edge-light` on more than one featured surface per view, or stack `data-reveal`, `data-tilt`, and `.motion-gradient-drift` on a single element. `[design-review]`
- **Don't** introduce icon fonts, SVG icon packs, or emojis into UI labels; the system uses text labels, `×`, and `↑`/`↓` deltas. `[guard: check-tokens]`
- **Don't** write raw `ease`, `.3s`, or literal `#hex` / `rgba()` values inside component CSS/JSX or duplicate raw hexes in READMEs — reference tokens and respect `prefers-reduced-motion`. `[guard: check-tokens + check-docs]`

## Glows & Materials

All material utilities in `src/elemental-materials.css` (`design-system/tokens/materials.css`) are opt-in:

- **Halos & Text Glows:** `.bg-halo-<el>` anchors a top radial glow (`18%`–`20%` fading by `70%`). `.text-glow` / `.text-glow-<el>` is for hero titles and stat values only.
- **Featured Surfaces:** `.border-gradient` adds a `1px` lit edge; `.edge-light` orbits an elemental comet every `6s` (one featured card per view); `.grain` adds a subtle `7%` (`5%` light) film-grain overlay for heroes and large glass panels.
- **Pointer Spotlight:** `[data-spotlight]` and `[data-spotlight-group]` track pointer coordinates via `motion.js` to illuminate fills and borders.

## Motion & Micro-interactions

`design-system/tokens/motion.css`, `transitions.css`, `interactions.css`, and `design-system/assets/motion.js`:

- **Durations:** `120ms` (`instant`), `200ms` (`fast`), `320ms` (`base`), `500ms` (`moderate`), `700ms` (`slow`, reveal default), `1100ms` (`slower`, hero), `6000ms` (`ambient`). Exits run at `0.7×` enter duration.
- **Easings:** `--ease-enter` (`cubic-bezier(0.16,1,0.3,1)`), `--ease-exit` (`cubic-bezier(0.7,0,0.84,0)`), `--ease-standard` (`cubic-bezier(0.65,0,0.35,1)`), `--ease-spring` (`linear(...)`).
- **Element Personalities:** `.element-fire` (snappy `560ms`, `28px` rise), `.element-water` (sine `950ms`, `44px` rise), `.element-earth` (heavy `620ms`, `14px` rise, `2px` press sink + rumble), `.element-air` (spring `900ms`, `56px` rise).
- **Opt-in Choreography:** `data-reveal`, `data-stagger` (`90ms` cascade), `data-halo-bloom`, `data-parallax`, `data-tilt` (`±7deg`), and `data-choreo` (`surface` → `heading` → `body`/`media` → `action`). Fails open if JS is absent; honors `prefers-reduced-motion: reduce`.

## Iconography & Voice

- **No icon library or emoji:** Elemental identity comes from color, glow, and standalone `.brush` headings. Components with optional icon/avatar slots accept caller-supplied nodes.
- **System lockup vs. personal brand:** Elemental Design itself renders as plain `Inter` type (`ELEMENTAL DESIGN`). Rodney Hu's synced personal brand assets live separately in `site/src/brand/` (previewed at `/brand`).

## Agent Quick-Start

Install via a versioned tag (`npm install github:rodney-hu/elemental-design#v1.0.0`), import the stylesheet in Tailwind v4, and import React primitives from `elemental-design/components`:

```css
@import "tailwindcss";
@import "elemental-design";
```

```js
import { Button, Card, Badge } from "elemental-design/components";
import "elemental-design/motion.js"; // optional scroll/pointer choreography
```

Or link the plain-CSS tokens (`elemental-design/tokens.css`) directly. Validate any consuming repo with `npx elemental-check ./src`. For component props and state rules, read only the components you need in `design-system/components/<group>/<Component>.d.ts` and `.prompt.md`. Run `npm run build` and `npm run test:guards` before committing to validate token sync, single-source RGB authoring, motion JS/CSS parity, glow/gradient caps, `DESIGN.md` + `SKILL.md` parity, WCAG AA contrast, surface separation, and prop/doc checks.

## Source & Provenance

- **Mode:** Authored System + Token Spec Audit
- **Source:** `https://github.com/rodney-hu/elemental-design` (`src/elemental-preset.css`, `src/index.css`, `design-system/tokens/*.css`, `design-system/components/`)
- **Date:** 2026-12-08
- **Notes:**
  - **Observed (authored source tokens):** All four 10-step element ramps (`fire`, `water`, `earth`, `air`) + `-glow` steps, `avatar-glow` / `avatar-amber`, 5-tier dark & `.light` surfaces, dark/light text & border scales, type faces (`Cinzel`, `Inter`, `Elemental Brush`, `JetBrains Mono`), spacing, radii, and motion durations/easings are directly authored as single-source tokens in `src/` and `design-system/tokens/`.
  - **Derived / Inferred aliases:** Front-matter Stitch compatibility keys (`primary`, `secondary`, `tertiary`, `neutral`, `surface`, `on-surface`, `error`), component status aliases (`success`, `warning`, `info`, `danger`), and static `headline-display` (`5rem` ceiling from `clamp(2.75rem, 6.5vw, 5rem)`) are derived from the observed base tokens above.
  - **History:** Architectural changes and superseded decisions live newest-first in [`decisions.md`](decisions.md).
