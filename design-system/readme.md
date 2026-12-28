# Elemental Design

A premium, dark-first design system for web applications, landing pages and SaaS tools, themed on the four elements: Fire (primary), Water, Earth, Air, plus a cyan "Elemental State" accent. This project is the design-agent form of the **Elemental Design** CSS package — the tokens, glow system, component library and showcase site have been re-authored here as CSS custom properties, React components and specimen cards.

## Sources

Everything here was read from one repository:

- **https://github.com/rodney-hu/elemental-design** (tag `v2.0.1`, package `elemental-design`). Key files: `src/elemental-preset.css` (tokens), `src/elemental-components.css` (component classes), `src/elemental-utilities.css` (glows, gradients, halos), `src/elemental-animations.css` (keyframes), `site/` (the React showcase site). The repo README documents how to install the package and retune the palette.

Read that repository directly for anything this system abbreviates — it is the ground truth, and its comments explain several decisions (why the fire RGB channels live outside `@theme`, why `--fire-text` flips per theme) in more detail than is repeated here.

**Upstream is Tailwind CSS v4.** The source ships `@theme` and `@utility` blocks. This project keeps the same names and the same exact values but rewrites them as plain CSS (`:root` custom properties and ordinary classes) so the system works with no build step. Numeric values were copied, never rounded.

**The Elemental Design system itself has no wordmark** — the showcase renders the system lockup as the plain type "ELEMENTAL DESIGN". Rodney Hu's personal brand logos and profile images live separately in `site/src/brand/` (synced from `05 Brand assets/` via `npm run sync:brand` and displayed at `/brand`).

## Content fundamentals

The voice is confident, in-world, and slightly theatrical. Product nouns are replaced by element nouns: buttons "unleash", palettes belong to "elements", sections are "scrolls".

- **Casing.** The hero title is set in Cinzel; every other headline is Inter. Use title case or sentence case ("Harness the Elements in Your UI", "The Fire") — never with a brush word mixed in. Section headings are title case in Inter ("Layered Surfaces & Glass"). Uppercase is reserved for small type: labels, badges and table headers, at 0.05em tracking.
- **Person.** Copy addresses the reader as *you* implicitly, usually by imperative: "Unleash Fire Toast", "Enter Temple", "Unlock Full Power", "Contact Sales". First person never appears.
- **Sentence shape.** Section subtitles are single declarative fragments, no period-heavy paragraphs: "Deep dark surface system paired with vibrant elemental accents." Feature blurbs run one or two sentences.
- **Numbers and units.** Stats carry real units and a direction: "98.4%", "1,420 L/s", "840 MPa", "↑ +14.2% Comet boost".
- **Naming.** Color classes are named for their element: `btn-fire`, `alert-earth`, `field-water`. Components take the color as `element`, which also accepts the status names `success` (earth), `warning` (air), `info` (water) and `danger`. Write new components the same way.
- **Emoji.** The source uses element emoji (🔥💧🌍🌀⚡) freely in labels and copy. **This system does not**, and it ships no icon set in their place — element identity comes from color, glow and the standalone brush headings.
- **In-world examples.** Sample data uses elemental personas (Ember Hale, Marin Tide, Terra Stone, Sky Drift; the Citadel; the Sanctuary). Keep placeholder copy in that register so mocks read as a set.

## Visual foundations

**Color.** Four ten-step ramps plus a glow step each, authored once as RGB channel triplets (`--<el>-500-rgb`) with derived `rgb(var(...))` tokens (see `../DESIGN.md` for canonical hex values). Fire is the brand and the only CTA color (`--color-fire-500` with `--color-fire-glow`). Water (`--color-water-500`) is secondary and informational, Earth (`--color-earth-500`) is success, Air (`--color-air-500`) is warning/highlight. Danger (`--color-danger-*`) has its own tokens for destructive actions and errors; they point at the fire ramp, so changing danger's hue is a one-line edit. `--color-avatar-glow` is reserved for one hero moment per view. Primary aliases (`--color-primary-*`) point at the fire ramp, so a rebrand is a single-file edit.

