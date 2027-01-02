import React from 'react';
import {
  Activity,
  Command,
  FolderOpen,
  LayoutDashboard,
  PanelRightOpen,
  SlidersHorizontal,
} from 'lucide-react';
import { Badge } from '@ds/core/Badge.jsx';
import { Button } from '@ds/core/Button.jsx';
import { Card } from '@ds/core/Card.jsx';
import { SegmentedControl } from '@ds/forms/SegmentedControl.jsx';

const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
const SCOPES = [
  { id: 'fire', label: 'Fire' },
  { id: 'water', label: 'Water' },
  { id: 'earth', label: 'Earth' },
  { id: 'air', label: 'Air' },
];

const RAMPS = {
  fire:  ['#fff2f2', '#ffd6d6', '#ffa3a3', '#f76d6d', '#dd3333', '#aa0000', '#8f0000', '#6e0000', '#4d0000', '#2e0000'],
  water: ['#f0f9ff', '#cce8ff', '#8ecfff', '#4db8ff', '#1aa3ff', '#0088e0', '#006db3', '#005289', '#003a63', '#00243d'],
  earth: ['#f0fff4', '#c6f6d5', '#88e8a0', '#4cd964', '#2ecc40', '#27ae34', '#1f8c2a', '#186b20', '#114e18', '#0a3010'],
  air:   ['#fffef5', '#fff8cc', '#ffed8a', '#ffe048', '#ffd700', '#e6bf00', '#b89700', '#8a7100', '#5c4b00', '#3a3000'],
};

const LIGHT_STEPS = {
  fire:  [50, 100, 200, 300],
  water: [50, 100, 200, 300, 400],
  earth: [50, 100, 200, 300, 400],
  air:   [50, 100, 200, 300, 400, 500],
};

const SURFACE_TIERS = [
  { name: 'Void', token: '--color-surface-void', dark: '#030304', light: '#f6f5f2', role: 'Page canvas backdrop' },
  { name: 'Base', token: '--color-surface-base', dark: '#0f1014', light: '#ffffff', role: 'Resting cards, header, sidebar' },
  { name: 'Raised', token: '--color-surface-raised', dark: '#181a20', light: '#efede9', role: 'Recessed inputs, wells, table headers' },
  { name: 'Elevated', token: '--color-surface-elevated', dark: '#21242c', light: '#f8f7f4', role: 'Modals, sheets, toggle tracks' },
  { name: 'Overlay', token: '--color-surface-overlay', dark: '#2a2e38', light: '#ffffff', role: 'Popovers, tooltips, mobile menu' },
];

