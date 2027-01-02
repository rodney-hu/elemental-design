import type { Element } from '../elements';

export type SegmentedControlSize = 'sm' | 'md';

export interface SegmentedOption {
  /** Option value emitted to `onChange`. */
  value: string;
  /** Short visible option label. */
  label: React.ReactNode;
  /** Optional monochrome 1.5px Lucide icon rendered before the label. */
  icon?: React.ReactNode;
  /** Prevents selection and skips this option during arrow-key traversal. Default false. */
  disabled?: boolean;
}

/**
 * Accessible sliding segmented radio group matching the locked pill-slide
 * physics with GPU-composited transform animation.
 * @startingPoint section="Forms" subtitle="Sliding segmented pill radio group" viewport="700x120"
 */
export interface SegmentedControlProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Ordered list of selectable options. */
  options: SegmentedOption[];
  /** Controlled selected option value. */
  value?: string;
  /** Initial selected value when uncontrolled. */
  defaultValue?: string;
  /** Fired when selection changes via click or arrow keys. */
  onChange?: (value: string) => void;
  /** Accessible name for the radiogroup. Default 'Options'. */
  ariaLabel?: string;
  /** Element scope for the active pill border accent. Default 'fire'. */
  element?: Element | 'success' | 'warning' | 'info';
  /** Control size preset. Default 'md'. */
  size?: SegmentedControlSize;
  /** Stretch options evenly across the container width. Default false. */
  fullWidth?: boolean;
}

export declare function SegmentedControl(props: SegmentedControlProps): JSX.Element;