**Surfaces.** Dark-first, five stepped near-black layers (`>= 1.10:1` adjacent separation): `void` → `base` → `raised` → `elevated` → `overlay` (values live in `../DESIGN.md`). A second theme, `.light`, swaps all five tiers to stepped warm parchment with earth-toned borders. Two background colors per screen is the practical limit: `void` for the page, `base` or `raised` for cards.

**Type.** Three faces plus mono. **Cinzel** (800, `--font-hero`) is the Display XL hero title only (`.hero-title`, `--type-hero`). **Inter** (300–800) is every other headline tier — section headings, card titles, stat values, prices and the brand lockup, set at 700–800 with `--tracking-display` (-0.02em), plus all interface copy at a `1rem` (`16px`) base. **Avatar Airbender** (brush, one weight, no italic) appears only where it is specifically referenced — as a standalone single-line heading or section, e.g. an element name heading a block — applied with `.brush` to the whole element, at 1.75rem and up. It is never mixed into an Inter line as an accent; that breaks the flow. **JetBrains Mono** is code, token names and numeric keys. Body prose runs 1.6 line-height; brush runs 1.18 (its strokes overhang). Never set a subhead, label, numeral or body string in brush, and never put a brush span inside an Inter heading.

**Type divergence from source.** Upstream uses Cinzel for all display type. Cinzel is now kept for the hero title only; Inter carries every other headline tier; the brush face is reserved for standalone headings where it is specifically referenced. The token name `--font-display` was kept so consuming code does not break.

**Backgrounds.** No photography, no illustration, no repeating texture, no grain. Depth comes from two devices only: flat layered surfaces, and clean top-edge directional linear gradients (`.bg-halo-*`, `.hero-*`) that fade well before the headline and primary CTA so text stays crisp without radial mist. Gradients exist on buttons only for Water/Earth/Air (Fire uses solid fills), three-stop `.gradient-*` for decorative blocks, and one four-stop `gradient-avatar` spanning all four elements.

**Glows instead of shadows.** The system's signature. Every elevation cue is a two-stop colored halo: a \~20px core at 35–40% alpha plus a \~50–60px ambient bloom at 15%. Hover raises both (25px/60px at 50%/20%). Black shadows appear only as a secondary depth layer under hovered cards (`0 8px 30px rgba(0,0,0,0.5)`) and under filled buttons at rest (`0 4px 14px` in the element's tint). Text glows (`.text-glow-*`) are reserved for hero titles and stat values — never body copy.

**Borders.** Almost everything has a 1px border. Neutral weights step across `--color-border-subtle`, `--color-border-default`, and `--color-border-strong` (values in `../DESIGN.md`). Elemental containers border at 30% alpha of their element and brighten to 70% on hover. Filled buttons carry `--fill-edge` (15% white inner-light border). Left-border accents appear in exactly one place — `.sidebar-item` active state (3px fire) — and nowhere else.

**Corner radii.** Deliberately tight: 4px (sm), 6px (md — buttons, inputs), 8px (lg — cards, tables), 12px (xl — modals, pricing cards), and full pills only for badges and the toggle switch. Nothing is more rounded than 12px except pills.

**Cards.** Base surface, 1px subtle border, 8px radius, 24px padding, no shadow at rest, `overflow: hidden`, `position: relative`. Elemental variants add a tinted border and gain both the black depth shadow and a 25px element glow on hover. `card-glass` is the one translucent variant: `rgba(26,26,26,0.65)` with `blur(16px)` and an 8% white hairline.

**Transparency and blur.** Blur is used in three places only: the navbar (85% base + `blur(12px)`), glass cards (`blur(16px)`), and the modal backdrop (80% black + `blur(8px)`). Alpha tints follow a consistent ladder: 8% for hover washes, 10–15% for badge and alert fills, 30–40% for borders.

