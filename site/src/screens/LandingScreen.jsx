import React from "react";
import { Hero } from "@ds/marketing/Hero.jsx";
import { Badge } from "@ds/core/Badge.jsx";
import { Button } from "@ds/core/Button.jsx";
import { Card } from "@ds/core/Card.jsx";

const RAMP = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
const DARK_TEXT = { fire: [50, 100, 200, 300], water: [50, 100, 200, 300], earth: [50, 100, 200, 300, 400], air: [50, 100, 200, 300, 400, 500] };

/* The palette specimen documents the TRUE ramps, so it reads literal hexes
   rather than the tokens — the Brand tweak repoints --color-fire-* and would
   otherwise make this section state the wrong values. Keep in sync with
   tokens/colors.css. */
const RAMPS = {
  fire:  ['#fff2f2','#ffd6d6','#ffa3a3','#f76d6d','#dd3333','#aa0000','#8f0000','#6e0000','#4d0000','#2e0000'],
  water: ['#f0f9ff','#cce8ff','#8ecfff','#4db8ff','#1aa3ff','#0088e0','#006db3','#005289','#003a63','#00243d'],
  earth: ['#f0fff4','#c6f6d5','#88e8a0','#4cd964','#2ecc40','#27ae34','#1f8c2a','#186b20','#114e18','#0a3010'],
  air:   ['#fffef5','#fff8cc','#ffed8a','#ffe048','#ffd700','#e6bf00','#b89700','#8a7100','#5c4b00','#3a3000'],
};

function Ramp({ family }) {
  return (
    <div className="ramp10">
      {RAMP.map((step, i) => (
        <div key={step}>
          <div className="swatch" style={{
            background: RAMPS[family][i],
            color: DARK_TEXT[family].includes(step) ? '#000' : '#fff',
            border: step === 50 ? '1px solid var(--color-border-subtle)' : undefined,
          }}>{step >= 200 ? step : ''}</div>
          <div className="ckey">{step}{step === 500 && family === 'fire' ? ' (CTA)' : ''}</div>
        </div>
      ))}
    </div>
  );
}

function PaletteBlock({ family, title }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }} data-reveal>
      <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.25rem', letterSpacing: 'var(--tracking-display)' }}>{title}</h3>
      <Ramp family={family} />
    </div>
  );
}

