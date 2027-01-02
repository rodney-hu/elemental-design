# Elemental Design

A **Luminous Obsidian Minimalism** design system (v3) for web apps, dashboards, landing pages, and drop-in UI blocks built on Tailwind CSS v4. Deep specular dark surfaces and generous negative space carry the canvas while one dominant elemental energy mode (Fire default, Water, Earth, Air, or Aether) illuminates each view from the bottom up.

## What's included

- **Single-Element Discipline & 90/8/2 Budget.** Fire (`--color-fire-500`) is the default dominant scope; Water (blue), Earth (green), Air (gold), and Aether (`--color-aether-glow` / `--color-avatar-glow`) switch cleanly per view while cross-element status signals stay on neutral-backed `1px` elemental-outline pills (`Badge` `dot`) so colors never clash. See [`DESIGN.md`](DESIGN.md) for all canonical tokens and WCAG AA contrast rules.
- **Single-Source CSS.** All tokens, materials, motion, and component styles are authored once in `src/*.css` and compiled into `design-system/styles.css` via `npm run build:ds`.
- **Themes.** Deep obsidian dark mode by default (`:root`), with a stepped 5-tier crisp warm alabaster `.light` mode that keeps soft halos visible in daylight.
- **Type.** Core 2-font architectural stack: `Inter` for display, headings, tabular stats (`.kpi-sans`), editorial blocks (`.display-editorial`), and `1rem` body copy, plus `JetBrains Mono` for framed pill kickers (`.kicker-pill`) and code. `Elemental Brush` remains an optional accent extension (`elemental-design/brush.css`).
- **Materials & Light.** Locked v3 Pass 1 lighting stack: `.surface-radial-aura` + `.surface-subsurface` (default featured surface, max 1 per view), `.surface-plasma-mesh` (alternate), and optional `.surface-backlit` / `.surface-bloom` modifiers, plus top-edge directional hero gradients, `2px` elemental card top borders, and solid Fire CTAs.
- **Icons.** Optional monochrome `1.5px` stroke `lucide-react` icons only (`strokeWidth={1.5}`, `currentColor` or `var(--color-text-*)`, no fill). Emojis and all other icon packs fail `check-tokens` and `elemental-check`.
- **Motion.** Unified five-state energy flow (`idle`, `focus`, `active`, `complete`, `error`) with GPU-composited sliding indicators (`pill-slide`), inline-swap button morphs (`status="idle|loading|complete"`), `calm` skeleton shimmer, pointer-gated hovers, and graceful `prefers-reduced-motion: reduce` degradation (keeping opacity and border cues legible while dropping spatial travel, staggers, and continuous sweeps).
- **32 React primitives and layout blocks** across six groups. Every color-aware component shares one API: `element="water"`, or a status alias like `element="success"` or `element="danger"`.

## Install and use in your project

Install a versioned release tag (never pin a moving branch):

```bash
npm install github:rodney-hu/elemental-design#v3.0.0
```

Import the stylesheet in your main CSS:

```css
@import "tailwindcss";
@import "elemental-design";
```

Import React primitives and blocks from `elemental-design/components`, and optionally load the scroll and pointer runtime:

```js
import { Button, Card, Badge, BentoGrid, BentoTile, DashboardShell, Hero } from "elemental-design/components";
import "elemental-design/motion.js";
```

Non-Tailwind projects can import generated plain CSS via `import "elemental-design/tokens.css";`. Expressive editorial headings can opt into `import "elemental-design/brush.css";` (never core product chrome). Install `lucide-react` (`>=0.400.0`) only if you render icons (optional peer dependency). Turn motion effects on per element with `data-reveal`, `data-stagger`, `data-tilt`, and `data-spotlight`. Without `motion.js`, nothing is hidden.

Validate your consuming app's source tree against Elemental Design rules at any time:

```bash
npx elemental-check ./src
```

## Run the site

The site shows every part of the system. It is a Vite + React app.

```bash
npm install
npm run dev         # http://localhost:5173
npm run build       # builds into dist/
npm run preview     # serves dist/ at http://localhost:4173
npm run build:ds    # rebuilds design-system/styles.css + components/index.mjs
npm run test:guards # runs negative tests across all guards & consumer CLI
npm run check       # runs all static guards + negative test suite
npm run check:a11y  # accessibility scan of every page (run after build)
```

