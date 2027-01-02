import type { Element } from '../elements';

export interface PricingCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Small tier Badge above the name. */
  tier?: React.ReactNode;
  /** Plan name, Inter 700 at 24px. */
  name?: React.ReactNode;
  /** Headline figure, e.g. "$49". */
  price?: React.ReactNode;
  /** Default '/mo'. */
  period?: React.ReactNode;
  /** One muted line under the price. */
  description?: React.ReactNode;
  /** Feature lines, rendered as a list. */
  features?: React.ReactNode[];
  /** Full-width Button. */
  action?: React.ReactNode;
  /** Locked Radial Aura + Subsurface depth with a crisp elemental border, aligned evenly with sibling tiers. */
  featured?: boolean;
  /** Optional cursor-tracing spotlight on non-featured tiers (needs assets/motion.js). Default false. */
  spotlight?: boolean;
  /** Badge pinned to the top-right edge. */
  ribbon?: React.ReactNode;
  /** Tints the featured radial aura and optional spotlight. Accepts success, warning and info; danger falls back to fire. Default 'fire'. */
  element?: Element | 'success' | 'warning' | 'info';
}

export declare function PricingCard(props: PricingCardProps): JSX.Element;
