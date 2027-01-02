import React from 'react';
import {
  Activity,
  Command,
  FolderOpen,
  Layers,
  LayoutDashboard,
  PanelRightOpen,
  Settings,
  Terminal,
} from 'lucide-react';
import { Badge } from '@ds/core/Badge.jsx';
import { Button } from '@ds/core/Button.jsx';
import { Card } from '@ds/core/Card.jsx';
import { Input } from '@ds/forms/Input.jsx';
import { Field } from '@ds/forms/Field.jsx';
import { SegmentedControl } from '@ds/forms/SegmentedControl.jsx';
import { Select } from '@ds/forms/Select.jsx';
import { Textarea } from '@ds/forms/Textarea.jsx';
import { Checkbox } from '@ds/forms/Checkbox.jsx';
import { ToggleSwitch } from '@ds/forms/ToggleSwitch.jsx';
import { Tooltip } from '@ds/feedback/Tooltip.jsx';
import { Alert } from '@ds/feedback/Alert.jsx';
import { Drawer } from '@ds/feedback/Drawer.jsx';
import { EmptyState } from '@ds/feedback/EmptyState.jsx';
import { Skeleton } from '@ds/feedback/Skeleton.jsx';
import { Breadcrumb } from '@ds/navigation/Breadcrumb.jsx';
import { CommandPalette } from '@ds/navigation/CommandPalette.jsx';
import { DashboardShell } from '@ds/navigation/DashboardShell.jsx';
import { Menu } from '@ds/navigation/Menu.jsx';
import { NavLink } from '@ds/navigation/NavLink.jsx';
import { Navbar } from '@ds/navigation/Navbar.jsx';
import { Sidebar } from '@ds/navigation/Sidebar.jsx';
import { SidebarItem } from '@ds/navigation/SidebarItem.jsx';
import { Tabs } from '@ds/navigation/Tabs.jsx';
import { BentoGrid, BentoTile } from '@ds/data/BentoGrid.jsx';
import { StatCard } from '@ds/data/StatCard.jsx';
import { DataTable } from '@ds/data/DataTable.jsx';
import { Hero } from '@ds/marketing/Hero.jsx';
import { PricingCard } from '@ds/marketing/PricingCard.jsx';
import { TestimonialCard } from '@ds/marketing/TestimonialCard.jsx';

const SCOPE_LABELS = {
  fire: 'Fire',
  water: 'Water',
  earth: 'Earth',
  air: 'Air',
};

const TABLE_ROWS = [
  { name: 'Primary CTA Token', element: 'fire', state: 'Active', updated: '2m ago' },
  { name: 'Info Stream Rail', element: 'water', state: 'Idle', updated: '14m ago' },
  { name: 'Success Confirm Ring', element: 'earth', state: 'Complete', updated: '1h ago' },
  { name: 'Warning Inline Bar', element: 'air', state: 'Focus', updated: '3h ago' },
  { name: 'Validation Edge Cue', element: 'fire', state: 'Error', updated: '5h ago' },
  { name: 'Docs Sync Status', element: 'water', state: 'Complete', updated: '1d ago' },
];

const FILTERS = ['all', 'fire', 'water', 'earth', 'air'];

