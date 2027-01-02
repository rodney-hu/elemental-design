---
project: "Elemental Design v3"
slug: "elemental-design-v3"
first_user: "Rodney Hu and his coding agents building apps, dashboards, landing pages, personal sites, and drop-in UI blocks"
one_line: "Pruned, single-source Luminous Obsidian design system with locked taste variations and a one-shot AI builder skill"
status: "Shipped"
deliverable: "Cleaned elemental-design repo, live Taste and Pattern Gallery site, and globally linked SKILL.md"
definition_of_done: "All dead v1 files are removed, CSS has one source of truth, locked variations and 6 new primitives ship in the gallery, global SKILL.md passes one-shot rules, and build/guard/a11y checks pass"
owner: "Rodney Hu"
tags: ["design-system", "core", "ui-taste"]
hypothesis: "If we prune legacy bloat, lock curated block variations with restrained Lucide icons, and turn SKILL.md into a one-shot builder spec, then coding agents will produce high-taste Elemental UI on the first pass"
success_metric: "One-shot generation of a dashboard view and a landing section passes elemental-check and build-eval with zero generic AI template flags"
repo: "https://github.com/rodney-hu/elemental-design"
updated: "2027-01-02"
---

# Elemental Design v3

## Brief

### Why
Elemental Design already nails color discipline, dual obsidian/alabaster surfaces, and motion physics, but 50+ dead v1 files, duplicate CSS maintenance, a 1.1 GB video folder, and missing layout recipes cause drift and generic SaaS output. Consolidating the backend and locking named visual variations turns it into a reusable engine for apps, dashboards, landing pages, personal brand sites, and standalone UI blocks.

### Scope (MVP, max 3)
1. **Lean Single-Source Core and Icon Rule**: Prune dead v1 cards/docs/unused brand copies, delete `reel/`, unify Tailwind and plain CSS to one source of truth, and enable `1.5px` stroke monochrome Lucide icons with anti-clutter guards.
   - Accept: Zero dead v1 guideline cards, `.card.html` files, `_ds_bundle.js`, `showcase/`, or duplicate CSS token definitions remain; `reel/` is deleted from this repo.
   - Accept: `lucide-react` monochrome `1.5px` icons pass `check-tokens` and `elemental-check`, while emojis and other icon packs still fail the guard.
   - Accept: `npm run check`, `npm run build`, and `npm run check:a11y` pass with zero errors.
2. **Interactive Taste Picker, Locked Variations, and Core App Primitives**: Build a live side-by-side Taste Picker (3 variations each for Hero, Dashboard Shell, Cards/Bento, and Scroll/Motion combining Linear/Raycast hairlines, Stripe/Apple depth and choreography, and Google Energy dark-mode ambient aura), lock Rodney's picks as named patterns, and add 6 missing app primitives (Tabs, Command Palette, Drawer/Sheet, Empty State, Skeleton, Segmented Control).
   - Accept: Rodney reviews the live Taste Picker and locks 1 winning default (plus optional named alternates) for each of the 4 block categories.
   - Accept: All 6 new React primitives ship with `.d.ts` contracts, `.prompt.md` usage notes, keyboard accessibility, and dark/light parity.
   - Accept: Every locked block pattern works both in full-page layouts and as a standalone drop-in block.
3. **One-Shot Builder Skill and Taste Gallery Front End**: Rewrite `SKILL.md` from a guideline-author template into an action-first UI builder spec (hard rules, anti-slop ban list, icon rules, and named pattern recipes), link it globally across agent skill folders, and upgrade the live preview site into Foundations, Components, and a Patterns & Variations Gallery.
   - Accept: `skills/elemental-design/SKILL.md` is symlinked globally so agents outside this repo load it automatically, and stays synced with `DESIGN.md` via `check-design-md`.
   - Accept: The front-end site renders Foundations, Components (all 32 primitives and blocks), and Patterns & Variations (Hero, Dashboard Shell, Bento/Cards, Scroll/Motion) across all 4 elements and Dark/Light modes.

### Parked
- Restoring a dedicated `/brand` page inside this repo: personal brand assets live in `05 Brand assets/`; keep this repo focused on the design system.
- Additional marketing templates (full multi-page funnels, blog layouts): build on top of the locked block recipes once v3 core ships.

### Out of scope
- Changing the core Fire/Water/Earth/Air/Aether color palette or 90/8/2 budget (already dialed in).
- Rewriting the 5-state energy motion physics or relaxing WCAG 2.1 AA contrast gates.

### Constraints
- 14-day execution window split into 4 fresh-chat slices.
- Single-source token authoring (no hand-duplicated CSS values or raw hex literals).
- Solo operator: every change must reduce maintenance load, not add to it.

### Risks (max 3)
- Consolidating Tailwind and plain CSS breaks external package imports (`elemental-design` and `elemental-design/tokens.css`): keep both export entry points intact by generating or composing from one source file and testing both imports.
- Adding Lucide icons invites icon clutter and AI-slop icon-in-every-card grids: enforce strict anti-slop rules in `SKILL.md` and `elemental-check` (monochrome `1.5px`, no decorative icon boxes on every card, zero emojis).
- Deleting `reel/` removes local video assets permanently: confirmed by Rodney that `reel/` should be deleted outright in D1.

### Human checkpoints
- Confirm this blueprint (done 2027-01-02; `reel/` confirmed for deletion).
- Pick visual winners in the Interactive Taste Picker (`P2`) before locking `D2` patterns.
- Approve final gallery and global skill cutover before tagging `v3.0.0`.

## Checklist

- [x] B1 Brain: Audit repo structure, dead files, visual gaps, and lock user preferences | Done (Rodney + Planner, 2027-01-02)
  - Done when: Audit findings and all 6 scope/taste answers are recorded.
