---
name: elemental-design
description: Luminous Obsidian Minimalism design system with deep specular dark surfaces, bottom-up radiant energy, single-element-per-view discipline (Fire default, Water, Earth, Air, Aether), warm parchment light mode, Tailwind CSS v4 tokens, and 24 accessible React primitives.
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
Elemental Design is a Luminous Obsidian Minimalism design system for web apps, SaaS tools, and landing pages built on five dark obsidian surface tiers (`void` to `overlay`), open negative space, and bottom-up radiant light. One dominant element governs each view (defaulting to Fire `#aa0000`, switchable to Water `#0088e0`, Earth `#27ae34`, Air `#e6bf00`, or Aether/avatar `#00ffff` for one focal transition) under a strict 90/8/2 color budget, while cross-element status signals stay on neutral dark pills with `6px` luminous dots. Hierarchy relies on stepped obsidian luminance, crisp `1px` top specular highlights, and controlled outer-rim light rather than flat colored fills, with a warm parchment `.light` mode (`#e4dcd2` to `#ffffff`) for bright environments. Copy is direct, architectural, and systems-first without corporate filler, icon packs, or emojis.

## Style Foundations
- Visual style: luminous-obsidian, minimalist, dark-first, specular-depth, bottom-up-energy, single-element-scope, high-contrast, warm-parchment-light
- Typography scale: 12/13/16/17/21.6/24/28/32/48/80 | Fonts: primary=Inter, display=Cinzel, brush=Elemental Brush, mono=JetBrains Mono | weights=400, 500, 600, 700, 800
- Color palette: deep obsidian surfaces with 90/8/2 single-element dominance (Fire default) and neutral-backed micro-dot semantics | Tokens: primary=#aa0000, secondary=#0088e0, success=#27ae34, warning=#e6bf00, danger=#aa0000, surface=#0f1014, text=#f3f4f6
- Spacing scale: 4px baseline grid | 4/8/16/24/32/48/64/96

## Accessibility
WCAG 2.2 AA, keyboard-first interactions, visible focus states, semantic HTML before ARIA, screen-reader tested labels, reduced-motion support, 44px+ touch targets, high-contrast support

## Writing Tone
direct, architectural, systems-first, restrained, zero-filler

## Rules: Do
- prefer semantic tokens over raw hex or arbitrary values
- preserve clear typographic and visual hierarchy
- keep interaction states explicit (default, hover, focus-visible, active, disabled)
- design for empty, loading, and error states
- enforce one dominant element per view (Fire default) under the 90/8/2 color budget, keeping cross-element status badges on neutral dark pills with `6px` luminous dots
- use `--fire-text` (`#ff6060` dark / `fire-500` `#aa0000` light) for readable red copy and reserve `fire-500` (`#aa0000`) on dark for fills, borders, and glows
- limit any single view to two surface tiers (`void` canvas plus `base` or `raised` floating planes), keep standard interactive card interiors pure dark obsidian (lighting only the outer `1.5px` rim on hover), and reserve dual-layer aura + subtle `8-11%` inner reflection for one featured section per view
- keep solid button fills (`btn-fire`, `btn-water`, `btn-earth`, `btn-air`) and all text tokens at `>= 4.5:1` WCAG AA contrast in both themes

## Rules: Don't
- avoid low-contrast text (never below 4.5:1 for body text)
- avoid inconsistent spacing outside the baseline scale
- avoid decorative motion without functional purpose
- avoid ambiguous labels or inaccessible hit areas (<44px)
- avoid mixing multiple dominant element halos, competing colored card backgrounds, or mismatched hero and primary CTA elements on one screen
- avoid using `fire-500` (`#aa0000`, `2.38:1` on dark `base`) as dark-mode text, using `Elemental Brush` in core product chrome, or mixing `.brush` inline inside an `Inter` heading
- avoid harsh `steps(1)` flickers, rainbow `avatar-state-cycle` loops, `earth-rumble` click shakes, or particle bursts on standard UI controls
- avoid combining `.border-gradient`, `.edge-light`, and `[data-spotlight]` on one element (`::before` collision), applying `[data-spotlight]` to `.gradient-*` surfaces, or introducing icon packs or emojis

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
- **8% Dominant Element:** Rising bottom-up thermal halo (`50% 104%`), one primary `solid` CTA, active kicker pill, and the single featured section's dual-layer light.
- **2% Neutral-Backed Micro-Dots:** Cross-element status badges (`Earth` success, `Water` info, `Air` warning, `Fire` danger) must sit on neutral dark obsidian pills with a `6px` glowing semantic dot, and inline alerts must sit on neutral obsidian with a `2px` left semantic edge.

