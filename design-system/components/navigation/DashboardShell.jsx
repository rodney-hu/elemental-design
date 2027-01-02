import React from 'react';
import { resolveElement } from '../elements.js';

export function DashboardShell({
  brand,
  navItems = [],
  activeId,
  onNavigate,
  header,
  actions,
  layout = 'rail-canvas',
  element: elementProp = 'fire',
  aura = true,
  embedded = false,
  children,
  className = '',
  ...rest
}) {
  const element = resolveElement(elementProp, 'fire', false);
  const cls = [
    'dashboard-shell',
    `element-${element}`,
    layout === 'sidebar-split' ? 'dashboard-shell-sidebar' : 'dashboard-shell-rail',
    embedded && 'dashboard-shell-embedded',
    className,
  ].filter(Boolean).join(' ');

  const contentCls = [
    'dashboard-content',
    aura && 'surface-radial-aura',
  ].filter(Boolean).join(' ');

  const RailTag = embedded ? 'div' : 'aside';

  return (
    <div className={cls} {...rest}>
      <RailTag className="dashboard-rail" aria-label={embedded ? undefined : 'Workspace navigation'}>
        {brand && <div className="dashboard-rail-brand">{brand}</div>}
        <nav className="dashboard-rail-nav" aria-label={embedded ? 'Workspace preview sections' : 'Primary sections'}>
          {navItems.map((item) => {
            const active = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                className={['dashboard-rail-btn', active && 'dashboard-rail-active'].filter(Boolean).join(' ')}
                aria-label={item.label}
                aria-current={active ? 'page' : undefined}
                title={layout === 'rail-canvas' ? item.label : undefined}
                disabled={item.disabled}
                onClick={() => !item.disabled && onNavigate?.(item.id)}
              >
                {item.icon}
                {layout === 'sidebar-split' && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>
      </RailTag>

      <div className="dashboard-main">
        {(header || actions) && (
          <header className="dashboard-topbar">
            <div className="dashboard-topbar-title">{header}</div>
            {actions && <div className="dashboard-topbar-actions">{actions}</div>}
          </header>
        )}
        <div className={contentCls}>{children}</div>
      </div>
    </div>
  );
}
