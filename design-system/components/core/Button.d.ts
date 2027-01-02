import type { ElementProp } from '../elements';

/** Style only. Color comes from `element`. */
export type ButtonVariant = 'solid' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonStatus = 'idle' | 'loading' | 'complete';

/**
 * Primary action control. A solid fire button is the brand CTA; outline and
 * ghost are the quiet styles. `element` picks the color, `variant` the style.
 * @startingPoint section="Core" subtitle="Elemental buttons, sizes and states" viewport="700x150"
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Color: an element or a status name (success, warning, info, danger). Solid buttons fill with it; outline buttons take it on hover; ghost buttons keep it for motion only. Default 'fire'. */
  element?: ElementProp;
  /** Style. Default 'solid'. A color here (e.g. 'water') still works as `element` but is deprecated and warns once. */
  variant?: ButtonVariant | ElementProp;
  /** Default 'md'. */
  size?: ButtonSize;
  /** Square padding for a lone glyph. Icon-only buttons require aria-label. */
  iconOnly?: boolean;
  /** Stretch to the container width. */
  fullWidth?: boolean;
  /** Legacy loading flag mapped to `status="loading"`. Keeps focus and ignores clicks while busy. Default false. */
  loading?: boolean;
  /** Locked v3 inline-swap morph state: 'idle' | 'loading' | 'complete'. */
  status?: ButtonStatus;
  /** Optional text shown beside the spinner during `status="loading"`. */
  loadingLabel?: string;
  /** Text shown beside the check icon during `status="complete"`. Default 'Done'. */
  completeLabel?: string;
  /** Diagonal light sweep on hover. Default true. */
  sheen?: boolean;
  /** Deprecated opt-in prop; click particle bursts are retired in v2.0.0. Default false. */
  burst?: boolean;
  /** Render as another tag, e.g. 'a'. Default 'button'. */
  as?: 'button' | 'a';
  children?: React.ReactNode;
}

export declare function Button(props: ButtonProps): JSX.Element;
