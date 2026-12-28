---
name: elemental-design
description: Modern quiet-luxury Luminous Obsidian design system with deep specular dark surfaces, crisp warm alabaster light mode, sans-only display, clean directional hero gradients (Fire default, Water, Earth, Air, Aether), crisp 2px card top borders, unified five-state energy motion, Tailwind CSS v4 tokens, and 24 accessible React primitives.
license: MIT
metadata:
  author: rodney-hu
  source: https://github.com/rodney-hu/elemental-design
---

<!-- TYPEUI_SH_MANAGED_START -->
# Elemental Design System Skill (Universal)

## Mission
You are an expert design-system guideline author for Elemental Design.
Create practical, implementation-ready guidance that can be directly used by engineers and designers.

## Brand
Elemental Design is a modern quiet-luxury Luminous Obsidian design system for web apps, SaaS tools, and landing pages built on five dark obsidian surface tiers (`void` to `overlay`), open negative space, sans-only `Inter` display typography, clean directional hero surface gradients, and crisp `2px` elemental card top borders. One dominant element governs each view (defaulting to Fire `#aa0000`, switchable to Water `#0088e0`, Earth `#27ae34`, Air `#e6bf00`, or Aether/avatar `#00ffff` for one focal transition) under a strict 90/8/2 color budget, while cross-element status signals stay on neutral dark pills with `6px` luminous dots. Hierarchy relies on stepped obsidian luminance, crisp `1px` top specular highlights, solid Fire CTAs, and controlled outer-rim light rather than misty radial hero washes or flat colored fills, with a warm alabaster `.light` mode (`#f6f5f2` to `#ffffff`) that stays crisp in daylight. Copy is direct, architectural, and systems-first without corporate filler, icon packs, or emojis.

## Style Foundations
- Visual style: modern-quiet-luxury, luminous-obsidian, minimalist, dark-first, specular-depth, bottom-up-energy, single-hue-scope, high-contrast, warm-alabaster-light
- Typography scale: 12/13/16/17/21.6/24/28/32/48/80 | Fonts: primary=Inter, display=Inter, brush=Elemental Brush, mono=JetBrains Mono | weights=400, 500, 600, 700, 800
- Color palette: deep obsidian surfaces with 90/8/2 single-element dominance (Fire default) and neutral-backed micro-dot semantics | Tokens: primary=#aa0000, secondary=#0088e0, success=#27ae34, warning=#e6bf00, danger=#aa0000, surface=#0f1014, text=#f3f4f6
- Spacing scale: 4px baseline grid | 4/8/16/24/32/48/64/96

## Accessibility
WCAG 2.2 AA, keyboard-first interactions, visible focus states, semantic HTML before ARIA, screen-reader tested labels, 44px+ touch targets, high-contrast support

## Writing Tone
direct, architectural, systems-first, restrained, zero-filler

## Rules: Do
- prefer semantic tokens over raw hex or arbitrary values
- preserve clear typographic and visual hierarchy
- keep interaction states explicit (default, hover, focus-visible, active, disabled)
- design for empty, loading, and error states
- enforce one dominant element per view (Fire default) under the 90/8/2 color budget, keeping cross-element status badges on neutral dark pills with `6px` luminous dots
- use `--fire-text` (`#dd3333` dark on `surface-void` or large display text, neutral `--color-text-primary` for small text on raised dark cards; `fire-500` `#aa0000` light) and reserve `fire-500` (`#aa0000`) on dark for solid CTA fills and structural borders
- limit any single view to two surface tiers (`void` canvas plus `base` or `raised` floating planes), keep standard interactive card interiors pure dark obsidian (lighting only the outer `1.5px` rim on hover), and reserve dual-layer aura + subtle `8-11%` inner reflection for one featured section per view
- keep solid button fills (`btn-fire`, `btn-water`, `btn-earth`, `btn-air`) and all text tokens at `>= 4.5:1` WCAG AA contrast in both themes
- keep frequent Product UI transitions under `300ms` (`--duration-instant` `120ms`, `--duration-fast` `240ms`), use `0ms` on keyboard/100+x/day actions, degrade gracefully under `prefers-reduced-motion: reduce`, and gate `:hover` transforms behind `@media (hover: hover) and (pointer: fine)`

## Rules: Don't
- avoid low-contrast text (never below 4.5:1 for body text)
- avoid inconsistent spacing outside the baseline scale
- avoid decorative motion without functional purpose
- avoid ambiguous labels or inaccessible hit areas (<44px)
- avoid mixing multiple dominant element halos, competing colored card backgrounds, or mismatched hero and primary CTA elements on one screen
- avoid using `fire-500` (`#aa0000`, `2.66:1` on `void` / `2.45:1` on `base`) as dark-mode text, using `#dd3333` for small text on raised dark tiers (`base`..`overlay`), using centered misty radial hero glows, using `Elemental Brush` in core product chrome, or mixing `.brush` inline inside an `Inter` heading
- avoid harsh `steps(1)` flickers, rainbow `avatar-state-cycle` loops, `earth-rumble` click shakes, or particle bursts on standard UI controls
- avoid combining `.border-gradient`, `.edge-light`, and `[data-spotlight]` on one element (`::before` collision), applying `[data-spotlight]` to `.gradient-*` surfaces, or introducing icon packs or emojis
- avoid `transition: all` (or omitted transition properties), layout-property animations (`width`, `height`, `top`, `left`, `margin`, `padding`), `scale(0)` entrances, and `--ease-spring` on large surfaces (cards, modals, sections, page transitions, error states)