export default function LandingScreen({ onToast, onModal }) {
  const [element, setElement] = React.useState('fire');
  const [energyState, setEnergyState] = React.useState('idle');
  const elements = ['fire', 'water', 'earth', 'air'];
  const labels = { fire: 'Fire', water: 'Water', earth: 'Earth', air: 'Air' };
  const energyStates = [
    { key: 'idle', label: 'Idle', desc: 'Calm bottom-up breath at 6000ms. Resting cards stay still.' },
    { key: 'focus', label: 'Focus', desc: 'Tightens to 4200ms with a crisp element border catch.' },
    { key: 'active', label: 'Active', desc: 'Soft internal diagonal sweep (2800ms) while container stays anchored.' },
    { key: 'complete', label: 'Complete', desc: 'Calm 1100ms settle with an emerald confirmation edge.' },
    { key: 'error', label: 'Error', desc: 'Grounded danger edge cue with zero shake.' },
  ];
  const currentEnergy = energyStates.find((s) => s.key === energyState) || energyStates[0];

  return (
    <main>
      <Hero
        element={element}
        parallaxHalo
        className="animate-fade-in-up"
        style={{ borderBottom: '1px solid var(--color-border-subtle)' }}
        eyebrow={<>
          <Badge element="fire">Fire Primary</Badge>
          <Badge element="water" dot>Water</Badge>
          <Badge element="earth" dot>Earth</Badge>
          <Badge element="air" dot>Air</Badge>
          <Badge element="aether" dot>Aether</Badge>
        </>}
        title={<>Luminous Obsidian<br />Energy System</>}
        subtitle="Deep specular dark surfaces, generous negative space, and single-element bottom-up light for SaaS, landing pages, and web applications."
        actions={<>
          <Button element={element} size="lg" className="motion-gradient-drift-slow" onClick={onToast}>Trigger Toast</Button>
          <Button variant="outline" size="lg" onClick={onModal}>Open Modal</Button>
        </>}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', padding: '0.5rem', background: 'var(--color-surface-raised)', border: '1px solid var(--color-border-subtle)', borderRadius: 'var(--radius-xl)' }}>
          <span className="stat-label" style={{ padding: '0 0.5rem', fontSize: '0.75rem' }}>Theme preview</span>
          {elements.map((e) => (
            <Button key={e} size="sm" element={e} variant={element === e ? 'solid' : 'ghost'} onClick={() => setElement(e)}>
              {labels[e]}
            </Button>
          ))}
        </div>
      </Hero>

      <div className="shell-main">
        <section style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }} data-halo-bloom>
          <div className="sec-head" data-reveal>
            <Badge element="fire" style={{ width: 'fit-content' }}>01. Color Palette</Badge>
            <h2>The Four Elements Palette</h2>
            <p>Deep dark surface system paired with vibrant elemental accents.</p>
          </div>
          <PaletteBlock family="fire" title="Fire (Primary Palette)" />
          <PaletteBlock family="water" title="Water (Secondary Palette)" />
          <div className="grid2" data-reveal>
            <PaletteBlock family="earth" title="Earth" />
            <PaletteBlock family="air" title="Air" />
          </div>
        </section>

        <section style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} data-halo-bloom="air">
          <div className="sec-head" data-reveal>
            <Badge element="air" style={{ width: 'fit-content' }}>02. Typography</Badge>
            <h2>Type Hierarchy</h2>
            <p>Core 2-font architectural stack: Inter for display authority, headings, and body copy, paired with JetBrains Mono for uppercase labels and code. Cinzel is retired in v2.0.0; optional Elemental Brush loads via elemental-design/brush.css.</p>
          </div>
          <Card style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} data-stagger>
            <div style={{ borderBottom: '1px solid var(--color-border-subtle)', paddingBottom: '1rem' }}>
              <p className="ckey" style={{ textAlign: 'left', margin: '4px 0' }}>Display XL / Inter 800 / 80px</p>
              <h1 style={{ margin: 0, fontFamily: 'var(--font-hero)', fontWeight: 800, fontSize: 'var(--text-hero)', lineHeight: 'var(--leading-tight)', letterSpacing: 'var(--tracking-display)', color: 'var(--fire-text)' }}>Clarity From The Void</h1>
            </div>
            <div style={{ borderBottom: '1px solid var(--color-border-subtle)', paddingBottom: '1rem' }}>
              <p className="ckey" style={{ textAlign: 'left', margin: '4px 0' }}>Heading LG / Inter 800 / 32px</p>
              <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '2rem', letterSpacing: 'var(--tracking-display)' }}>Single-Element Scope Discipline</h2>
            </div>
            <div style={{ borderBottom: '1px solid var(--color-border-subtle)', paddingBottom: '1rem' }}>
              <p className="ckey" style={{ textAlign: 'left', margin: '4px 0' }}>Body LG / Inter / 18px</p>
              <p style={{ margin: 0, fontSize: '1.125rem', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>Energy is never created or destroyed. It shifts form across quiet obsidian planes built for focus and generous negative space.</p>
            </div>
            <div>
              <p className="ckey" style={{ textAlign: 'left', margin: '4px 0' }}>Code / JetBrains Mono / 13px</p>
              <code className="code-block" style={{ display: 'block', width: 'fit-content' }}>import 'elemental-design'; // optional: import 'elemental-design/brush.css';</code>
            </div>
          </Card>
        </section>

        <section style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} data-halo-bloom={element === 'fire' ? '' : element}>
          <div className="sec-head" data-reveal>
            <Badge element={element} style={{ width: 'fit-content' }}>03. Five-State Energy</Badge>
            <h2>Unified Motion Language</h2>
            <p>One calm, state-driven energy flow replaces per-element physics and default click particle bursts. Color scopes shift hue; motion communicates state.</p>
          </div>
          <Card element={element} data-energy-state={energyState} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }} data-reveal>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {energyStates.map((s) => (
                <Button key={s.key} size="sm" element={s.key === 'error' ? 'danger' : (s.key === 'complete' ? 'earth' : element)} variant={energyState === s.key ? 'solid' : 'outline'} onClick={() => setEnergyState(s.key)}>
                  {s.label}
                </Button>
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <span className="stat-label" style={{ fontSize: '0.75rem' }}>data-energy-state=&quot;{energyState}&quot;</span>
              <p style={{ margin: 0, color: 'var(--color-text-secondary)' }}>{currentEnergy.desc}</p>
            </div>
          </Card>
        </section>
      </div>
    </main>
  );
}

