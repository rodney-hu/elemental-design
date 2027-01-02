export type SkeletonVariant = 'text' | 'heading' | 'rect' | 'circle' | 'card';

/**
 * Calm 500ms-entrance loading placeholder with a compositor-only shimmer sweep
 * gated behind `prefers-reduced-motion: no-preference`.
 * @startingPoint section="Feedback" subtitle="Calm loading placeholders and card skeletons" viewport="700x200"
 */
export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Shape preset. Default 'text'. */
  variant?: SkeletonVariant;
  /** Number of stacked lines when variant='text'. Default 1. */
  lines?: number;
  /** Optional explicit CSS width (e.g. '60%' or 180). */
  width?: string | number;
  /** Optional explicit CSS height (e.g. '6rem' or 96). */
  height?: string | number;
  /** Expose role="status" and visually hidden label to screen readers. Default false. */
  announce?: boolean;
  /** Screen-reader announcement text when announce is true. Default 'Loading content'. */
  label?: string;
}

export declare function Skeleton(props: SkeletonProps): JSX.Element;
