/* Accessibility gate: serves the built site (run `npm run build` first) and
   runs axe-core (WCAG 2.1 A/AA + best practices) on every page in both
   themes, plus the open modal, a toast, an open menu, the phone-width
   navbar menu, and 375px mobile overflow/error checks (optional PNG
   captures via CAPTURE_DIR). Exits 1 on any violation. */
import { spawn } from 'node:child_process';
import { mkdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { chromium } from 'playwright';

const require = createRequire(import.meta.url);
const AXE = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const PORT = Number(process.env.A11Y_PORT || 4179);
const BASE = `http://localhost:${PORT}`;
const ROUTES = ['/', '/foundations', '/components', '/taste'];
const MOBILE_ROUTES = ['/', '/foundations', '/components', '/taste'];
const CAPTURE_DIR = process.env.CAPTURE_DIR || '';
if (CAPTURE_DIR) mkdirSync(CAPTURE_DIR, { recursive: true });

const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], { stdio: 'ignore' });
const stop = () => server.kill();

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(BASE)).ok) return; } catch { /* not up yet */ }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`vite preview did not start on ${BASE}`);
}

const failures = [];
let scans = 0;
let mobileChecks = 0;

async function settleScrollReveals(page, waitMs = 600) {
  // Scroll through so scroll-revealed content settles before inspection or capture.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 30)); }
    scrollTo(0, 0);
  });
  await page.waitForTimeout(waitMs);
}

async function scan(page, label) {
  await settleScrollReveals(page, 600);
  await page.addScriptTag({ content: AXE });
  const violations = await page.evaluate(async () => (await window.axe.run(document, {
    runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'],
  })).violations.map((v) => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.slice(0, 3).map((n) => n.target.join(' ')) })));
  scans++;
  console.log(`${violations.length ? '✗' : '✓'} ${label}${violations.length ? '  ' + violations.map((v) => v.id).join(', ') : ''}`);
  for (const v of violations) failures.push(`${label}: ${v.id} [${v.impact}] ${v.help}\n      ${v.nodes.join('\n      ')}`);
}

async function checkMobile(page, theme, route, routeErrors, openFn) {
  routeErrors.length = 0;
  await openFn(route);
  await settleScrollReveals(page, 400);
  const { scrollWidth, innerWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  const overflow = scrollWidth > innerWidth;
  const hasErrors = routeErrors.length > 0;
  mobileChecks++;
  if (overflow || hasErrors) {
    console.log(`✗ ${theme} 375px ${route} (${scrollWidth}px/${innerWidth}px, errors=${routeErrors.length})`);
    if (overflow) failures.push(`${theme} 375px ${route}: horizontal overflow (${scrollWidth}px > ${innerWidth}px)`);
    if (hasErrors) failures.push(`${theme} 375px ${route}: console/page error(s): ${routeErrors.join(' | ')}`);
  } else {
    console.log(`✓ ${theme} 375px ${route} (${scrollWidth}px/${innerWidth}px)`);
  }
  if (CAPTURE_DIR) {
    const slug = route === '/' ? 'home' : route.slice(1).replace(/\//g, '-');
    await page.screenshot({ path: join(CAPTURE_DIR, `${theme}-${slug}-375.png`), fullPage: true });
  }
}

try {
  await waitForServer();
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const routeErrors = [];
  page.on('pageerror', (err) => routeErrors.push(err.message));
  page.on('console', (msg) => { if (msg.type() === 'error') routeErrors.push(msg.text()); });
  for (const theme of ['dark', 'light']) {
    const open = async (route) => {
      await page.goto(BASE + route, { waitUntil: 'networkidle' });
      if (theme === 'light') await page.evaluate(() => document.body.classList.add('light'));
    };
    for (const route of ROUTES) { await open(route); await scan(page, `${theme} ${route}`); }
    await open('/components');
    await page.getByRole('button', { name: 'Trigger Toast' }).click();
    await page.getByRole('button', { name: 'Open Modal' }).first().click();
    await page.waitForTimeout(600);
    await scan(page, `${theme} modal + toast`);
    await open('/components');
    await page.getByRole('button', { name: /Item actions/ }).click();
    await page.waitForTimeout(300);
    await scan(page, `${theme} open menu`);
    // Phone width: the Navbar folds into its menu panel.
    await page.setViewportSize({ width: 390, height: 844 });
    await open('/');
    await page.locator('.navbar-toggle').click();
    await page.waitForTimeout(300);
    await scan(page, `${theme} 390px nav menu`);
    await page.setViewportSize({ width: 375, height: 812 });
    for (const route of MOBILE_ROUTES) {
      await checkMobile(page, theme, route, routeErrors, open);
    }
    await page.setViewportSize({ width: 1280, height: 900 });
  }
  await browser.close();
} catch (err) {
  stop();
  console.error(err);
  process.exit(1);
}
stop();

if (failures.length) {
  console.error(`\nAccessibility & mobile: ${failures.length} violation(s) in ${scans} axe scans and ${mobileChecks} mobile 375px checks\n  ${failures.join('\n  ')}`);
  process.exit(1);
}
console.log(`\nAccessibility: ${scans} scans, ${mobileChecks} mobile 375px checks, 0 violations.`);
