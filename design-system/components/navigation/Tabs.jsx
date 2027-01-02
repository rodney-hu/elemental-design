import React from 'react';
import { resolveElement } from '../elements.js';

export function Tabs({
  items = [],
  value,
  defaultValue,
  onChange,
  element: elementProp = 'fire',
  variant = 'pill-slide',
  activation = 'auto',
  ariaLabel = 'Tabs',
  className = '',
  ...rest
}) {
  const element = resolveElement(elementProp, 'fire', false);
  const baseId = React.useId();
  const isControlled = value !== undefined;
  const firstEnabled = items.find((item) => !item.disabled)?.id ?? items[0]?.id ?? '';
  const [internalId, setInternalId] = React.useState(defaultValue ?? firstEnabled);
  const activeId = isControlled ? value : internalId;

  const listRef = React.useRef(null);
  const tabRefs = React.useRef(new Map());
  const [indicator, setIndicator] = React.useState({ x: 0, w: 0, ready: false });

  const selectTab = React.useCallback((id) => {
    if (!isControlled) setInternalId(id);
    onChange?.(id);
  }, [isControlled, onChange]);

  const updateOverflow = React.useCallback(() => {
    const listEl = listRef.current;
    if (!listEl) return;
    if (listEl.scrollLeft > 8) listEl.setAttribute('data-overflow-start', 'true');
    else listEl.removeAttribute('data-overflow-start');
    if (listEl.scrollLeft + listEl.clientWidth < listEl.scrollWidth - 8) listEl.setAttribute('data-overflow-end', 'true');
    else listEl.removeAttribute('data-overflow-end');
  }, []);

  const measureIndicator = React.useCallback(() => {
    const activeEl = tabRefs.current.get(activeId);
    if (!activeEl) {
      setIndicator((prev) => (prev.ready ? { ...prev, w: 0, ready: false } : prev));
    } else {
      setIndicator({
        x: activeEl.offsetLeft,
        w: activeEl.offsetWidth,
        ready: true,
      });
    }
    updateOverflow();
  }, [activeId, updateOverflow]);

  React.useLayoutEffect(() => {
    measureIndicator();
    const listEl = listRef.current;
    if (!listEl || typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(measureIndicator);
    ro.observe(listEl);
    tabRefs.current.forEach((node) => {
      if (node) ro.observe(node);
    });
    return () => ro.disconnect();
  }, [measureIndicator, items.length, variant]);

  React.useEffect(() => {
    const activeEl = tabRefs.current.get(activeId);
    if (activeEl && typeof activeEl.scrollIntoView === 'function') {
      activeEl.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  }, [activeId]);

  const onKeyDown = (e) => {
    const enabled = items.filter((item) => !item.disabled);
    if (!enabled.length) return;
    const focusedIndex = enabled.findIndex((item) => tabRefs.current.get(item.id) === document.activeElement);
    const currentIndex = focusedIndex >= 0
      ? focusedIndex
      : Math.max(0, enabled.findIndex((item) => item.id === activeId));

    let nextIndex = -1;
    if (e.key === 'ArrowRight') nextIndex = (currentIndex + 1) % enabled.length;
    else if (e.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + enabled.length) % enabled.length;
    else if (e.key === 'Home') nextIndex = 0;
    else if (e.key === 'End') nextIndex = enabled.length - 1;
    else return;

    e.preventDefault();
    const nextItem = enabled[nextIndex];
    const nextNode = tabRefs.current.get(nextItem.id);
    nextNode?.focus();
    if (activation === 'auto') selectTab(nextItem.id);
  };

  const listCls = [
    'tabs-list',
    variant === 'underline' ? 'tabs-list-underline' : 'tabs-list-pill',
    `element-${element}`,
  ].join(' ');

  return (
    <div className={['tabs', className].filter(Boolean).join(' ')} {...rest}>
      <div
        ref={listRef}
        className={listCls}
        role="tablist"
        aria-label={ariaLabel}
        onKeyDown={onKeyDown}
        onScroll={updateOverflow}
      >
        {indicator.ready && (
          <span
            className="tabs-indicator"
            aria-hidden="true"
            style={{
              width: `${indicator.w}px`,
              transform: `translate3d(${indicator.x}px, 0, 0)`,
            }}
          />
        )}
        {items.map((item) => {
          const selected = item.id === activeId;
          const tabId = `${baseId}-tab-${item.id}`;
          return (
            <button
              key={item.id}
              ref={(node) => {
                if (node) tabRefs.current.set(item.id, node);
                else tabRefs.current.delete(item.id);
              }}
              id={tabId}
              type="button"
              role="tab"
              className="tabs-tab"
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              disabled={item.disabled}
              onClick={() => !item.disabled && selectTab(item.id)}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {items.map((item) => {
        const selected = item.id === activeId;
        const tabId = `${baseId}-tab-${item.id}`;
        return (
          <div
            key={item.id}
            role="tabpanel"
            className="tabs-panel"
            aria-labelledby={tabId}
            tabIndex={selected ? 0 : undefined}
            hidden={!selected}
          >
            <div className="tabs-panel-body">{item.content}</div>
          </div>
        );
      })}
    </div>
  );
}