**Animation.** All element scopes share one unified five-state energy flow (`data-energy-state="idle|focus|active|complete|error"`): `idle` (`6000ms` calm breathing, max 1 featured surface per view), `focus` (`4200ms` cycle / `240ms` `--ease-enter` lift), `active` (`2800ms` diagonal sweep), `complete` (`1100ms` settle), and static `error` (`2px` left edge bar). Retired v1 loops (`ember-pulse`, `air-float`, `water-flow`, `avatar-state-cycle`, `earth-rumble`) are removed. Entrances: `.animate-fade-in-up` (`--duration-moderate`, `--travel-md` rise) and `.animate-scale-in` (`--duration-moderate`, `0.95` to `1`).

**Motion (scroll and pointer choreography).** `tokens/motion.css` plus the runtime in `assets/motion.js` add opt-in marketing choreography (`560ms` `--duration-slow`, `24px` rise, `75ms` stagger capped at 5 steps):

- **Scroll reveal & stagger:** `data-reveal` fades an element up on viewport entry. `data-stagger` cascades children with `--i` capped at `5` (`<= 375ms` max delay). `data-clip-reveal` (`up|down|left|right`) and `data-path-draw` (SVG `pathLength="100"`) activate through the same observer.
- **Native scroll-driven primitives:** `[data-scroll-progress]`, `[data-scroll-reveal]`, and `[data-scroll-parallax]` use `@supports (animation-timeline: view())` with `linear` timing and `prefers-reduced-motion: no-preference`.
- **Halo bloom:** `data-halo-bloom` drives `--bloom` from `0` to `1` as the element crosses the viewport centre.
- **Parallax & tilt:** `data-parallax` separates layers over `--motion-parallax-range` (`80px`), and `data-tilt` tracks pointer tilt up to `7deg`.
- **Gradient drift:** `.motion-gradient-drift` crawls an oversized gradient over `18s` (`32s` for `-slow`).

The runtime adds `.motion-ready` to `<html>`, so nothing is hidden if the script fails to load, and re-scans on DOM mutation while pruning disconnected nodes and running `orbit()` lazily only when visible `.edge-light` surfaces exist. Motion degrades gracefully under `prefers-reduced-motion: reduce`: opacity, color, and `data-energy-state` cues remain legible while spatial travel, stagger delays, parallax, tilt, and continuous loops pause.

**Motion restraint.** The brand reads premium because motion is slow and sparse. One bloom per section, one reveal per content block, tilt on card grids only. Do not stack reveal, tilt and drift on the same element.

**Hover and press.** Filled buttons translate `-1px` and brighten their glow; the active state returns to `0` and drops the glow to `0 2px 10px`. Outline buttons switch border to fire-500, text to fire-400 and gain a 15px fire halo. Ghost buttons fill with the raised surface. Nav links move to fire-400 over an 8% fire wash. Nothing scales on hover except `btn-avatar` (`translateY(-2px) scale(1.02)`). Disabled is 45% opacity with no glow.

**Layout.** Content maxes at 80rem centered with 1.5rem gutters, sections separated by 6rem. The navbar is `position: sticky; top: 0; z-index: 50`; the sidebar is a fixed 260px, 100vh. Modals sit at z-index 100. Heroes are centered columns with 6rem/2rem padding and a 1.5rem gap.

**Contrast note.** `fire-500` stays on solid CTA fills, light-mode `2px` card top borders, and `.light` parchment text — never dark-mode text (`< 3:1` on dark base). Dark-mode `--fire-text` (matching `fire-400`) is scoped to `surface-void` normal text (`>= 4.5:1`) and large display text (`>= 3.0:1` on `base` through `elevated`), while small text and inline links on raised dark cards stay neutral primary ink (with a Fire underline on inline links). Neutral and non-Fire dark text tokens plus all light text tokens clear WCAG 2.1 AA (`>= 4.5:1`) across all five tiers. Solid button stops (`btn-fire`, `btn-water`, `btn-earth`, `btn-air`) are also gated at `>= 4.5:1` by `npm run build`.

