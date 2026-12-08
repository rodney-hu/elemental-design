---
name: elemental-design
description: Dark-first elemental design system (Fire, Water, Earth, Air, Elemental State) with warm parchment light mode, Tailwind CSS v4 tokens, and 24 accessible React primitives for web apps, SaaS, and landing pages.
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
Elemental Design is a dark-first design system for web apps, SaaS tools, and landing pages built on five near-black surface tiers (`void` to `overlay`) and four elemental accents: Fire (`#aa0000`), Water (`#0088e0`), Earth (`#27ae34`), and Air (`#e6bf00`), plus a cyan Elemental State highlight (`#00ffff`) reserved for one hero moment per view. Hierarchy relies on stepped surface luminance, crisp 1px borders, and two-stop colored halos rather than heavy drop shadows, with a warm parchment `.light` mode (`#e4dcd2` to `#ffffff`) for bright environments. Copy is direct, imperative, and lightly in-world without corporate filler, icon packs, or emojis.

## Style Foundations
- Visual style: dark-first, elemental, high-contrast, cinematic, glass-and-halo, warm-parchment-light
- Typography scale: 12/13/16/17/21.6/24/28/32/48/80 | Fonts: primary=Inter, display=Cinzel, brush=Elemental Brush, mono=JetBrains Mono | weights=400, 500, 600, 700, 800
- Color palette: dark-first obsidian surfaces with cardinal Fire CTA and semantic Water/Earth/Air accents | Tokens: primary=#aa0000, secondary=#0088e0, success=#27ae34, warning=#e6bf00, danger=#aa0000, surface=#141414, text=#f0f0f0
- Spacing scale: 4px baseline grid | 4/8/16/24/32/48/64/96

## Accessibility
WCAG 2.2 AA, keyboard-first interactions, visible focus states, semantic HTML before ARIA, screen-reader tested labels, reduced-motion support, 44px+ touch targets, high-contrast support

## Writing Tone
direct, imperative, systems-first, restrained-theatrical, zero-filler

## Rules: Do
- prefer semantic tokens over raw hex or arbitrary values
- preserve clear typographic and visual hierarchy
- keep interaction states explicit (default, hover, focus-visible, active, disabled)
- design for empty, loading, and error states
- use `--fire-text` (`#ff6060` dark / `fire-500` `#aa0000` light) for readable red copy and reserve `fire-500` (`#aa0000`) on dark for fills, borders, and glows
- limit any single view to two surface tiers (`void` canvas plus `base` or `raised` cards) and keep `.brush` (`Elemental Brush`) strictly on standalone single-line headings at `1.75rem` and up
- keep solid button fills (`btn-fire`, `btn-water`, `btn-earth`, `btn-air`) and all text tokens at `>= 4.5:1` WCAG AA contrast in both themes

## Rules: Don't
- avoid low-contrast text (never below 4.5:1 for body text)
- avoid inconsistent spacing outside the baseline scale
- avoid decorative motion without functional purpose
- avoid ambiguous labels or inaccessible hit areas (<44px)
- avoid using `fire-500` (`#aa0000`, `2.38:1` on dark `base`) as dark-mode text, or mixing `.brush` inline inside an `Inter` heading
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

## Repository Reference

Read only what the current task requires:
- [`DESIGN.md`](../../DESIGN.md) — single source of truth for Stitch YAML tokens, provenance, and system rules.
- [`decisions.md`](../../decisions.md) — newest-first log of architectural changes and superseded patterns.
- [`design-system/components/<group>/<Component>.d.ts`](../../design-system/components/) and `.prompt.md` — typed props contracts and usage examples for all 24 React primitives.
- [`src/index.css`](../../src/index.css) — Tailwind v4 bundle entry (`@import "tailwindcss"; @import "elemental-design";`).
- [`design-system/styles.css`](../../design-system/styles.css) and `design-system/assets/motion.js` — plain-CSS tokens and fail-open motion runtime.
- [`site/`](../../site/) — React showcase app (`/`, `/components`, `/data`, `/landing`, `/brand`).
