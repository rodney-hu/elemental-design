/* Fails when:
   1. The two token sources drift (`src/*.css` vs `design-system/tokens/*.css`),
   2. A raw `#hex` literal appears in color/surface token CSS (colors must be authored once as `--*-rgb` triplets),
   3. A literal color (hex, rgb(), rgba()) is used directly in a property in `src/*.css`,
   4. Raw transition/animation durations or `ease` keywords appear outside `var()` in `src/elemental-components.css` or `src/index.css`,
   5. Any component in `design-system/components/` uses literal colors, arbitrary Tailwind utilities, icon-pack imports, emojis, inline `.brush` spans, or static `::before` conflicts.
   Runs before every build. */
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const cssIn = (dir) => readdirSync(join(root, dir)).filter((f) => f.endsWith('.css')).map((f) => join(root, dir, f));
const walk = (dir, exts) => {
  const out = [];
  if (!existsSync(dir)) return out;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) {
      if (['node_modules', '.git', 'dist'].includes(e.name)) continue;
      out.push(...walk(p, exts));
    } else if (exts.some((ext) => e.name.endsWith(ext))) {
      out.push(p);
    }
  }
  return out;
};

function props(files) {
  const out = new Map();
  for (const file of files) {
    const css = readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    for (const [, sel, body] of css.matchAll(/([^{};]+)\{([^{}]*)\}/g)) {
      const selectors = sel.replace(/@theme( static| inline)*/, '').trim().replace(/\s+/g, ' ').split(',').map((s) => s.trim() || ':root');
      for (const decl of body.split(';')) {
        const i = decl.indexOf(':');
        const name = decl.slice(0, i).trim();
        if (i < 0 || !name.startsWith('--')) continue;
        const value = decl.slice(i + 1).replace(/\s+/g, ' ').replace(/\s*([,/])\s*/g, '$1').trim();
        for (const s of selectors) out.set(`${s} { ${name} }`, value);
      }
    }
  }
  return out;
}

const src = props(cssIn('src'));
const ds = props(cssIn('design-system/tokens'));
const problems = [];
for (const [key, value] of src) {
  if (ds.has(key) && ds.get(key) !== value) problems.push(`${key}\n    src/:            ${value}\n    design-system/:  ${ds.get(key)}`);
}
const themed = (k) => k.startsWith(':root {') || k.startsWith('.light {');
for (const k of src.keys()) if (themed(k) && !ds.has(k)) problems.push(`${k} is in src/ but missing from design-system/tokens/`);
for (const k of ds.keys()) if (themed(k) && !src.has(k)) problems.push(`${k} is in design-system/tokens/ but missing from src/`);

// 1. Single-source RGB color authoring (no raw #hex literals in color/surface token files).
for (const rel of ['src/elemental-preset.css', 'src/index.css', 'design-system/tokens/colors.css', 'design-system/tokens/surfaces.css']) {
  const css = readFileSync(join(root, rel), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  for (const [m] of css.matchAll(/#[0-9a-fA-F]{3,8}\b/g)) {
    problems.push(`${rel}: raw hex literal \`${m}\` found; author colors as --*-rgb triplets and derive via rgb(var(...))`);
  }
}

// 2. Literal colors outside token definitions in src/*.css.
for (const file of cssIn('src')) {
  const css = readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  for (const [, prop, value] of css.matchAll(/(?<=[{;\n])\s*([a-zA-Z-]+)\s*:\s*([^;{}]+)/g)) {
    if (prop.startsWith('--') || prop.includes('mask')) continue;
    for (const [c] of value.matchAll(/#[0-9a-fA-F]{3,8}\b|rgba?\((?!\s*var\()[^)]*\)/g)) {
      problems.push(`${file.slice(root.length)}: \`${prop}: ${c}\` is a literal color; define a token and use var()`);
    }
  }
}

// 3. No raw motion durations or `ease` keywords outside var() in component/base CSS.
for (const rel of ['src/elemental-components.css', 'src/index.css']) {
  const css = readFileSync(join(root, rel), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  for (const [, prop, value] of css.matchAll(/(?<=[{;\n])\s*(transition|animation)\s*:\s*([^;{}]+)/g)) {
    const cleaned = value.replace(/var\([^)]*\)/g, '');
    const hit = cleaned.match(/\b0?\.\d+s\b|\b\d+ms\b|\bease(?:-in|-out|-in-out)?\b/);
    if (hit) {
      problems.push(`${rel}: \`${prop}: ${value.trim()}\` uses raw motion literal \`${hit[0]}\`; reference motion tokens via var()`);
    }
  }
}

// 4. Component & showcase JSX checks: no literal colors, arbitrary Tailwind, icon packs, emojis, inline .brush, or static ::before conflicts.
const compJsx = walk(join(root, 'design-system/components'), ['.jsx', '.js']);
for (const file of compJsx) {
  const rel = relative(root, file);
  const srcCode = readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const lines = srcCode.split('\n');
  lines.forEach((line, i) => {
    const ln = i + 1;
    if (/#[0-9a-fA-F]{3,8}\b/.test(line)) problems.push(`${rel}:${ln}: raw hex literal in component source`);
    if (/\b(?:bg|text|border|p|px|py|m|mx|my|w|h|gap|rounded|shadow)-\[[^\]]+\]/.test(line)) problems.push(`${rel}:${ln}: arbitrary Tailwind utility in component source`);
    if (/\b(?:white|black)\/\d+/.test(line)) problems.push(`${rel}:${ln}: literal white/black opacity color in component source`);
    if (/from\s+['"](?:lucide-react|react-icons|@heroicons|@fortawesome|react-feather)/.test(line)) problems.push(`${rel}:${ln}: external icon package import is disallowed`);
    if (/\p{Extended_Pictographic}/u.test(line)) problems.push(`${rel}:${ln}: emoji glyph in component source is disallowed`);
  });
}

for (const file of [...compJsx, ...walk(join(root, 'site/src'), ['.jsx'])]) {
  const rel = relative(root, file);
  const lines = readFileSync(file, 'utf8').split('\n');
  lines.forEach((line, i) => {
    const ln = i + 1;
    if (/<span\b[^>]*\bclassName\s*=\s*["'][^"']*\bbrush\b/.test(line)) {
      problems.push(`${rel}:${ln}: inline <span className="...brush..."> breaks standalone .brush rule`);
    }
    const staticCls = line.match(/className\s*=\s*["']([^"']+)["']/);
    if (staticCls) {
      const tokens = new Set(staticCls[1].split(/\s+/));
      const beforeMix = ['border-gradient', 'edge-light'].filter((k) => tokens.has(k));
      if (beforeMix.length > 1 || (beforeMix.length >= 1 && /\bdata-spotlight\b/.test(line) && !/\?/.test(line))) {
        problems.push(`${rel}:${ln}: element combines ::before pseudo-element materials (border-gradient / edge-light / data-spotlight)`);
      }
    }
  });
}

if (problems.length) {
  console.error(`Token check: ${problems.length} problem(s)\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log(`Tokens in sync (${[...src.keys()].filter((k) => ds.has(k)).length} shared properties), single-source RGB, zero raw motion/component violations.`);