const TYPE_SCALE = [
  { label: 'Display XL / Inter 800 / 80px max', text: 'Clarity From Restraint', style: { fontFamily: 'var(--font-hero)', fontWeight: 800, fontSize: 'var(--text-hero)', lineHeight: 'var(--leading-tight)', letterSpacing: 'var(--tracking-display)' } },
  { label: 'Display LG / Inter 800 / 48px', text: 'Four Scoped Elements', style: { fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-display)', lineHeight: 'var(--leading-tight)', letterSpacing: 'var(--tracking-display)' } },
  { label: 'Heading MD / Inter 700 / 32px', text: 'Token-Driven Hierarchy', style: { fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-3xl)', lineHeight: 'var(--leading-snug)', letterSpacing: 'var(--tracking-display)' } },
  { label: 'Heading SM / Inter 700 / 24px', text: 'Consistent Across Both Themes', style: { fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-2xl)', lineHeight: 'var(--leading-snug)', letterSpacing: 'var(--tracking-display)' } },
  { label: 'Body / Inter 400 / 16px', text: 'Sharp contrast and balanced measure keep interface copy readable without decorative glow or noise.', style: { fontFamily: 'var(--font-body)', fontWeight: 400, fontSize: 'var(--text-base)', lineHeight: 'var(--leading-relaxed)', color: 'var(--color-text-secondary)', maxWidth: 'var(--max-width-prose)' } },
  { label: 'Label / Inter 600 / 12px Uppercase', text: 'SYSTEM STATUS · ACTIVE SCOPE', style: { fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 'var(--text-xs)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase', color: 'var(--color-text-muted)' } },
  { label: 'Code / JetBrains Mono 400 / 13px', text: '--duration-energy-idle: 6000ms;', style: { fontFamily: 'var(--font-mono)', fontWeight: 400, fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-normal)', color: 'var(--color-text-primary)' } },
];

const ENERGY_STATES = [
  { id: 'idle', label: 'Idle', desc: '6000ms calm resting breath. No float or drift.' },
  { id: 'focus', label: 'Focus', desc: '4200ms cycle with border catch and tighter halo.' },
  { id: 'active', label: 'Active', desc: '2800ms diagonal light sweep across anchored frame.' },
  { id: 'complete', label: 'Complete', desc: '1100ms emerald confirmation settling back to idle.' },
  { id: 'error', label: 'Error', desc: 'Static 2px left edge bar on neutral surface, zero glow.' },
];

const MOTION_TOKENS = [
  { token: '--duration-instant', value: '120ms', use: 'Tiny color, opacity shifts, and press scale' },
  { token: '--duration-fast', value: '240ms', use: 'Hover lift, focus, tooltips, popovers, dropdowns' },
  { token: '--duration-base', value: '320ms', use: 'Toggles and compact overlay transitions' },
  { token: '--duration-moderate', value: '500ms', use: 'Modals, toasts, cards' },
  { token: '--duration-slow', value: '560ms', use: 'Marketing scroll reveals (24px rise)' },
  { token: '--choreo-step', value: '75ms', use: 'Cascade beat (capped at 5 stagger steps)' },
  { token: '--duration-energy-idle', value: '6000ms', use: 'Resting ambient breath (max 1 featured surface)' },
  { token: '--ease-enter', value: 'cubic-bezier(0.16, 1, 0.3, 1)', use: 'Arriving UI and in-place exits (0.7x)' },
  { token: '--ease-exit', value: 'cubic-bezier(0.7, 0, 0.84, 0)', use: 'Off-screen departures (toast, page) at 0.7x' },
  { token: '--ease-standard', value: 'cubic-bezier(0.65, 0, 0.35, 1)', use: 'Continuous sweeps and on-screen moves' },
  { token: '--ease-spring', value: 'linear(...)', use: 'Small tactile controls only (toggle, check, delta)' },
];

const ICON_SPECIMENS = [
  { name: 'LayoutDashboard', role: 'App rail', Icon: LayoutDashboard },
  { name: 'Command', role: 'Quick jump', Icon: Command },
  { name: 'SlidersHorizontal', role: 'Controls', Icon: SlidersHorizontal },
  { name: 'PanelRightOpen', role: 'Drawer', Icon: PanelRightOpen },
  { name: 'Activity', role: 'Telemetry', Icon: Activity },
  { name: 'FolderOpen', role: 'Empty state', Icon: FolderOpen },
];

export default function FoundationsScreen({ scope, onScopeChange, light }) {
  const [copiedHex, setCopiedHex] = React.useState('');
  const [energyState, setEnergyState] = React.useState('idle');
  const [choreoKey, setChoreoKey] = React.useState(0);
  const [choreoOpen, setChoreoOpen] = React.useState(true);
  const [lightingStack, setLightingStack] = React.useState('radial-aura');
  const [backlit, setBacklit] = React.useState(false);
  const [bloom, setBloom] = React.useState(false);

  const ramp = RAMPS[scope];
  const scopeLabel = SCOPES.find((s) => s.id === scope)?.label || 'Fire';
  const currentState = ENERGY_STATES.find((s) => s.id === energyState) || ENERGY_STATES[0];
  const lightingCls = [
    'lighting-preview-card',
    `element-${scope}`,
    lightingStack === 'plasma-mesh' ? 'surface-plasma-mesh' : 'surface-radial-aura',
    'surface-subsurface',
    backlit && 'surface-backlit',
    bloom && 'surface-bloom',
  ].filter(Boolean).join(' ');

  const copyHex = (hex) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex((prev) => (prev === hex ? '' : prev)), 1400);
  };

  const replayChoreo = () => {
    setChoreoOpen(false);
    setChoreoKey((k) => k + 1);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setChoreoOpen(true));
    });
  };

  return (
    <main id="main-content" tabIndex={-1} className="shell-main">
      <header className="page-header">
        <p className="mono-kicker">Token Architecture</p>
        <h1>Foundations</h1>
        <p>Scoped color ramps, 5-tier elevation surfaces, sharp 2-font typography, and unified motion physics.</p>
      </header>

      <section aria-labelledby="color-heading" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div className="sec-head" data-reveal>
          <p className="mono-kicker">Single-Hue Discipline</p>
          <h2 id="color-heading">Scoped Color Architecture</h2>
          <p>Inspect one active element ramp at a time. Select any swatch to copy its hex value.</p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }} role="group" aria-label="Ramp element">
            {SCOPES.map((item) => (
              <Button
                key={item.id}
                type="button"
                size="sm"
                element={item.id}
                variant={scope === item.id ? 'solid' : 'outline'}
                aria-pressed={scope === item.id}
                onClick={() => onScopeChange(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </div>
          <span className="meta-label" aria-live="polite">
            {copiedHex ? `Copied ${copiedHex}` : `${scopeLabel} ramp · 50–900`}
          </span>
        </div>

        <div className="ramp10" data-reveal>
          {STEPS.map((step, idx) => {
            const hex = ramp[idx];
            const isLight = LIGHT_STEPS[scope].includes(step);
            const isCopied = copiedHex === hex;
            return (
              <div key={step}>
                <button
                  type="button"
                  className="swatch-btn"
                  aria-label={`Copy ${scopeLabel} ${step} (${hex})`}
                  onClick={() => copyHex(hex)}
                  style={{
                    backgroundColor: hex,
                    color: isLight ? '#141416' : '#ffffff',
                    borderColor: isLight ? 'var(--color-border-default)' : 'transparent',
                  }}
                >
                  <span>{isCopied ? 'Copied' : step}</span>
                </button>
                <div className="swatch-hex">{hex}</div>
              </div>
            );
          })}
        </div>

        <Card style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }} data-reveal>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <span className="meta-label">90 / 8 / 2 Ratio Budget</span>
            <Badge element={scope} dot>{scopeLabel} Dominant</Badge>
          </div>
          <div className="ratio-bar" role="img" aria-label="Color budget: 90 percent neutral surfaces, 8 percent active element, 2 percent semantic outlines">
            <div className="ratio-90" />
            <div className="ratio-8" />
            <div className="ratio-2" />
          </div>
          <div className="ratio-legend">
            <span>90% Neutral surfaces &amp; ink</span>
            <span>8% Active {scopeLabel} accent</span>
            <span>2% Cross-element outlines</span>
          </div>
        </Card>
      </section>

      <section aria-labelledby="surfaces-heading" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div className="sec-head" data-reveal>
          <p className="mono-kicker">Elevation &amp; Glass</p>
          <h2 id="surfaces-heading">Surface Ladder</h2>
          <p>Live 5-tier luminance steps adapting automatically to {light ? 'Warm Alabaster Light' : 'Dark Obsidian'} mode.</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }} data-stagger>
          {SURFACE_TIERS.map((tier) => (
            <div
              key={tier.name}
              className="surface-tier"
              style={{ background: `var(${tier.token})` }}
            >
              <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', color: 'var(--color-text-primary)' }}>{tier.name}</strong>
              <span style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>{tier.role}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                {tier.token} · {light ? tier.light : tier.dark}
              </span>
            </div>
          ))}
        </div>

        <div className="glass-stage" data-reveal>
          <div className="glass-stage-orb" aria-hidden="true" />
          <div className="grid3">
            <div className="glass-sample glass-thin">
              <span className="meta-label">glass-thin</span>
              <strong style={{ fontSize: '0.95rem' }}>8px blur · 140% sat</strong>
              <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>Chips and compact tooltips.</span>
            </div>
            <div className="glass-sample glass">
              <span className="meta-label">glass</span>
              <strong style={{ fontSize: '0.95rem' }}>16px blur · 160% sat</strong>
              <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>Cards and sticky bars.</span>
            </div>
            <div className="glass-sample glass-thick">
              <span className="meta-label">glass-thick</span>
              <strong style={{ fontSize: '0.95rem' }}>28px blur · 180% sat</strong>
              <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>Modals, drawers, overlays.</span>
            </div>
          </div>
        </div>

        <div className="pattern-stage" data-reveal>
          <div className="pattern-toolbar">
            <div>
              <p className="meta-label">Pass 1 Lighting Stack · Single Focal Surface</p>
              <p style={{ margin: '0.25rem 0 0', fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
                Toggle between locked primary Radial Aura + Subsurface and alternate Plasma Mesh + Subsurface.
              </p>
            </div>
            <div className="pattern-controls">
              <SegmentedControl
                ariaLabel="Pass 1 lighting stack"
                element={scope}
                size="sm"
                value={lightingStack}
                onChange={setLightingStack}
                options={[
                  { value: 'radial-aura', label: 'Radial Aura (Locked)' },
                  { value: 'plasma-mesh', label: 'Plasma Mesh (Alt)' },
                ]}
              />
              <Button
                type="button"
                size="sm"
                element={scope}
                variant={backlit ? 'solid' : 'outline'}
                aria-pressed={backlit}
                onClick={() => setBacklit((prev) => !prev)}
              >
                Backlighting
              </Button>
              <Button
                type="button"
                size="sm"
                element={scope}
                variant={bloom ? 'solid' : 'outline'}
                aria-pressed={bloom}
                onClick={() => setBloom((prev) => !prev)}
              >
                Bloom
              </Button>
            </div>
          </div>

          <div className="lighting-preview-well">
            <div className={lightingCls}>
              <span className="kicker-pill">
                {lightingStack === 'plasma-mesh' ? 'Alternate Stack' : 'Locked Default'}
              </span>
              <h3 className="display-editorial" style={{ margin: 0, color: 'var(--color-text-primary)' }}>
                {scopeLabel} Atmospheric Depth
              </h3>
              <p style={{ margin: 0, maxWidth: 'var(--max-width-prose)', fontSize: '0.9375rem', color: 'var(--color-text-secondary)' }}>
                Classes active: {lightingStack === 'plasma-mesh' ? '.surface-plasma-mesh' : '.surface-radial-aura'} + .surface-subsurface
                {backlit ? ' + .surface-backlit' : ''}{bloom ? ' + .surface-bloom' : ''}.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="type-heading" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div className="sec-head" data-reveal>
          <p className="mono-kicker">Typography</p>
          <h2 id="type-heading">Two-Font Architectural Scale</h2>
          <p>Inter for display authority, UI headings, and prose with sharp edges and zero blur. JetBrains Mono for tokens and code.</p>
        </div>

        <Card style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }} data-reveal>
          {TYPE_SCALE.map((row) => (
            <div key={row.label} className="type-row">
              <span className="meta-label">{row.label}</span>
              <div style={row.style}>{row.text}</div>
            </div>
          ))}
        </Card>

        <div className="grid2" data-reveal>
          <Card style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <span className="meta-label">Pass 2 Locked Type Specimens</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem' }}>
              <span className="kicker-pill">Framed Pill Kicker</span>
              <span className="meta-label">.kicker-pill</span>
            </div>
            <div>
              <div className="display-editorial">Editorial 2.25rem</div>
              <span className="meta-label">.display-editorial · tracking -0.045em</span>
            </div>
            <div>
              <div className="kpi-sans">99.94%</div>
              <span className="meta-label">.kpi-sans · tabular-nums</span>
            </div>
          </Card>

          <Card style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <span className="meta-label">Pass 2 Locked Geometry Defaults</span>
            <div className="spec-kv-list">
              <div className="spec-kv-row">
                <span>Corners</span>
                <strong>soft (8/12px aesthetic)</strong>
              </div>
              <div className="spec-kv-row">
                <span>Borders</span>
                <strong>framed (Defined Frame)</strong>
              </div>
              <div className="spec-kv-row">
                <span>Elevation Depth</span>
                <strong>layered (Layered Obsidian)</strong>
              </div>
              <div className="spec-kv-row">
                <span>Density</span>
                <strong>standard (16px Bento rhythm)</strong>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section aria-labelledby="icons-heading" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div className="sec-head" data-reveal>
          <p className="kicker-pill">Iconography</p>
          <h2 id="icons-heading">Monochrome 1.5px Lucide Rules</h2>
          <p>Use lucide-react exclusively for functional chrome (rails, palette rows, button morphs, compact toggles). Zero emojis, zero colored icon boxes on cards, explicit strokeWidth=&#123;1.5&#125;.</p>
        </div>

        <Card data-reveal>
          <div className="icon-specimen-grid">
            {ICON_SPECIMENS.map((item) => {
              const Icon = item.Icon;
              return (
                <div key={item.name} className="icon-specimen">
                  <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                  <strong style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-text-primary)' }}>{item.name}</strong>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{item.role}</span>
                </div>
              );
            })}
          </div>
        </Card>
      </section>

      <section aria-labelledby="motion-heading" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div className="sec-head" data-reveal>
          <p className="mono-kicker">Motion Lab</p>
          <h2 id="motion-heading">Five-State Physics &amp; Choreography</h2>
          <p>All four element scopes share one calm timing scale and degrade gracefully under reduced motion.</p>
        </div>

        <Card element={scope} data-energy-state={energyState} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }} data-reveal>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }} role="group" aria-label="Motion lab state">
            {ENERGY_STATES.map((s) => {
              const isActive = energyState === s.id;
              const isError = s.id === 'error';
              return (
                <Button
                  key={s.id}
                  type="button"
                  size="sm"
                  element={isError ? 'danger' : (s.id === 'complete' ? 'earth' : scope)}
                  variant={isActive ? (isError ? 'outline' : 'solid') : 'outline'}
                  className={isActive && isError ? 'state-btn-error' : undefined}
                  sheen={!isError}
                  aria-pressed={isActive}
                  onClick={() => setEnergyState(s.id)}
                >
                  {s.label}
                </Button>
              );
            })}
          </div>
          <p style={{ margin: 0, color: 'var(--color-text-secondary)' }}>
            <strong style={{ color: 'var(--color-text-primary)' }}>{currentState.label}:</strong> {currentState.desc}
          </p>
        </Card>

        <Card style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} data-reveal>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
            <span className="meta-label">Scroll Choreography Sequence</span>
            <Button type="button" size="sm" variant="outline" element={scope} onClick={replayChoreo}>
              Replay Sequence
            </Button>
          </div>
          <div
            key={choreoKey}
            data-choreo=""
            className={choreoOpen ? 'is-revealed' : undefined}
            style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', padding: '1.25rem', borderRadius: 'var(--radius-md)', background: 'var(--color-surface-raised)', border: '1px solid var(--color-border-subtle)' }}
          >
            <div data-choreo-role="surface" className="meta-label">1. Surface settles (beat 0)</div>
            <h3 data-choreo-role="heading" style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700 }}>
              2. Heading arrives next (beat 1)
            </h3>
            <p data-choreo-role="body" style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
              3. Supporting copy follows at one 75ms stagger beat (beat 2).
            </p>
            <div data-choreo-role="action">
              <Button type="button" size="sm" element={scope} onClick={replayChoreo}>4. Primary action lands last</Button>
            </div>
          </div>
        </Card>

        <Card data-reveal>
          <span className="scroll-hint">Swipe sideways to view full table</span>
          <div className="table-scroll" tabIndex={0}>
            <table className="token-table">
              <thead>
                <tr>
                  <th scope="col">Token</th>
                  <th scope="col">Value</th>
                  <th scope="col">Usage</th>
                </tr>
              </thead>
              <tbody>
                {MOTION_TOKENS.map((row) => (
                  <tr key={row.token}>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', color: 'var(--color-text-primary)' }}>{row.token}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', color: 'var(--color-text-primary)' }}>{row.value}</td>
                    <td style={{ color: 'var(--color-text-secondary)' }}>{row.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
          Motion runtime: scroll reveals, drifting halos, orbiting perimeter rims, and state sweeps run across all four scopes and degrade gracefully under prefers-reduced-motion: reduce (keeping opacity and border cues legible while dropping spatial travel and continuous sweeps).
        </p>
      </section>
    </main>
  );
}
