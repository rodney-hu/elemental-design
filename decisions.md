# Elemental Design — Architectural Decisions

Newest-first record of design system decisions. Superseded entries stay in place with their reasoning so future audits do not re-introduce old trade-offs.

## 2026-12-09 — Visual style refinement: Luminous Obsidian Minimalism, single-element scope, motion spec & naming taxonomy (Docs & Governance Pass)
- **Decision:** Lock Elemental Design's visual identity as **Luminous Obsidian Minimalism** based on 6 visual calibration stages, and update `DESIGN.md`, `skills/elemental-design/SKILL.md`, and `README.md` ahead of Phase 2 CSS/component changes:
  1. **Canvas & Surface Depth (Stage 1B — Deep Void Specular Obsidian):** Target deeper cool-graphite volcanic glass tiers (`#030304` -> `#0c0d10` -> `#15171c` -> `#1f2229` -> `#2a2e38`) with subtle vertical sheen, crisp `1px` top-lit specular edges (`rgba(255,255,255,0.09–0.18)`), and deep key shadows. (Current `#060606`–`#2f2f2f` hexes stay in `DESIGN.md` YAML front matter until Phase 2 updates CSS + guards together.)
  2. **Geometry & Framing (Stage 2B — Open Negative Space Planes):** Floating planes in generous dark void (`6px` controls, `10px` cards, `12px` modals/featured vessels, `9999px` pills) with zero visible structural grid rails.
  3. **Typography (Stage 3A — Monumental Classical Display):** Core 3-font stack (`Cinzel 800` hero, `Inter 700/400` UI & tabular stats, `JetBrains Mono` uppercase labels). Demote `Elemental Brush` from core UI to an optional accent extension.
  4. **Energy & Light (Stage 4b-B — Ascending Flame Core):** Flip ambient light to a **bottom-up rising thermal column** (`33%` glow + `18%` hearth core from `50% 104%`), dual-lit featured/elevated planes (white `1px` top specular edge + glowing `1px` bottom elemental rim), balanced translucent badges (`12%` fill / `35%` border), and two-stop luminous CTA glow (`18px` + `48px`).
  5. **Element Dominance & 90/8/2 Budget (Stage 5A — Neutral-Backed Micro-Dots):** Enforce **Single Dominant Element per View** (Fire default; cleanly switchable across Water, Earth, Air, Aether). Restrict cross-element status signals (~2% budget) to neutral dark obsidian pills with `6px` luminous semantic dots and neutral alerts with a `2px` left semantic edge so colored fills never clash.
  6. **Motion & Flow Placement (Stage 6B + 6b-C/6b-B):** Standardize **Fluid Luminous Energy** pacing (`6s` breathing thermal halo, `240ms` expo-out hover `-2px` lift, `560ms` / `24px` scroll reveal with `75ms` choreographed cascade, `120ms` `scale(0.975)` press + brief core pulse). **Featured Section (1 per view):** Dual-layer physical light (breathing external under-aura + subtle `7s` traveling `1px` outer rim + whisper `8–11%` internal bottom reflection). **Standard Interactive Planes:** External perimeter rim only (`1.5px` pointer-lit outer border on pure dark obsidian interior, zero internal wash).
  7. **Naming & Voice:** Cut in-world cosplay copy (`"Unleash Fire"`, `"Visit Sanctuary"`); adopt canonical 5-category taxonomy (`Foundations`, `Surfaces & Ink`, `Elements`, `Materials & Light`, `Motion & Interaction`); plan `avatar` -> `aether` canonical rename (keeping `avatar` as a deprecated alias) and consolidation of 7 overlapping motion/effect CSS files into `materials.css` + `motion.css`.
- **Why:** Elevates Elemental Design from a literal fandom-themed kit into a cohesive, quiet luxury dark design language with zero color clash and clear Idle/Hover/Scroll/Press behavior for both humans and coding agents.
- **Supersedes:** In-world theatrical copy examples, top-down-only ambient halos, unguarded multi-element views, and jarring default motion behaviors (`steps(1)` `ember-flicker`, rainbow `avatar-state-cycle`, `earth-rumble` shake, click particle bursts).
- **Phase 2 CSS/Component Backlog (next sprint):** Migrate dark surface triplets to `#030304`–`#2a2e38` + `10px` card radius; flip `.bg-halo-*` and featured rim defaults to bottom-up thermal light; implement neutral-backed micro-dot semantic badge/alert variants; retune `elemental-motion.css` / `motion.js` to Fluid Luminous pacing (`240ms` hover, `560ms`/`24px` reveal, `75ms` stagger) with split Featured vs. Interactive Plane flow utilities; add `aether` tokens/classes (aliasing `avatar`); move `Elemental Brush` to optional import; consolidate motion/material CSS modules and update guard scripts.
- **Enforced by:** `scripts/check-design-md.mjs` and `scripts/check-docs.mjs` (Phase 1 parity verified via `npm run check && npm run build`).

