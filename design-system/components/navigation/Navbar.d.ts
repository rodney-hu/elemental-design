export type NavbarVariant = 'floating-pill' | 'full-bar';

/**
 * Navigation chrome defaulting to the locked v3 `floating-pill` translucent
 * capsule on desktop. Below 900px links and actions fold behind a Menu toggle.
 * @startingPoint section="Navigation" subtitle="Floating pill or full-width navbar" viewport="700x150"
 */
export interface NavbarProps extends React.HTMLAttributes<HTMLElement> {
  /** Brand lockup or plain wordmark. */
  brand?: React.ReactNode;
  /** Where the brand links. Default '/'. */
  brandHref?: string;
  /** Nav links (center group). Below 900px they stack in the menu panel; clicking one closes it. */
  children?: React.ReactNode;
  /** Right-hand buttons. Below 900px they sit under the links in the menu panel. */
  actions?: React.ReactNode;
  /** Default true: .glass-thick (28px blur, 180% saturate). false = 85% surface + 12px blur. */
  glass?: boolean;
  /** Set once the page scrolls: drops an elevation-2 shadow under the bar. Default false. */
  scrolled?: boolean;
  /** Bar geometry. Default 'floating-pill' (locked v3 default). */
  variant?: NavbarVariant;
  /** Renders relative/non-sticky for standalone preview blocks. Default false. */
  embedded?: boolean;
}

export declare function Navbar(props: NavbarProps): JSX.Element;
