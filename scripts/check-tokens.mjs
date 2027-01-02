/* Fails when:
   1. Duplicate `design-system/tokens/` directory exists, or generated `design-system/styles.css`
      is missing, contains Tailwind-only directives, or drifts from `src/*.css`,
   2. A raw `#hex` literal appears in color/surface token CSS (colors must be authored once as `--*-rgb` triplets),
   3. A literal color (hex, rgb(), rgba()) is used directly in a property in `src/*.css`,
   4. Raw transition/animation durations or `ease` keywords appear outside `var()` in `src/elemental-components.css` or `src/index.css`,
   5. Any component in `design-system/components/` or `site/src/` uses literal colors, arbitrary Tailwind utilities,
      disallowed icon packs, emojis, non-1.5px or non-monochrome `lucide-react` icons, inline `.brush` spans, or static `::before` conflicts,
   6. `design-system/assets/motion.js` MOTION_TOKENS drift from CSS tokens in `src/elemental-motion.css` / `src/elemental-preset.css`,
      or BURST hardcodes raw curves,
   7. Glow/shadow blur radii, glow alphas, halo alphas, or gradient stops exceed system ceilings.
   Runs before every build. */
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = process.env.ELEMENTAL_ROOT || fileURLToPath(new URL('..', import.meta.url));
const cssIn = (dir) => readdirSync(join(root, dir)).filter((f) => f.endsWith('.css')).map((f) => join(root, dir, f));
const walk = (dir, exts) => {
  const out = [];
  if (!existsSync(dir)) return out;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) {
      if (['node_modules', '.git', 'dist'].includes(e.name)) continue;
      out.push(...walk(p, exts));
    } else if (!e.name.endsWith('.d.ts') && exts.some((ext) => e.name.endsWith(ext))) {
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

const problems = [];

// 0. Enforce single CSS source of truth: no design-system/tokens/ mirror, generated design-system/styles.css synced with src/.
if (existsSync(join(root, 'design-system/tokens'))) {
  problems.push('design-system/tokens/ must not exist; src/*.css is the single authored CSS source of truth');
}

const stylesCssPath = join(root, 'design-system/styles.css');
const src = props(cssIn('src'));
let ds = new Map();

if (!existsSync(stylesCssPath)) {
  problems.push('design-system/styles.css missing; run `npm run build:ds` to generate it from src/*.css');
} else {
  const stylesRaw = readFileSync(stylesCssPath, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  if (/@theme\b|@utility\b|@import\s+["']tailwindcss["']/.test(stylesRaw)) {
    problems.push('design-system/styles.css contains Tailwind-only directives (@theme, @utility, or @import "tailwindcss")');
  }
  ds = props([stylesCssPath]);
  for (const [key, value] of src) {
    if (ds.has(key) && ds.get(key) !== value) {
      problems.push(`${key}\n    src/:                       ${value}\n    design-system/styles.css:   ${ds.get(key)}`);
    }
  }
  const themed = (k) => k.startsWith(':root {') || k.startsWith('.light {');
  for (const k of src.keys()) if (themed(k) && !ds.has(k)) problems.push(`${k} is in src/ but missing from design-system/styles.css`);
  for (const k of ds.keys()) if (themed(k) && !src.has(k)) problems.push(`${k} is in design-system/styles.css but missing from src/`);
}

// 1. Single-source RGB color authoring (no raw #hex literals in color/surface token files).
for (const rel of ['src/elemental-preset.css', 'src/index.css']) {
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

// 3b. No transition: all, omitted transition properties, layout-property animations, or scale(0) in CSS.
const LAYOUT_ANIM_PROPS = new Set([
  'width', 'height', 'top', 'right', 'bottom', 'left',
  'margin', 'margin-top', 'margin-right', 'margin-bottom', 'margin-left',
  'padding', 'padding-top', 'padding-right', 'padding-bottom', 'padding-left',
  'border-width', 'font-size',
]);
const OMITTED_TRANSITION_PROP_RE = /^(?:var\(--duration|calc\(|0?\.\d+s\b|\d+ms\b|\d+s\b)/;
const SCALE_ZERO_RE = /(?<![a-zA-Z-])scale\(\s*0(?:\s*,\s*0)?\s*\)/;

for (const file of cssIn('src')) {
  const rel = relative(root, file);
  const css = readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  for (const [, prop, value] of css.matchAll(/(?<=[{;\n])\s*(transition|transition-property)\s*:\s*([^;{}]+)/g)) {
    const trimmed = value.trim();
    if (/^(?:none|initial|inherit|unset)$/i.test(trimmed)) continue;
    if (prop === 'transition-property') {
      for (const rawItem of splitTopLevelCommas(trimmed)) {
        const tok = rawItem.trim().toLowerCase();
        if (tok === 'all') problems.push(`${rel}: \`transition-property: ${trimmed}\` uses disallowed \`all\`; name exact properties`);
        if (LAYOUT_ANIM_PROPS.has(tok)) problems.push(`${rel}: \`transition-property: ${trimmed}\` animates layout property \`${tok}\``);
      }
      continue;
    }
    for (const rawItem of splitTopLevelCommas(trimmed)) {
      const firstToken = rawItem.trim().split(/\s+/)[0]?.toLowerCase() || '';
      if (firstToken === 'all' || OMITTED_TRANSITION_PROP_RE.test(firstToken)) {
        problems.push(`${rel}: \`transition: ${trimmed}\` uses \`all\` or omits property name; list exact properties`);
      } else if (LAYOUT_ANIM_PROPS.has(firstToken)) {
        problems.push(`${rel}: \`transition: ${trimmed}\` animates layout property \`${firstToken}\``);
      }
    }
  }
  for (const [, kfName, kfBody] of css.matchAll(/@keyframes\s+([a-zA-Z0-9_-]+)\s*\{((?:[^{}]*|\{[^{}]*\})*)\}/g)) {
    for (const [, kfProp] of kfBody.matchAll(/(?:^|[;{\n])\s*([a-zA-Z-]+)\s*:/g)) {
      if (LAYOUT_ANIM_PROPS.has(kfProp.toLowerCase())) {
        problems.push(`${rel}: @keyframes \`${kfName}\` animates layout property \`${kfProp}\``);
      }
    }
    if (SCALE_ZERO_RE.test(kfBody)) {
      problems.push(`${rel}: @keyframes \`${kfName}\` uses disallowed \`scale(0)\`; start from scale(0.9-0.97)`);
    }
  }
  if (['src/elemental-motion.css', 'src/elemental-animations.css'].includes(rel)) {
    if (SCALE_ZERO_RE.test(css)) {
      problems.push(`${rel}: uses disallowed \`scale(0)\`; start from scale(0.9-0.97)`);
    }
  }
}

// Helper: validate monochrome 1.5px lucide-react icon usage in JS/JSX/TS/TSX source.
const BANNED_ICON_PACK_RE = /from\s+['"](?:react-icons|@heroicons|@fortawesome|react-feather|@tabler\/icons|@radix-ui\/react-icons|phosphor-react)/;

function stripJsCommentsPreserveLines(source) {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '))
    .replace(/(^|[^:])\/\/[^\n]*/g, '$1');
}

function lineNumberAt(text, index) {
  let ln = 1;
  for (let i = 0; i < index; i++) if (text.charCodeAt(i) === 10) ln++;
  return ln;
}

function parseLucideLocalNames(code) {
  const names = new Set();
  const re = /import\s+(?!type\b)\{([\s\S]*?)\}\s*from\s*['"]lucide-react['"]/g;
  for (const [, body] of code.matchAll(re)) {
    for (const part of body.split(',')) {
      const trimmed = part.trim();
      if (!trimmed || /^type\s+/.test(trimmed)) continue;
      const aliasMatch = trimmed.match(/^([A-Za-z_$][A-Za-z0-9_$]*)\s+as\s+([A-Za-z_$][A-Za-z0-9_$]*)$/);
      if (aliasMatch) names.add(aliasMatch[2]);
      else if (/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(trimmed)) names.add(trimmed);
    }
  }
  return names;
}

function extractJsxOpenTag(code, startIdx) {
  let i = startIdx + 1;
  let braceDepth = 0;
  let quote = null;
  while (i < code.length) {
    const ch = code[i];
    if (quote) {
      if (ch === '\\') { i += 2; continue; }
      if (ch === quote) quote = null;
    } else if (ch === '"' || ch === "'" || ch === '`') {
      quote = ch;
    } else if (ch === '{') {
      braceDepth++;
    } else if (ch === '}') {
      if (braceDepth > 0) braceDepth--;
    } else if (ch === '>' && braceDepth === 0) {
      return { attrs: code.slice(startIdx, i + 1), endIdx: i + 1 };
    }
    i++;
  }
  return null;
}

function findLucideViolations(rawCode) {
  const stripped = stripJsCommentsPreserveLines(rawCode);
  const localNames = parseLucideLocalNames(stripped);
  if (!localNames.size) return [];
  const findings = [];
  const escaped = [...localNames].map((n) => n.replace(/[$]/g, '\\$')).join('|');
  const tagRe = new RegExp(`<(${escaped})(?=[\\s/>])`, 'g');
  let m;
  while ((m = tagRe.exec(stripped)) !== null) {
    const iconName = m[1];
    const tag = extractJsxOpenTag(stripped, m.index);
    if (!tag) continue;
    const ln = lineNumberAt(stripped, m.index);
    const { attrs } = tag;

    // Require explicit strokeWidth={1.5} or strokeWidth="1.5" (Lucide defaults to 2).
    const swMatch = attrs.match(/\bstrokeWidth\s*=\s*(?:\{\s*([^}]+?)\s*\}|"([^"]*)"|'([^']*)')/);
    const swVal = swMatch ? (swMatch[1] ?? swMatch[2] ?? swMatch[3] ?? '').trim().replace(/^['"]|['"]$/g, '') : null;
    if (!swMatch || !/^1\.5(?:px)?$/.test(swVal)) {
      findings.push({
        ln,
        msg: swMatch
          ? `Lucide icon <${iconName}> must use strokeWidth={1.5} (found ${swVal})`
          : `Lucide icon <${iconName}> must explicitly set strokeWidth={1.5} (Lucide defaults to 2)`,
      });
    }

    // Require monochrome rendering: color/stroke must be currentColor or var(--color-text-*); fill must be none.
    for (const [, prop, braceVal, dqVal, sqVal] of attrs.matchAll(/\b(color|stroke|fill)\s*=\s*(?:\{\s*([^}]+?)\s*\}|"([^"]*)"|'([^']*)')/g)) {
      const val = (braceVal ?? dqVal ?? sqVal ?? '').trim().replace(/^['"]|['"]$/g, '');
      if (prop === 'fill') {
        if (val !== 'none') {
          findings.push({ ln, msg: `Lucide icon <${iconName}> must be outline/monochrome (fill="${val}" disallowed; omit or use fill="none")` });
        }
      } else if (val !== 'currentColor' && !/^var\(--color-text-[a-zA-Z0-9-]+\)$/.test(val)) {
        findings.push({ ln, msg: `Lucide icon <${iconName}> must be monochrome (${prop}="${val}" disallowed; use currentColor or var(--color-text-*))` });
      }
    }
  }
  return findings;
}

// 4. Component & showcase JSX checks: no literal colors, arbitrary Tailwind, disallowed icon packs,
// non-1.5px/non-monochrome Lucide icons, emojis, inline .brush, or static ::before conflicts.
const compJsx = walk(join(root, 'design-system/components'), ['.jsx', '.js', '.tsx', '.ts']);
const siteJsx = walk(join(root, 'site/src'), ['.jsx', '.tsx']);

for (const file of compJsx) {
  const rel = relative(root, file);
  const srcCode = readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const lines = srcCode.split('\n');
  lines.forEach((line, i) => {
    const ln = i + 1;
    if (/#[0-9a-fA-F]{3,8}\b/.test(line)) problems.push(`${rel}:${ln}: raw hex literal in component source`);
    if (/\b(?:bg|text|border|p|px|py|m|mx|my|w|h|gap|rounded|shadow)-\[[^\]]+\]/.test(line)) problems.push(`${rel}:${ln}: arbitrary Tailwind utility in component source`);
    if (/\b(?:white|black)\/\d+/.test(line)) problems.push(`${rel}:${ln}: literal white/black opacity color in component source`);
    if (BANNED_ICON_PACK_RE.test(line)) problems.push(`${rel}:${ln}: external icon package import is disallowed (only monochrome 1.5px lucide-react is permitted)`);
    if (/\p{Extended_Pictographic}/u.test(line)) problems.push(`${rel}:${ln}: emoji glyph in component source is disallowed`);
  });
}

for (const file of siteJsx) {
  const rel = relative(root, file);
  const srcCode = readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const lines = srcCode.split('\n');
  lines.forEach((line, i) => {
    const ln = i + 1;
    if (BANNED_ICON_PACK_RE.test(line)) problems.push(`${rel}:${ln}: external icon package import is disallowed (only monochrome 1.5px lucide-react is permitted)`);
    if (/\p{Extended_Pictographic}/u.test(line)) problems.push(`${rel}:${ln}: emoji glyph in site source is disallowed`);
  });
}

for (const file of [...compJsx, ...siteJsx]) {
  const rel = relative(root, file);
  const raw = readFileSync(file, 'utf8');
  for (const v of findLucideViolations(raw)) {
    problems.push(`${rel}:${v.ln}: ${v.msg}`);
  }
  const lines = raw.split('\n');
  lines.forEach((line, i) => {
    const ln = i + 1;
    const uncommented = line.replace(/(^|[^:])\/\/[^\n]*/g, '$1');
    if (/\btransition-all\b/.test(uncommented)) {
      problems.push(`${rel}:${ln}: Tailwind \`transition-all\` is disallowed; specify exact transition properties`);
    }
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

// 5. JS / CSS Motion Token Parity (motion.js MOTION_TOKENS <-> src/elemental-motion.css + src/elemental-preset.css)
function resolveCssToken(map, name, depth = 0) {
  if (depth > 8) return undefined;
  const val = map.get(`:root { ${name} }`);
  if (!val) return undefined;
  const m = val.match(/^var\((--[a-zA-Z0-9-]+)\)$/);
  return m ? resolveCssToken(map, m[1], depth + 1) : val;
}

const motionJsPath = join(root, 'design-system/assets/motion.js');
if (!existsSync(motionJsPath)) {
  problems.push('design-system/assets/motion.js not found');
} else {
  const mjs = readFileSync(motionJsPath, 'utf8');
  const mtMatch = mjs.match(/var\s+MOTION_TOKENS\s*=\s*\{([\s\S]*?)\};/);
  if (!mtMatch) {
    problems.push('design-system/assets/motion.js: missing `MOTION_TOKENS` table');
  } else {
    const jsTokens = {};
    for (const line of mtMatch[1].split('\n')) {
      const m = line.match(/^\s*([a-zA-Z0-9_]+)\s*:\s*(.+?)\s*,?\s*$/);
      if (!m) continue;
      jsTokens[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
    }
    const normMotionVal = (v) =>
      v?.replace(/\s+/g, ' ').replace(/\s*,\s*/g, ',').replace(/\(\s+/g, '(').replace(/\s+\)/g, ')').trim();
    const MOTION_PARITY = [
      ['durInstant', '--duration-instant', (v) => `${v}ms`],
      ['durFast', '--duration-fast', (v) => `${v}ms`],
      ['durBase', '--duration-base', (v) => `${v}ms`],
      ['durModerate', '--duration-moderate', (v) => `${v}ms`],
      ['durSlow', '--duration-slow', (v) => `${v}ms`],
      ['durSlower', '--duration-slower', (v) => `${v}ms`],
      ['durAmbient', '--duration-ambient', (v) => `${v}ms`],
      ['durEnergyFocus', '--duration-energy-focus', (v) => `${v}ms`],
      ['durEnergyActive', '--duration-energy-active', (v) => `${v}ms`],
      ['easeEnter', '--ease-enter', (v) => v],
      ['easeExit', '--ease-exit', (v) => v],
      ['easeStandard', '--ease-standard', (v) => v],
      ['easeSpring', '--ease-spring', (v) => v],
    ];
    for (const [jsKey, cssVar, fmt] of MOTION_PARITY) {
      if (!(jsKey in jsTokens)) {
        problems.push(`design-system/assets/motion.js: MOTION_TOKENS missing \`${jsKey}\``);
        continue;
      }
      const expected = normMotionVal(fmt(jsTokens[jsKey]));
      const srcVal = normMotionVal(resolveCssToken(src, cssVar));
      const dsVal = normMotionVal(resolveCssToken(ds, cssVar));
      if (srcVal !== expected) problems.push(`Motion JS/CSS drift: motion.js ${jsKey}=${expected} !== src ${cssVar}=${srcVal}`);
      if (ds.size && dsVal !== expected) problems.push(`Motion JS/CSS drift: motion.js ${jsKey}=${expected} !== styles.css ${cssVar}=${dsVal}`);
    }
  }
  if (/\bBURST\b|em-burst-layer|addEventListener\(['"]pointerdown['"]/.test(mjs)) {
    problems.push('design-system/assets/motion.js: default click particle burst handler is retired; use setEnergyState()');
  }
}

// 6. Numeric Glow & Gradient Caps across shipped CSS
const CAPS = {
  maxBlurPx: 70,
  maxGlowSize: 2.4,
  maxGlowStrength: 1.0,
  maxCoreAlpha: 0.50,
  maxAmbientAlpha: 0.28,
  maxTextGlowAlpha: 0.70,
  maxHaloAlpha: 0.26,
  maxLinearStops: 4,
  maxConicStops: 5,
};

function splitTopLevelCommas(str) {
  const parts = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (ch === '(') depth++;
    else if (ch === ')') depth = Math.max(0, depth - 1);
    else if (ch === ',' && depth === 0) {
      parts.push(str.slice(start, i).trim());
      start = i + 1;
    }
  }
  parts.push(str.slice(start).trim());
  return parts.filter(Boolean);
}

function extractBalancedCalls(text, fnName) {
  const out = [];
  const re = new RegExp(`\\b${fnName}\\(`, 'g');
  let m;
  while ((m = re.exec(text)) !== null) {
    let depth = 1;
    let i = m.index + m[0].length;
    while (i < text.length && depth > 0) {
      if (text[i] === '(') depth++;
      else if (text[i] === ')') depth--;
      i++;
    }
    if (depth === 0) out.push(text.slice(m.index + m[0].length, i - 1));
  }
  return out;
}

const CAP_FILES = [
  'src/elemental-preset.css',
  'src/elemental-utilities.css',
  'src/elemental-materials.css',
  'src/elemental-components.css',
  'src/elemental-motion.css',
];

// 5b. Canonical Aether token parity against avatar counterparts
const AETHER_PARITY = [
  ['--aether-glow-rgb', '--avatar-glow-rgb'],
  ['--aether-amber-rgb', '--avatar-amber-rgb'],
  ['--color-aether-glow', '--color-avatar-glow'],
  ['--aether-text', '--avatar-text'],
];
for (const [aetherVar, avatarVar] of AETHER_PARITY) {
  const srcAether = resolveCssToken(src, aetherVar);
  const srcAvatar = resolveCssToken(src, avatarVar);
  if (!srcAether || srcAether !== srcAvatar) {
    problems.push(`Aether token parity drift in src/: ${aetherVar} (${srcAether}) !== ${avatarVar} (${srcAvatar})`);
  }
}

// 5c. Ban retired legacy animations, keyframes, and utility classes across shipped CSS
const LEGACY_ANIM_RE = /\b(?:ember-flicker|ember-pulse|water-flow|earth-rumble|avatar-state-cycle|tide|air-float|animate-ember|animate-water-flow|animate-earth-rumble|animate-air-float|animate-avatar-state)\b/;
for (const rel of [
  'src/elemental-components.css',
  'src/elemental-motion.css',
  'src/elemental-animations.css',
]) {
  const css = readFileSync(join(root, rel), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const m = css.match(LEGACY_ANIM_RE);
  if (m) {
    problems.push(`${rel}: contains deprecated legacy animation \`${m[0]}\``);
  }
}

for (const rel of CAP_FILES) {
  const css = readFileSync(join(root, rel), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  // --glow-size / --glow-strength caps
  for (const [, v] of css.matchAll(/--glow-size\s*:\s*(\d+(?:\.\d+)?)\s*;/g)) {
    if (Number(v) > CAPS.maxGlowSize) problems.push(`${rel}: --glow-size ${v} exceeds ceiling ${CAPS.maxGlowSize}`);
  }
  for (const [, v] of css.matchAll(/--glow-strength\s*:\s*(\d+(?:\.\d+)?)\s*;/g)) {
    if (Number(v) > CAPS.maxGlowStrength) problems.push(`${rel}: --glow-strength ${v} exceeds ceiling ${CAPS.maxGlowStrength}`);
  }

  // Declaration-level blur, glow alpha, and radial halo checks
  for (const [, prop, val] of css.matchAll(/(?<=[{;\n])\s*([a-zA-Z_-]+)\s*:\s*([^;{}]+)/g)) {
    if (/^(?:--shadow-(?:fire|water|earth|air|avatar|depth|popover)|--_glow(?:-hot)?|box-shadow)$/.test(prop)) {
      if (prop === 'box-shadow' && val.includes('var(--elevation')) continue;
      for (const [, px] of val.matchAll(/(?:0\s+0\s+|0\s+\d+px\s+)(?:calc\(\s*)?(\d+(?:\.\d+)?)px/g)) {
        if (Number(px) > CAPS.maxBlurPx) problems.push(`${rel}: ${prop} blur radius ${px}px exceeds ceiling ${CAPS.maxBlurPx}px`);
      }
      const isGlowToken = /^--shadow-(?:fire|water|earth|air|avatar)$|^--_glow(?:-hot)?$/.test(prop);
      if (isGlowToken) {
        const layers = splitTopLevelCommas(val);
        layers.forEach((layer, idx) => {
          for (const [, a] of layer.matchAll(/\/\s*(?:calc\(\s*)?(0?\.\d+|\d+(?:\.\d+)?)/g)) {
            const limit = idx === 0 ? CAPS.maxCoreAlpha : CAPS.maxAmbientAlpha;
            if (Number(a) > limit) problems.push(`${rel}: ${prop} layer ${idx + 1} alpha ${a} exceeds ceiling ${limit}`);
          }
        });
      } else if (prop === 'box-shadow') {
        for (const layer of splitTopLevelCommas(val)) {
          if (/\binset\b/.test(layer)) continue;
          const blurMatch = layer.match(/(?:0\s+0\s+|0\s+\d+px\s+)(?:calc\(\s*)?(\d+(?:\.\d+)?)px/);
          const blur = blurMatch ? Number(blurMatch[1]) : 0;
          const limit = blur > 30 ? 0.30 : blur > 12 ? 0.55 : 0.60;
          for (const [, a] of layer.matchAll(/\/\s*(?:calc\(\s*)?(0?\.\d+|\d+(?:\.\d+)?)/g)) {
            if (Number(a) > limit) problems.push(`${rel}: box-shadow (blur ${blur}px) alpha ${a} exceeds ceiling ${limit}`);
          }
        }
      }
    }
    if (prop === 'text-shadow') {
      for (const [, px] of val.matchAll(/\b\d+px\s+\d+px\s+(\d+(?:\.\d+)?)px/g)) {
        if (Number(px) > CAPS.maxBlurPx) problems.push(`${rel}: text-shadow blur ${px}px exceeds ceiling ${CAPS.maxBlurPx}px`);
      }
      for (const [, a] of val.matchAll(/\/\s*(?:calc\(\s*)?(0?\.\d+|\d+(?:\.\d+)?)/g)) {
        if (Number(a) > CAPS.maxTextGlowAlpha) problems.push(`${rel}: text-shadow alpha ${a} exceeds ceiling ${CAPS.maxTextGlowAlpha}`);
      }
    }
    if ((prop === 'background' || prop === 'background-image') && val.includes('radial-gradient')
      && (val.includes('-rgb') || val.includes('--bloom')) && !val.includes('--spotlight-size')) {
      for (const [, a] of val.matchAll(/\/\s*(?:calc\(\s*)?(0?\.\d+|\d+(?:\.\d+)?)/g)) {
        if (Number(a) > CAPS.maxHaloAlpha) problems.push(`${rel}: radial halo alpha ${a} exceeds ceiling ${CAPS.maxHaloAlpha}`);
      }
    }
    if (prop.includes('mask') || val.includes('data:image/svg+xml')) continue;
    for (const args of extractBalancedCalls(val, 'linear-gradient')) {
      const parts = splitTopLevelCommas(args);
      const stops = /^(?:\d+deg|to\s)/.test(parts[0]) ? parts.length - 1 : parts.length;
      if (stops > CAPS.maxLinearStops) problems.push(`${rel}: linear-gradient has ${stops} stops (max ${CAPS.maxLinearStops})`);
    }
    for (const args of extractBalancedCalls(val, 'radial-gradient')) {
      const parts = splitTopLevelCommas(args);
      const stops = /(?:circle|ellipse|\bat\b)/.test(parts[0]) ? parts.length - 1 : parts.length;
      if (stops > CAPS.maxLinearStops) problems.push(`${rel}: radial-gradient has ${stops} stops (max ${CAPS.maxLinearStops})`);
    }
    for (const args of extractBalancedCalls(val, 'conic-gradient')) {
      const parts = splitTopLevelCommas(args);
      const stops = /^(?:from\s|\bat\b)/.test(parts[0]) ? parts.length - 1 : parts.length;
      if (stops > CAPS.maxConicStops) problems.push(`${rel}: conic-gradient has ${stops} stops (max ${CAPS.maxConicStops})`);
    }
  }
}

if (problems.length) {
  console.error(`Token check: ${problems.length} problem(s)\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log(`Single-source CSS verified (${[...src.keys()].filter((k) => ds.has(k)).length} synced properties in styles.css), RGB authoring, motion JS/CSS parity, Lucide 1.5px rule, glow/gradient caps, zero violations.`);