- [x] P1 Blueprint: Save confirmed `elemental-design-v3-blueprint.md` at repo root | Done (Executor, 2027-01-02)
  - Done when: Blueprint file exists at repo root with all 13 YAML keys and confirmed `reel/` deletion decision.
- [x] P2 Blueprint: Build local Interactive Taste Picker / Effects Lab and lock visual effects direction | Done (Rodney + Executor, 2027-01-02)
  - Done when: Rodney previews the live Taste Picker in browser and selects winning variations for all 4 categories.
- [x] D1 Build: Full repo prune, delete `reel/`, single-source CSS/font consolidation, and Lucide `1.5px` icon guard update | Done (Executor, 2027-01-02)
  - Builds: 1
  - Done when: Dead v1 files removed, one CSS source powers all exports, Lucide rule verified by `test-guards`, and `npm run check && npm run build` passes.
- [x] D2 Build: Implement locked block variations and 6 new app primitives (Tabs, Command Palette, Drawer/Sheet, Empty State, Skeleton, Segmented Control) | Done (eval 2027-01-02, 13/13)
  - Builds: 2
  - Done when: All 6 primitives and locked pattern recipes pass `check-docs`, `check-tokens`, `check-a11y`, and dark/light visual inspection.
- [x] D3 Build: Rewrite `SKILL.md` for one-shot UI building (hard rules, anti-slop gates, pattern catalog), sync `DESIGN.md`/`README.md`, and link skill globally | Done (eval 2027-01-02, 8/8)
  - Builds: 1, 3
  - Done when: Global symlink resolves to `skills/elemental-design/SKILL.md`, `check-design-md` and `check-docs` pass, and stale route/font references are gone.
- [x] D4 Build: Ship upgraded Taste and Pattern Gallery site, pass milestone `build-eval` review, and close loop in Notion | Done (Rodney + Orchestrator, 2027-01-02; pre-release audit F-01..F-12 shipped, v3.0.0 tagged)
  - Builds: 2, 3
  - Done when: Live build passes `npm run check`, `npm run build`, `npm run check:a11y`, and read-only `build-eval` gate with zero blocking failures.

## Decisions

- 2027-01-02: Allow `lucide-react` monochrome `1.5px` stroke icons with strict anti-clutter rules. Why: Dashboards, sidebars, toolbars, and empty states need functional iconography while keeping marketing surfaces clean.
- 2027-01-02: Full prune including deleting `reel/` and consolidating to one CSS source of truth. Why: Eliminates 1.1 GB of unrelated video weight, 50+ conflicting v1 artifacts, and double CSS edits.
- 2027-01-02: Delete the 1.1 GB `reel/` directory outright in D1 instead of archiving it. Why: Confirmed by Rodney; unrelated to the design system package.
- 2027-01-02: Run an Interactive Taste Picker (`P2`) before locking component and block patterns. Why: Lets Rodney judge real rendered dark/light/aura variations (Linear/Raycast + Stripe/Apple + Google Energy glow) instead of guessing in text.
- 2027-01-02: Lock v3 visual effects palette from `/taste` Effects Lab (Dark Obsidian primary, All 4 Elements verified). Primary combo: Radial Aura (`radial-aura`) + Subsurface Scattering (`subsurface`). Secondary/alternate combo: Kinetic Plasma Mesh (`plasma-mesh`) + Subsurface Scattering (`subsurface`). Optional surface modifiers: Backlighting (`backlighting`) and Bloom / Halation (`bloom-halation`). Why: Delivers clean dark-first depth and atmospheric energy across Fire, Water, Earth, and Air without muddying contrast or introducing AI slop.
- 2027-01-02: Lock v3 Pass 2 Taste Lab defaults (Dark Obsidian primary, All 4 Elements verified, `radial-aura` + `subsurface` active effects stack). Surface & Geometry: Corners `soft` (8/12px), Borders `framed` (Defined Frame), Elevation Depth `layered` (Layered Obsidian), Density `standard` (Standard). Typography & Hierarchy: Display Scale `editorial` (2.25rem), Tight Tracking `compressed` (-0.045em), Mono Kickers `pill` (Framed Pill), Tabular KPI Styling `sans-clean` (Display Sans). Motion & Micro-Interactions: Hover/Press Snap `fluid` (240ms), Sliding Tabs `pill-slide` (Segmented Pill), Morphing Loading/Complete Button `inline-swap` (Inline Swap), Skeleton/Entrance Pace `calm` (500ms). Block Layouts: Hero `centered-aura` (Centered Aura), Dashboard Shell `rail-canvas` (Icon Rail), Bento Grid `asymmetric-2-1` (Asymmetric 2+1), Navigation Chrome `floating-pill` (Floating Pill). Why: Gives D2 exact locked geometry, typography, motion, and block layout specs to implement across the 6 new primitives and pattern recipes.

## Research

- Repo audit (2027-01-02): Found 42 stale v1 HTML guideline cards, 6 `.card.html` files, orphaned `showcase/`, stale `design-system/readme.md`, unused `site/src/brand/`, 1.1 GB `reel/`, duplicated CSS/fonts, and unlinked `SKILL.md`.
- Visual benchmarks locked: Linear / Raycast (crisp dark hairlines, specular edges, keyboard-first density), Stripe / Apple (layered depth, deliberate scroll choreography, interactive demos), and Google Energy aesthetic (dark-mode bottom-up ambient aura).
- Market check: skipped (internal design system for Rodney's builds).
- Structural motion references (transitions.dev, motion-primitives.com): studied for GPU-composited sliding tab indicators, smooth numeric/state swaps, morphing button states, and skeleton shimmers; rewritten in pure Elemental CSS tokens with zero framer-motion or external runtime dependencies for Slice 3 (D2) primitives.
