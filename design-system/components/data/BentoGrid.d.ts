import type { Element } from '../elements';

export type BentoGridLayout = 'asymmetric-2-1' | 'balanced-3' | 'hero-strip';
export type BentoGridDensity = 'standard' | 'compact' | 'spacious';
export type BentoTileSpan = 'default' | 'wide' | 'tall' | 'full';

/**
 * Individual tile inside a `BentoGrid`. Use `featured` on at most one tile
 * per view to apply the locked Radial Aura + Subsurface Scattering stack.
 */
export interface BentoTileProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  /** Grid span preset on desktop; collapses to single column below 768px. Default 'default'. */
  span?: BentoTileSpan;
  /** Applies the locked Radial Aura + Subsurface Scattering surface stack. Default false. */
  featured?: boolean;
  /** Optional short mono pill kicker above the title. */
  kicker?: React.ReactNode;
  /** Optional tile heading. */
  title?: React.ReactNode;
  /** Optional Display Sans tabular KPI value. */
  metric?: React.ReactNode;
  /** Optional supporting caption or change label below the metric. */
  delta?: React.ReactNode;
  /** Optional element scope override for this tile. */
  element?: Element | 'success' | 'warning' | 'info';
  children?: React.ReactNode;
}

/**
 * Responsive Bento layout block defaulting to the locked `asymmetric-2-1`
 * cadence with standard density.
 * @startingPoint section="Data" subtitle="Asymmetric 2+1 bento grid block" viewport="800x400"
 */
export interface BentoGridProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Column rhythm. Default 'asymmetric-2-1' (locked v3 default). */
  layout?: BentoGridLayout;
  /** Spacing density between and inside tiles. Default 'standard'. */
  density?: BentoGridDensity;
  /** Element accent scope inherited by featured tiles. Default 'fire'. */
  element?: Element | 'success' | 'warning' | 'info';
  children?: React.ReactNode;
}

export declare function BentoTile(props: BentoTileProps): JSX.Element;
export declare const BentoGrid: ((props: BentoGridProps) => JSX.Element) & {
  /** Convenience subcomponent reference to `BentoTile`. */
  Tile: typeof BentoTile;
};
