import React from 'react';
import { Hero } from '@ds/marketing/Hero.jsx';
import { Badge } from '@ds/core/Badge.jsx';
import { Button } from '@ds/core/Button.jsx';
import { Card } from '@ds/core/Card.jsx';
import CodeBlock from '../CodeBlock.jsx';

const SCOPE_LABELS = {
  fire: 'Fire',
  water: 'Water',
  earth: 'Earth',
  air: 'Air',
};

const ENERGY_STATES = [
  {
    id: 'idle',
    label: 'Idle',
    timing: '6000ms',
    note: 'Calm bottom-up breathing aura. Resting surfaces hold still.',
  },
  {
    id: 'focus',
    label: 'Focus',
    timing: '4200ms',
    note: 'Border catches the active hue and outer elevation tightens.',
  },
  {
    id: 'active',
    label: 'Active',
    timing: '2800ms',
    note: 'Diagonal light sweep moves across the plane while anchored.',
  },
  {
    id: 'complete',
    label: 'Complete',
    timing: '1100ms',
    note: 'Settles into a calm emerald border confirmation without bursts.',
  },
  {
    id: 'error',
    label: 'Error',
    timing: 'Static',
    note: 'Grounded 2px left edge bar on a neutral surface. Zero glow or bounce.',
  },
];

const INSTALL_SNIPPET = `npm install github:rodney-hu/elemental-design#v2.0.0
@import "elemental-design";
import { Button, Card, Badge } from "elemental-design/components";`;

