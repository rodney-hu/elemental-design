import type { Element } from '../elements';

export type DashboardShellLayout = 'rail-canvas' | 'sidebar-split';

export interface DashboardNavItem {
  /** Stable unique identifier for the navigation destination. */
  id: string;
  /** Accessible name (and visible text in sidebar-split mode). */
  label: string;
  /** Monochrome 1.5px Lucide icon displayed in the rail. */
  icon?: React.ReactNode;
  /** Disables navigation for this item. Default false. */
  disabled?: boolean;
}

/**
 * Locked v3 application shell defaulting to the `rail-canvas` Icon Rail layout.
 * Works full-page or as a standalone drop-in block with `embedded`.
 * @startingPoint section="Navigation" subtitle="Icon-rail dashboard shell block" viewport="800x420"
 */
export interface DashboardShellProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Brand mark or wordmark rendered at the top of the rail. */
  brand?: React.ReactNode;
  /** Ordered list of primary navigation items. */
  navItems: DashboardNavItem[];
  /** Currently active navigation item ID. */
  activeId?: string;
  /** Fired with the selected item ID when a rail button is clicked. */
  onNavigate?: (id: string) => void;
  /** Top bar heading or breadcrumb slot. */
  header?: React.ReactNode;
  /** Top bar trailing action controls. */
  actions?: React.ReactNode;
  /** Shell geometry. Default 'rail-canvas' (locked v3 default). */
  layout?: DashboardShellLayout;
  /** Element accent scope. Default 'fire'. */
  element?: Element | 'success' | 'warning' | 'info';
  /** Applies the locked bottom-up Radial Aura wash to the canvas. Default true. */
  aura?: boolean;
  /** Constrains min-height for standalone preview blocks. Default false. */
  embedded?: boolean;
  children?: React.ReactNode;
}

export declare function DashboardShell(props: DashboardShellProps): JSX.Element;
