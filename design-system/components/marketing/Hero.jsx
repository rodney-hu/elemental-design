import React from 'react';
import { resolveElement } from '../elements.js';

/* Hero has no danger style: danger resolves to fire. */
export function Hero({
  element: elementProp = 'fire',
  eyebrow,
  title,
  subtitle,
  actions,
  media,
  layout = 'centered-aura',
  lighting = 'radial-aura',
  embedded = false,
  glowTitle = false,
  parallaxHalo = false,
  children,
  className = '',
  ...rest
}) {
  const element = resolveElement(elementProp, 'fire', false);
  const bg = lighting === 'directional'
    ? `hero-${element}`
    : lighting === 'plasma-mesh'
      ? `element-${element} hero-lighting-plasma-mesh`
      : `element-${element} hero-lighting-radial-aura${embedded ? ' surface-subsurface' : ''}`;

  const eyebrowNode = eyebrow
    ? (typeof eyebrow === 'string'
      ? <span className="kicker-pill">{eyebrow}</span>
      : <div className="hero-eyebrow">{eyebrow}</div>)
    : null;

  const titleCls = [
    'hero-title',
    embedded && 'hero-title-editorial',
    glowTitle && `text-glow-${element}`,
  ].filter(Boolean).join(' ');

  const HeadingTag = embedded ? 'h3' : 'h1';

  const copyContent = (
    <>
      {eyebrowNode}
      <HeadingTag className={titleCls}>{title}</HeadingTag>
      {subtitle && <p className="hero-subtitle">{subtitle}</p>}
      {children}
      {actions && <div className="hero-actions">{actions}</div>}
    </>
  );

  const layoutCls = layout === 'split-stage'
    ? 'hero-split-stage'
    : layout === 'editorial-left'
      ? 'hero-editorial-left'
      : 'hero-centered-aura';

  const sectionCls = [
    'hero',
    layoutCls,
    bg,
    embedded && 'hero-embedded',
    className,
  ].filter(Boolean).join(' ');

  const inner = layout === 'split-stage' ? (
    <>
      <div className="hero-split-copy">{copyContent}</div>
      {media && <div className="hero-split-media">{media}</div>}
    </>
  ) : copyContent;

  return (
    <section className={sectionCls} {...rest}>
      {parallaxHalo ? (
        <div className="hero-content-layer" data-parallax="0.08">
          {inner}
        </div>
      ) : inner}
    </section>
  );
}
