---
version: alpha
name: Elemental Design
description: "Luminous Obsidian Minimalism design system for Tailwind CSS v4: deep specular dark surfaces, bottom-up radiant energy, single-element-per-view discipline (Fire default, Water, Earth, Air, Aether), and warm parchment light mode."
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

Elemental Design is a **Luminous Obsidian Minimalism** design system for web apps, landing pages, and SaaS tools built on Tailwind CSS v4 (`src/`) and plain CSS custom properties (`design-system/tokens/`).

- **Visual philosophy (Obsidian & Energy):** Energy is never created or destroyed; it transforms, flows, and radiates. Deep obsidian surfaces and generous negative space carry ~90% of every view, while color behaves as contained bottom-up light (rising thermal halos, crisp `1px` specular edges, and controlled perimeter glow) rather than flat paint or loud neon.
- **Audience & tone:** Builders, founders, and operators who want quiet, disciplined, architectural interfaces. Copy is direct, grounded, and systems-first ("Activate Core", "Read Spec", "Begin Sequence"), avoiding corporate filler and literal fandom cosplay.
- **Elemental modes (abstracted, single-scope):** **Fire** (`#aa0000`) is the default dominant element; **Water** (`#0088e0`), **Earth** (`#27ae34`), and **Air** (`#e6bf00`) act as switchable view scopes or micro-semantic status signals; **Aether** (currently tokenized as `avatar`, `#00ffff`) is reserved for one peak transition or focal moment per view.
- **Themes:** Dark obsidian is the default (`:root`). Adding `.light` switches surfaces to warm parchment (`#e4dcd2` to `#ffffff`) with dark ink and earth-toned borders.

## Style Foundations

- **Visual style:** luminous-obsidian, minimalist, dark-first, specular-depth, bottom-up-energy, single-element-scope, high-contrast, warm-parchment-light
- **Typography scale:** 12/13/16/17/21.6/24/28/32/48/80
- **Typography fonts:** primary=Inter, display=Cinzel, brush=Elemental Brush (optional accent extension), mono=JetBrains Mono
- **Typography weights:** 400, 500, 600, 700, 800
- **Color palette:** Deep obsidian surfaces with 90/8/2 single-element dominance (Fire default) and neutral-backed semantic micro-dots
- **Spacing scale:** 4px baseline grid (4/8/16/24/32/48/64/96)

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
- **WCAG AA Fire Text Rule:** `fire-500` (`#aa0000`) is `2.38:1` on dark `base` (`#141414`, `2.61:1` on `void`) and is reserved for fills, borders, glows, and `.light` parchment text (`>= 5.7:1`). On dark surfaces, `--fire-text`, `--fire-link`, `--danger-text`, and `--danger-link` use **`#ff6060`** (the darkest pure-red crimson clearing WCAG 2.1 AA `>= 4.5:1` across all five dark surface tiers: `6.14:1` on base, `5.55:1` on raised, `5.04:1` on elevated, `4.52:1` on overlay, `4.55:1` on badge tints over overlay). Under `.light`, `--air-text` shifts to `#6e5900` (`>= 4.78:1` across all parchment surfaces and tints).
- **Phase 2 Surface Target (Deep Void Specular Obsidian):** The next CSS token pass deepens the dark obsidian ladder to cool-graphite volcanic glass (`#030304` void, `#0c0d10` base, `#15171c` raised, `#1f2229` elevated, `#2a2e38` overlay) with subtle vertical surface sheen and crisp `1px` top specular highlights (`rgba(255,255,255,0.09-0.18)`). Current front-matter values stay synced 1:1 with shipped CSS until Phase 2 lands.

## Element Scope & Color Budget

Every view enforces strict chromatic restraint so elemental colors never collide into rainbow clutter:

- **Single Dominant Element per View:** Views default to **Fire** (`:root`). A page or full-bleed section may declare one alternative dominant scope (`.element-water`, `.element-earth`, `.element-air`, or `.element-avatar` / `aether`), which shifts its rising bottom-up ambient halo, featured plane rim, primary CTA, active kicker pill, and pointer-lit borders together.
- **90 / 8 / 2 Color Budget:**
  - **~90% Obsidian & Neutral Ink:** Deep void canvas, floating dark planes, crisp `1px` neutral/specular borders, and high-contrast typography. Resting cards never carry colored fills.
  - **~8% Single Dominant Element:** Rising bottom-up thermal halo, one primary `solid` CTA, active kicker/scope pill, and the single featured section's dual-layer glow.
  - **~2% Cross-Element Micro-Semantics (Neutral-Backed Micro-Dots):** Status indicators for other elements (`Earth` success, `Water` info, `Air` warning, `Fire` danger) render on **neutral dark obsidian pills with a `6px` glowing semantic dot** (and inline alerts stay on neutral obsidian with a `2px` left semantic edge). Never paint competing colored card backgrounds, secondary halos, or mismatched hero + CTA elements in the same viewport.
- **Aether (`avatar`) Reserve:** Used for at most one radiant transition or peak focal state per view, never stacked with another element's halo.

## Typography

