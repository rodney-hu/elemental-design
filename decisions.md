# Elemental Design — Architectural Decisions

Newest-first record of design system decisions. Superseded entries stay in place with their reasoning so future audits do not re-introduce old trade-offs.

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
