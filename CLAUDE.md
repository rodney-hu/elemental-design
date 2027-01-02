# Elemental Design

A dark-first design system (Tailwind v4 + 32 React primitives and layout blocks) themed on the four elements, plus its showcase site. Repo: `rodney-hu/elemental-design`. `README.md` covers tokens and usage.

- `npm run build` checks tokens and docs before it builds. Run it before committing. `npm run check:a11y` runs the accessibility checks.
- Preview it with the root `.claude/launch.json` configs: `elemental-site` (5173), `elemental-site-preview` (4174), `elemental-showcase` (4173).
- Personal brand logos, avatars, and guidelines live in `../../05 Brand assets/` (private repo `rodney-hu/brand-assets`), outside this repo.
- Global QA/motion skills (`improve-animations`, `mobile-native`, `fix-layout-shift`, `break-ui`, `animation-vocabulary`, `gsap`) defer to Elemental Design tokens (`--duration-*`, `--ease-*`, `--travel-*`, `[data-choreo]`) and documented brand signatures (`data-energy-state`, max 1 `.edge-light` featured surface per view); never introduce external curves or raw motion literals.
- Log shipped work to Notion with `/my-close-loop`.

Shared rules and memory: `../../00 Foundations/README.md` (templates live in Notion Templates). The folder map is in the root `CLAUDE.md`.
