import type { Element } from '../elements';

export type TabsVariant = 'pill-slide' | 'underline';
export type TabsActivation = 'auto' | 'manual';

export interface TabItem {
  /** Stable unique identifier for the tab and its panel. */
  id: string;
  /** Short visible label rendered inside the tab button. */
  label: React.ReactNode;
  /** Content rendered inside the associated tabpanel body. */
  content: React.ReactNode;
  /** Prevents selection and skips this tab during arrow-key traversal. Default false. */
  disabled?: boolean;
  /** Optional monochrome 1.5px icon rendered before the label. */
  icon?: React.ReactNode;
}

/**
 * Accessible sliding tabbed interface using the locked pill-slide indicator
 * with GPU-composited transform animation and roving tabindex keyboard nav.
 * @startingPoint section="Navigation" subtitle="Sliding pill-slide tabs with keyboard navigation" viewport="700x220"
 */
export interface TabsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Ordered list of tab definitions and panel contents. */
  items: TabItem[];
  /** Controlled active tab ID. */
  value?: string;
  /** Initial active tab ID when uncontrolled. */
  defaultValue?: string;
  /** Callback invoked with the selected tab ID. */
  onChange?: (id: string) => void;
  /** Element accent scope. Accepts success, warning, and info. Default 'fire'. */
  element?: Element | 'success' | 'warning' | 'info';
  /** Indicator style. Default 'pill-slide' (locked v3 default). */
  variant?: TabsVariant;
  /** 'auto' selects tabs on arrow focus; 'manual' requires Enter/Space. Default 'auto'. */
  activation?: TabsActivation;
  /** Accessible name for the tablist landmark. Default 'Tabs'. */
  ariaLabel?: string;
}

export declare function Tabs(props: TabsProps): JSX.Element;