function ThemePreviewCard({ mode, title, caption, scope, onNotify }) {
  const isDark = mode === 'dark';
  return (
    <div className={`theme-preview-shell ${isDark ? 'theme-preview-dark' : 'theme-preview-light light'} element-${scope}`}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
        <span className="meta-label" style={{ color: 'var(--color-text-muted)' }}>{title}</span>
        <Badge element={scope} dot>{SCOPE_LABELS[scope]}</Badge>
      </div>
      <div className="theme-preview-inner">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.125rem', fontWeight: 700, letterSpacing: 'var(--tracking-display)', color: 'var(--color-text-primary)' }}>
            Release Pipeline
          </h3>
          <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
            {caption}
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', color: 'var(--color-text-primary)', fontVariantNumeric: 'tabular-nums' }}>
            99.94% uptime
          </span>
          <Button
            size="sm"
            element={scope}
            type="button"
            onClick={() => onNotify?.(
              `${isDark ? 'Dark Obsidian' : 'Warm Alabaster'} Preview`,
              `Sample deploy triggered under ${SCOPE_LABELS[scope]} scope.`,
            )}
          >
            Deploy
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function OverviewScreen({ scope, onNavigate, onInstall, onNotify }) {
  const [energyState, setEnergyState] = React.useState('idle');
  const currentState = ENERGY_STATES.find((s) => s.id === energyState) || ENERGY_STATES[0];
  const scopeLabel = SCOPE_LABELS[scope];

  return (
    <main id="main-content" tabIndex={-1}>
      <div className="overview-hero-wrap">
        <div className="overview-hero-aura" aria-hidden="true" />
        <div className="overview-hero-aura-secondary" aria-hidden="true" />
        <Hero
          element={scope}
          parallaxHalo
          glowTitle={false}
          className="overview-hero"
          eyebrow={<Badge element={scope}>{scopeLabel} Scope · v2.0</Badge>}
          title={<>Restrained Energy<br />for Modern Interfaces</>}
          subtitle="Quiet-luxury surfaces, single-element light discipline, and unified five-state motion across Dark and Light modes."
          actions={<>
            <Button element={scope} size="lg" onClick={() => onNavigate('/components')}>
              Explore Components
            </Button>
            <Button variant="outline" size="lg" element={scope} onClick={onInstall}>
              Quick Install
            </Button>
          </>}
        />
      </div>

      <div className="shell-main">
        <section
          aria-labelledby="energy-stage-heading"
          style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          data-halo-bloom={scope === 'fire' ? '' : scope}
        >
          <div className="sec-head" data-reveal>
            <p className="mono-kicker">Interactive Stage</p>
            <h2 id="energy-stage-heading">Five-State Energy Flow</h2>
            <p>Switch states below to inspect border energy, breathing pace, diagonal sweep, and grounded error separation.</p>
          </div>

          <div
            className="card energy-stage"
            data-energy-state={energyState}
            data-spotlight-group=""
            data-reveal
          >
            <span className="energy-stage-rim" aria-hidden="true" />
            <div className="energy-stage-bar">
              <div className="state-switcher" role="group" aria-label="Energy state">
                {ENERGY_STATES.map((item) => {
                  const isActive = energyState === item.id;
                  const isError = item.id === 'error';
                  const btnElement = isError ? 'danger' : (item.id === 'complete' ? 'earth' : scope);
                  return (
                    <Button
                      key={item.id}
                      type="button"
                      size="sm"
                      element={btnElement}
                      variant={isActive ? (isError ? 'outline' : 'solid') : 'outline'}
                      className={isActive && isError ? 'state-btn-error' : undefined}
                      sheen={!isError}
                      aria-pressed={isActive}
                      onClick={() => setEnergyState(item.id)}
                    >
                      {item.label}
                    </Button>
                  );
                })}
              </div>
              <div className="telemetry-pill" aria-live="polite">
                <span className="telemetry-dot" data-state={energyState} aria-hidden="true" />
                <span>{currentState.label}</span>
                <span style={{ color: 'var(--color-text-muted)' }}>·</span>
                <span>{currentState.timing}</span>
              </div>
            </div>

            <div className="grid2">
              <Card element={scope} spotlight lift style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                  <span className="meta-label">Outer 1.5px Rim</span>
                  <Badge element={scope} dot>{scopeLabel}</Badge>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700, letterSpacing: 'var(--tracking-display)' }}>
                    Primary Surface
                  </h3>
                  <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
                    Move the pointer across both cards to trace the shared rim highlight.
                  </p>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: 'auto' }}>
                  <Button
                    size="sm"
                    element={scope}
                    type="button"
                    onClick={() => {
                      setEnergyState('active');
                      onNotify?.('Active State Engaged', 'Diagonal light sweep and accelerated rim orbit running.');
                    }}
                  >
                    Activate
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    element={scope}
                    type="button"
                    onClick={() => {
                      setEnergyState('focus');
                      onNotify?.('Focus State Engaged', 'Border catch and elevated rim light active.');
                    }}
                  >
                    Inspect
                  </Button>
                </div>
              </Card>

              <Card element={scope} spotlight lift style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                  <span className="meta-label">90/8/2 Signals</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>4 elements</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <Badge element="fire" dot>Fire</Badge>
                  <Badge element="water" dot>Water</Badge>
                  <Badge element="earth" dot>Earth</Badge>
                  <Badge element="air" dot>Air</Badge>
                </div>
                <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginTop: 'auto' }}>
                  Cross-element statuses stay on neutral pills with 6px dots so the active hue dominates.
                </p>
              </Card>
            </div>

            <div className="stage-readout" data-state={energyState}>
              <p>
                <strong style={{ color: 'var(--color-text-primary)' }}>{currentState.label}:</strong> {currentState.note}
              </p>
              <span className="meta-label">6000ms / 4200ms / 2800ms / 1100ms</span>
            </div>
          </div>
        </section>

        <section aria-labelledby="split-preview-heading" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="sec-head" data-reveal>
            <p className="mono-kicker">Dual Theme Parity</p>
            <h2 id="split-preview-heading">Dark Obsidian vs. Warm Alabaster</h2>
            <p>Both modes respond to the active {scopeLabel} scope with distinct surface ladders and calibrated contrast.</p>
          </div>
          <div className="grid2" data-stagger>
            <ThemePreviewCard
              mode="dark"
              title="Dark Obsidian · #030304"
              caption="Deep specular surfaces with quiet rim light and controlled atmospheric halos."
              scope={scope}
              onNotify={onNotify}
            />
            <ThemePreviewCard
              mode="light"
              title="Warm Alabaster · #f6f5f2"
              caption="Editorial daylight hierarchy with crisp white cards, hairline borders, and soft tinted washes."
              scope={scope}
              onNotify={onNotify}
            />
          </div>
        </section>

        <section aria-labelledby="pillars-heading" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="sec-head" data-reveal>
            <p className="mono-kicker">System Architecture</p>
            <h2 id="pillars-heading">Three Core Principles</h2>
            <p>Built to keep product interfaces calm, legible, and consistent as teams scale.</p>
          </div>
          <div className="grid3" data-spotlight-group="" data-stagger>
            <Card element={scope} spotlight lift className="pillar-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <span className="meta-label">01 · Restraint</span>
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700, letterSpacing: 'var(--tracking-display)' }}>
                90/8/2 Color Budget
              </h3>
              <div className="ratio-bar" aria-hidden="true">
                <div className="ratio-90" />
                <div className="ratio-8" />
                <div className="ratio-2" />
              </div>
              <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
                Ninety percent neutral structure, eight percent active element, two percent micro-dot status signals.
              </p>
            </Card>

            <Card element={scope} spotlight lift className="pillar-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <span className="meta-label">02 · Atmosphere</span>
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700, letterSpacing: 'var(--tracking-display)' }}>
                Bottom-Up Breathing Light
              </h3>
              <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
                Soft dual-layer radial halos dissolve into the canvas inside their containers with zero hard horizontal seams.
              </p>
            </Card>

            <Card element={scope} spotlight lift className="pillar-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <span className="meta-label">03 · Motion</span>
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700, letterSpacing: 'var(--tracking-display)' }}>
                Unified Five-State Timing
              </h3>
              <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
                One calm motion physics across all four scopes with continuous living aura drift and zero click bursts.
              </p>
            </Card>
          </div>
        </section>

        <section id="install" aria-labelledby="install-heading" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', scrollMarginTop: '6rem' }} data-reveal>
          <div className="sec-head">
            <p className="mono-kicker">Quick Install</p>
            <h2 id="install-heading">Three Lines to Start</h2>
            <p>Install the tagged package, load the Tailwind v4 stylesheet, and import any of the 24 React primitives.</p>
          </div>
          <CodeBlock>{INSTALL_SNIPPET}</CodeBlock>
        </section>
      </div>
    </main>
  );
}
