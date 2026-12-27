import React from "react";
import { Badge } from "@ds/core/Badge.jsx";
import { StatCard } from "@ds/data/StatCard.jsx";
import { DataTable } from "@ds/data/DataTable.jsx";
import { Alert } from "@ds/feedback/Alert.jsx";
import { Breadcrumb } from "@ds/navigation/Breadcrumb.jsx";
import { Sidebar } from "@ds/navigation/Sidebar.jsx";
import { SidebarItem } from "@ds/navigation/SidebarItem.jsx";

export default function DataScreen() {
  const [power, setPower] = React.useState(98.4);
  const [notice, setNotice] = React.useState(true);
  React.useEffect(() => {
    const t = setInterval(() => setPower((p) => Math.round(Math.min(99.9, Math.max(94, p + (Math.random() - 0.45) * 3)) * 10) / 10), 4000);
    return () => clearInterval(t);
  }, []);
  return (
    <main className="shell-main">
      <h1 className="sr-only">Data</h1>
      <section style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} data-halo-bloom="water">
        <div className="sec-head" data-reveal>
          <Badge element="water" style={{ width: 'fit-content' }}>06. Data &amp; Dashboards</Badge>
          <h2>Stats &amp; Tables</h2>
          <p>Data components for SaaS dashboards and analytics screens.</p>
        </div>
        <Breadcrumb items={[{ label: 'System', href: '#' }, { label: 'Core', href: '#' }, { label: 'Overview' }]} />
        <div className="grid4" data-stagger>
          <StatCard element="fire" label="Signal Clarity" value={power.toFixed(1) + '%'} delta="↑ +14.2% vs prior week" />
          <StatCard element="water" label="Request Throughput" value="1,420 req/s" delta="Stable baseline" />
          <StatCard element="earth" label="System Integrity" value="100%" delta="Zero token drift" />
          <StatCard element="air" label="Response Speed" value="120 ms" delta="P95 within target" />
        </div>
        <div className="data-split" style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }} data-reveal>
          <Sidebar as="nav" aria-label="Elements" style={{ height: 'auto', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border-subtle)' }}>
            <SidebarItem active>Fire</SidebarItem>
            <SidebarItem>Water</SidebarItem>
            <SidebarItem>Earth</SidebarItem>
            <SidebarItem>Air</SidebarItem>
          </Sidebar>
          <div style={{ flex: 1 }}>
            <DataTable
              caption="Workspace owners"
              columns={['Owner', 'Scope', 'Domain', 'Status']}
              rows={[
                [<span style={{ fontWeight: 600, color: 'var(--fire-text)' }}>Alex Rivera</span>, 'Fire', 'Design Tokens', <Badge element="fire">Active</Badge>],
                [<span style={{ fontWeight: 600, color: 'var(--water-text)' }}>Jordan Patel</span>, 'Water', 'API Sync', <Badge element="water" dot>Synced</Badge>],
                [<span style={{ fontWeight: 600, color: 'var(--earth-text)' }}>Morgan Lee</span>, 'Earth', 'QA Guards', <Badge element="earth" dot>Verified</Badge>],
                [<span style={{ fontWeight: 600, color: 'var(--air-text)' }}>Casey Brooks</span>, 'Air', 'Release Ops', <Badge element="aether" dot>Lead</Badge>],
              ]}
            />
          </div>
        </div>
      </section>

      <section style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} data-halo-bloom>
        <div className="sec-head" data-reveal>
          <Badge element="fire" style={{ width: 'fit-content' }}>07. Feedback &amp; Alerts</Badge>
          <h2>System Notifications</h2>
          <p>Status callouts mapped cleanly across element scopes.</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} data-stagger>
          <Alert element="fire" neutral><b>Action Required:</b> Review pending token updates before tagging the release.</Alert>
          <Alert element="water" neutral><b>Sync Notice:</b> Preview assets updated from the latest repository commit.</Alert>
          <Alert element="earth" neutral><b>Checks Passed:</b> Contrast gates and token parity checks completed cleanly.</Alert>
          {notice
            ? <Alert element="air" neutral onDismiss={() => setNotice(false)}><b>Performance Note:</b> Removing Cinzel reduced core font payload overhead.</Alert>
            : <Alert element="aether" neutral><b>Dismissed.</b> Alerts with <code>onDismiss</code> get a close button.</Alert>}
        </div>
      </section>
    </main>
  );
}

