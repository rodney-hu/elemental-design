import type { Element } from '../elements';

export interface CommandPaletteItem {
  /** Stable unique identifier for the command. */
  id: string;
  /** Primary display name of the command. */
  label: string;
  /** Optional short secondary description under the label. */
  description?: string;
  /** Optional section heading grouping related commands. */
  group?: string;
  /** Optional keyboard hint shown on the trailing edge (e.g. 'G H'). */
  shortcut?: string;
  /** Optional monochrome 1.5px Lucide icon rendered before the label. */
  icon?: React.ReactNode;
  /** Prevents selection and skips the item during keyboard traversal. Default false. */
  disabled?: boolean;
  /** Extra search terms matched against the query. */
  keywords?: string[];
  /** Optional per-item action fired before the palette closes. */
  onSelect?: (item: CommandPaletteItem) => void;
}

/**
 * Keyboard-first Cmd/Ctrl+K command palette built on native `<dialog>` with
 * grouped filtering, roving active option, and light-dismiss support.
 * @startingPoint section="Navigation" subtitle="Native dialog command palette with filtering" viewport="700x360"
 */
export interface CommandPaletteProps extends Omit<React.DialogHTMLAttributes<HTMLDialogElement>, 'onSelect' | 'open'> {
  /** Controls whether the modal dialog is open. Default false. */
  open?: boolean;
  /** Fired when the user presses Esc, clicks outside, or clicks Close. */
  onClose?: () => void;
  /** Fired when the user presses Cmd/Ctrl+K while `shortcut` is enabled. */
  onToggle?: () => void;
  /** Command entries rendered and filtered inside the palette. */
  items: CommandPaletteItem[];
  /** Fired when any enabled command is chosen via click or Enter. */
  onSelect?: (item: CommandPaletteItem) => void;
  /** Search field placeholder text. Default 'Type a command or search...'. */
  placeholder?: string;
  /** Message shown when no commands match the current query. Default 'No matching commands.'. */
  emptyMessage?: string;
  /** Accessible dialog title (visually hidden). Default 'Command Palette'. */
  title?: string;
  /** Element accent scope for active item highlights. Default 'fire'. */
  element?: Element | 'success' | 'warning' | 'info';
  /** Enables the global Cmd/Ctrl+K listener when `onToggle` is provided. Default true. */
  shortcut?: boolean;
}

export declare function CommandPalette(props: CommandPaletteProps): JSX.Element;