Core 3-font architectural stack (**Monumental Classical Display**): `Cinzel` (`800`) for hero authority, `Inter` (`400`-`800`) for interface headings, body copy, and tabular stats, and `JetBrains Mono` for uppercase metadata and code. `Cinzel` and `Elemental Brush` are vendored locally in `src/fonts/` and `design-system/assets/fonts/`; `Inter` and `JetBrains Mono` load from Google Fonts.

- **Hero Display (`--font-hero`):** `Cinzel` `800` for `.hero-title` only (observed). Uses fluid `clamp(2.75rem, 6.5vw, 5rem)` (`1.1` line-height, `-0.02em` tracking); `headline-display` in front matter captures the desktop `5rem` ceiling (derived).
- **Headings & UI (`--font-display` / `--font-body`):** `Inter` (`400`-`800`). Section headings and tabular stat figures use `700` with `-0.02em` tracking; body prose defaults to `1rem` (`16px`) at `1.6` line-height.
- **Labels & Table Headers:** Uppercase `JetBrains Mono` or `Inter` at `0.75rem`-`0.8125rem` with `0.05em`-`0.08em` letter-spacing (`0.02em` on badges).
- **Code & Numerals (`--font-mono`):** `JetBrains Mono` for token names, kickers, and code blocks; stat figures use tabular numerals (`font-variant-numeric: tabular-nums`).
- **Optional Accent Extension (`--font-brush`):** `Elemental Brush` (`400`, `1.18` line-height, `0.01em` tracking) via `.brush` is demoted from core UI to an optional expressive editorial/brand accent. When opted in, restrict it to standalone single-line headings at `1.75rem` and up. Never bold, italic, use inside core SaaS chrome, or mix inline inside an `Inter` heading.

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

- **Do** enforce one dominant element per view (defaulting to Fire) under the `90/8/2` color budget: ~90% obsidian & neutral ink, ~8% active element, ~2% neutral-backed micro-dot semantic signals. `[design-review]`
- **Do** keep one primary `solid` CTA per screen matching the active element scope; use `outline` or `ghost` for secondary actions. `[design-review]`
- **Do** use `void` for the page canvas and `base` or `raised` for floating planes (max two background surfaces per view, open negative space with no visible grid rails). `[design-review]`
- **Do** keep standard interactive card interiors pure dark obsidian and light only their outer `1.5px` perimeter rim on hover; reserve dual-layer (external aura + subtle `8-11%` internal reflection) light for one featured section per view. `[design-review]`
- **Do** use `--fire-text` (`#ff6060` dark / `#aa0000` light) for readable red text and links and AA-compliant button fills (`>= 4.5:1`); reserve `fire-500` (`#aa0000`) on dark for fills, borders, and glows. `[guard: check-design-md]`
- **Do** author every color once as an `--*-rgb` triplet in `:root`, derive `rgb(var(--*-rgb))` tokens, and keep `src/`, `design-system/tokens/`, `DESIGN.md`, and `skills/elemental-design/SKILL.md` in 1:1 parity (`npm run build`). `[guard: check-tokens + check-design-md]`
- **Don't** mix multiple dominant element halos, competing colored card fills, or mismatched hero + primary CTA elements in the same view. `[design-review]`
- **Don't** use `Elemental Brush` in core product chrome, mix `.brush` inline inside an `Inter` heading, or apply it to labels, body copy, numbers, or below `1.75rem`. `[guard: check-tokens]`
- **Don't** use jarring legacy animations (`steps(1)` `ember-flicker`, rainbow `avatar-state-cycle`, `earth-rumble` click shake, or particle bursts) on standard UI controls. `[design-review]`
- **Don't** combine `.border-gradient`, `.edge-light`, and `[data-spotlight]` on the same element (all three draw on `::before`). Never apply `[data-spotlight]` to `.gradient-*` backgrounds. `[guard: check-tokens]`
- **Don't** use `.edge-light` on more than one featured surface per view, or stack `data-reveal`, `data-tilt`, and `.motion-gradient-drift` on a single element. `[design-review]`
- **Don't** introduce icon fonts, SVG icon packs, or emojis into UI labels; the system uses text labels, `×`, and `↑`/`↓` deltas. `[guard: check-tokens]`
- **Don't** write raw `ease`, `.3s`, or literal `#hex` / `rgba()` values inside component CSS/JSX or duplicate raw hexes in READMEs; reference tokens and respect `prefers-reduced-motion`. `[guard: check-tokens + check-docs]`

## Glows & Materials

All material utilities in `src/elemental-materials.css` (`design-system/tokens/materials.css`) are opt-in and follow the **Ascending Flame Core** light model:

- **Bottom-Up Rising Thermal Halos:** Ambient page/section glow rises from the bottom center (`50% 104%`, `33%` glow core + `18%` inner hearth fading cleanly into the upper obsidian void) so upper negative space stays dark and calm. `.text-glow` / `.text-glow-<el>` is reserved for hero titles and stat values only.
- **Dual-Lit Planes:** Elevated and featured surfaces pair an overhead `1px` white top specular highlight (`--edge-highlight`) with a bottom-up `1px` elemental ember rim.
- **Split Flow Placement (Featured vs. Interactive):**
  - **Featured Section (max 1 per view):** Dual-layer physical light combining a breathing external under-aura, a subtle `7s` traveling `1px` outer perimeter rim, and a whisper-quiet `8-11%` internal bottom-up glass reflection.
  - **Standard Interactive Planes (cards, tiles):** External perimeter rim only. Card interiors remain pure calm dark obsidian for maximum legibility; hover illuminates only the outer `1.5px` border nearest the pointer (zero internal color wash).
