import type { Element } from '../elements';

export type DrawerSide = 'right' | 'left';
export type DrawerSize = 'sm' | 'md' | 'lg';

/**
 * Slide-over side sheet built on native `<dialog>` with top-layer backdrop,
 * Escape/outside dismiss, and reduced-motion-safe transform entrance.
 * @startingPoint section="Feedback" subtitle="Native dialog slide-over sheet" viewport="700x360"
 */
export interface DrawerProps extends Omit<React.DialogHTMLAttributes<HTMLDialogElement>, 'open'> {
  /** Controls whether the drawer modal is open. Default false. */
  open?: boolean;
  /** Fired on Escape, backdrop click, or close button press. */
  onClose?: () => void;
  /** Visible heading announced via aria-labelledby. */
  title?: React.ReactNode;
  /** Optional supporting copy below the heading, wired via aria-describedby. */
  description?: React.ReactNode;
  /** Edge of the viewport the sheet enters from. Default 'right'. */
  side?: DrawerSide;
  /** Sheet width preset: sm (22rem), md (28rem), lg (36rem). Default 'md'. */
  size?: DrawerSize;
  /** Optional footer slot for primary/secondary actions. */
  footer?: React.ReactNode;
  /** Element accent scope. Default 'fire'. */
  element?: Element | 'success' | 'warning' | 'info';
  children?: React.ReactNode;
}

export declare function Drawer(props: DrawerProps): JSX.Element;
