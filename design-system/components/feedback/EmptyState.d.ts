import type { Element } from '../elements';

/**
 * Calm layered empty state for zero-data tables, panels, and filters.
 * Renders an icon frame only when a monochrome 1.5px icon is passed.
 * @startingPoint section="Feedback" subtitle="Framed empty state with optional icon and actions" viewport="700x260"
 */
export interface EmptyStateProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Short headline describing the empty state. */
  title: React.ReactNode;
  /** Concise explanation or next-step guidance. */
  description?: React.ReactNode;
  /** Optional monochrome 1.5px Lucide icon; omit when text alone is clearer. */
  icon?: React.ReactNode;
  /** Primary recovery or creation control (e.g. a Button). */
  action?: React.ReactNode;
  /** Optional secondary quiet action. */
  secondaryAction?: React.ReactNode;
  /** Element scope tinting the subtle icon frame border. Default 'fire'. */
  element?: Element | 'success' | 'warning' | 'info';
  /** Tighter vertical padding for inline cards and drawers. Default false. */
  compact?: boolean;
}

export declare function EmptyState(props: EmptyStateProps): JSX.Element;
