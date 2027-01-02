import React from 'react';
import { Search, X } from 'lucide-react';
import { resolveElement } from '../elements.js';

function isOutsideDialog(event, dialog) {
  const rect = dialog.getBoundingClientRect();
  return (
    event.clientX < rect.left
    || event.clientX > rect.right
    || event.clientY < rect.top
    || event.clientY > rect.bottom
  );
}

export function CommandPalette({
  open = false,
  onClose,
  onToggle,
  items = [],
  onSelect,
  placeholder = 'Type a command or search...',
  emptyMessage = 'No matching commands.',
  title = 'Command Palette',
  element: elementProp = 'fire',
  shortcut = true,
  className = '',
  ...rest
}) {
  const element = resolveElement(elementProp, 'fire', false);
  const dialogRef = React.useRef(null);
  const inputRef = React.useRef(null);
  const pressedOutsideRef = React.useRef(false);
  const baseId = React.useId();
  const [query, setQuery] = React.useState('');
  const [activeIndex, setActiveIndex] = React.useState(0);

  // Global Cmd/Ctrl+K shortcut when enabled.
  React.useEffect(() => {
    if (!shortcut || !onToggle || typeof window === 'undefined') return undefined;
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onToggle();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [shortcut, onToggle]);

  // Sync native <dialog> top-layer modal state with controlled `open`.
  React.useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      setQuery('');
      setActiveIndex(0);
      if (!dialog.open) {
        if (typeof dialog.showModal === 'function') dialog.showModal();
        else dialog.setAttribute('open', '');
      }
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (dialog.open) {
      if (typeof dialog.close === 'function') dialog.close();
      else dialog.removeAttribute('open');
    }
  }, [open]);

  // Fallback light dismiss when <dialog closedby="any"> is not natively supported.
  React.useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || typeof HTMLDialogElement === 'undefined') return undefined;
    if ('closedBy' in HTMLDialogElement.prototype) return undefined;
    const onPointerDown = (e) => {
      pressedOutsideRef.current = isOutsideDialog(e, dialog);
    };
    const onPointerUp = (e) => {
      if (pressedOutsideRef.current && isOutsideDialog(e, dialog)) {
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

  const normalizedQuery = query.trim().toLowerCase();
  const filtered = React.useMemo(() => {
    if (!normalizedQuery) return items;
    return items.filter((item) => {
      const hay = [
        item.label,
        item.description,
        item.group,
        ...(Array.isArray(item.keywords) ? item.keywords : []),
      ].filter(Boolean).join(' ').toLowerCase();
      return hay.includes(normalizedQuery);
    });
  }, [items, normalizedQuery]);

  const enabledItems = React.useMemo(
    () => filtered.filter((item) => !item.disabled),
    [filtered],
  );

  React.useEffect(() => {
    if (activeIndex >= enabledItems.length) {
      setActiveIndex(0);
    }
  }, [activeIndex, enabledItems.length]);

  const activeItem = enabledItems[activeIndex] ?? null;
  const activeOptionId = activeItem ? `${baseId}-opt-${activeItem.id}` : undefined;

  const chooseItem = (item) => {
    if (!item || item.disabled) return;
    item.onSelect?.(item);
    onSelect?.(item);
    onClose?.();
  };

  const onInputKeyDown = (e) => {
    if (!enabledItems.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % enabledItems.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + enabledItems.length) % enabledItems.length);
    } else if (e.key === 'Home') {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setActiveIndex(enabledItems.length - 1);
    } else if (e.key === 'Enter' && activeItem) {
      e.preventDefault();
      chooseItem(activeItem);
    }
  };

  // Group filtered items while preserving original order.
  const groups = React.useMemo(() => {
    const map = new Map();
    for (const item of filtered) {
      const key = item.group || '';
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(item);
    }
    return [...map.entries()];
  }, [filtered]);

  const listboxId = `${baseId}-listbox`;
  const titleId = `${baseId}-title`;

  return (
    <dialog
      ref={dialogRef}
      className={['cmd-dialog', `element-${element}`, className].filter(Boolean).join(' ')}
      aria-labelledby={titleId}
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
      <h2 id={titleId} className="sr-only">{title}</h2>
      <div className="cmd-header">
        <div className="cmd-search-wrap">
          <Search size={18} strokeWidth={1.5} aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            role="combobox"
            aria-expanded="true"
            aria-controls={listboxId}
            aria-activedescendant={activeOptionId}
            aria-autocomplete="list"
            className="cmd-input"
            value={query}
            placeholder={placeholder}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={onInputKeyDown}
          />
        </div>
        <button
          type="button"
          className="cmd-close"
          aria-label="Close command palette"
          onClick={() => onClose?.()}
        >
          <X size={16} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>

      <ul id={listboxId} role="listbox" aria-label={title} className="cmd-list">
        {!filtered.length ? (
          <li className="cmd-empty" role="status">{emptyMessage}</li>
        ) : (
          groups.map(([groupName, groupItems]) => (
            <React.Fragment key={groupName || '__default'}>
              {groupName && (
                <li className="cmd-group-label" role="presentation">{groupName}</li>
              )}
              {groupItems.map((item) => {
                const isActive = activeItem?.id === item.id;
                const enabledIdx = enabledItems.findIndex((x) => x.id === item.id);
                return (
                  <li
                    key={item.id}
                    id={`${baseId}-opt-${item.id}`}
                    role="option"
                    aria-selected={isActive}
                    aria-disabled={item.disabled || undefined}
                    className={['cmd-item', isActive && 'cmd-item-active'].filter(Boolean).join(' ')}
                    onMouseEnter={() => {
                      if (!item.disabled && enabledIdx >= 0) setActiveIndex(enabledIdx);
                    }}
                    onClick={() => chooseItem(item)}
                  >
                    {item.icon && <span className="cmd-item-icon">{item.icon}</span>}
                    <span className="cmd-item-text">
                      <span className="cmd-item-label">{item.label}</span>
                      {item.description && <span className="cmd-item-desc">{item.description}</span>}
                    </span>
                    {item.shortcut && <kbd className="cmd-shortcut">{item.shortcut}</kbd>}
                  </li>
                );
              })}
            </React.Fragment>
          ))
        )}
      </ul>

      <div className="cmd-footer">
        <span>Arrows to navigate · Enter to run</span>
        <span>Esc to close</span>
      </div>
    </dialog>
  );
}
