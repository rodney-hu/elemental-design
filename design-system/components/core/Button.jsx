import React from 'react';
import { Check, Loader2 } from 'lucide-react';
import { resolveElement, colorFromVariant } from '../elements.js';

const SIZES = { sm: 'btn-sm', md: '', lg: 'btn-lg' };

/* element = color, variant = style. A solid button is filled with its element;
   outline and ghost stay quiet and carry the element as a scope, so the
   outline hover color and the press motion follow it.
   status ('idle' | 'loading' | 'complete') powers the locked v3 inline-swap
   morph while keeping legacy loading={true} fully compatible. */
export function Button({
  element,
  variant = 'solid',
  size = 'md',
  iconOnly = false,
  fullWidth = false,
  loading = false,
  status,
  loadingLabel,
  completeLabel = 'Done',
  sheen = true,
  burst = false,
  as = 'button',
  children,
  className = '',
  style,
  onClick,
  ...rest
}) {
  const Tag = as;
  if (iconOnly && !rest['aria-label'] && !rest['aria-labelledby'] && typeof console !== 'undefined') {
    console.warn('Button: iconOnly buttons need an aria-label or aria-labelledby.');
  }
  const effectiveStatus = status ?? (loading ? 'loading' : 'idle');
  const isBusy = effectiveStatus === 'loading';
  const isComplete = effectiveStatus === 'complete';

  const legacy = colorFromVariant('Button', variant, element);
  const look = legacy.variant || 'solid';
  const el = resolveElement(legacy.element, 'fire');
  const face = look === 'outline' || look === 'ghost' ? ['btn-' + look, 'element-' + el] : ['btn-' + el];
  const cls = [
    'btn',
    ...face,
    SIZES[size],
    iconOnly && 'btn-icon',
    !sheen && 'btn-no-sheen',
    isComplete && 'btn-complete',
    className,
  ].filter(Boolean).join(' ');

  const handleClick = (e) => {
    if (isBusy) {
      e.preventDefault();
      return;
    }
    onClick?.(e);
  };

  let body = children;
  if (isBusy) {
    body = (
      <span className="btn-inline-content" aria-live="polite">
        <Loader2 size={15} strokeWidth={1.5} className="btn-spin-icon" aria-hidden="true" />
        <span>{loadingLabel ?? children}</span>
      </span>
    );
  } else if (isComplete) {
    body = (
      <span className="btn-inline-content" aria-live="polite">
        <Check size={15} strokeWidth={1.5} aria-hidden="true" />
        <span>{completeLabel}</span>
      </span>
    );
  }

  return (
    <Tag
      className={cls}
      style={fullWidth ? { width: '100%', ...style } : style}
      data-burst={burst ? 'on' : undefined}
      data-status={effectiveStatus !== 'idle' ? effectiveStatus : undefined}
      aria-busy={isBusy || undefined}
      onClick={handleClick}
      {...rest}
    >
      {body}
    </Tag>
  );
}
