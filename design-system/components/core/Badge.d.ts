import type { ElementProp } from '../elements';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Color: an element or a status name (success, warning, info, danger). Default 'fire'. */
  element?: ElementProp;
  /** Neutral dark pill with a 6px luminous semantic dot for 90/8/2 cross-element status signals. Default false. */
  dot?: boolean;
  /** Deprecated: the old name for `element`. Still works and warns once. */
  variant?: ElementProp;
  children?: React.ReactNode;
}

export declare function Badge(props: BadgeProps): JSX.Element;
