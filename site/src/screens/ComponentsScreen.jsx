import React from "react";
import { Badge } from "@ds/core/Badge.jsx";
import { Button } from "@ds/core/Button.jsx";
import { Card } from "@ds/core/Card.jsx";
import { Input } from "@ds/forms/Input.jsx";
import { Select } from "@ds/forms/Select.jsx";
import { Textarea } from "@ds/forms/Textarea.jsx";
import { Checkbox } from "@ds/forms/Checkbox.jsx";
import { ToggleSwitch } from "@ds/forms/ToggleSwitch.jsx";
import { Tooltip } from "@ds/feedback/Tooltip.jsx";
import { Alert } from "@ds/feedback/Alert.jsx";
import { Menu } from "@ds/navigation/Menu.jsx";

export default function ComponentsScreen({ onModal }) {
  const elements = ['fire', 'water', 'earth', 'air', 'avatar'];
  const [saving, setSaving] = React.useState(false);
  const save = () => { setSaving(true); setTimeout(() => setSaving(false), 1500); };
  return (
    <main className="shell-main">
      <h1 className="sr-only">Components</h1>
      <section style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} data-halo-bloom>
        <div className="sec-head" data-reveal>
          <Badge element="water" style={{ width: 'fit-content' }}>03. Buttons &amp; Actions</Badge>
          <h2>Elemental Action Buttons</h2>
          <p>Elemental hover glows, tactile active states, and custom variants.</p>
        </div>
        <Card style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }} data-reveal>
          <div>
            <h3 className="stat-label" style={{ margin: '0 0 0.75rem' }}>Elements</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              {elements.map((e) => (
                <Button key={e} element={e}>{e === 'avatar' ? 'Elemental' : e[0].toUpperCase() + e.slice(1)}</Button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="stat-label" style={{ margin: '0 0 0.75rem' }}>Styles &amp; sizes</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
              <Button size="lg">Large Fire</Button>
              <Button>Medium Fire</Button>
              <Button size="sm">Small Fire</Button>
              <Tooltip text="Secondary action, fire outline on hover"><Button variant="outline">Outline</Button></Tooltip>
              <Button variant="ghost">Ghost Link</Button>
              <Button disabled>Disabled</Button>
            </div>
          </div>
          <div>
            <h3 className="stat-label" style={{ margin: '0 0 0.75rem' }}>Status names</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
              {['success', 'warning', 'info', 'danger'].map((s) => (
                <Badge key={s} element={s} dot>{s}</Badge>
              ))}
              <Button element="danger" variant="outline" size="sm">Delete entry</Button>
              <Menu label="Item actions" items={[
                { label: 'Copy to archive', onSelect: () => {} },
                { label: 'Share workspace link', onSelect: () => {} },
                { label: 'Remove (locked)', disabled: true },
              ]} />
            </div>
          </div>
        </Card>
      </section>

      <section style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} data-halo-bloom="earth">
        <div className="sec-head" data-reveal>
          <Badge element="earth" style={{ width: 'fit-content' }}>04. Cards &amp; Containers</Badge>
          <h2>Layered Surfaces &amp; Flow</h2>
          <p>Deep obsidian planes with dual-layer featured aura and outer-rim interactive light.</p>
        </div>
        <div className="grid3" data-stagger>
          <Card element="fire" featured elevation={2} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Badge element="fire">Featured · Fire</Badge>
            </div>
            <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700 }}>Radiant Core</h3>
            <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>Dual-layer physical light reserved for one focal container per view.</p>
            <Button size="sm" fullWidth>Activate Core</Button>
          </Card>
          <Card element="water" elevation={2} spotlight lift style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Badge element="water" dot>Water Scope</Badge>
            </div>
            <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700 }}>Interactive Plane</h3>
            <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>Pure obsidian interior with outer 1.5px pointer-lit perimeter rim.</p>
            <Button element="water" size="sm" fullWidth>Inspect Scope</Button>
          </Card>
          <Card variant="glass" elevation={2} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Badge element="aether">Aether Glass</Badge>
            </div>
            <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700 }}>Translucent Overlay</h3>
            <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>Backdrop blur at 16px with crisp 1px top specular border.</p>
            <Button element="aether" size="sm" fullWidth onClick={onModal}>Open Modal</Button>
          </Card>
        </div>
        <Alert element="warning" neutral title="90/8/2 Neutral Micro-Alert">
          Cross-element notices stay on neutral obsidian with a 2px left semantic edge so colors never clash.
        </Alert>
      </section>

      <section style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} data-halo-bloom>
        <div className="sec-head" data-reveal>
          <Badge element="fire" style={{ width: 'fit-content' }}>05. Forms &amp; Inputs</Badge>
          <h2>Form Controls</h2>
          <p>Inputs with elemental focus halos, custom toggles, and select menus.</p>
        </div>
        <Card className="grid2" data-reveal>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Input id="display-name" label="Display Name" defaultValue="Alex" placeholder="e.g. Alex, Jordan, Sam" />
            <Select id="primary-element" element="water" label="Primary Element" options={['Fire', 'Water', 'Earth', 'Air']} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Textarea id="workspace-notes" element="earth" label="Workspace Notes" placeholder="Record system rules or layout notes..." />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.5rem' }}>
              <Checkbox id="aether-accent" element="aether" label="Enable Aether Accent" defaultChecked />
              <ToggleSwitch id="ambient-glow" label="Ambient Halo" defaultChecked />
            </div>
          </div>
        </Card>
        <Card data-reveal style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h3 className="stat-label" style={{ margin: 0 }}>Validation &amp; loading</h3>
          <div className="grid2">
            <Input id="member-name" label="Member Name" required defaultValue="Alex" error="That name is already taken." />
            <Select id="scope" label="Default Scope" hint="Default accent scope for this workspace." options={['Fire', 'Water', 'Earth', 'Air']} />
          </div>
          <div>
            <Button loading={saving} onClick={save}>Save Profile</Button>
          </div>
        </Card>
      </section>
    </main>
  );
}

