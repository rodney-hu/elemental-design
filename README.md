# Elemental Design

A **Luminous Obsidian Minimalism** design system for web apps, landing pages, and SaaS tools built for Tailwind CSS v4. Deep specular dark surfaces and generous negative space carry the canvas while one dominant elemental energy mode (Fire default, Water, Earth, Air, or Aether) illuminates each view from the bottom up.

## What's included

- **Single-Element Discipline & 90/8/2 Budget.** Fire (`--color-fire-500`) is the default dominant scope; Water (blue), Earth (green), Air (gold), and Aether (`--color-avatar-glow`) switch cleanly per view while cross-element status signals stay on neutral dark micro-dot pills so colors never clash. See [`DESIGN.md`](DESIGN.md) for all canonical tokens and WCAG AA contrast rules.
- **Themes.** Deep obsidian dark mode by default (`:root`), with a stepped 5-tier crisp warm alabaster `.light` mode that keeps soft halos visible in daylight.
- **Type.** Core 2-font architectural stack: `Inter` for display, headings, tabular stats, and `1rem` body copy, plus `JetBrains Mono` for uppercase labels and code. `Cinzel` is retired in v2.0.0; `Elemental Brush` remains an optional expressive accent extension (`elemental-design/brush.css`).
- **Materials & Light.** Stepped obsidian planes with `1px` top specular highlights, clean top-edge directional hero gradients, crisp `2px` elemental card top borders, solid Fire CTAs, dual-layer featured section aura, and outer-rim-only pointer light on standard interactive cards.
- **Motion.** Unified five-state energy flow (`idle`, `focus`, `active`, `complete`, `error`) with continuous fluid resting halos, orbiting rims, inward border glow (`data-reveal`, `data-choreo`, `data-halo-bloom`, specular CTA sheen, and View Transitions), all fail-open without JS and running without a reduced-motion kill switch. Default click particle bursts are retired in v2.0.0.
- **24 React components** across six groups. Every one takes its color the same way: `element="water"`, or a status name like `element="success"` or `element="danger"`.

## Install and use in your project

Install a versioned release tag (never pin a moving branch):

```bash
npm install github:rodney-hu/elemental-design#v2.0.1
```

Import the stylesheet in your main CSS:

```css
@import "tailwindcss";
@import "elemental-design";
```

Import React primitives from `elemental-design/components` and, optionally, the scroll and pointer runtime:

```js
import { Button, Card, Badge } from "elemental-design/components";
import "elemental-design/motion.js";
```

Non-Tailwind projects can import plain CSS tokens via `import "elemental-design/tokens.css";`. Turn motion effects on per element with `data-reveal`, `data-stagger`, `data-tilt`, and `data-spotlight`. Without `motion.js`, nothing is hidden.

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
npm run build:ds    # rebuilds _ds_bundle.js + components/index.mjs
npm run test:guards # runs negative tests across all guards & consumer CLI
npm run check       # runs all static guards + negative test suite
npm run check:a11y  # accessibility scan of every page (run after build)
npm run sync:brand  # copy web-ready brand files from ../../05 Brand assets into site/src/brand (commit the result)
```

`npm run build` first validates single-source RGB token authoring, `src/` ↔ `design-system/tokens/` sync, JS/CSS motion parity, and glow/gradient ceilings (`check-tokens`), `DESIGN.md` ↔ [`skills/elemental-design/SKILL.md`](skills/elemental-design/SKILL.md) parity, surface separation, and WCAG AA contrast (`check-design-md`), plus prop docs, [`decisions.md`](decisions.md), and hex-free README rules (`check-docs`). GitHub Actions runs `npm run test:guards`, `npm run build`, bundle freshness, and `npm run check:a11y` on every push and pull request.

| Page | What it shows |
| --- | --- |
| `/` | Hero, colors, typography, five-state energy switcher |
| `/components` | Buttons, cards, forms |
| `/data` | Stats, tables, alerts |
| `/landing` | Pricing, testimonials, install guide |
| `/brand` | Rodney Hu brand system: logo, rules, profile set, usage. Files come from `05 Brand assets/` via `npm run sync:brand` |

The site deploys to Vercel with `npm run build`.

## Project layout

| Path | What it is |
| --- | --- |
| [`DESIGN.md`](DESIGN.md) | Single source of truth for Stitch YAML tokens, provenance, and system rules. |
| [`decisions.md`](decisions.md) | Newest-first architectural decision log and superseded patterns. |
| [`skills/elemental-design/SKILL.md`](skills/elemental-design/SKILL.md) | Universal Agent Skill (`awesome-design-skills` / TypeUI format) synced to `DESIGN.md`. |
| `src/` | The Tailwind v4 stylesheets. `index.css` is the exported `.` entry. |
| `src/fonts/` | The vendored `Cinzel` and `Elemental Brush` fonts and their licences. |
| `site/` | The React site. |
| `design-system/` | React components (`./components` ESM + `.d.ts`), plain-CSS tokens, guidelines, and `motion.js`. |
| `scripts/` | Build guards, consumer CLI (`elemental-check`), negative test suite (`test-guards`), and a11y runner. |

## Components

Each component lives in `design-system/components/` with a props file (`.d.ts`) and usage notes (`.prompt.md`).

| Group | Components |
| --- | --- |
| Core | Button, Badge, Card |
| Forms | Field, Input, Select, Textarea, Checkbox, ToggleSwitch |
| Feedback | Alert, Toast, Modal, Tooltip |
| Navigation | Navbar, NavLink, Menu, Sidebar, SidebarItem, Breadcrumb |
| Marketing | Hero, PricingCard, TestimonialCard |
| Data | DataTable, StatCard |

## Change the colors

All colors are authored once as space-separated RGB channel triplets (`--fire-500-rgb`, `--surface-base-rgb`, etc.) in `src/elemental-preset.css` (dark) and `src/index.css` (`.light`), mirrored 1:1 in `design-system/tokens/colors.css` and `surfaces.css`. Solid `rgb(var(--*-rgb))` tokens, semantic `-text` tokens, and glows all derive from those triplets.

When you change a color triplet:

1. Update the `--*-rgb` channel in `src/elemental-preset.css` (or `.light` in `src/index.css`) and mirror it in `design-system/tokens/`.
2. Update the matching hex in [`DESIGN.md`](DESIGN.md) and [`skills/elemental-design/SKILL.md`](skills/elemental-design/SKILL.md), then run `npm run check` and `npm run build` to verify parity and WCAG AA contrast.

## Good to know

- **Accessibility.** Every page passes an automated WCAG 2.1 AA check in both themes, and CI fails if one stops passing. Fire text uses `--fire-text` on dark (`surface-void` normal text and large display text on `base` through `elevated`, with neutral primary ink and a Fire underline for small links on raised dark cards) and `--color-fire-500` on alabaster, reserving `--color-fire-500` on dark for solid CTA fills and structural borders. Keyboard focus is always visible, the modal keeps focus inside it, and the menu works fully from the keyboard.
- **Font licence.** `Cinzel` is retired from the core bundle in v2.0.0 (its SIL OFL licence file remains with the archived font file in `src/fonts/`). The optional brush font (released as Avatar Airbender by FontGet.com) is free for personal and commercial use. If you share the font file, credit FontGet.com and keep its licence file with it.