`npm run build` first validates single-source RGB token authoring, `src/` ↔ generated `design-system/styles.css` sync, JS/CSS motion parity, Lucide `1.5px` monochrome icon rules, and glow/gradient ceilings (`check-tokens`), `DESIGN.md` ↔ [`skills/elemental-design/SKILL.md`](skills/elemental-design/SKILL.md) parity, surface separation, and WCAG AA contrast (`check-design-md`), plus prop docs, [`decisions.md`](decisions.md), and hex-free README rules (`check-docs`). GitHub Actions runs `npm run test:guards`, `npm run build`, bundle freshness, and `npm run check:a11y` on every push and pull request.

| Page | What it shows |
| --- | --- |
| `/` | Overview: hero, colors, typography, five-state energy switcher, install |
| `/foundations` | Surfaces, borders, elevation, typography, spacing, and motion tokens |
| `/components` | Interactive primitives, controls, forms, overlays, data, and blocks |
| `/taste` | Interactive Taste Lab for lighting, geometry, motion, and block layouts |

The site deploys to Vercel with `npm run build`.

## Project layout

| Path | What it is |
| --- | --- |
| [`DESIGN.md`](DESIGN.md) | Single source of truth for Stitch YAML tokens, provenance, and system rules. |
| [`decisions.md`](decisions.md) | Newest-first architectural decision log and superseded patterns. |
| [`skills/elemental-design/SKILL.md`](skills/elemental-design/SKILL.md) | Action-first one-shot UI builder skill synced to `DESIGN.md` and linked globally. |
| `src/` | Single authored CSS source (Tailwind v4 preset, materials, motion, components, optional brush). |
| `src/fonts/` | The vendored `Elemental Brush` font and its licence. |
| `site/` | The React showcase and Taste Lab app. |
| `design-system/` | React components (`./components` ESM + `.d.ts`), generated plain-CSS `styles.css`, and `motion.js`. |
| `scripts/` | Build guards, consumer CLI (`elemental-check`), negative test suite (`test-guards`), and a11y runner. |

## Components

32 React primitives and layout blocks live in `design-system/components/`, each with a props contract (`.d.ts`) and usage notes (`.prompt.md`).

| Group | Components |
| --- | --- |
| Core (3) | `Button`, `Badge`, `Card` |
| Forms (7) | `Field`, `Input`, `Select`, `Textarea`, `Checkbox`, `ToggleSwitch`, `SegmentedControl` |
| Feedback (7) | `Alert`, `Toast` (`ToastStack`, `useToasts`), `Modal`, `Tooltip`, `Drawer`, `EmptyState`, `Skeleton` |
| Navigation (9) | `Navbar`, `NavLink`, `Menu`, `Sidebar`, `SidebarItem`, `Breadcrumb`, `Tabs`, `CommandPalette`, `DashboardShell` |
| Marketing (3) | `Hero`, `PricingCard`, `TestimonialCard` |
| Data (3) | `DataTable`, `StatCard`, `BentoGrid` (`BentoTile`) |

## Change the colors

All colors are authored once as space-separated RGB channel triplets (`--fire-500-rgb`, `--surface-base-rgb`, etc.) in `src/elemental-preset.css` (dark) and `src/index.css` (`.light`). Solid `rgb(var(--*-rgb))` tokens, semantic `-text` tokens, and glows all derive from those triplets.

When you change a color triplet:

1. Update the `--*-rgb` channel in `src/elemental-preset.css` (or `.light` in `src/index.css`) and run `npm run build:ds` to regenerate `design-system/styles.css`.
2. Update the matching hex in [`DESIGN.md`](DESIGN.md) and [`skills/elemental-design/SKILL.md`](skills/elemental-design/SKILL.md), then run `npm run check` and `npm run build` to verify parity and WCAG AA contrast.

## Good to know

- **Accessibility.** Automated WCAG 2.1 AA checks pass in both themes, and CI fails on regressions. Fire text uses `--fire-text` on dark (`surface-void` normal text and large display text on `base` through `elevated`, with neutral primary ink and a Fire underline for small links on raised dark cards) and `--color-fire-500` on alabaster, reserving `--color-fire-500` on dark for solid CTA fills and structural borders. `CommandPalette` and `Drawer` use native `<dialog>` `showModal()` focus management, `Tabs` and `SegmentedControl` use roving `tabIndex` keyboard navigation, and `Modal` traps focus with Escape dismiss.
- **Font licence.** The optional `Elemental Brush` font (released as Avatar Airbender by FontGet.com) is free for personal and commercial use. If you share the font file, credit FontGet.com and keep its licence file with it.