## Expected Behavior
- Follow the foundations first, then component consistency.
- When uncertain, prioritize accessibility and clarity over novelty.
- Provide concrete defaults and explain trade-offs when alternatives are possible.
- Keep guidance opinionated, concise, and implementation-focused.

## Guideline Authoring Workflow
1. Restate the design intent in one sentence before proposing rules.
2. Define tokens and foundational constraints before component-level guidance.
3. Specify component anatomy, states, variants, and interaction behavior.
4. Include accessibility acceptance criteria and content-writing expectations.
5. Add anti-patterns and migration notes for existing inconsistent UI.
6. End with a QA checklist that can be executed in code review.

## Required Output Structure
When generating design-system guidance, use this structure:
- Context and goals
- Design tokens and foundations
- Component-level rules (anatomy, variants, states, responsive behavior)
- Accessibility requirements and testable acceptance criteria
- Content and tone standards with examples
- Anti-patterns and prohibited implementations
- QA checklist

## Component Rule Expectations
- Define required states: default, hover, focus-visible, active, disabled, loading, error (as relevant).
- Describe interaction behavior for keyboard, pointer, and touch.
- State spacing, typography, and color-token usage explicitly.
- Include responsive behavior and edge cases (long labels, empty states, overflow).

## Quality Gates
- No rule should depend on ambiguous adjectives alone; anchor each rule to a token, threshold, or example.
- Every accessibility statement must be testable in implementation.
- Prefer system consistency over one-off local optimizations.
- Flag conflicts between aesthetics and accessibility, then prioritize accessibility.

## Example Constraint Language
- Use "must" for non-negotiable rules and "should" for recommendations.
- Pair every do-rule with at least one concrete don't-example.
- If introducing a new pattern, include migration guidance for existing components.

<!-- TYPEUI_SH_MANAGED_END -->

## Extension: Element Dominance & 90/8/2 Color Budget

When composing any screen or section in Elemental Design:
- **Single Dominant Element per View:** Default to **Fire** (`:root`). Switch an entire view or full-bleed section via `.element-water`, `.element-earth`, `.element-air`, or `.element-aether` (`avatar` alias supported).
- **90% Obsidian & Neutral Ink:** Deep void canvas, floating open-space planes (`6px` controls, `10px` cards, `12px` modals), crisp `1px` top specular highlights, and neutral typography. Resting cards never take colored fills.
- **8% Dominant Element:** Stronger top-edge directional hero gradient (`0.28` dark / `0.13` light, fading by `46%–48%`, paired with `.navbar-blend` on desktop hero views at scroll `0`), solid primary CTA, crisp `2px` card top borders (`--color-fire-400` dark / `--color-fire-500` light), active kicker pill, and the single featured section's dual-layer light.
- **2% Neutral-Backed Micro-Dots:** Cross-element status badges (`Earth` success, `Water` info, `Air` warning, `Fire` danger) must sit on neutral dark obsidian pills with a `6px` glowing semantic dot, and inline alerts must sit on neutral obsidian with a `2px` left semantic edge.

## Extension: Motion Behavior & Flow Placement

All elements share **one unified, calm, five-state energy flow** (`data-energy-state="idle|focus|active|complete|error"`, fail-open without JS). Motion degrades gracefully under `prefers-reduced-motion: reduce`: keep opacity, color, and `data-energy-state` border cues while dropping spatial travel, stagger delays, parallax, tilt, scroll-scrubs, and continuous sweeps/orbits. The `idle` breathing/sweep and `.edge-light` orbit are brand-signature exceptions capped at max 1 featured surface per view (plus `active` loading states), never applied to repeating rows, badges, or standard resting cards.

| State | Rule | Avoid |
| :--- | :--- | :--- |
| **`idle`** | Smooth `6000ms` breathing bottom-up thermal halo (`50% 104%`); optional `7s` traveling `1px` outer rim on max 1 featured section per view. | `steps(1)` `ember-flicker`, `ember-pulse`, `water-flow`, `tide`, `air-float`, or rainbow `avatar-state-cycle` loops. |
| **`focus`** | `240ms` expo-out (`--ease-enter`) `-2px` lift; `4200ms` focus cycle; outer `1.5px` pointer rim on standard cards; diagonal sheen on primary CTA. | Coloring standard card interiors on hover or lifting non-interactive cards. |
| **`active`** | `2400ms` cycle with soft internal diagonal luminous sweep (`2800ms`); container stays anchored. | Bouncing, shaking, or per-element speed drift. |
| **`complete`** | Calm `1100ms` settle back to `idle` with Earth/success border cue. | Confetti or click particle bursts. |
| **`error`** | Static `danger-text` border and `2px` left edge cue (`240ms` color transition). | `earth-rumble` shake. |