- **Glass & Grain:** `.glass-thin` (`8px`), `.glass` (`16px`), `.glass-thick` (`28px`), and optional `.grain` (`7%` dark / `5%` light) for heroes and large panels.

## Motion & Interaction States

`design-system/tokens/motion.css`, `transitions.css`, `interactions.css`, and `design-system/assets/motion.js` follow **Fluid Luminous Energy** pacing. All motion fails open if JS is absent and resolves immediately under `prefers-reduced-motion: reduce`.

| State | Default Luminous Behavior | Element & Timing Target | Guardrail / Avoid |
| :--- | :--- | :--- | :--- |
| **Idle** | Calm breathing bottom-up thermal halo (`6s` ease-in-out) plus optional subtle `7s` traveling `1px` rim + breathing external under-aura on the single featured section. | Smooth continuous curves only (`--duration-ambient: 6000ms`). Earth surfaces remain still (`none`). | Max 1 featured ambient loop per viewport. Deprecate `steps(1)` `ember-flicker` and rainbow `avatar-state-cycle`. |
| **Hover** | Smooth `240ms` expo-out (`--ease-enter`) `-2px` vertical lift. Standard interactive cards illuminate only their outer `1.5px` perimeter border toward the pointer; solid CTAs run a diagonal specular sheen sweep. | Modulated cleanly by active element scope (`--ui-duration`, `--ui-ease`, `--ui-lift`). | Non-interactive cards never lift or show pointer cursor. Avoid `±7deg` 3D `[data-tilt]` on forms, tables, or dense grids. |
| **Scroll** | Fluid upward reveal (`560ms` expo-out target, `24px` rise) with `75ms` choreographed cascade (`data-choreo`: `surface -> heading -> body/media -> action`) and scroll-linked `[data-halo-bloom]` rising behind active sections. | Current shipped tokens (`700ms` / `40px` / `90ms`) retune to `560ms` / `24px` / `75ms` in Phase 2. | Never stack `data-reveal` + `data-tilt` + `.motion-gradient-drift` on one element. Keep `[data-parallax]` subtle (`<= 0.15` depth). |
| **Press & Transitions** | Crisp `120ms` tactile compression (`scale(0.975)`) plus a brief luminous core release pulse on primary CTAs. Exits run at `0.7x` enter duration (`--ease-exit`, zero stagger). Cross-page View Transitions crossfade smoothly. | Fire snaps crisp; Earth settles heavier (`2px` sink); Water flows smoothly. | Remove `earth-rumble` shake and click particle bursts from default controls (opt-in easter-egg only in Phase 2). |

## Naming & Categorization

Tokens and stylesheets organize into five clear architectural categories:

1. **01 Foundations:** Typography scale, 3-font core (`Cinzel`, `Inter`, `JetBrains Mono`), spacing ladder (`4px` baseline), radii (`4px`-`12px` + `9999px` pills).
2. **02 Surfaces & Ink:** 5-tier dark obsidian ladder (`void` to `overlay`), 5-tier `.light` parchment ladder, neutral text & border steps.
3. **03 Elements:** Single-source RGB triplets for `fire` (default), `water`, `earth`, `air`, and `aether` (currently `avatar`).
4. **04 Materials & Light:** Elevation shadows, `1px` top specular highlights, bottom-up halos, external perimeter rims, glass tiers, grain.
5. **05 Motion & Interaction:** Duration/easing tokens, Idle/Hover/Scroll/Press choreography, element pacing channels.

**Phase 2 Naming & Module Consolidation Map (logged in `decisions.md`):**
- `avatar` tokens and scopes (`--avatar-glow-rgb`, `.element-avatar`, `element="avatar"`) rename to canonical **`aether`** (`--aether-glow-rgb`, `.element-aether`, `element="aether"`), keeping `avatar` as a deprecated alias for backwards compatibility.
- `Elemental Brush` (`--font-brush`, `.brush`) moves to an optional expressive extension import outside the core 3-font bundle.
- Seven overlapping effect/motion token files (`animations.css`, `motion.css`, `transitions.css`, `interactions.css`, `materials.css`, `effects.css`, `shadows.css`) consolidate into two clear modules (`materials.css` and `motion.css`), retiring legacy aliases (`.input-<el>`, `--motion-duration`).

## Iconography & Voice

- **No icon library or emoji:** Visual identity comes from obsidian contrast, luminous borders, and disciplined typography. Components with optional icon/avatar slots accept caller-supplied nodes.
- **Voice & microcopy:** Direct, architectural, and systems-first ("Activate Core", "Inspect Spec", "Begin Sequence"). Avoid corporate buzzwords and literal fandom phrases.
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