## Extension: Motion Behavior & Flow Placement

Standard pacing is **Fluid Luminous Energy** (always fail-open without JS; instant under `prefers-reduced-motion: reduce`):

| State | Rule | Avoid |
| :--- | :--- | :--- |
| **Idle** | Smooth `6s` breathing bottom-up thermal halo; optional `7s` traveling `1px` outer rim + breathing external under-aura on max 1 featured section per view. | `steps(1)` `ember-flicker`, rainbow `avatar-state-cycle`, or multiple idle loops in one viewport. |
| **Hover** | `240ms` expo-out (`--ease-enter`) `-2px` lift. **Standard interactive cards:** keep interior pure dark obsidian and light only the outer `1.5px` border nearest the pointer. **Featured section (max 1):** dual-layer external aura + subtle `8-11%` internal glass reflection. **Primary CTA:** diagonal specular sheen sweep. | Coloring the inside of standard cards on hover, lifting non-interactive cards, or `±7deg` 3D tilt on forms/tables. |
| **Scroll** | Fluid upward reveal (`560ms` / `24px`, `75ms` choreo cascade: `surface -> heading -> body/media -> action`) paired with rising `[data-halo-bloom]`. | Stacking `data-reveal` + `data-tilt` + `.motion-gradient-drift` on one element. |
| **Press & Exits** | `120ms` `scale(0.975)` compression + brief luminous core pulse on primary CTA; exits run at `0.7x` enter duration with `--ease-exit` and zero stagger. | `earth-rumble` shake or particle bursts on standard controls. |

## Extension: Naming & Categorization

- **5-Category Taxonomy:** `01 Foundations` (type, spacing, radii) | `02 Surfaces & Ink` (5-tier dark obsidian + 5-tier parchment) | `03 Elements` (fire, water, earth, air, aether/avatar) | `04 Materials & Light` (elevation, specular top edges, bottom-up halos, outer rims, glass) | `05 Motion & Interaction` (timings, curves, Idle/Hover/Scroll/Press).
- **Core vs. Optional Fonts:** Core UI uses `Cinzel 800` (hero), `Inter 700/400` (headings, stats, body), and `JetBrains Mono` (uppercase labels, code). `Elemental Brush` (`.brush`) is an optional expressive accent extension (`elemental-design/brush.css`), never core SaaS UI.
- **Canonical Alias (`aether` / `avatar`):** Use `aether` (`--aether-glow-rgb`, `--aether-text`, `.element-aether`, `element="aether"`) as the canonical token and scope name; `avatar` remains synced as a backwards-compatible alias.

## Repository Reference

Read only what the current task requires:
- [`DESIGN.md`](../../DESIGN.md): single source of truth for Stitch YAML tokens, Luminous Obsidian rules, motion spec, provenance, and system governance.
- [`decisions.md`](../../decisions.md): newest-first log of architectural decisions, locked 6-stage visual choices, and shipped Phase 2 changes.
- [`design-system/components/<group>/<Component>.d.ts`](../../design-system/components/) and `.prompt.md`: typed props contracts and usage examples for all 24 React primitives.
- [`src/index.css`](../../src/index.css): Tailwind v4 bundle entry (`@import "tailwindcss"; @import "elemental-design";`).
- [`design-system/styles.css`](../../design-system/styles.css) and `design-system/assets/motion.js`: plain-CSS tokens and fail-open motion runtime.
- [`site/`](../../site/): React showcase app (`/`, `/components`, `/data`, `/landing`, `/brand`).