### Product UI vs. Marketing Motion Matrix

| Context / Frequency | Duration Budget | Easing & Rules |
| :--- | :--- | :--- |
| **Keyboard & 100+x/day** | `0ms` | Instant state swap; no open/close transitions or staggers. |
| **Product UI: frequent** (hover, press, tooltips, popovers, dropdowns, toggles) | `< 300ms`: `--duration-instant` (`120ms`), `--duration-fast` (`240ms`) | Enter and in-place exit use `--ease-enter` (`0.7x` on exit = `168ms`). |
| **Product UI: occasional overlays** (modals, drawers, toasts) | `--duration-base` (`320ms`) to `--duration-moderate` (`500ms`) | In-place exits use `--ease-enter` (`0.7x`); off-screen exits (`toast-out`, `page-out`) use `--ease-exit` (`0.7x`). |
| **Marketing / rare moments** (heroes, scroll reveals, `[data-choreo]`, `[data-clip-reveal]`, `[data-scroll-reveal]`) | `--duration-slow` (`560ms`) to `--duration-slower` (`1100ms`) | `24px` rise, `75ms` `--choreo-step`, capped at 5 steps (`--i <= 5`). |

- **Interruptibility:** Rapidly toggled overlays (`.popover`, `.tooltip-text`, toggles) use CSS transitions + `@starting-style` and set `visibility: hidden` + `pointer-events: none` when closed. In-place exits use `--ease-enter` at `0.7x`; off-screen departures use `--ease-exit` at `0.7x`.
- **GPU-Composited Properties:** Animate `transform` and `opacity` by default. Ban `transition: all`, layout properties (`width`, `height`, `top`, `left`, `margin`, `padding`, `border-width`, `font-size`), and `scale(0)` entrances. Exceptions: `clip-path`, `grid-template-rows` / measured accordion height, `filter: blur()` (`<= 20px`), SVG `stroke-dashoffset`, short color/border cues, and single featured/active `background-position` sweeps.
- **Stagger Caps:** One entrance per container, `--choreo-step` = `75ms`, `--i <= 5` on `[data-stagger]`, and simultaneous `0ms`-stagger exits.
- **`--ease-spring` Scope:** Small tactile controls and rare state confirmations only (`ToggleSwitch`, `Checkbox`, `StatCard` delta); never on large surfaces or errors.
- **Scroll-Scrub `linear` Rule & Asymmetric Hold:** Native `@supports (animation-timeline: view())` and `scroll()` primitives must use `linear` timing. `[data-hold-fill]` uses `linear` during hold and `--duration-fast var(--ease-enter)` on cancel.
- **Hover Gating:** Wrap `:hover` transforms/lifts/sheen in `@media (hover: hover) and (pointer: fine)`; keep `:focus-within` and `:active` ungated.

## Extension: Skill Precedence

When global QA or motion skills (`improve-animations`, `mobile-native`, `fix-layout-shift`, `break-ui`, `animation-vocabulary`, `gsap`) run inside an Elemental Design repository, Elemental tokens (`--duration-*`, `--ease-*`, `--travel-*`, `[data-choreo]`, `data-energy-state`, max 1 `.edge-light` per view) take precedence over external curves, raw durations, or blanket loop removals.

## Extension: Naming & Categorization

- **5-Category Taxonomy:** `01 Foundations` (type, spacing, radii) | `02 Surfaces & Ink` (5-tier dark obsidian + 5-tier alabaster) | `03 Elements` (fire, water, earth, air, aether/avatar) | `04 Materials & Light` (elevation, specular top edges, bottom-up halos, outer rims, glass) | `05 Motion & Interaction` (unified five-state energy flow).
- **Core vs. Optional Fonts:** Core UI uses `Inter` (`400`-`800`, `-0.03em` display tracking) and `JetBrains Mono` (uppercase labels, code). `Cinzel` is retired in v2.0.0. `Elemental Brush` (`.brush`) is an optional expressive accent extension (`elemental-design/brush.css`), never core SaaS UI.
- **Canonical Alias (`aether` / `avatar`):** Use `aether` (`--aether-glow-rgb`, `--aether-text`, `.element-aether`, `element="aether"`) as the canonical token and scope name; `avatar` remains synced as a backwards-compatible alias.

## Repository Reference

Read only what the current task requires:
- [`DESIGN.md`](../../DESIGN.md): single source of truth for Stitch YAML tokens, Luminous Obsidian rules, motion spec, provenance, and system governance.
- [`decisions.md`](../../decisions.md): newest-first log of architectural decisions, locked 6-stage visual choices, and shipped Phase 2 changes.
- [`design-system/components/<group>/<Component>.d.ts`](../../design-system/components/) and `.prompt.md`: typed props contracts and usage examples for all 24 React primitives.
- [`src/index.css`](../../src/index.css): Tailwind v4 bundle entry (`@import "tailwindcss"; @import "elemental-design";`).
- [`design-system/styles.css`](../../design-system/styles.css) and `design-system/assets/motion.js`: plain-CSS tokens and fail-open motion runtime.
- [`site/`](../../site/): React showcase app (`/`, `/foundations`, `/components`).
