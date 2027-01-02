import type { Element } from '../elements';

export type HeroLayout = 'centered-aura' | 'split-stage' | 'editorial-left';
export type HeroLighting = 'radial-aura' | 'plasma-mesh' | 'directional';

/**
 * Landing hero defaulting to the locked `centered-aura` layout and
 * `radial-aura` + subsurface lighting stack. Works full-page or embedded.
 * @startingPoint section="Marketing" subtitle="Centered hero with radial aura lighting" viewport="700x340"
 */
export interface HeroProps extends React.HTMLAttributes<HTMLElement> {
  /** Which element lighting tint and optional title glow to use. Accepts success, warning and info; danger falls back to fire. Default 'fire'. */
  element?: Element | 'success' | 'warning' | 'info';
  /** Badge or kicker above the headline. Strings render inside a framed `.kicker-pill`. */
  eyebrow?: React.ReactNode;
  /** Inter 800 headline. Embedded blocks use the editorial 2.25rem scale with -0.045em tracking. */
  title?: React.ReactNode;
  /** Supporting line under the title, max 680px wide. */
  subtitle?: React.ReactNode;
  /** Button row below the copy. */
  actions?: React.ReactNode;
  /** Optional visual slot rendered alongside copy in `split-stage` layout. */
  media?: React.ReactNode;
  /** Composition geometry. Default 'centered-aura' (locked v3 default). */
  layout?: HeroLayout;
  /** Background lighting recipe. Default 'radial-aura' (locked v3 default). */
  lighting?: HeroLighting;
  /** Frames the hero as a standalone drop-in block with editorial sizing. Default false. */
  embedded?: boolean;
  /** Apply the element's text glow to the headline. Default false. */
  glowTitle?: boolean;
  /** Retained for compatibility: wraps content in a gentle parallax layer (0.08). Default false. */
  parallaxHalo?: boolean;
  children?: React.ReactNode;
}

export declare function Hero(props: HeroProps): JSX.Element;
