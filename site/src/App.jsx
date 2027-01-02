import React from 'react';
import { flushSync } from 'react-dom';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { Navbar } from '@ds/navigation/Navbar.jsx';
import { NavLink } from '@ds/navigation/NavLink.jsx';
import { Button } from '@ds/core/Button.jsx';
import { Modal } from '@ds/feedback/Modal.jsx';
import { useToasts, ToastStack } from '@ds/feedback/Toast.jsx';
import OverviewScreen from './screens/OverviewScreen.jsx';
import FoundationsScreen from './screens/FoundationsScreen.jsx';
import ComponentsScreen from './screens/ComponentsScreen.jsx';
import TastePickerScreen from './screens/TastePickerScreen.jsx';

const TABS = [
  { path: '/', label: 'Overview' },
  { path: '/foundations', label: 'Foundations' },
  { path: '/components', label: 'Components' },
  { path: '/taste', label: 'Patterns', aliases: ['/patterns'] },
];

const SCOPES = [
  { id: 'fire', label: 'Fire' },
  { id: 'water', label: 'Water' },
  { id: 'earth', label: 'Earth' },
  { id: 'air', label: 'Air' },
];

const THEME_STORAGE_KEY = 'elemental-theme';

function readInitialLight() {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === 'light';
  } catch {
    return false;
  }
}

export default function App() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [scope, setScope] = React.useState('fire');
  const [light, setLight] = React.useState(readInitialLight);
  const [modal, setModal] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const { toasts, push, dismiss } = useToasts({ duration: 3500 });

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  React.useEffect(() => {
    document.body.classList.toggle('light', light);
    document.documentElement.style.colorScheme = light ? 'light' : 'dark';
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, light ? 'light' : 'dark');
    } catch {
      // Ignore storage quota or private-mode errors.
    }
  }, [light]);

  const activeScopeLabel = SCOPES.find((s) => s.id === scope)?.label || 'Fire';

  const notify = (title, message, elementOverride) => push({
    element: elementOverride || scope,
    title,
    message,
  });

  const triggerToast = () => notify(
    `${activeScopeLabel} Scope Updated`,
    'Token state synced across active surfaces and controls.',
  );

  const scrollToInstall = () => {
    const scroll = () => {
      const target = document.getElementById('install');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    if (pathname === '/') {
      scroll();
      return;
    }
    const swap = () => flushSync(() => navigate('/'));
    if (window.ElementalMotion && !document.hidden) {
      window.ElementalMotion.transition(swap).then(() => requestAnimationFrame(scroll));
    } else {
      swap();
      requestAnimationFrame(scroll);
    }
  };

  const go = (path) => {
    if (path === pathname) return;
    const swap = () => flushSync(() => {
      navigate(path);
      window.scrollTo(0, 0);
    });
    if (window.ElementalMotion && !document.hidden) {
      window.ElementalMotion.transition(swap);
    } else {
      swap();
    }
  };

  const onNavClick = (path) => (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    go(path);
  };

  const patternsProps = {
    scope,
    onScopeChange: setScope,
    light,
    onToggleLight: () => setLight((prev) => !prev),
    onNavigate: go,
    onNotify: notify,
  };

  const renderScreen = () => {
    if (pathname === '/foundations') {
      return <FoundationsScreen scope={scope} onScopeChange={setScope} light={light} />;
    }
    if (pathname === '/components') {
      return (
        <ComponentsScreen
          scope={scope}
          onToast={triggerToast}
          onNotify={notify}
          onModal={() => setModal(true)}
          onInstall={scrollToInstall}
          onNavigate={go}
        />
      );
    }
    if (pathname === '/taste' || pathname === '/patterns') {
      return <TastePickerScreen {...patternsProps} />;
    }
    return <OverviewScreen scope={scope} onNavigate={go} onInstall={scrollToInstall} onNotify={notify} />;
  };

  return (
    <div className={`app-shell element-${scope}`}>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Navbar
        variant="floating-pill"
        glass
        scrolled={scrolled}
        onClick={(e) => { if (e.target.closest('.nav-brand')) onNavClick('/')(e); }}
        brand={<span style={{ letterSpacing: 'var(--tracking-brand)', fontWeight: 800 }}>ELEMENTAL</span>}
        actions={<>
          <div className="scope-pill" role="group" aria-label="Element scope">
            {SCOPES.map((item) => (
              <button
                key={item.id}
                type="button"
                className="scope-btn"
                data-scope={item.id}
                aria-pressed={scope === item.id}
                onClick={() => setScope(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <Button
            variant="outline"
            size="sm"
            element={scope}
            aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'}
            onClick={() => setLight((prev) => !prev)}
          >
            {light ? 'Dark' : 'Light'}
          </Button>
          <Button size="sm" element={scope} onClick={scrollToInstall}>Install</Button>
        </>}
      >
        {TABS.map((t) => {
          const isActive = pathname === t.path || (t.aliases && t.aliases.includes(pathname));
          return (
            <NavLink key={t.path} href={t.path} active={isActive} onClick={onNavClick(t.path)}>
              {t.label}
            </NavLink>
          );
        })}
      </Navbar>

      <div data-page key={pathname}>
        <Routes>
          <Route path="/" element={<OverviewScreen scope={scope} onNavigate={go} onInstall={scrollToInstall} onNotify={notify} />} />
          <Route path="/foundations" element={<FoundationsScreen scope={scope} onScopeChange={setScope} light={light} />} />
          <Route
            path="/components"
            element={(
              <ComponentsScreen
                scope={scope}
                onToast={triggerToast}
                onNotify={notify}
                onModal={() => setModal(true)}
                onInstall={scrollToInstall}
                onNavigate={go}
              />
            )}
          />
          <Route path="/taste" element={<TastePickerScreen {...patternsProps} />} />
          <Route path="/patterns" element={<TastePickerScreen {...patternsProps} />} />
          <Route path="*" element={renderScreen()} />
        </Routes>
      </div>

      <footer className="footer">
        <div className="footer-inner">
          <span>Elemental v3 — Tailwind CSS v4 + 32 React primitives and blocks.</span>
          <span className="meta-label">{activeScopeLabel} scope · {light ? 'Warm Alabaster' : 'Dark Obsidian'}</span>
        </div>
      </footer>

      <Modal
        open={modal}
        title="Confirm Scope Update"
        onClose={() => setModal(false)}
        footer={<>
          <Button variant="ghost" size="sm" element={scope} onClick={() => setModal(false)}>Cancel</Button>
          <Button size="sm" element={scope} onClick={() => { setModal(false); triggerToast(); }}>Apply Change</Button>
        </>}
      >
        Applying this update propagates the {activeScopeLabel} scope across buttons, focus rings, borders, and active surfaces in both themes.
      </Modal>

      <ToastStack toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}
