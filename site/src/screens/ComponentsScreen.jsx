import React from 'react';
import { Badge } from '@ds/core/Badge.jsx';
import { Button } from '@ds/core/Button.jsx';
import { Card } from '@ds/core/Card.jsx';
import { Input } from '@ds/forms/Input.jsx';
import { Select } from '@ds/forms/Select.jsx';
import { Textarea } from '@ds/forms/Textarea.jsx';
import { Checkbox } from '@ds/forms/Checkbox.jsx';
import { ToggleSwitch } from '@ds/forms/ToggleSwitch.jsx';
import { Tooltip } from '@ds/feedback/Tooltip.jsx';
import { Alert } from '@ds/feedback/Alert.jsx';
import { Menu } from '@ds/navigation/Menu.jsx';
import { Sidebar } from '@ds/navigation/Sidebar.jsx';
import { StatCard } from '@ds/data/StatCard.jsx';
import { DataTable } from '@ds/data/DataTable.jsx';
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

export default function ComponentsScreen({ scope, onToast, onNotify, onModal, onInstall }) {
  const [saving, setSaving] = React.useState(false);
  const [filter, setFilter] = React.useState('all');
  const [alerts, setAlerts] = React.useState({ active: true, neutral: true });
  const [scopeId, setScopeId] = React.useState('core-01');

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
        <p className="mono-kicker">24 React Primitives</p>
        <h1>Components</h1>
        <p>Every control, surface, and data view responds to the active {scopeLabel} scope across both themes.</p>
      </header>

      <section aria-labelledby="actions-heading" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div className="sec-head" data-reveal>
          <p className="mono-kicker">Actions &amp; Controls</p>
          <h2 id="actions-heading">Buttons, Menus &amp; Status Dots</h2>
          <p>Solid buttons carry a diagonal hover sheen. Cross-element badges stay neutral with 6px dots.</p>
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
            <p className="meta-label" style={{ marginBottom: '0.75rem' }}>90/8/2 Micro-Dot Status Badges</p>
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
          <StatCard label="Components" value="24" delta="Typed React primitives" element={scope} countUp={false} />
          <StatCard label="Token Sync" value="499" delta="Shared properties" element="earth" countUp={false} />
          <StatCard label="Contrast Checks" value="93" delta="WCAG 2.1 AA passing" element="water" countUp={false} />
          <StatCard label="Idle Cycle" value="6,000ms" delta="Unified timing scale" countUp={false} />
        </div>

        <div className="data-split" data-reveal>
          <Sidebar
            as="nav"
            aria-label="Filter tokens by element"
            header={<span className="meta-label" style={{ padding: '0 1rem 0.5rem' }}>Filter Scope</span>}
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

      <section aria-labelledby="pricing-heading" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div className="sec-head" data-reveal>
          <p className="mono-kicker">Pricing &amp; Proof</p>
          <h2 id="pricing-heading">Three-Tier Layout &amp; Quote</h2>
          <p>One featured center plan uses the orbiting edge rim while flanking tiers stay calm.</p>
        </div>

        <div className="grid3" style={{ alignItems: 'stretch' }} data-spotlight-group="" data-stagger>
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
            description="Full 24-component library with motion runtime and guards."
            features={['All 24 React primitives', 'Five-state motion runtime', 'Token and a11y checks']}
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
          role="Elemental v2.0.0 Specification"
          data-reveal
        />
      </section>
    </main>
  );
}
