import React from 'react';
import { X } from 'lucide-react';
import { resolveElement } from '../elements.js';

function isOutsideSheet(event, sheet) {
  const rect = sheet.getBoundingClientRect();
  return (
    event.clientX < rect.left
    || event.clientX > rect.right
    || event.clientY < rect.top
    || event.clientY > rect.bottom
  );
}

export function Drawer({
  open = false,
  onClose,
  title,
  description,
  side = 'right',
  size = 'md',
  footer,
  element: elementProp = 'fire',
  children,
  className = '',
  ...rest
}) {
  const element = resolveElement(elementProp, 'fire', false);
  const dialogRef = React.useRef(null);
  const sheetRef = React.useRef(null);
  const pressedOutsideRef = React.useRef(false);
  const titleId = React.useId();
  const descId = React.useId();

  React.useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) {
        if (typeof dialog.showModal === 'function') dialog.showModal();
        else dialog.setAttribute('open', '');
      }
    } else if (dialog.open) {
      if (typeof dialog.close === 'function') dialog.close();
      else dialog.removeAttribute('open');
    }
  }, [open]);

  // Light-dismiss fallback for browsers without <dialog closedby="any"> and
  // for clicks landing on the transparent full-height dialog shell beside the sheet.
  React.useEffect(() => {
    const dialog = dialogRef.current;
    const sheet = sheetRef.current;
    if (!dialog || !sheet) return undefined;
    const onPointerDown = (e) => {
      pressedOutsideRef.current = isOutsideSheet(e, sheet);
    };
    const onPointerUp = (e) => {
      if (pressedOutsideRef.current && isOutsideSheet(e, sheet)) {
        pressedOutsideRef.current = false;
        onClose?.();
      }
    };
    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, [onClose]);

  const dialogCls = [
    'drawer-dialog',
    side === 'left' ? 'drawer-dialog-left' : 'drawer-dialog-right',
    `element-${element}`,
    className,
  ].filter(Boolean).join(' ');

  const sheetCls = ['drawer-sheet', `drawer-${size}`].join(' ');

  return (
    <dialog
      ref={dialogRef}
      className={dialogCls}
      aria-labelledby={title ? titleId : undefined}
      aria-describedby={description ? descId : undefined}
      aria-label={title ? undefined : 'Drawer panel'}
      closedby="any"
      onCancel={(e) => {
        e.preventDefault();
        onClose?.();
      }}
      onClose={() => {
        if (open) onClose?.();
      }}
      {...rest}
    >
      <div ref={sheetRef} className={sheetCls}>
        <div className="drawer-header">
          <div>
            {title && <h2 id={titleId} className="drawer-title">{title}</h2>}
            {description && <p id={descId} className="drawer-desc">{description}</p>}
          </div>
          <button
            type="button"
            className="drawer-close"
            aria-label="Close drawer"
            onClick={() => onClose?.()}
            autoFocus
          >
            <X size={16} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
        <div className="drawer-body">{children}</div>
        {footer && <div className="drawer-footer">{footer}</div>}
      </div>
    </dialog>
  );
}
