---
name: elemental-design
description: Use this skill to generate well-branded interfaces and assets for Elemental Design, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Start with root [`DESIGN.md`](../DESIGN.md) — it is the single-file Stitch-compliant specification holding machine-readable YAML tokens, surface rules, typography, shapes, components, and Do's/Don'ts.

Then read only what your task requires:

- `design-system/components/<group>/<Component>.d.ts` and `.prompt.md` — props contracts and usage rules for the specific components you use.
- `design-system/readme.md` — deep dive on motion choreography, materials, and element personalities.
- `README.md` — repo setup, Tailwind v4 usage, and build/check scripts.
- `src/` — the production Tailwind v4 preset and component classes.
- `design-system/tokens/` — plain-CSS tokens (source of truth synced with `src/` and `DESIGN.md`).
- `design-system/guidelines/` — specimen pages; open them in a browser.
- `site/` — the showcase React app (Vite + `design-system/components`, routes `/`, `/components`, `/data`, `/landing`, `/brand`).

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, import `src/index.css` (or `design-system/styles.css` for plain CSS) and follow `DESIGN.md`.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.
