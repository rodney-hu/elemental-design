import React from 'react';
import {
  Activity,
  Layers,
  LayoutDashboard,
  Settings,
} from 'lucide-react';
import { Badge } from '@ds/core/Badge.jsx';
import { Button } from '@ds/core/Button.jsx';
import { Card } from '@ds/core/Card.jsx';
import { BentoGrid, BentoTile } from '@ds/data/BentoGrid.jsx';
import { DataTable } from '@ds/data/DataTable.jsx';
import { StatCard } from '@ds/data/StatCard.jsx';
import { Skeleton } from '@ds/feedback/Skeleton.jsx';
import { SegmentedControl } from '@ds/forms/SegmentedControl.jsx';
import { Hero } from '@ds/marketing/Hero.jsx';
import { DashboardShell } from '@ds/navigation/DashboardShell.jsx';
import { NavLink } from '@ds/navigation/NavLink.jsx';
import { Navbar } from '@ds/navigation/Navbar.jsx';
import { Tabs } from '@ds/navigation/Tabs.jsx';

const SCOPE_LABELS = {
  fire: 'Fire',
  water: 'Water',
  earth: 'Earth',
  air: 'Air',
};

const QUICK_LINKS = [
  { href: '#pattern-hero', label: 'Hero' },
  { href: '#pattern-dashboard', label: 'Dashboard Shell' },
  { href: '#pattern-bento', label: 'Bento & Cards' },
  { href: '#pattern-motion', label: 'Scroll & Motion' },
  { href: '#pattern-spec', label: 'Locked Spec' },
];

const SHELL_NAV = [
  { id: 'overview', label: 'Overview', icon: <LayoutDashboard size={18} strokeWidth={1.5} aria-hidden="true" /> },
  { id: 'activity', label: 'Activity', icon: <Activity size={18} strokeWidth={1.5} aria-hidden="true" /> },
  { id: 'layers', label: 'Layers', icon: <Layers size={18} strokeWidth={1.5} aria-hidden="true" /> },
  { id: 'settings', label: 'Settings', icon: <Settings size={18} strokeWidth={1.5} aria-hidden="true" /> },
];

const SHELL_ROWS = [
  ['Build Gate', 'earth', 'Pass', '42ms'],
  ['Token Parity', 'water', 'Synced', '18ms'],
  ['A11y Audit', 'earth', 'Pass', '1.4s'],
  ['Edge Queue', 'air', 'Focus', '118ms'],
];

const LOCKED_SPEC_ROWS = [
  ['Pass 1 Lighting', 'Primary Stack', 'radial-aura + subsurface', 'Default on max 1 focal surface'],
  ['Pass 1 Lighting', 'Alternate Stack', 'plasma-mesh + subsurface', 'Optional hero / stage swap'],
  ['Pass 1 Lighting', 'Surface Modifiers', 'backlighting / bloom-halation', 'Optional focal card modifiers'],
  ['Surface & Geometry', 'Corners', 'soft (8/12px aesthetic)', '--radius-sm/md/lg/xl tokens'],
  ['Surface & Geometry', 'Borders', 'framed (Defined Frame)', '1px default / strong border'],
  ['Surface & Geometry', 'Elevation Depth', 'layered (Layered Obsidian)', 'Stepped surfaces + elevation 1-4'],
  ['Surface & Geometry', 'Density', 'standard', '16px BentoGrid default rhythm'],
  ['Typography', 'Display Scale', 'editorial (2.25rem)', '.display-editorial'],
  ['Typography', 'Tight Tracking', 'compressed (-0.045em)', '.display-editorial / Hero embedded'],
  ['Typography', 'Mono Kickers', 'pill (Framed Pill)', '.kicker-pill'],
  ['Typography', 'Tabular KPI Styling', 'sans-clean (Display Sans)', '.kpi-sans (tabular-nums)'],
  ['Motion', 'Hover / Press Snap', 'fluid (240ms)', '240ms lift + 120ms scale(0.975)'],
  ['Motion', 'Sliding Tabs', 'pill-slide', 'Tabs variant="pill-slide"'],
  ['Motion', 'Morphing Button', 'inline-swap', 'Button status="idle|loading|complete"'],
  ['Motion', 'Skeleton / Entrance', 'calm (500ms)', 'Skeleton + --duration-moderate'],
  ['Block Layouts', 'Hero', 'centered-aura', 'Hero layout="centered-aura"'],
  ['Block Layouts', 'Dashboard Shell', 'rail-canvas', 'DashboardShell layout="rail-canvas"'],
  ['Block Layouts', 'Bento Grid', 'asymmetric-2-1', 'BentoGrid layout="asymmetric-2-1"'],
  ['Block Layouts', 'Navigation Chrome', 'floating-pill', 'Navbar variant="floating-pill"'],
];