**Divergence: alpha surfaces flip per theme.** Upstream hardcodes three translucent fills inside its component rules — the navbar (`rgba(13,13,13,0.85)`), the glass card (`rgba(26,26,26,0.65)`) and the modal backdrop (`rgba(0,0,0,0.8)`) — so they stay dark when `.light` is applied and the navbar's own text becomes unreadable. This system moves them to `--surface-nav`, `--surface-glass`, `--surface-glass-border` and `--surface-scrim`, which the `.light` block re-points at parchment equivalents. Same values as the source in dark mode; readable in both. For the same reason, badge and alert text for water, earth, air and avatar now read from `--water-text` / `--earth-text` / `--air-text` / `--avatar-text` (the source's own light steps on dark, 700 steps on parchment) rather than hardcoded hexes.

## Motion system

`tokens/motion.css`.

- **Durations are chosen by distance and frequency:** keyboard/100+x/day actions run at `0ms`. Frequent Product UI stays under `300ms`: instant `120ms` (color/opacity/press scale), fast `240ms` (hover, focus, tooltips, popovers, dropdowns). Occasional overlays use base `320ms` and moderate `500ms` (modals, toasts, cards). Marketing reveals use slow `560ms`, slower `1100ms` (heroes), and ambient `6000ms` (max 1 featured surface). Exits run at `--duration-exit-ratio` (`0.7x`) of their enter duration.
- **Four easings:** `--ease-enter` (expo-out, arrivals and in-place exits), `--ease-exit` (expo-in, off-screen departures like `toast-out` and `page-out`), `--ease-standard` (in-out, on-screen moves and sweeps) and `--ease-spring` (`linear()` overshoot, small tactile controls and rare state confirmations only). Never write raw `ease` or `.3s`.
- **Exits:** `.animate-scale-out` and `.animate-fade-out-down` mirror their enter animations using `--ease-enter` at `0.7x`.

### Unified five-state energy flow

All `.element-*` scopes share one calm motion physics. Element scopes shift hue only; `[data-energy-state="idle|focus|active|complete|error"]` communicates state (`idle` breathing max 1 featured surface per view, `focus` tighter halo and lift, `active` diagonal sweep, `complete` calm settle, `error` static `2px` left edge bar). Add `.ui-motion` to custom interactive surfaces (hover lift is gated behind `@media (hover: hover) and (pointer: fine)` while `:active` press scale stays ungated).

## Micro-interactions

`tokens/interactions.css` and `assets/motion.js`. All timing comes from the motion tokens and the element personality channels.

- **Buttons:** a sheen sweeps across on hover. Presses use `--ui-press-scale`. Element buttons fire a particle burst from the press point (needs motion.js): fire embers rise, water ripples, earth chunks fall under gravity, air motes spiral, avatar rings. Turn it off per button with `data-burst="off"`.
- **Fields:** focus blooms past the 3px ring and settles. `.field-line` sweeps a glowing underline in from the left. The label tints. `--field-rgb` sets the color, retinted by `.input-<el>` and `.field-<el>`.
- **Checkbox:** a custom box that springs in, fills in the element color and draws its tick in with a stroke animation.
- **Toggle:** the knob slides on the spring easing and stretches while pressed.
- **Data:** stat values use tabular figures. `StatCard` counts up when it scrolls into view. On change it rolls to the new figure and flashes `[data-flash="up|down"]` (earth green for up, fire red for down).

### Choreography

`tokens/motion.css`. Mark a container with `data-choreo` and tag its pieces with `data-choreo-role`. They arrive in order: **surface** (0), **heading** (1), **body** and **media** (2), then **action** (3). Beats are `--choreo-step` apart (`75ms`, equal to `--motion-stagger`). The container reveals on scroll and needs `assets/motion.js`.