export default function ComponentsScreen({ scope, onToast, onNotify, onModal, onInstall, onNavigate }) {
  const [saving, setSaving] = React.useState(false);
  const [morphStatus, setMorphStatus] = React.useState('idle');
  const [filter, setFilter] = React.useState('all');
  const [alerts, setAlerts] = React.useState({ active: true, neutral: true });
  const [scopeId, setScopeId] = React.useState('core-01');
  const [paletteOpen, setPaletteOpen] = React.useState(false);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [density, setDensity] = React.useState('standard');
  const [shellSection, setShellSection] = React.useState('overview');
  const [showSkeleton, setShowSkeleton] = React.useState(false);
  const morphTimerRef = React.useRef([]);

  React.useEffect(() => () => {
    morphTimerRef.current.forEach((id) => clearTimeout(id));
  }, []);

  const scopeLabel = SCOPE_LABELS[scope];
  const trimmedScopeId = scopeId.trim();
  const scopeIdError = !trimmedScopeId
    ? 'Enter a scope identifier.'
    : trimmedScopeId === 'core-01'
      ? 'Scope identifier is already assigned.'
      : !/^[a-zA-Z0-9-]+$/.test(trimmedScopeId)
        ? 'Use letters, numbers, and hyphens only.'
        : undefined;
  const scopeIdHint = scopeIdError ? undefined : 'Identifier available.';

  const runSave = () => {
    setSaving(true);
    setTimeout(() => setSaving(false), 1400);
  };

  const runMorph = () => {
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

  const paletteItems = [
    {
      id: 'open-drawer',
      label: 'Open Inspector Drawer',
      description: 'Inspect active surface and scope tokens',
      group: 'Actions',
      shortcut: 'D',
      icon: <PanelRightOpen size={16} strokeWidth={1.5} aria-hidden="true" />,
      keywords: ['sheet', 'panel', 'inspect'],
      onSelect: () => setDrawerOpen(true),
    },
    {
      id: 'run-toast',
      label: 'Trigger Scope Toast',
      description: `Emit confirmation banner for ${scopeLabel}`,
      group: 'Actions',
      shortcut: 'T',
      icon: <Terminal size={16} strokeWidth={1.5} aria-hidden="true" />,
      keywords: ['notify', 'alert'],
      onSelect: () => onToast?.(),
    },
    {
      id: 'density-compact',
      label: 'Switch Bento to Compact',
      description: 'Tighter padding and grid rhythm',
      group: 'Layout',
      icon: <Layers size={16} strokeWidth={1.5} aria-hidden="true" />,
      keywords: ['spacing', 'grid'],
      onSelect: () => setDensity('compact'),
    },
    {
      id: 'density-standard',
      label: 'Switch Bento to Standard',
      description: 'Restore locked v3 standard spacing',
      group: 'Layout',
      icon: <LayoutDashboard size={16} strokeWidth={1.5} aria-hidden="true" />,
      keywords: ['spacing', 'grid', 'reset'],
      onSelect: () => setDensity('standard'),
    },
  ];

  const filteredRows = filter === 'all'
    ? TABLE_ROWS
    : TABLE_ROWS.filter((row) => row.element === filter);

  const tableData = filteredRows.map((row) => [
    row.name,
    <Badge element={row.element} dot>{SCOPE_LABELS[row.element]}</Badge>,
    row.state,
    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>{row.updated}</span>,
  ]);

  return (
    <main id="main-content" tabIndex={-1} className="shell-main">
      <header className="page-header">
        <Breadcrumb
          items={[
            { label: 'Gallery', href: '/' },
            { label: 'Components' },
          ]}
          onClick={(e) => {
            const link = e.target.closest('a[href="/"]');
            if (link && onNavigate && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
              e.preventDefault();
              onNavigate('/');
            }
          }}
        />
        <p className="kicker-pill">32 React Primitives &amp; Blocks</p>
        <h1>Components</h1>
        <p>Every control, surface, and locked v3 block responds to the active {scopeLabel} scope across both themes.</p>
      </header>

      <section aria-labelledby="actions-heading" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div className="sec-head" data-reveal>
          <p className="mono-kicker">Actions &amp; Controls</p>
          <h2 id="actions-heading">Buttons, Menus &amp; Status Dots</h2>
          <p>Solid buttons carry a diagonal hover sheen. Cross-element badges stay neutral with elemental outlines.</p>
        </div>

        <Card style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }} data-reveal>
          <div>
            <p className="meta-label" style={{ marginBottom: '0.75rem' }}>Variants &amp; Sizes ({scopeLabel})</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem' }}>
              <Button type="button" element={scope} size="lg" onClick={() => onNotify?.('Large Button', `${scopeLabel} button interaction confirmed.`)}>Large</Button>
              <Button type="button" element={scope} onClick={() => onNotify?.('Medium Button', `${scopeLabel} button interaction confirmed.`)}>Medium</Button>
              <Button type="button" element={scope} size="sm" onClick={() => onNotify?.('Small Button', `${scopeLabel} button interaction confirmed.`)}>Small</Button>
              <Tooltip text={`Secondary action scoped to ${scopeLabel}`}>
                <Button type="button" variant="outline" element={scope} onClick={() => onNotify?.('Outline Button', `${scopeLabel} button interaction confirmed.`)}>Outline</Button>
              </Tooltip>
              <Button type="button" variant="ghost" element={scope} onClick={() => onNotify?.('Ghost Button', `${scopeLabel} button interaction confirmed.`)}>Ghost</Button>
              <Button type="button" element={scope} loading={saving} onClick={runSave}>{saving ? 'Saving' : 'Save'}</Button>
              <Button
                type="button"
                element={scope}
                status={morphStatus}
                loadingLabel="Syncing..."
                completeLabel="Synced"
                onClick={runMorph}
              >
                Sync Tokens
              </Button>
              <Button type="button" element={scope} disabled>Disabled</Button>
              <Menu
                label="Item actions"
                element={scope}
                items={[
                  { label: 'Duplicate token set', onSelect: onToast },
                  { label: 'Inspect props', onSelect: () => {} },
                  { label: 'Archive (locked)', disabled: true },
                ]}
              />
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--color-border-subtle)', paddingTop: '1.25rem' }}>
            <p className="meta-label" style={{ marginBottom: '0.75rem' }}>90/8/2 Elemental-Outline Status Badges</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              <Badge element="fire" dot>Fire</Badge>
              <Badge element="water" dot>Water</Badge>
              <Badge element="earth" dot>Earth</Badge>
              <Badge element="air" dot>Air</Badge>
              <Badge element="success" dot>Success</Badge>
              <Badge element="info" dot>Info</Badge>
              <Badge element="warning" dot>Warning</Badge>
              <Badge element="danger" dot>Danger</Badge>
            </div>
          </div>
        </Card>
      </section>

      <section aria-labelledby="surfaces-comp-heading" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div className="sec-head" data-reveal>
          <p className="mono-kicker">Surfaces</p>
          <h2 id="surfaces-comp-heading">Aura, Rim Light &amp; Glass</h2>
          <p>One featured container carries a dual-layer aura while sibling cards stay calm with outer-rim hover light.</p>
        </div>

        <div className="grid3" data-spotlight-group="" data-stagger>
          <Card element={scope} featured elevation={2} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <Badge element={scope} style={{ width: 'fit-content' }}>Featured · {scopeLabel}</Badge>
            <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700, letterSpacing: 'var(--tracking-display)' }}>
              Dual-Layer Aura
            </h3>
            <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
              Soft internal warmth paired with an external under-aura for one focal card per view.
            </p>
            <Button type="button" size="sm" element={scope} fullWidth onClick={() => onNotify?.('Dual-Layer Aura', 'Featured surface action triggered.')} style={{ marginTop: 'auto' }}>Activate</Button>
          </Card>

          <Card element={scope} spotlight lift elevation={2} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <Badge element={scope} dot style={{ width: 'fit-content' }}>Spotlight Rim</Badge>
            <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700, letterSpacing: 'var(--tracking-display)' }}>
              Pointer-Lit Edge
            </h3>
            <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
              Clean surface interior with a 1.5px perimeter rim tracking the cursor on hover.
            </p>
            <Button type="button" size="sm" variant="outline" element={scope} fullWidth onClick={() => onNotify?.('Pointer-Lit Rim', 'Interactive card action triggered.')} style={{ marginTop: 'auto' }}>Inspect</Button>
          </Card>

          <Card variant="glass" elevation={2} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <Badge element={scope} dot style={{ width: 'fit-content' }}>Glass Surface</Badge>
            <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700, letterSpacing: 'var(--tracking-display)' }}>
              Translucent Panel
            </h3>
            <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
              Frosted 16px backdrop blur framed by a crisp 1px top-lit edge border.
            </p>
            <Button type="button" size="sm" variant="outline" element={scope} fullWidth onClick={onModal} style={{ marginTop: 'auto' }}>Open Modal</Button>
          </Card>
        </div>
      </section>

      <section aria-labelledby="forms-heading" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div className="sec-head" data-reveal>
          <p className="mono-kicker">Forms</p>
          <h2 id="forms-heading">Inputs &amp; Focus Bloom</h2>
          <p>Animated underline sweeps, active focus halos, and inline validation paired with screen-reader wiring.</p>
        </div>

        <Card className="grid2" data-reveal>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Input id="workspace-slug" element={scope} label="Workspace Name" defaultValue="Studio Core" placeholder="Enter workspace name" />
            <Select id="active-scope" element={scope} label="Default Element" defaultValue={scopeLabel} options={['Fire', 'Water', 'Earth', 'Air']} />
            <Input
              id="scope-id"
              element={scope}
              label="Scope Identifier"
              required
              value={scopeId}
              onChange={(e) => setScopeId(e.target.value)}
              error={scopeIdError}
              hint={scopeIdHint}
            />
            <Field
              id="token-prefix"
              element={scope}
              label="Token Prefix"
              hint="Custom native input wrapped with the Field primitive."
            >
              <input type="text" className="input" defaultValue="--element-" />
            </Field>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Textarea id="release-notes" element={scope} label="Release Notes" rows={4} placeholder="Capture token updates or verification steps..." />
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', paddingTop: '0.25rem' }}>
              <Checkbox id="sync-light" element={scope} label="Sync Light Mode" defaultChecked />
              <ToggleSwitch id="ambient-aura" element={scope} label="Ambient Aura" defaultChecked />
            </div>
          </div>
        </Card>
      </section>

      <section aria-labelledby="data-heading" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div className="sec-head" data-reveal>
          <p className="mono-kicker">Data &amp; Feedback</p>
          <h2 id="data-heading">Metrics, Filtering &amp; Alerts</h2>
          <p>Sharp tabular numerals, a working sidebar filter, interactive overlays, and neutral inline banners.</p>
        </div>

        <div className="grid4" data-stagger>
          <StatCard label="Components" value="32" delta="Typed primitives and blocks" element={scope} countUp={false} />
          <StatCard label="Token Sync" value="578" delta="Shared properties" element="earth" countUp={false} />
          <StatCard label="Contrast Checks" value="90" delta="WCAG 2.1 AA passing" element="water" countUp={false} />
          <StatCard label="Idle Cycle" value="6,000ms" delta="Unified timing scale" countUp={false} />
        </div>

        <div className="data-split" data-reveal>
          <Sidebar
            as="nav"
            aria-label="Filter tokens by element"
            header={<span className="meta-label" style={{ padding: '0 1rem 0.5rem' }}>Filter Scope</span>}
            footer={(
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', paddingTop: '0.5rem', borderTop: '1px solid var(--color-border-subtle)' }}>
                <span className="meta-label" style={{ padding: '0 1rem 0.25rem' }}>Links</span>
                <SidebarItem
                  href="#locked-blocks-heading"
                  active
                  icon={<Layers size={15} strokeWidth={1.5} aria-hidden="true" />}
                >
                  Block Recipes
                </SidebarItem>
              </div>
            )}
          >
            {FILTERS.map((item) => {
              const label = item === 'all' ? 'All Elements' : SCOPE_LABELS[item];
              const isActive = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  className={['sidebar-item sidebar-btn', isActive && 'sidebar-item-active'].filter(Boolean).join(' ')}
                  aria-pressed={isActive}
                  onClick={() => setFilter(item)}
                >
                  {label}
                </button>
              );
            })}
          </Sidebar>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span className="meta-label">Showing {filteredRows.length} of {TABLE_ROWS.length} tokens</span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                <Button type="button" size="sm" element={scope} onClick={onToast}>Trigger Toast</Button>
                <Button type="button" size="sm" variant="outline" element={scope} onClick={onModal}>Open Modal</Button>
              </div>
            </div>
            <span className="scroll-hint">Swipe sideways to view full table</span>
            <div className="table-scroll" tabIndex={0}>
              <DataTable
                caption="Design token registry"
                columns={['Token', 'Scope', 'State', 'Updated']}
                rows={tableData}
              />
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }} data-reveal>
          {alerts.active && (
            <Alert
              element={scope}
              neutral
              title={`${scopeLabel} Scope Active`}
              onDismiss={() => setAlerts((prev) => ({ ...prev, active: false }))}
            >
              Neutral-backed banner with a 2px left edge keeps competing colors quiet inside dense screens.
            </Alert>
          )}
          {alerts.neutral && (
            <Alert
              element="warning"
              neutral
              title="Contrast Guard Enabled"
              onDismiss={() => setAlerts((prev) => ({ ...prev, neutral: false }))}
            >
              Every build verifies dark and alabaster surface separation before bundling.
            </Alert>
          )}
          {(!alerts.active || !alerts.neutral) && (
            <div>
              <Button type="button" size="sm" variant="ghost" element={scope} onClick={() => setAlerts({ active: true, neutral: true })}>
                Restore Alerts
              </Button>
            </div>
          )}
        </div>
      </section>

      <section aria-labelledby="app-primitives-heading" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div className="sec-head" data-reveal>
          <p className="kicker-pill">New in v3</p>
          <h2 id="app-primitives-heading">App Primitives</h2>
          <p>Sliding pill tabs, segmented radio control, native dialog command palette and drawer, empty state, and calm skeletons.</p>
        </div>

        <Card style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} data-reveal>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
            <SegmentedControl
              ariaLabel="Bento density"
              element={scope}
              value={density}
              onChange={setDensity}
              options={[
                { value: 'compact', label: 'Compact' },
                { value: 'standard', label: 'Standard' },
                { value: 'spacious', label: 'Spacious' },
              ]}
            />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              <Button type="button" variant="outline" size="sm" element={scope} onClick={() => setPaletteOpen(true)}>
                <Command size={15} strokeWidth={1.5} aria-hidden="true" />
                <span>Command Palette (Cmd/Ctrl+K)</span>
              </Button>
              <Button type="button" variant="outline" size="sm" element={scope} onClick={() => setDrawerOpen(true)}>
                <PanelRightOpen size={15} strokeWidth={1.5} aria-hidden="true" />
                <span>Open Drawer</span>
              </Button>
              <Button type="button" variant="ghost" size="sm" element={scope} onClick={() => setShowSkeleton((prev) => !prev)}>
                {showSkeleton ? 'Show Empty State' : 'Preview Skeleton'}
              </Button>
            </div>
          </div>

          <Tabs
            element={scope}
            variant="pill-slide"
            ariaLabel="Component preview tabs"
            items={[
              {
                id: 'overview',
                label: 'Overview',
                content: (
                  <p style={{ margin: 0 }}>
                    Locked pill-slide tabs run on compositor-only transforms with roving tabindex keyboard nav and a forced-colors-safe active border cue.
                  </p>
                ),
              },
              {
                id: 'lighting',
                label: 'Lighting Stack',
                content: (
                  <p style={{ margin: 0 }}>
                    Radial Aura paired with Subsurface Scattering provides quiet obsidian depth across all four elements without sacrificing text contrast.
                  </p>
                ),
              },
              {
                id: 'keyboard',
                label: 'Keyboard',
                content: (
                  <p style={{ margin: 0 }}>
                    Use ArrowLeft, ArrowRight, Home, and End to move through enabled tabs. Press Cmd/Ctrl+K anywhere on this page to toggle the command palette.
                  </p>
                ),
              },
              {
                id: 'locked',
                label: 'Archived',
                disabled: true,
                content: <p style={{ margin: 0 }}>Unavailable.</p>,
              },
            ]}
          />

          {showSkeleton ? (
            <div className="grid2">
              <Skeleton variant="card" announce label="Loading sample card" />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', justifyContent: 'center' }}>
                <Skeleton variant="heading" />
                <Skeleton variant="text" lines={3} />
              </div>
            </div>
          ) : (
            <EmptyState
              element={scope}
              compact
              icon={<FolderOpen size={20} strokeWidth={1.5} aria-hidden="true" />}
              title="No matching entries"
              description="Adjust your active filter or trigger the command palette to jump to a workspace action."
              action={<Button type="button" size="sm" element={scope} onClick={() => setPaletteOpen(true)}>Open Palette</Button>}
              secondaryAction={<Button type="button" size="sm" variant="ghost" element={scope} onClick={() => setShowSkeleton(true)}>Load Skeleton</Button>}
            />
          )}
        </Card>
      </section>

      <section aria-labelledby="locked-blocks-heading" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div className="sec-head" data-reveal>
          <p className="kicker-pill">Locked Block Layouts</p>
          <h2 id="locked-blocks-heading">Drop-In v3 Recipes</h2>
          <p>Standalone embedded blocks using floating-pill navigation, centered-aura hero, icon-rail shell, and asymmetric 2+1 bento grid.</p>
        </div>

        <Navbar
          embedded
          variant="floating-pill"
          brand={<span style={{ letterSpacing: 'var(--tracking-brand)', fontWeight: 800 }}>ELEMENTAL</span>}
          actions={<Button type="button" size="sm" element={scope} onClick={() => setPaletteOpen(true)}>Quick Jump</Button>}
        >
          <NavLink href="#locked-blocks-heading" active>Blocks</NavLink>
          <NavLink href="#app-primitives-heading">Primitives</NavLink>
        </Navbar>

        <Hero
          embedded
          element={scope}
          layout="centered-aura"
          lighting="radial-aura"
          eyebrow={`Locked · ${scopeLabel}`}
          title="Built for First-Pass Clarity"
          subtitle="Editorial 2.25rem display scale, compressed -0.045em tracking, framed pill kicker, and bottom-up radial aura lighting."
          actions={<Button type="button" element={scope} onClick={() => setDrawerOpen(true)}>Inspect Recipe</Button>}
        />

        <DashboardShell
          embedded
          layout="rail-canvas"
          element={scope}
          aura
          brand={<span style={{ fontWeight: 800 }}>E</span>}
          activeId={shellSection}
          onNavigate={setShellSection}
          navItems={[
            { id: 'overview', label: 'Overview', icon: <LayoutDashboard size={18} strokeWidth={1.5} aria-hidden="true" /> },
            { id: 'activity', label: 'Activity', icon: <Activity size={18} strokeWidth={1.5} aria-hidden="true" /> },
            { id: 'layers', label: 'Layers', icon: <Layers size={18} strokeWidth={1.5} aria-hidden="true" /> },
            { id: 'settings', label: 'Settings', icon: <Settings size={18} strokeWidth={1.5} aria-hidden="true" /> },
          ]}
          header={<span style={{ fontWeight: 700, textTransform: 'capitalize' }}>{shellSection} · Icon Rail</span>}
          actions={<Button type="button" size="sm" variant="outline" element={scope} onClick={() => setDrawerOpen(true)}>Inspector</Button>}
        >
          <BentoGrid layout="asymmetric-2-1" density={density} element={scope}>
            <BentoTile
              span="wide"
              featured
              kicker="Featured"
              title="Active Design Coverage"
              metric="100%"
              delta="Single-source tokens synced across dark and light modes"
            />
            <BentoTile
              kicker="Density"
              title="Layout Rhythm"
              metric={density === 'compact' ? '12px' : density === 'spacious' ? '24px' : '16px'}
              delta={`Current mode: ${density}`}
            />
            <BentoTile
              span="full"
              kicker="Scope"
              title="Drop-In Ready"
              delta="Collapses cleanly to a single column below 768px with zero horizontal overflow."
            />
          </BentoGrid>
        </DashboardShell>
      </section>

      <section aria-labelledby="pricing-heading" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div className="sec-head" data-reveal>
          <p className="mono-kicker">Pricing &amp; Proof</p>
          <h2 id="pricing-heading">Three-Tier Layout &amp; Quote</h2>
          <p>One featured center plan uses the locked Radial Aura + Subsurface depth while flanking tiers stay calm.</p>
        </div>

        <div className="grid3" style={{ alignItems: 'stretch' }} data-stagger>
          <PricingCard
            element={scope}
            name="Core"
            price="$0"
            period="/open"
            description="CSS tokens and Tailwind v4 preset for solo builds."
            features={['Single-source RGB tokens', 'Dark and Light ladders', 'MIT licensed']}
            action={<Button type="button" variant="outline" element={scope} fullWidth onClick={onInstall} style={{ marginTop: 'auto' }}>Use Tokens</Button>}
          />
          <PricingCard
            element={scope}
            featured
            ribbon={<Badge element={scope}>Featured</Badge>}
            name="System"
            price="$49"
            period="/team"
            description="Full 32-component library with motion runtime and guards."
            features={['All 32 React primitives and blocks', 'Five-state motion runtime', 'Token and a11y checks']}
            action={<Button type="button" element={scope} fullWidth onClick={onModal} style={{ marginTop: 'auto' }}>Get System</Button>}
          />
          <PricingCard
            element={scope}
            name="Enterprise"
            price="$199"
            period="/org"
            description="Custom scope tuning and multi-brand architecture review."
            features={['Multi-app token sync', 'CI guard configuration', 'Accessibility review']}
            action={<Button type="button" variant="outline" element={scope} fullWidth onClick={() => onNotify?.('Enterprise Spec', 'Architecture review inquiry recorded in preview.')} style={{ marginTop: 'auto' }}>Request Spec</Button>}
          />
        </div>

        <TestimonialCard
          quote="Keeping ninety percent of every view neutral lets one element carry the mood without tiring the eye."
          author="System Design Note"
          role="Elemental v3 Specification"
          data-reveal
        />
      </section>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onToggle={() => setPaletteOpen((prev) => !prev)}
        element={scope}
        items={paletteItems}
        title="Elemental Command Palette"
        onSelect={(item) => onNotify?.('Command Executed', item.label)}
      />

      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        element={scope}
        title="Surface Inspector"
        description={`Live summary for the ${scopeLabel} scope.`}
        side="right"
        size="md"
        footer={(
          <>
            <Button type="button" variant="ghost" size="sm" element={scope} onClick={() => setDrawerOpen(false)}>Close</Button>
            <Button type="button" size="sm" element={scope} onClick={() => { setDrawerOpen(false); onToast?.(); }}>Apply</Button>
          </>
        )}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <p style={{ margin: 0 }}>
            This slide-over sheet renders via the native top-layer dialog element with overscroll containment, Escape dismissal, and backdrop light dismiss.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            <Badge element={scope} dot>{scopeLabel}</Badge>
            <Badge element="earth" dot>WCAG AA</Badge>
            <Badge element="water" dot>Native Dialog</Badge>
          </div>
          <Skeleton variant="text" lines={2} />
        </div>
      </Drawer>
    </main>
  );
}
