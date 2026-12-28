import React from 'react';
import { resolveElement } from '../elements.js';

/* Hero has no danger style: danger resolves to fire. */
export function Hero({ element: elementProp = 'fire', eyebrow, title, subtitle, actions, glowTitle = false, parallaxHalo = false, children, className = '', ...rest }) {
  const element = resolveElement(elementProp, 'fire', false);
  const bg = 'hero-' + element;
  const content = (
    <>
      {eyebrow && <div className="hero-eyebrow">{eyebrow}</div>}
      <h1 className={['hero-title', glowTitle && 'text-glow-' + element].filter(Boolean).join(' ')}>{title}</h1>
      {subtitle && <p className="hero-subtitle">{subtitle}</p>}
      {children}
      {actions && <div className="hero-actions">{actions}</div>}
    </>
  );

  // parallaxHalo is retained for backwards compatibility without rendering a
  // radial halo layer; when enabled it lets the hero content drift gently.
  return (
    <section className={['hero', bg, className].filter(Boolean).join(' ')} {...rest}>
      {parallaxHalo ? (
        <div className="hero-content-layer" data-parallax="0.08">
          {content}
        </div>
      ) : content}
    </section>
  );
}