- **Travel by size:** `--travel-xs` 4px (tooltips, badges, popovers), `-sm` 8px (buttons, inputs, text lines), `-md` 16px (cards, toasts, modals), `-lg` 32px (sections, media), `-xl` 56px (hero).
- **Concurrency:** one entrance per container, at most three groups in motion per viewport, one hero moment per view, max one featured `.edge-light` / `idle` loop visible.
- **Never animate:** keyboard shortcuts, command palettes, the navbar, text while it is being read, table rows on sort or filter (flash the changed cell instead), the focus ring position.

### Exits & overlays

In-place exits (`.modal`, `.popover`, `.tooltip-text`) use `--ease-enter` at `0.7x` of their enter duration for immediate frame-1 response and never stagger. Off-screen departures (`toast-out`, `page-out`) use `--ease-exit` at `0.7x`. Components flip `data-state="open"` to `"closed"`, wait, then unmount.

- **Modal:** the backdrop fades and the surface rises `16px` and scales from `0.97`. The header, body and footer follow one beat apart. With `open={false}`, it scales out over `350ms` (`EXIT_MS = 360` in `Modal.jsx`) before unmounting. Escape closes it.
- **Tooltip:** `120ms` hover intent before entry (`--duration-fast` `240ms`), leaves in `168ms` (`0.7x`). Hover reveal is gated behind `@media (hover: hover) and (pointer: fine)`; `:focus-within` stays ungated. Use `side="top|bottom"`.
- **Popover / dropdown:** `.popover` with `data-side` and `data-align` uses interruptible CSS transitions + `@starting-style` (`240ms` enter, `168ms` exit, `EXIT_MS = 180` in `Menu.jsx`) with `visibility: hidden; pointer-events: none` when closed. Use `.popover-item` for rows.
- **Toast stack:** use `.toast-stack > .toast-slot[data-state] > .toast-slot-inner > .toast-pad > .alert.toast`. Slot heights animate, so neighbours glide to make room and close the gap. Remove a toast `600ms` after setting `closed`.

### Page transitions

- **Same page:** wrap the state change in `ElementalMotion.transition(fn)`, which uses View Transitions and flushes React synchronously. The old page lifts out and the new one rises in.
- **Between pages:** same-origin page loads crossfade automatically through `@view-transition`.
- **Shared elements:** give the matching element on both pages the same `data-vt="name"` (unique per page) and it morphs between positions. The navbar and the active nav link are shared by default, so the active pill slides between tabs.
- **Fallback:** in browsers without View Transitions, a keyed `[data-page]` wrapper fades in on mount.

## Glow system

`tokens/effects.css` and `tokens/shadows.css`. Every glow is a tight core halo in the element's **glow** step plus a wide ambient bloom in its **500** step. All color values come from `--<el>-500-rgb` and `--<el>-glow-rgb` in `colors.css`, with no hardcoded colors left.

- **Size:** `.glow-sm`, `-md` (default), `-lg` and `-xl` scale the blur radii (0.5×, 1×, 1.6×, 2.4×).
- **Strength:** `--glow-strength` is one alpha multiplier for every glow, text glow and `--shadow-*` token. It's 1 on dark and 0.75 on `.light`.
- **Scoped:** `.glow` and `.text-glow` take their color from the nearest `.element-*` scope.
- **Light theme:** halos turn into soft colored drop shadows, because neon looks muddy on parchment.
- **Change from upstream:** fire's core halo now uses `--fire-glow-rgb` instead of `--fire-500-rgb`, so it follows the same rule as the other elements.

## Materials & depth

`tokens/materials.css`. All of it is opt-in by class or data attribute.

