import type { ElementProp } from '../elements';

/** Surface style only. Color comes from `element`. */
export type CardVariant = 'base' | 'raised' | 'glass';

/**
 * Surface container: 10px radius, 1px subtle border, 24px padding.
 * Materials: elevation 0–4, glass tier with lit gradient edge, grain, outer-rim cursor spotlight, dual-layer featured aura, orbiting edge light.
 * @startingPoint section="Core" subtitle="Surface depth, elemental borders and glass" viewport="700x260"
 */
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Default 'base'. 'glass' = .glass (16px blur) + .border-gradient. A color here still works as `element` but is deprecated and warns once. */
  variant?: CardVariant | ElementProp;
  /** Default 1. 0 flat · 1 resting · 2 raised · 3 popover · 4 modal. */
  elevation?: 0 | 1 | 2 | 3 | 4;
  /** Hover lifts to elevation 3 and rises 2px. Default false. */
  lift?: boolean;
  /** Outer 1.5px pointer-lit perimeter rim (needs assets/motion.js). Ignored with edgeLight or variant 'glass'. Default false. */
  spotlight?: boolean;
  /** Orbiting element-colored border comet. One per view. Default false. */
  edgeLight?: boolean;
  /** Dual-layer physical light (external under-aura + subtle 10% bottom-up inner warmth). Reserve for max one featured section per view. Default false. */
  featured?: boolean;
  /** Film-grain overlay. Default false. */
  grain?: boolean;
  /** Colored border and hover glow, and scopes the edge light, spotlight and motion personality to that element. Accepts status names. Glass cards keep their glass edge and take only the scope. Default: none (neutral). */
  element?: ElementProp;
  children?: React.ReactNode;
}

export declare function Card(props: CardProps): JSX.Element;
