import React from 'react';
import { resolveElement } from '../elements.js';

export function SegmentedControl({
  options = [],
  value,
  defaultValue,
  onChange,
  ariaLabel = 'Options',
  element: elementProp = 'fire',
  size = 'md',
  fullWidth = false,
  className = '',
  ...rest
}) {
  const element = resolveElement(elementProp, 'fire', false);
  const isControlled = value !== undefined;
  const firstEnabled = options.find((opt) => !opt.disabled)?.value ?? options[0]?.value ?? '';
  const [internalValue, setInternalValue] = React.useState(defaultValue ?? firstEnabled);
  const activeValue = isControlled ? value : internalValue;

  const groupRef = React.useRef(null);
  const optionRefs = React.useRef(new Map());
  const [indicator, setIndicator] = React.useState({ x: 0, w: 0, ready: false });

  const selectOption = React.useCallback((nextVal) => {
    if (!isControlled) setInternalValue(nextVal);
    onChange?.(nextVal);
  }, [isControlled, onChange]);

  const measureIndicator = React.useCallback(() => {
    const activeEl = optionRefs.current.get(activeValue);
    if (!activeEl) {
      setIndicator((prev) => (prev.ready ? { ...prev, w: 0, ready: false } : prev));
      return;
    }
    setIndicator({
      x: activeEl.offsetLeft,
      w: activeEl.offsetWidth,
      ready: true,
    });
  }, [activeValue]);

  React.useLayoutEffect(() => {
    measureIndicator();
    const groupEl = groupRef.current;
    if (!groupEl || typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(measureIndicator);
    ro.observe(groupEl);
    optionRefs.current.forEach((node) => {
      if (node) ro.observe(node);
    });
    return () => ro.disconnect();
  }, [measureIndicator, options.length, size, fullWidth]);

  const onKeyDown = (e) => {
    const enabled = options.filter((opt) => !opt.disabled);
    if (!enabled.length) return;
    const focusedIndex = enabled.findIndex((opt) => optionRefs.current.get(opt.value) === document.activeElement);
    const currentIndex = focusedIndex >= 0
      ? focusedIndex
      : Math.max(0, enabled.findIndex((opt) => opt.value === activeValue));

    let nextIndex = -1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextIndex = (currentIndex + 1) % enabled.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') nextIndex = (currentIndex - 1 + enabled.length) % enabled.length;
    else if (e.key === 'Home') nextIndex = 0;
    else if (e.key === 'End') nextIndex = enabled.length - 1;
    else return;

    e.preventDefault();
    const nextOption = enabled[nextIndex];
    optionRefs.current.get(nextOption.value)?.focus();
    selectOption(nextOption.value);
  };

  const cls = [
    'segmented',
    size === 'sm' ? 'segmented-sm' : 'segmented-md',
    fullWidth && 'segmented-full',
    `element-${element}`,
    className,
  ].filter(Boolean).join(' ');

  return (
    <div
      ref={groupRef}
      role="radiogroup"
      aria-label={ariaLabel}
      className={cls}
      onKeyDown={onKeyDown}
      {...rest}
    >
      {indicator.ready && (
        <span
          className="segmented-indicator"
          aria-hidden="true"
          style={{
            width: `${indicator.w}px`,
            transform: `translate3d(${indicator.x}px, 0, 0)`,
          }}
        />
      )}
      {options.map((opt) => {
        const checked = opt.value === activeValue;
        return (
          <button
            key={opt.value}
            ref={(node) => {
              if (node) optionRefs.current.set(opt.value, node);
              else optionRefs.current.delete(opt.value);
            }}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={checked ? 0 : -1}
            disabled={opt.disabled}
            className="segmented-option"
            onClick={() => !opt.disabled && selectOption(opt.value)}
          >
            {opt.icon}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