- **Elevation `0–4`** (`.elevation-n`). Each level stacks a soft ambient shadow, a sharper key shadow and a 1px top highlight (`--edge-highlight`). The levels are 0 flat, 1 resting card, 2 hover/raised, 3 popover/dropdown, 4 modal. Add an element glow without losing depth: `style="--elevation-glow:var(--shadow-fire)"`. `.elevation-lift` moves 1→3 on hover. Light theme swaps in warm brown shadows.
- **Glass tiers.** `.glass-thin` (8px blur, tooltips and chips), `.glass` (16px, cards and nav) and `.glass-thick` (28px, modals and sheets). Each adds saturation to the blur. Pair with `.border-gradient` for a 1px edge that's brightest at the top.
- **Grain** (`.grain`). A film-grain overlay at 7% opacity, overlay blend on dark and multiply on light. Use it on hero panels and large glass, not on small UI.
- **Edge light** (`.edge-light`). An element-colored comet orbits the border every 6s with a blurred trail. Use it on **one featured surface per view** at most, such as the popular pricing tier.
- **Spotlight** (`[data-spotlight]`, needs `assets/motion.js`). Light pools under the cursor and brightens the nearest border. Wrap a grid in `[data-spotlight-group]` so neighbouring cards catch the light too. The tint follows `.element-*`.
- **Conflicts.** `.border-gradient`, `.edge-light` and `[data-spotlight]` all draw with `::before`, so use only one per element. `[data-spotlight]` sets `background-image`, so put it on solid-fill surfaces, not `.gradient-*`.

## Iconography

**The system ships no icons.** The five element glyphs (fire, water, earth, air, avatar) that came from the source repo were removed at the user's direction, along with the `ElementIcon` component and `assets/icons/`. Element identity is carried by color, glow and the brush-face element headings instead.

- **No icon font, no sprite, no SVG or PNG icons, no CDN library.** Components that accept a leading node (`Alert icon`, `SidebarItem icon`, `TestimonialCard avatar`) still take one, but nothing in the system fills it.
- **Text stands in where a glyph would be:** the modal close is a text `×`; stat deltas use the unicode arrows `↑`/`↓`; buttons are label-only. There are no icon-only buttons.
- **Emoji:** used in the source, not used here.
- If a future design needs icons, ask before introducing a set — nothing in the system sanctions one.

## Index

Root manifest:

| Path | What it is |
| --- | --- |
| `styles.css` | Global entry — `@import` list only. Consumers link this one file. |
| `tokens/` | `fonts.css`, `colors.css`, `surfaces.css`, `typography.css`, `spacing.css`, `radii.css`, `shadows.css`, `animations.css`, `motion.css`, `transitions.css`, `interactions.css`, `effects.css`, `materials.css`, `components.css` |
| `components/` | React primitives, grouped by concern (below) |
| `guidelines/` | 42 foundation specimen cards (Colors, Type, Spacing, Brand, Materials, Motion) |
| `assets/fonts/` | Vendored `Cinzel` and `Elemental Brush` fonts + licences |
| `assets/motion.js` | Motion runtime — reveal, stagger, bloom, parallax, tilt |
| `../DESIGN.md` | Stitch-compliant design specification, provenance, and YAML tokens (root) |
| `../decisions.md` | Newest-first architectural decision log and superseded entries |
| `../skills/elemental-design/SKILL.md` | Universal Agent Skill (`awesome-design-skills` / TypeUI format) |
| `github.md` | Source repository association and sync record |

### Components

`components/core/` — **Button**, **Badge**, **Card** `components/forms/` — **Field**, **Input**, **Textarea**, **Select**, **Checkbox**, **ToggleSwitch** `components/navigation/` — **Navbar**, **NavLink**, **Menu**, **Sidebar**, **SidebarItem**, **Breadcrumb** `components/data/` — **StatCard**, **DataTable** `components/feedback/` — **Alert**, **Toast**, **Modal**, **Tooltip** `components/marketing/` — **Hero**, **PricingCard**, **TestimonialCard**

