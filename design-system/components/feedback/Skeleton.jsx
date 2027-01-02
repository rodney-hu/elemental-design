import React from 'react';

export function Skeleton({
  variant = 'text',
  lines = 1,
  width,
  height,
  announce = false,
  label = 'Loading content',
  className = '',
  style,
  ...rest
}) {
  const safeStyle = {
    ...(width !== undefined ? { width } : {}),
    ...(height !== undefined ? { height } : {}),
    ...style,
  };

  const statusProps = announce
    ? { role: 'status', 'aria-live': 'polite' }
    : { 'aria-hidden': true };

  if (variant === 'card') {
    return (
      <div className={['skeleton-card', className].filter(Boolean).join(' ')} {...statusProps} {...rest}>
        {announce && <span className="sr-only">{label}</span>}
        <div className="skeleton skeleton-heading" />
        <div className="skeleton skeleton-text" />
        <div className="skeleton skeleton-text" style={{ width: '82%' }} />
        <div className="skeleton skeleton-rect" style={{ height: '4.5rem' }} />
      </div>
    );
  }

  if (variant === 'text' && lines > 1) {
    const count = Math.max(1, Math.floor(lines));
    return (
      <div className={['skeleton-stack', className].filter(Boolean).join(' ')} {...statusProps} {...rest}>
        {announce && <span className="sr-only">{label}</span>}
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            className="skeleton skeleton-text"
            style={{
              ...safeStyle,
              ...(i === count - 1 && width === undefined ? { width: '72%' } : {}),
            }}
          />
        ))}
      </div>
    );
  }

  const cls = ['skeleton', `skeleton-${variant}`, className].filter(Boolean).join(' ');
  return (
    <div className={cls} style={safeStyle} {...statusProps} {...rest}>
      {announce && <span className="sr-only">{label}</span>}
    </div>
  );
}
