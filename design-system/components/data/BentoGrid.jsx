import React from 'react';
import { resolveElement } from '../elements.js';

export function BentoTile({
  span = 'default',
  featured = false,
  kicker,
  title,
  metric,
  delta,
  element: elementProp,
  children,
  className = '',
  ...rest
}) {
  const element = elementProp ? resolveElement(elementProp, 'fire', false) : null;
  const spanCls = span === 'wide'
    ? 'bento-tile-wide'
    : span === 'tall'
      ? 'bento-tile-tall'
      : span === 'full'
        ? 'bento-tile-full'
        : '';

  const cls = [
    'bento-tile',
    element && `element-${element}`,
    spanCls,
    featured && 'bento-tile-featured surface-radial-aura surface-subsurface',
    className,
  ].filter(Boolean).join(' ');

  return (
    <article className={cls} {...rest}>
      {(kicker || title) && (
        <div className="bento-tile-head">
          {kicker && <span className="kicker-pill">{kicker}</span>}
          {title && <h3 className="bento-tile-title">{title}</h3>}
        </div>
      )}
      {metric !== undefined && metric !== null && (
        <div className="bento-tile-metric">{metric}</div>
      )}
      {delta && <div className="bento-tile-delta">{delta}</div>}
      {children}
    </article>
  );
}

export function BentoGrid({
  layout = 'asymmetric-2-1',
  density = 'standard',
  element: elementProp = 'fire',
  children,
  className = '',
  ...rest
}) {
  const element = resolveElement(elementProp, 'fire', false);
  const cls = [
    'bento-grid',
    `element-${element}`,
    `bento-${layout}`,
    density === 'compact' && 'bento-compact',
    density === 'spacious' && 'bento-spacious',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={cls} {...rest}>
      {children}
    </div>
  );
}

BentoGrid.Tile = BentoTile;