Every component has a sibling `.d.ts` (props contract) and `.prompt.md` (what & when, usage example, variants). Each directory has one card HTML showing its states. The cards load `_ds_bundle.js`, which `npm run build:ds` rebuilds from the components and `assets/motion.js`; rebuild it after changing a component.

The inventory maps 1:1 onto the component families defined in `src/elemental-components.css`: buttons, cards/surfaces, forms & inputs, checkbox, toggle, navbar, nav link, sidebar, breadcrumb, stat card, badge, table, alert/toast, modal, tooltip, hero, pricing card, testimonial card.

### Color props

One rule for every component (shared resolver: `components/elements.js`):

- **`element` is the color:** `fire`, `water`, `earth`, `air` or `avatar`, or a status name: `success` (earth), `warning` (air), `info` (water) or `danger` (its own tokens, fire by default). Hero and PricingCard have no danger style; danger falls back to fire there.
- **`variant` is the style:** Button `solid | outline | ghost`, Card `base | raised | glass`.
- **Defaults:** components that are colored by nature (Button, Badge, Alert, Hero, PricingCard, every form control) default to `fire`. Containers (Card, StatCard) are neutral until you give them an element.
- **Old API:** a color passed as `variant` on Button, Badge, Alert or Card still works and warns once in the console.

In plain CSS the same names apply: `.btn-<el>`, `.badge-<el>`, `.alert-<el>`, `.card-<el>`, `.hero-<el>`, `.field-<el>` (on a control or any parent) and `.element-<el>` (scopes glows, edge light, outline-button hover and motion personality).

### Forms

Input, Select and Textarea are built on **Field**, which wires the label, hint and error to the control for screen readers. Pass `hint` for help text, `error` for a message (it sets `aria-invalid` and turns the field danger red) and `required` for the native attribute plus a visual `*`. Wrap any other control in `Field` to get the same behavior. Buttons that submit take `loading`, which shows a spinner, sets `aria-busy` and ignores clicks without losing focus.

### Intentional additions

- **`tokens/spacing.css` and the type-scale tokens** — the source relies on Tailwind's default scale. These name the values its own components already use; no new values were introduced.
- **`tokens/motion.css` + `assets/motion.js`** — the source has no scroll or pointer motion at all. This layer was authored to the brand's existing easing and glow vocabulary rather than imported from anywhere.

### Showcase site

The UI kit screens now live in `site/src/screens/` (`LandingScreen.jsx`, `ComponentsScreen.jsx`, `DataScreen.jsx`, `LandingBlocksScreen.jsx`) with the shell in `site/src/App.jsx`; Vite builds them against `components/` here, and `npm run dev` serves them. The site is click-through: nav switches sections, the hero's element switcher retints halo/glow/CTA, the theme toggle flips to parchment, and the toast and modal demos work. Routes are `/`, `/components`, `/data` and `/landing`.

No slide template exists in the source, so no sample slides were authored.

## Caveats

- **Graceful reduced motion.** Under `prefers-reduced-motion: reduce`, opacity, color, and `data-energy-state` border cues remain legible while spatial travel, stagger delays, parallax, tilt, scroll-scrubs, and continuous sweeps/orbits pause cleanly (including `StatCard` count-up and `motion.js` `orbit()`).
- **Fonts.** `Inter` and `JetBrains Mono` load from the Google CDN. **Cinzel** (`SIL OFL`, `assets/fonts/LICENSE-Cinzel.txt`) and **Elemental Brush** (released as Avatar Airbender by FontGet.com) are vendored in `assets/fonts/`. Elemental Brush is free for personal and commercial use, with a FontGet.com credit required if the font file is redistributed (`assets/fonts/LICENSE-AvatarAirbender.txt`); it is a display face with limited glyph coverage, so check any new brush string at size.
- **System lockup vs. personal brand.** Elemental Design's own lockup is plain `Inter` type (`ELEMENTAL DESIGN`); Rodney Hu's synced personal brand assets live in `site/src/brand/`.
