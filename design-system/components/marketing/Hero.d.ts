import type { Element } from '../elements';

/**
 * Centered landing hero with a clean, top-anchored directional surface gradient.
 * @startingPoint section="Marketing" subtitle="Centered hero with clean directional gradient" viewport="700x340"
 */
export interface HeroProps extends React.HTMLAttributes<HTMLElement> {
  /** Which directional background gradient and optional title glow to use. Accepts success, warning and info; danger falls back to fire. Default 'fire'. */
  element?: Element | 'success' | 'warning' | 'info';
  /** Badge row above the headline. */
  eyebrow?: React.ReactNode;
  /** Inter 800 headline, clamp(2.75rem, 6.5vw, 5rem). No brush spans. */
  title?: React.ReactNode;
  /** Supporting line under the title, max 680px wide. */
  subtitle?: React.ReactNode;
  /** Button row below the copy. */
  actions?: React.ReactNode;
  /** Apply the element's text glow to the headline. Default false. */
  glowTitle?: boolean;
  /** Retained for compatibility: wraps content in a gentle parallax layer (0.08)
   *  without adding a radial halo overlay. Requires assets/motion.js. Default false. */
  parallaxHalo?: boolean;
  children?: React.ReactNode;
}

export declare function Hero(props: HeroProps): JSX.Element;