## 2026-12-08 — Motion JS/CSS parity, numeric glow caps, consumer CLI, negative tests & v1.0.0 packaging (P2)
- **Decision:** Extract all burst durations and curves in `design-system/assets/motion.js` into a canonical `MOTION_TOKENS` table backed by runtime CSS custom properties in `motion.css`; replace inline `[data-halo-bloom]` RGBs with `var(--*-500-rgb)`; enforce numeric glow/gradient ceilings (`<= 70px` base blur, `<= 2.4` `--glow-size`, `<= 1.0` `--glow-strength`, bounded core/ambient/text/halo alphas, `<= 4` linear/radial stops, `<= 5` conic stops); ship `npx elemental-check` CLI + `scripts/test-guards.mjs` negative tests; publish `elemental-design/components` ESM + `.d.ts` exports and tag `v1.0.0`.
- **Why:** Prevents silent JS/CSS motion drift, glow inflation, and unguarded consumer overrides, and removes relative-path / branch-pinned installation fragility.
- **Supersedes:** Inline timing literals in `motion.js` `BURST`, inline `[data-halo-bloom]` RGB values, and relative-path install docs pinned to `main`.
- **Enforced by:** `scripts/check-tokens.mjs`, `scripts/elemental-check.mjs`, `scripts/test-guards.mjs` (`npm run test:guards` in CI).

## 2026-12-08 — Single-source RGB triplets & stepped 5-tier surfaces (P1)
- **Decision:** Author every color once as a space-separated `--<name>-rgb` channel triplet in `:root`, derive all `--color-*`, `-text`, and translucent surface tokens (`rgb(var(--*-rgb))`), widen dark surfaces to `#060606 -> #141414 -> #1e1e1e -> #272727 -> #2f2f2f` (`>= 1.10:1` adjacent steps), and step all 5 `.light` parchment tiers (`#e4dcd2 -> #eee8e0 -> #f6f2ec -> #fbf9f6 -> #ffffff`, `>= 1.05:1`) with rebalanced light text/borders.
- **Why:** Dual hex + RGB authoring risks silent drift and breaks Tailwind opacity compositing; the prior dark `void -> base` step (`1.02:1`) and collapsed light tiers (`#ffffff` on `raised`/`elevated`/`overlay`) flattened elevation cues. Because CSS `var()` resolves on the declaring selector, `.light` re-declares both overridden `--*-rgb` triplets and derived `--color-*`/`--surface-*` tokens.
- **Supersedes:** `2026-10-20` dual hex+RGB token definitions and collapsed `#ffffff` light tiers.
- **Enforced by:** `scripts/check-tokens.mjs` (bans `#hex` in color/surface token CSS) and `scripts/check-design-md.mjs` (parses `rgb(var(--*-rgb))` and gates adjacent surface separation + 5-tier dark/light WCAG AA contrast).

## 2026-12-08 — Universal `skills/elemental-design/SKILL.md` format (P1)
- **Decision:** Move `docs/SKILL.md` to `skills/elemental-design/SKILL.md` following the `design-system` skill's `package-templates.md` (`awesome-design-skills` / TypeUI) structure with `TYPEUI_SH_MANAGED` markers, full `Style Foundations` synced 1:1 with `DESIGN.md`, and `Source & Provenance` + observed/derived labels in `DESIGN.md`.
- **Why:** Makes the skill directly portable into `.claude/skills/` and aligned with `awesome-design-skills` registries while keeping `DESIGN.md` as the single token authority.
- **Supersedes:** `2026-12-05` lightweight `docs/SKILL.md` pointer file.
- **Enforced by:** `scripts/check-design-md.mjs` (verifies `SKILL.md` front matter, required sections, and 1:1 token parity with `DESIGN.md`).

## 2026-12-08 — All-tier WCAG AA contrast, Card specificity & `1rem` body alignment (P0)
- **Decision:** Lighten dark `--fire-text`/`--fire-link`/`--danger-text` (`#ff6060`) and `--color-text-muted` (`#969696`) so all dark text tokens clear `>= 4.5:1` on `surface-overlay`; darken solid `.btn-earth`, `.btn-water:hover`, and `.btn-air` stops; remove redundant `background` from `.card-<el>` so `.card-raised` wins; move showcase `Tweaks` into `<Navbar actions>` and give `.pricing-ribbon` an opaque card-matched backing; align `--text-base` and `body` at `1rem` (`16px`).
- **Why:** Prior checks skipped `surface-overlay` and solid button gradients, `.card-<el>` silently overwrote `.card-raised` at equal `(0,1,0)` specificity, and `body` rendered `16px` while tokens claimed `0.9375rem`.
- **Supersedes:** `#ff4a4a` dark fire text, `#8c8c8c` muted text, `0.9375rem` `--text-base`, and fixed bottom-left `.tweaks-toggle`.
- **Enforced by:** `scripts/check-design-md.mjs` (`surface-overlay` + `BUTTON_FILL_CHECKS`) and `scripts/check-a11y.mjs`.

## 2026-12-05 — Stitch `DESIGN.md` contract & build-time parity gate
- **Decision:** Adopt Google Stitch `DESIGN.md` YAML front matter + 8 canonical sections at repo root as the machine-readable specification and validate CSS token parity + WCAG AA contrast before every Vite build.
- **Why:** Prevents silent divergence between documentation, Tailwind v4 preset (`src/`), and plain-CSS tokens (`design-system/tokens/`).

## 2026-10-20 — Tailwind v4 `@theme static` + plain-CSS token mirror
- **Decision:** Ship `@theme static` in `src/elemental-preset.css` alongside an identical plain-CSS mirror in `design-system/tokens/*.css`, with zero shipped icon libraries or emojis. *(Token authoring superseded by `2026-12-08` single-source RGB triplets; plain-CSS mirror retained.)*
- **Why:** Keeps hand-written CSS, `motion.js`, and non-Tailwind consumers working from the same token contract without tree-shaking required custom properties.