export default function TastePickerScreen({ scope, light, onNotify }) {
  const scopeLabel = SCOPE_LABELS[scope] || 'Fire';

  // Pattern 1: Hero & Navigation Chrome
  const [heroLayout, setHeroLayout] = React.useState('centered-aura');
  const [heroLighting, setHeroLighting] = React.useState('radial-aura');
  const [navVariant, setNavVariant] = React.useState('floating-pill');

  // Pattern 2: Dashboard Shell
  const [shellLayout, setShellLayout] = React.useState('rail-canvas');
  const [shellAura, setShellAura] = React.useState('aura');
  const [shellSection, setShellSection] = React.useState('overview');

  // Pattern 3: Bento & Cards
  const [bentoLayout, setBentoLayout] = React.useState('asymmetric-2-1');
  const [bentoDensity, setBentoDensity] = React.useState('standard');
  const [bentoBacklit, setBentoBacklit] = React.useState(false);
  const [bentoBloom, setBentoBloom] = React.useState(false);

  // Pattern 4: Scroll & Motion
  const [tabVariant, setTabVariant] = React.useState('pill-slide');
  const [morphStatus, setMorphStatus] = React.useState('idle');
  const [showSkeleton, setShowSkeleton] = React.useState(false);
  const [choreoKey, setChoreoKey] = React.useState(0);
  const [choreoOpen, setChoreoOpen] = React.useState(true);
  const morphTimerRef = React.useRef([]);

  React.useEffect(() => () => {
    morphTimerRef.current.forEach((id) => clearTimeout(id));
  }, []);

  const triggerMorph = () => {
    if (morphStatus === 'loading') return;
    morphTimerRef.current.forEach((id) => clearTimeout(id));
    morphTimerRef.current = [];
    setMorphStatus('loading');
    const t1 = setTimeout(() => {
      setMorphStatus('complete');
      const t2 = setTimeout(() => setMorphStatus('idle'), 1400);
      morphTimerRef.current.push(t2);
    }, 900);
    morphTimerRef.current.push(t1);
  };

  const replayChoreo = () => {
    setChoreoOpen(false);
    setChoreoKey((k) => k + 1);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setChoreoOpen(true));
    });
  };

  const featuredTileClass = [
    bentoBacklit && 'surface-backlit',
    bentoBloom && 'surface-bloom',
  ].filter(Boolean).join(' ');

  const splitMedia = (
    <Card element={scope} elevation={2} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', textAlign: 'left' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
        <span className="meta-label">Stage Preview</span>
        <Badge element={scope} dot>{scopeLabel}</Badge>
      </div>
      <div className="kpi-sans">99.94%</div>
      <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
        Single-source tokens keep dark obsidian and warm alabaster surfaces aligned across every breakpoint.
      </p>
    </Card>
  );

  const shellTableRows = SHELL_ROWS.map(([name, el, status, time]) => [
    name,
    <Badge element={el} dot>{status}</Badge>,
    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>{time}</span>,
  ]);

  const specTableRows = LOCKED_SPEC_ROWS.map(([category, setting, value, impl]) => [
    <span className="meta-label">{category}</span>,
    <strong style={{ color: 'var(--color-text-primary)', fontSize: '0.875rem' }}>{setting}</strong>,
    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', color: 'var(--color-text-primary)' }}>{value}</span>,
    <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>{impl}</span>,
  ]);

  return (
    <main id="main-content" tabIndex={-1} className="shell-main">
      <header className="page-header">
        <p className="kicker-pill">Locked Pass 1 + Pass 2 Defaults</p>
        <h1>Patterns &amp; Variations</h1>
        <p>
          Production block recipes defaulting to the locked Elemental Design v3 configuration. Every specimen responds to the active {scopeLabel} scope and {light ? 'Warm Alabaster Light' : 'Dark Obsidian'} mode.
        </p>
        <nav className="pattern-jump-bar" aria-label="Pattern sections">
          {QUICK_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="pattern-jump-link">
              {link.label}
            </a>
          ))}
        </nav>
      </header>

      {/* Pattern 1: Hero & Navigation Chrome */}
      <section id="pattern-hero" aria-labelledby="pattern-hero-heading" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', scrollMarginTop: '6rem' }}>
        <div className="sec-head" data-reveal>
          <p className="mono-kicker">Pattern 01 · Hero &amp; Chrome</p>
          <h2 id="pattern-hero-heading">Hero &amp; Navigation Chrome</h2>
          <p>Defaults to centered-aura Hero, radial-aura + subsurface lighting, and floating-pill Navbar. Compare alternates live.</p>
        </div>

        <div className="pattern-stage" data-reveal>
          <div className="pattern-toolbar">
            <div className="pattern-control-group">
              <span className="meta-label">Hero Layout</span>
              <SegmentedControl
                ariaLabel="Hero layout variation"
                element={scope}
                size="sm"
                value={heroLayout}
                onChange={setHeroLayout}
                options={[
                  { value: 'centered-aura', label: 'Centered Aura (Locked)' },
                  { value: 'split-stage', label: 'Split Stage' },
                  { value: 'editorial-left', label: 'Editorial Left' },
                ]}
              />
            </div>

            <div className="pattern-control-group">
              <span className="meta-label">Pass 1 Lighting</span>
              <SegmentedControl
                ariaLabel="Hero lighting variation"
                element={scope}
                size="sm"
                value={heroLighting}
                onChange={setHeroLighting}
                options={[
                  { value: 'radial-aura', label: 'Radial Aura (Locked)' },
                  { value: 'plasma-mesh', label: 'Plasma Mesh (Alt)' },
                  { value: 'directional', label: 'Directional' },
                ]}
              />
            </div>

            <div className="pattern-control-group">
              <span className="meta-label">Nav Chrome</span>
              <SegmentedControl
                ariaLabel="Navigation chrome variation"
                element={scope}
                size="sm"
                value={navVariant}
                onChange={setNavVariant}
                options={[
                  { value: 'floating-pill', label: 'Floating Pill (Locked)' },
                  { value: 'full-bar', label: 'Full Bar' },
                ]}
              />
            </div>
          </div>

          <div className="pattern-preview-stack">
            <Navbar
              embedded
              glass
              variant={navVariant}
              brand={<span style={{ letterSpacing: 'var(--tracking-brand)', fontWeight: 800 }}>ELEMENTAL</span>}
              actions={<Button type="button" size="sm" element={scope} onClick={() => onNotify?.('Hero Pattern', `${heroLayout} with ${heroLighting} lighting active.`)}>Start</Button>}
            >
              <NavLink href="#pattern-hero" active>Hero</NavLink>
              <NavLink href="#pattern-dashboard">Shell</NavLink>
              <NavLink href="#pattern-bento">Bento</NavLink>
            </Navbar>

            <Hero
              embedded
              element={scope}
              layout={heroLayout}
              lighting={heroLighting}
              eyebrow={`${scopeLabel} · ${heroLayout}`}
              title="First-Pass Clarity for Elemental UI"
              subtitle="Stepped obsidian surfaces, crisp 1px specular edges, and a single focal aura tuned across all four element scopes."
              media={heroLayout === 'split-stage' ? splitMedia : undefined}
              actions={(
                <>
                  <Button type="button" element={scope} onClick={() => onNotify?.('Locked Recipe', 'Hero pattern action triggered.')}>Primary Action</Button>
                  <Button type="button" variant="outline" element={scope} onClick={() => setHeroLighting((prev) => (prev === 'radial-aura' ? 'plasma-mesh' : 'radial-aura'))}>Swap Lighting</Button>
                </>
              )}
            />
          </div>
        </div>
      </section>

      {/* Pattern 2: Dashboard Shell */}
      <section id="pattern-dashboard" aria-labelledby="pattern-dashboard-heading" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', scrollMarginTop: '6rem' }}>
        <div className="sec-head" data-reveal>
          <p className="mono-kicker">Pattern 02 · App Workspace</p>
          <h2 id="pattern-dashboard-heading">Dashboard Shell</h2>
          <p>Defaults to the icon-rail canvas layout with monochrome 1.5px Lucide icons and subtle radial-aura depth.</p>
        </div>

        <div className="pattern-stage" data-reveal>
          <div className="pattern-toolbar">
            <div className="pattern-control-group">
              <span className="meta-label">Shell Layout</span>
              <SegmentedControl
                ariaLabel="Dashboard shell layout"
                element={scope}
                size="sm"
                value={shellLayout}
                onChange={setShellLayout}
                options={[
                  { value: 'rail-canvas', label: 'Icon Rail (Locked)' },
                  { value: 'sidebar-split', label: 'Sidebar Split' },
                ]}
              />
            </div>

            <div className="pattern-control-group">
              <span className="meta-label">Canvas Atmosphere</span>
              <SegmentedControl
                ariaLabel="Dashboard canvas atmosphere"
                element={scope}
                size="sm"
                value={shellAura}
                onChange={setShellAura}
                options={[
                  { value: 'aura', label: 'Radial Aura (Locked)' },
                  { value: 'plain', label: 'Plain Obsidian' },
                ]}
              />
            </div>
          </div>

          <DashboardShell
            embedded
            layout={shellLayout}
            aura={shellAura === 'aura'}
            element={scope}
            brand={<span style={{ fontWeight: 800 }}>E</span>}
            navItems={SHELL_NAV}
            activeId={shellSection}
            onNavigate={setShellSection}
            header={<span style={{ fontWeight: 700, textTransform: 'capitalize' }}>{shellSection} · {scopeLabel}</span>}
            actions={<Button type="button" size="sm" variant="outline" element={scope} onClick={() => onNotify?.('Workspace Sync', `Viewing ${shellSection} inside ${shellLayout}.`)}>Sync</Button>}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="grid2">
                <StatCard label="Active Scope" value={scopeLabel} delta="90/8/2 budget locked" element={scope} countUp={false} />
                <StatCard label="Primitives" value="32" delta="Typed with .d.ts" element="earth" countUp={false} />
              </div>
              <div className="table-scroll" tabIndex={0}>
                <DataTable
                  caption="Embedded workspace check results"
                  columns={['Check', 'Status', 'Duration']}
                  rows={shellTableRows}
                />
              </div>
            </div>
          </DashboardShell>
        </div>
      </section>

      {/* Pattern 3: Bento & Cards */}
      <section id="pattern-bento" aria-labelledby="pattern-bento-heading" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', scrollMarginTop: '6rem' }}>
        <div className="sec-head" data-reveal>
          <p className="mono-kicker">Pattern 03 · Data &amp; Layout</p>
          <h2 id="pattern-bento-heading">Bento &amp; Cards</h2>
          <p>Defaults to the asymmetric 2+1 grid at standard density with one featured tile carrying radial-aura + subsurface depth.</p>
        </div>

        <div className="pattern-stage" data-reveal>
          <div className="pattern-toolbar">
            <div className="pattern-control-group">
              <span className="meta-label">Bento Layout</span>
              <SegmentedControl
                ariaLabel="Bento grid layout"
                element={scope}
                size="sm"
                value={bentoLayout}
                onChange={setBentoLayout}
                options={[
                  { value: 'asymmetric-2-1', label: 'Asymmetric 2+1 (Locked)' },
                  { value: 'balanced-3', label: 'Balanced 3' },
                  { value: 'hero-strip', label: 'Hero Strip' },
                ]}
              />
            </div>

            <div className="pattern-control-group">
              <span className="meta-label">Density</span>
              <SegmentedControl
                ariaLabel="Bento grid density"
                element={scope}
                size="sm"
                value={bentoDensity}
                onChange={setBentoDensity}
                options={[
                  { value: 'compact', label: 'Compact' },
                  { value: 'standard', label: 'Standard (Locked)' },
                  { value: 'spacious', label: 'Spacious' },
                ]}
              />
            </div>

            <div className="pattern-control-group">
              <span className="meta-label">Featured Modifiers</span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                <Button
                  type="button"
                  size="sm"
                  element={scope}
                  variant={bentoBacklit ? 'solid' : 'outline'}
                  aria-pressed={bentoBacklit}
                  onClick={() => setBentoBacklit((prev) => !prev)}
                >
                  Backlighting
                </Button>
                <Button
                  type="button"
                  size="sm"
                  element={scope}
                  variant={bentoBloom ? 'solid' : 'outline'}
                  aria-pressed={bentoBloom}
                  onClick={() => setBentoBloom((prev) => !prev)}
                >
                  Bloom
                </Button>
              </div>
            </div>
          </div>

          <BentoGrid layout={bentoLayout} density={bentoDensity} element={scope}>
            <BentoTile
              span={bentoLayout === 'balanced-3' ? 'default' : 'wide'}
              featured
              className={featuredTileClass}
              kicker="Featured · Pass 1"
              title="Conversion Lift"
              metric={<span className="kpi-sans">4.82%</span>}
              delta={`Single focal surface under ${scopeLabel} scope`}
            />
            <BentoTile
              kicker="Latency"
              title="Edge P95"
              metric={<span className="kpi-sans">42ms</span>}
              delta="Calm obsidian sibling tile"
            />
            <BentoTile
              span={bentoLayout === 'balanced-3' ? 'default' : 'full'}
              kicker="Coverage"
              title="Dark & Light Parity"
              delta="Zero horizontal overflow at 375px across all gallery routes."
            />
          </BentoGrid>
        </div>
      </section>

      {/* Pattern 4: Scroll & Motion */}
      <section id="pattern-motion" aria-labelledby="pattern-motion-heading" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', scrollMarginTop: '6rem' }}>
        <div className="sec-head" data-reveal>
          <p className="mono-kicker">Pattern 04 · Motion Defaults</p>
          <h2 id="pattern-motion-heading">Scroll &amp; Motion</h2>
          <p>Locked Pass 2 micro-interactions running on core five-state Elemental CSS tokens with graceful reduced-motion fallback.</p>
        </div>

        <div className="grid2" data-reveal>
          <Card element={scope} spotlight lift style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span className="kicker-pill">fluid · 240ms + inline-swap</span>
              <span className="meta-label">Hover / Press / Morph</span>
            </div>
            <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700, letterSpacing: 'var(--tracking-display)' }}>
              Tactile Controls &amp; Button Morph
            </h3>
            <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
              Pointer hover lifts smoothly in 240ms while press compresses in 120ms. Trigger the button below for the locked inline-swap state flow.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginTop: 'auto' }}>
              <Button
                type="button"
                element={scope}
                status={morphStatus}
                loadingLabel="Syncing..."
                completeLabel="Synced"
                onClick={triggerMorph}
              >
                Run Inline Swap
              </Button>
              <Button type="button" variant="outline" element={scope} onClick={() => setShowSkeleton((prev) => !prev)}>
                {showSkeleton ? 'Show Loaded Card' : 'Preview Calm Skeleton'}
              </Button>
            </div>
          </Card>

          <Card style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span className="kicker-pill">calm · 500ms</span>
              <span className="meta-label">Skeleton &amp; Choreography</span>
            </div>
            {showSkeleton ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <Skeleton variant="heading" announce label="Loading choreography sample" />
                <Skeleton variant="text" lines={3} />
              </div>
            ) : (
              <div
                key={choreoKey}
                data-choreo=""
                className={choreoOpen ? 'is-revealed pattern-choreo-box' : 'pattern-choreo-box'}
              >
                <div data-choreo-role="surface" className="meta-label">1. Surface settles (beat 0)</div>
                <h3 data-choreo-role="heading" style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.125rem', fontWeight: 700 }}>
                  2. Heading arrives next (75ms)
                </h3>
                <p data-choreo-role="body" style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
                  3. Supporting copy follows cleanly before the final action lands.
                </p>
                <div data-choreo-role="action">
                  <Button type="button" size="sm" variant="outline" element={scope} onClick={replayChoreo}>
                    Replay Beat Sequence
                  </Button>
                </div>
              </div>
            )}
          </Card>
        </div>

        <Card style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }} data-reveal>
          <div className="pattern-toolbar">
            <div>
              <span className="meta-label">Sliding Tabs</span>
              <p style={{ margin: '0.25rem 0 0', fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
                Defaults to pill-slide (compositor-only transform) with underline alternate.
              </p>
            </div>
            <SegmentedControl
              ariaLabel="Tabs variant"
              element={scope}
              size="sm"
              value={tabVariant}
              onChange={setTabVariant}
              options={[
                { value: 'pill-slide', label: 'Pill Slide (Locked)' },
                { value: 'underline', label: 'Underline' },
              ]}
            />
          </div>

          <Tabs
            element={scope}
            variant={tabVariant}
            ariaLabel="Motion pattern tabs"
            items={[
              {
                id: 'timing',
                label: 'Timing Budget',
                content: <p style={{ margin: 0 }}>Frequent product UI transitions stay under 300ms (120ms instant, 240ms fast). Overlays use 320-500ms.</p>,
              },
              {
                id: 'scroll',
                label: 'Scroll Reveals',
                content: <p style={{ margin: 0 }}>Choreography staggers use 75ms beats capped at 5 steps, honoring reduced motion without blanking content.</p>,
              },
              {
                id: 'loops',
                label: 'Focal Cap',
                content: <p style={{ margin: 0 }}>Ambient aura loops and edge-light rims are capped at one featured surface per view.</p>,
              },
            ]}
          />
        </Card>
      </section>

      {/* Locked v3 Spec Reference */}
      <section id="pattern-spec" aria-labelledby="pattern-spec-heading" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', scrollMarginTop: '6rem' }}>
        <div className="sec-head" data-reveal>
          <p className="kicker-pill">Reference Table</p>
          <h2 id="pattern-spec-heading">Locked v3 Specification</h2>
          <p>Pass 1 lighting stack and all 16 locked Pass 2 Taste Lab defaults compiled into Elemental Design v3.</p>
        </div>

        <Card data-reveal>
          <span className="scroll-hint">Swipe sideways to view full table</span>
          <div className="table-scroll" tabIndex={0}>
            <DataTable
              caption="Locked Elemental Design v3 Pass 1 and Pass 2 defaults"
              columns={['Category', 'Setting', 'Locked Default', 'Implementation']}
              rows={specTableRows}
            />
          </div>
        </Card>
      </section>
    </main>
  );
}
