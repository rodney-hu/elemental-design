import React from 'react';
import { resolveElement } from '../elements.js';

export function EmptyState({
  title,
  description,
  icon,
  action,
  secondaryAction,
  element: elementProp = 'fire',
  compact = false,
  className = '',
  ...rest
}) {
  const element = resolveElement(elementProp, 'fire', false);
  const cls = [
    'empty-state',
    `element-${element}`,
    compact && 'empty-state-compact',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={cls} {...rest}>
      {icon && <div className="empty-state-icon" aria-hidden="true">{icon}</div>}
      {title && <h3 className="empty-state-title">{title}</h3>}
      {description && <p className="empty-state-desc">{description}</p>}
      {(action || secondaryAction) && (
        <div className="empty-state-actions">
          {action}
          {secondaryAction}
        </div>
      )}
    </div>
  );
}
