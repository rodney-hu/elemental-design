/* Negative test suite for Elemental Design guards (`npm run test:guards`).
   Copies repo files into an isolated temp directory, verifies clean baselines
   pass, deliberately breaks every guard rule to prove non-zero failure, and
   verifies scoped consumer escape hatches pass. */
import { mkdtempSync, cpSync, readFileSync, writeFileSync, rmSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const REPO = fileURLToPath(new URL('..', import.meta.url));
const CHECK_TOKENS = join(REPO, 'scripts/check-tokens.mjs');
const CHECK_DESIGN_MD = join(REPO, 'scripts/check-design-md.mjs');
const CHECK_DOCS = join(REPO, 'scripts/check-docs.mjs');
const ELEMENTAL_CHECK = join(REPO, 'scripts/elemental-check.mjs');

const tmpRoot = mkdtempSync(join(tmpdir(), 'elemental-guard-test-'));
let passed = 0;
let failed = 0;

function makeFixture(name) {
  const dir = join(tmpRoot, name);
  mkdirSync(dir, { recursive: true });
  for (const rel of ['src', 'design-system/styles.css', 'design-system/assets', 'design-system/components', 'skills', 'DESIGN.md', 'decisions.md', 'README.md']) {
    cpSync(join(REPO, rel), join(dir, rel), { recursive: true });
  }
  mkdirSync(join(dir, 'site/src'), { recursive: true });
  return dir;
}

function runNode(scriptPath, { cwd = REPO, envRoot = null, args = [] } = {}) {
  const env = { ...process.env };
  if (envRoot) env.ELEMENTAL_ROOT = envRoot;
  return spawnSync(process.execPath, [scriptPath, ...args], { cwd, env, encoding: 'utf8' });
}

function assertPass(label, res) {
  if (res.status === 0) {
    passed++;
    console.log(`✓ PASS: ${label}`);
  } else {
    failed++;
    console.error(`✗ FAIL (expected exit 0, got ${res.status}): ${label}\n${res.stdout}\n${res.stderr}`);
  }
}

function assertFail(label, res, expectedSubstr) {
  const combined = `${res.stdout}\n${res.stderr}`;
  if (res.status !== 0 && (!expectedSubstr || combined.includes(expectedSubstr))) {
    passed++;
    console.log(`✓ FAIL-AS-EXPECTED: ${label}`);
  } else {
    failed++;
    console.error(`✗ UNEXPECTED RESULT (status=${res.status}, expected "${expectedSubstr}"): ${label}\n${combined}`);
  }
}

try {
  // 0. Baseline pass on isolated copy
  const base = makeFixture('baseline');
  assertPass('baseline check-tokens', runNode(CHECK_TOKENS, { envRoot: base }));
  assertPass('baseline check-design-md', runNode(CHECK_DESIGN_MD, { envRoot: base }));
  assertPass('baseline check-docs', runNode(CHECK_DOCS, { envRoot: base }));

  // 1. Single-source CSS drift & duplicate design-system/tokens/ guard
  {
    const d = makeFixture('token-drift');
    const p = join(d, 'design-system/styles.css');
    writeFileSync(p, readFileSync(p, 'utf8').replace('--fire-500-rgb: 170 0 0;', '--fire-500-rgb: 171 0 0;'));
    assertFail('check-tokens catches src/ vs design-system/styles.css drift', runNode(CHECK_TOKENS, { envRoot: d }), '--fire-500-rgb');
  }
  {
    const d = makeFixture('dup-tokens-dir');
    mkdirSync(join(d, 'design-system/tokens'), { recursive: true });
    assertFail('check-tokens catches reintroduced design-system/tokens/ directory', runNode(CHECK_TOKENS, { envRoot: d }), 'must not exist');
  }

  // 2. Single-source RGB violation (#hex in preset)
  {
    const d = makeFixture('raw-hex-preset');
    const p = join(d, 'src/elemental-preset.css');
    writeFileSync(p, readFileSync(p, 'utf8') + '\n:root { --fake-hex: #123456; }\n');
    const ds = join(d, 'design-system/styles.css');
    writeFileSync(ds, readFileSync(ds, 'utf8') + '\n:root { --fake-hex: #123456; }\n');
    assertFail('check-tokens catches raw #hex in color token CSS', runNode(CHECK_TOKENS, { envRoot: d }), 'raw hex literal');
  }

  // 3. Raw motion literal in component CSS
  {
    const d = makeFixture('raw-motion');
    const p = join(d, 'src/elemental-components.css');
    writeFileSync(p, readFileSync(p, 'utf8') + '\n.bad-motion { transition: opacity 0.3s ease; }\n');
    assertFail('check-tokens catches raw motion literal in elemental-components.css', runNode(CHECK_TOKENS, { envRoot: d }), 'raw motion literal');
  }

  // 4. Component JSX violations (hex, disallowed icon pack, emoji, inline brush, ::before conflict)
  {
    const d = makeFixture('bad-jsx');
    const p = join(d, 'design-system/components/core/Button.jsx');
    writeFileSync(p, `import { FaFire } from 'react-icons/fa';\nexport function Bad() { return <span className="brush border-gradient edge-light" style={{ color: '#ff0000' }}>🔥</span>; }\n`);
    const res = runNode(CHECK_TOKENS, { envRoot: d });
    assertFail('check-tokens catches JSX hex/react-icons/emoji/brush/before violations', res, 'external icon package');
  }
  {
    const d = makeFixture('lucide-good-and-bad');
    const good = join(d, 'design-system/components/core/GoodIcon.jsx');
    writeFileSync(
      good,
      `import { Search, X as CloseIcon, type LucideProps } from 'lucide-react';\nexport function Good() { return <><Search size={16} strokeWidth={1.5} /><CloseIcon\n  size={16}\n  strokeWidth="1.5"\n  color="currentColor"\n  fill="none"\n/></>; }\n`,
    );
    assertPass('check-tokens allows monochrome 1.5px lucide-react icons (including alias & multiline)', runNode(CHECK_TOKENS, { envRoot: d }));

    writeFileSync(
      good,
      `import { Search } from 'lucide-react';\nexport function BadStroke() { return <Search size={16} />; }\n`,
    );
    assertFail('check-tokens catches lucide-react icon missing strokeWidth={1.5}', runNode(CHECK_TOKENS, { envRoot: d }), 'strokeWidth={1.5}');

    writeFileSync(
      good,
      `import { Search } from 'lucide-react';\nexport function BadWeight() { return <Search size={16} strokeWidth={2} />; }\n`,
    );
    assertFail('check-tokens catches lucide-react icon with strokeWidth={2}', runNode(CHECK_TOKENS, { envRoot: d }), 'found 2');

    writeFileSync(
      good,
      `import { Search } from 'lucide-react';\nexport function BadColor() { return <Search size={16} strokeWidth={1.5} color="red" fill="#ff0000" />; }\n`,
    );
    assertFail('check-tokens catches non-monochrome lucide-react icon color/fill', runNode(CHECK_TOKENS, { envRoot: d }), 'monochrome');

    rmSync(good);
    writeFileSync(
      join(d, 'design-system/components/core/HeroIconBad.jsx'),
      `import { FlameIcon } from '@heroicons/react/24/outline';\nexport const Bad = () => <FlameIcon />;\n`,
    );
    assertFail('check-tokens catches @heroicons/react import', runNode(CHECK_TOKENS, { envRoot: d }), 'external icon package');
  }

  // 4b. TSX component/showcase scans & .d.ts declaration exclusion
  {
    const d = makeFixture('tsx-and-dts');
    writeFileSync(join(d, 'design-system/components/core/SafeTypes.d.ts'), `/** Example #ff0000 */\nexport type SafeType = string;\n`);
    assertPass('check-tokens ignores .d.ts declaration files', runNode(CHECK_TOKENS, { envRoot: d }));

    const compTsx = join(d, 'design-system/components/core/BadTsx.tsx');
    writeFileSync(compTsx, `export function BadTsx() { return <div style={{ color: '#ff0000' }}>Bad</div>; }\n`);
    assertFail('check-tokens catches raw hex in component .tsx', runNode(CHECK_TOKENS, { envRoot: d }), 'BadTsx.tsx');
    rmSync(compTsx);

    writeFileSync(join(d, 'site/src/BadPage.tsx'), `export function BadPage() { return <span className="brush">Bad</span>; }\n`);
    assertFail('check-tokens catches inline .brush in site/src .tsx', runNode(CHECK_TOKENS, { envRoot: d }), 'BadPage.tsx');
  }

  // 5. JS/CSS motion parity drift (including easeSpring)
  {
    const d = makeFixture('motion-js-drift');
    const p = join(d, 'design-system/assets/motion.js');
    writeFileSync(p, readFileSync(p, 'utf8').replace('durFast: 240', 'durFast: 999'));
    assertFail('check-tokens catches motion.js / motion.css drift', runNode(CHECK_TOKENS, { envRoot: d }), 'Motion JS/CSS drift');
  }
  {
    const d = makeFixture('motion-spring-drift');
    const p = join(d, 'design-system/assets/motion.js');
    writeFileSync(p, readFileSync(p, 'utf8').replace('0.035 2.1%', '0.099 2.1%'));
    assertFail('check-tokens catches easeSpring drift in motion.js', runNode(CHECK_TOKENS, { envRoot: d }), 'easeSpring');
  }

  // 5b. check-tokens: transition: all, omitted property, Tailwind transition-all
  {
    const d = makeFixture('transition-all-css');
    const p = join(d, 'src/elemental-motion.css');
    writeFileSync(p, readFileSync(p, 'utf8') + '\n.bad-all { transition: all var(--duration-fast) var(--ease-enter); }\n');
    assertFail('check-tokens catches transition: all in CSS', runNode(CHECK_TOKENS, { envRoot: d }), 'uses `all` or omits property');
  }
  {
    const d = makeFixture('transition-omitted-css');
    const p = join(d, 'src/elemental-motion.css');
    writeFileSync(p, readFileSync(p, 'utf8') + '\n.bad-omit { transition: var(--duration-fast) var(--ease-enter); }\n');
    assertFail('check-tokens catches omitted transition property in CSS', runNode(CHECK_TOKENS, { envRoot: d }), 'uses `all` or omits property');
  }
  {
    const d = makeFixture('transition-all-jsx');
    writeFileSync(join(d, 'site/src/BadTransition.jsx'), `export const Bad = () => <div className="transition-all">Bad</div>;\n`);
    assertFail('check-tokens catches Tailwind transition-all in JSX', runNode(CHECK_TOKENS, { envRoot: d }), 'transition-all');
  }

  // 5c. check-tokens: layout-property animations and scale(0)
  {
    const d = makeFixture('layout-transition');
    const p = join(d, 'src/elemental-motion.css');
    writeFileSync(p, readFileSync(p, 'utf8') + '\n.bad-width { transition: width var(--duration-fast) var(--ease-enter); }\n');
    assertFail('check-tokens catches layout-property transition (width)', runNode(CHECK_TOKENS, { envRoot: d }), 'layout property `width`');
  }
  {
    const d = makeFixture('layout-keyframes');
    const p = join(d, 'src/elemental-animations.css');
    writeFileSync(p, readFileSync(p, 'utf8') + '\n@keyframes bad-kf { from { height: 0; top: 10px; } to { height: 100px; top: 0; } }\n');
    assertFail('check-tokens catches layout-property @keyframes (height/top)', runNode(CHECK_TOKENS, { envRoot: d }), 'layout property `height`');
  }
  {
    const d = makeFixture('scale-zero-kf');
    const p = join(d, 'src/elemental-animations.css');
    writeFileSync(p, readFileSync(p, 'utf8') + '\n@keyframes bad-pop { from { transform: scale(0); } to { transform: scale(1); } }\n');
    assertFail('check-tokens catches scale(0) in @keyframes', runNode(CHECK_TOKENS, { envRoot: d }), 'scale(0)');
  }

  // 6. Glow blur cap & gradient stop cap
  {
    const d = makeFixture('glow-cap-breach');
    const p = join(d, 'src/elemental-utilities.css');
    writeFileSync(p, readFileSync(p, 'utf8') + '\n@utility bad-glow { box-shadow: 0 0 120px rgb(var(--fire-glow-rgb) / 0.9); background: linear-gradient(90deg, red, orange, yellow, green, blue); }\n');
    const res = runNode(CHECK_TOKENS, { envRoot: d });
    assertFail('check-tokens catches oversized glow blur/alpha and 5-stop gradient', res, 'exceeds ceiling');
  }

  // 7. check-design-md: Fire text void contrast failure & neutral surface-overlay contrast failure
  {
    const d = makeFixture('fire-void-contrast');
    for (const rel of ['DESIGN.md', 'src/elemental-preset.css']) {
      const p = join(d, rel);
      writeFileSync(
        p,
        readFileSync(p, 'utf8')
          .replace(/(fire-text|fire-link|danger-text):\s*"#dd3333"/g, '$1: "#aa0000"')
          .replace(/--fire-text-rgb:\s*221 51 51;/g, '--fire-text-rgb: 170 0 0;')
      );
    }
    assertFail('check-design-md catches fire-text WCAG AA contrast failure on surface-void', runNode(CHECK_DESIGN_MD, { envRoot: d }), 'WCAG AA contrast fail');
  }
  {
    const d = makeFixture('overlay-contrast');
    for (const rel of ['DESIGN.md', 'src/elemental-preset.css']) {
      const p = join(d, rel);
      writeFileSync(
        p,
        readFileSync(p, 'utf8')
          .replace(/(neutral|text-muted):\s*"#969696"/g, '$1: "#555555"')
          .replace(/--text-muted-rgb:\s*150 150 150;/g, '--text-muted-rgb: 85 85 85;')
      );
    }
    assertFail('check-design-md catches text-muted surface-overlay WCAG AA contrast failure', runNode(CHECK_DESIGN_MD, { envRoot: d }), 'surface-overlay');
  }

  // 8. check-design-md: collapsed surface separation + missing provenance + SKILL.md drift
  {
    const d = makeFixture('design-md-drift');
    const dm = join(d, 'DESIGN.md');
    writeFileSync(
      dm,
      readFileSync(dm, 'utf8')
        .replace('surface-void: "#030304"', 'surface-void: "#0f1014"')
        .replace('## Source & Provenance', '## Notes')
    );
    const sk = join(d, 'skills/elemental-design/SKILL.md');
    writeFileSync(sk, readFileSync(sk, 'utf8').replace('primary=#aa0000', 'primary=#111111'));
    const res = runNode(CHECK_DESIGN_MD, { envRoot: d });
    assertFail('check-design-md catches surface separation, missing provenance, and SKILL.md drift', res, 'SKILL.md drift');
  }

  // 8b. check-tokens: aether token parity drift
  {
    const d = makeFixture('aether-drift');
    const p = join(d, 'src/elemental-preset.css');
    writeFileSync(p, readFileSync(p, 'utf8').replace('--aether-glow-rgb: var(--avatar-glow-rgb);', '--aether-glow-rgb: 10 20 30;'));
    const ds = join(d, 'design-system/styles.css');
    writeFileSync(ds, readFileSync(ds, 'utf8').replace('--aether-glow-rgb: var(--avatar-glow-rgb);', '--aether-glow-rgb: 10 20 30;'));
    assertFail('check-tokens catches aether token parity drift', runNode(CHECK_TOKENS, { envRoot: d }), 'Aether token parity drift');
  }

  // 8c. check-tokens: legacy/per-element animation bound on default component/motion rule
  {
    const d = makeFixture('legacy-anim');
    const p = join(d, 'src/elemental-components.css');
    writeFileSync(p, readFileSync(p, 'utf8') + '\n.btn-bad { animation: earth-rumble var(--duration-base) var(--ease-standard); }\n');
    assertFail('check-tokens catches legacy animation on default rule', runNode(CHECK_TOKENS, { envRoot: d }), 'deprecated legacy animation');
  }

  // 8d. check-tokens: retired per-element idle animation (tide / air-float) & retired @keyframes ember-pulse
  {
    const d = makeFixture('retired-element-anim');
    const p = join(d, 'src/elemental-motion.css');
    writeFileSync(p, readFileSync(p, 'utf8') + '\n.element-bad { animation: tide var(--duration-base) var(--ease-standard); }\n');
    assertFail('check-tokens catches retired per-element tide animation', runNode(CHECK_TOKENS, { envRoot: d }), 'deprecated legacy animation');
  }
  {
    const d = makeFixture('retired-ember-pulse-kf');
    const p = join(d, 'src/elemental-animations.css');
    writeFileSync(p, readFileSync(p, 'utf8') + '\n@keyframes ember-pulse { from { opacity: 0.5; } to { opacity: 1; } }\n');
    assertFail('check-tokens catches re-introduced retired @keyframes ember-pulse', runNode(CHECK_TOKENS, { envRoot: d }), 'ember-pulse');
  }

  // 9. check-docs: missing decisions.md & raw hex in README
  {
    const d = makeFixture('docs-fail');
    rmSync(join(d, 'decisions.md'));
    const rm = join(d, 'README.md');
    writeFileSync(rm, readFileSync(rm, 'utf8') + '\nBad color #aa0000\n');
    const res = runNode(CHECK_DOCS, { envRoot: d });
    assertFail('check-docs catches missing decisions.md and raw hex in README', res, 'decisions.md missing');
  }

  // 10. Consumer CLI (elemental-check.mjs): clean vs violations vs escape hatch
  {
    const consumer = join(tmpRoot, 'consumer-app');
    mkdirSync(join(consumer, 'src'), { recursive: true });
    writeFileSync(join(consumer, 'src/types.d.ts'), `/** Example #ff0000 */\nexport type Demo = string;\n`);
    writeFileSync(join(consumer, 'src/app.css'), `.panel { background: var(--color-surface-base); color: var(--color-text-primary); transition: opacity var(--duration-base) var(--ease-enter); }\n`);
    writeFileSync(join(consumer, 'src/App.jsx'), `export function App() { return <div className="card card-raised"><a href="#pricing">Go</a></div>; }\n`);
    assertPass('elemental-check passes clean consumer src/ and ignores .d.ts', runNode(ELEMENTAL_CHECK, { cwd: consumer, args: ['./src'] }));

    const badTsx = join(consumer, 'src/BadTsx.tsx');
    writeFileSync(badTsx, `export const BadTsx = (): JSX.Element => <div style={{ color: '#ff0000' }}>Bad</div>;\n`);
    assertFail('elemental-check catches violations in consumer .tsx', runNode(ELEMENTAL_CHECK, { cwd: consumer, args: ['./src'] }), 'no-hex');
    rmSync(badTsx);

    writeFileSync(
      join(consumer, 'src/Bad.jsx'),
      `import { FaFire } from 'react-icons/fa';\nexport function Bad() { return <span className="brush border-gradient edge-light bg-[#123456]" style={{ color: '#ff0000', borderColor: 'var(--color-nonexistent)' }}>🔥</span>; }\n`
    );
    assertFail('elemental-check fails on consumer violations', runNode(ELEMENTAL_CHECK, { cwd: consumer, args: ['./src'] }), 'unknown Elemental token');

    writeFileSync(
      join(consumer, 'src/Bad.jsx'),
      `import { Search, X as CloseIcon } from 'lucide-react';\nexport function Good() { return <><Search size={16} strokeWidth={1.5} /><CloseIcon\n  size={16}\n  strokeWidth="1.5"\n/></>; }\n`
    );
    assertPass('elemental-check allows monochrome 1.5px lucide-react icons', runNode(ELEMENTAL_CHECK, { cwd: consumer, args: ['./src'] }));

    writeFileSync(
      join(consumer, 'src/Bad.jsx'),
      `import { Search } from 'lucide-react';\nexport function BadLucide() { return <Search size={16} />; }\n`
    );
    assertFail('elemental-check catches lucide-react icon missing strokeWidth={1.5}', runNode(ELEMENTAL_CHECK, { cwd: consumer, args: ['./src'] }), 'lucide-icon');

    writeFileSync(
      join(consumer, 'src/Bad.jsx'),
      `import { Search } from 'lucide-react';\nexport function BadLucideColor() { return <Search size={16} strokeWidth={1.5} color="red" fill="#ff0000" />; }\n`
    );
    assertFail('elemental-check catches non-monochrome lucide-react icon', runNode(ELEMENTAL_CHECK, { cwd: consumer, args: ['./src'] }), 'lucide-icon');

    writeFileSync(
      join(consumer, 'src/Bad.jsx'),
      `import { Search } from 'lucide-react';\n// elemental-check-allow: lucide-icon (brand mark)\nexport function OkLucide() { return <Search size={16} strokeWidth={2} />; }\n`
    );
    assertPass('elemental-check honors lucide-icon escape hatch', runNode(ELEMENTAL_CHECK, { cwd: consumer, args: ['./src'] }));

    writeFileSync(
      join(consumer, 'src/Bad.jsx'),
      `import { BeakerIcon } from '@heroicons/react/24/outline';\nexport const BadPack = () => <BeakerIcon />;\n`
    );
    assertFail('elemental-check catches @heroicons/react import', runNode(ELEMENTAL_CHECK, { cwd: consumer, args: ['./src'] }), 'no-icons-emoji');

    writeFileSync(
      join(consumer, 'src/Bad.jsx'),
      `export const BadEmoji = () => <span>🔥</span>;\n`
    );
    assertFail('elemental-check catches emoji glyph', runNode(ELEMENTAL_CHECK, { cwd: consumer, args: ['./src'] }), 'no-icons-emoji');

    writeFileSync(
      join(consumer, 'src/Bad.jsx'),
      `// elemental-check-allow: no-hex (approved third-party chart palette)\nexport const CHART = '#ff0000';\n`
    );
    assertPass('elemental-check honors scoped escape hatch comment', runNode(ELEMENTAL_CHECK, { cwd: consumer, args: ['./src'] }));

    writeFileSync(
      join(consumer, 'src/Bad.jsx'),
      `export const Legacy = () => <div className="animate-avatar-state">Old</div>;\n`
    );
    assertFail('elemental-check catches deprecated legacy animation class', runNode(ELEMENTAL_CHECK, { cwd: consumer, args: ['./src'] }), 'no-legacy-animation');

    writeFileSync(
      join(consumer, 'src/Bad.jsx'),
      `// elemental-check-allow: no-legacy-animation (intentional easter-egg)\nexport const Legacy = () => <div className="animate-avatar-state">Old</div>;\n`
    );
    assertPass('elemental-check honors no-legacy-animation escape hatch', runNode(ELEMENTAL_CHECK, { cwd: consumer, args: ['./src'] }));

    // New motion guards: no-transition-all, no-layout-animation, no-scale-zero (plus scale-x-0 / scaleX(0) pass & escape hatches)
    writeFileSync(
      join(consumer, 'src/app.css'),
      `.bar { transform: scaleX(0); transition: transform var(--duration-fast) var(--ease-enter); }\n`
    );
    writeFileSync(
      join(consumer, 'src/Bad.jsx'),
      `export const Ok = () => <div className="scale-x-0">Progress</div>;\n`
    );
    assertPass('elemental-check allows scaleX(0) and scale-x-0', runNode(ELEMENTAL_CHECK, { cwd: consumer, args: ['./src'] }));

    writeFileSync(join(consumer, 'src/app.css'), `.bad { transition: all var(--duration-fast) var(--ease-enter); }\n`);
    assertFail('elemental-check catches CSS transition: all', runNode(ELEMENTAL_CHECK, { cwd: consumer, args: ['./src'] }), 'no-transition-all');
    writeFileSync(join(consumer, 'src/app.css'), `/* elemental-check-allow: no-transition-all (legacy widget) */\n.ok { transition: all var(--duration-fast) var(--ease-enter); }\n`);
    assertPass('elemental-check honors no-transition-all CSS escape hatch', runNode(ELEMENTAL_CHECK, { cwd: consumer, args: ['./src'] }));

    writeFileSync(join(consumer, 'src/Bad.jsx'), `export const Bad = () => <div className="transition-all">Bad</div>;\n`);
    assertFail('elemental-check catches JSX transition-all', runNode(ELEMENTAL_CHECK, { cwd: consumer, args: ['./src'] }), 'no-transition-all');
    writeFileSync(join(consumer, 'src/Bad.jsx'), `// elemental-check-allow: no-transition-all (third-party port)\nexport const Ok = () => <div className="transition-all">Ok</div>;\n`);
    assertPass('elemental-check honors no-transition-all JSX escape hatch', runNode(ELEMENTAL_CHECK, { cwd: consumer, args: ['./src'] }));

    writeFileSync(join(consumer, 'src/app.css'), `.bad { transition: height var(--duration-fast) var(--ease-enter); }\n`);
    assertFail('elemental-check catches CSS transition: height', runNode(ELEMENTAL_CHECK, { cwd: consumer, args: ['./src'] }), 'no-layout-animation');
    writeFileSync(join(consumer, 'src/app.css'), `@keyframes grow {\n  from { width: 0; }\n  to { width: 100%; }\n}\n`);
    assertFail('elemental-check catches CSS @keyframes width', runNode(ELEMENTAL_CHECK, { cwd: consumer, args: ['./src'] }), 'no-layout-animation');
    writeFileSync(join(consumer, 'src/app.css'), `/* elemental-check-allow: no-layout-animation (measured accordion height) */\n.ok { transition: height var(--duration-fast) var(--ease-enter); }\n`);
    assertPass('elemental-check honors no-layout-animation escape hatch', runNode(ELEMENTAL_CHECK, { cwd: consumer, args: ['./src'] }));

    writeFileSync(join(consumer, 'src/app.css'), `.bad { transform: scale(0); }\n`);
    assertFail('elemental-check catches CSS scale(0)', runNode(ELEMENTAL_CHECK, { cwd: consumer, args: ['./src'] }), 'no-scale-zero');
    writeFileSync(join(consumer, 'src/app.css'), `/* elemental-check-allow: no-scale-zero (intentional dot reset) */\n.ok { transform: scale(0); }\n`);
    assertPass('elemental-check honors no-scale-zero CSS escape hatch', runNode(ELEMENTAL_CHECK, { cwd: consumer, args: ['./src'] }));

    writeFileSync(join(consumer, 'src/Bad.jsx'), `export const Bad = () => <div className="scale-0">Bad</div>;\n`);
    assertFail('elemental-check catches JSX scale-0', runNode(ELEMENTAL_CHECK, { cwd: consumer, args: ['./src'] }), 'no-scale-zero');
    writeFileSync(join(consumer, 'src/Bad.jsx'), `// elemental-check-allow: no-scale-zero (hidden state)\nexport const Ok = () => <div className="scale-0">Ok</div>;\n`);
    assertPass('elemental-check honors no-scale-zero JSX escape hatch', runNode(ELEMENTAL_CHECK, { cwd: consumer, args: ['./src'] }));
  }
} finally {
  rmSync(tmpRoot, { recursive: true, force: true });
}

console.log(`\nGuard negative tests: ${passed} passed, ${failed} failed.`);
if (failed > 0) process.exit(1);
