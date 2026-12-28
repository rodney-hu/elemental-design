/* Fails when DESIGN.md drifts from the Stitch DESIGN.md specification,
   from the CSS source of truth in design-system/tokens/*.css, or from
   WCAG 2.1 AA text contrast rules. Zero external dependencies; runs before
   every build via `npm run build` or standalone via `npm run check:design-md`. */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = process.env.ELEMENTAL_ROOT || fileURLToPath(new URL('..', import.meta.url));
const targetPath = process.argv[2] ? process.argv[2] : join(root, 'DESIGN.md');
const problems = [];

const raw = readFileSync(targetPath, 'utf8').replace(/\r\n/g, '\n');
const lines = raw.split('\n');

if (lines[0]?.trim() !== '---') {
  console.error('DESIGN.md check: file must begin with `---` YAML front matter delimiter.');
  process.exit(1);
}
const endIdx = lines.indexOf('---', 1);
if (endIdx < 0) {
  console.error('DESIGN.md check: closing `---` YAML front matter delimiter not found.');
  process.exit(1);
}

const yamlLines = lines.slice(1, endIdx);
const bodyLines = lines.slice(endIdx + 1);

function unquote(val) {
  const s = val.trim();
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    return s.slice(1, -1);
  }
  return s;
}

function stripComment(line) {
  let inSingle = false;
  let inDouble = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === "'" && !inDouble) inSingle = !inSingle;
    else if (ch === '"' && !inSingle) inDouble = !inDouble;
    else if (ch === '#' && !inSingle && !inDouble && (i === 0 || /\s/.test(line[i - 1]))) {
      return line.slice(0, i);
    }
  }
  return line;
}

function parseFrontMatter(srcLines) {
  const obj = {};
  const stack = [{ indent: -1, node: obj }];
  for (let i = 0; i < srcLines.length; i++) {
    const cleaned = stripComment(srcLines[i]);
    if (!cleaned.trim()) continue;
    const indent = cleaned.match(/^(\s*)/)[1].length;
    const m = cleaned.trim().match(/^([a-zA-Z0-9_-]+)\s*:\s*(.*)$/);
    if (!m) {
      problems.push(`Front matter line ${i + 2}: invalid YAML syntax "${srcLines[i]}"`);
      continue;
    }
    const [, key, rest] = m;
    while (stack.length > 1 && stack[stack.length - 1].indent >= indent) stack.pop();
    const parent = stack[stack.length - 1].node;
    if (rest.trim() === '') {
      parent[key] = {};
      stack.push({ indent, node: parent[key] });
    } else {
      parent[key] = unquote(rest);
    }
  }
  return obj;
}

const fm = parseFrontMatter(yamlLines);

// 1. Validate Stitch schema & token types
const REQUIRED_TOP = ['version', 'name', 'colors', 'typography', 'rounded', 'spacing', 'components'];
for (const k of REQUIRED_TOP) {
  if (!(k in fm)) problems.push(`Front matter missing required key \`${k}\``);
}

const isHex = (v) => typeof v === 'string' && /^#[0-9a-fA-F]{6}$/.test(v);
const isDim = (v) => typeof v === 'string' && /^-?\d+(\.\d+)?(px|rem|em)$/.test(v);
const isNum = (v) => typeof v === 'string' && /^-?\d+(\.\d+)?$/.test(v);
const isRef = (v) => typeof v === 'string' && /^\{[a-zA-Z0-9_-]+(?:\.[a-zA-Z0-9_-]+)+\}$/.test(v);

function resolveRef(ref) {
  const parts = ref.slice(1, -1).split('.');
  let cur = fm;
  for (const p of parts) {
    if (cur == null || typeof cur !== 'object' || !(p in cur)) return undefined;
    cur = cur[p];
  }
  return cur;
}

if (fm.colors && typeof fm.colors === 'object') {
  for (const [k, v] of Object.entries(fm.colors)) {
    if (!isHex(v) && !(isRef(v) && typeof resolveRef(v) === 'string')) {
      problems.push(`colors.${k}: expected 6-digit hex or valid token ref, got "${v}"`);
    }
  }
}

if (fm.rounded && typeof fm.rounded === 'object') {
  for (const [k, v] of Object.entries(fm.rounded)) {
    if (!isDim(v)) problems.push(`rounded.${k}: expected Dimension (px/rem/em), got "${v}"`);
  }
}

if (fm.spacing && typeof fm.spacing === 'object') {
  for (const [k, v] of Object.entries(fm.spacing)) {
    if (!isDim(v) && !isNum(v)) problems.push(`spacing.${k}: expected Dimension or number, got "${v}"`);
  }
}

const TYPO_ALLOWED = new Set(['fontFamily', 'fontSize', 'fontWeight', 'lineHeight', 'letterSpacing', 'fontFeature', 'fontVariation']);
const TYPO_REQUIRED = ['fontFamily', 'fontSize', 'fontWeight', 'lineHeight'];
if (fm.typography && typeof fm.typography === 'object') {
  for (const [name, t] of Object.entries(fm.typography)) {
    if (typeof t !== 'object') { problems.push(`typography.${name}: must be an object`); continue; }
    for (const req of TYPO_REQUIRED) {
      if (!(req in t)) problems.push(`typography.${name}: missing required property \`${req}\``);
    }
    for (const prop of Object.keys(t)) {
      if (!TYPO_ALLOWED.has(prop)) problems.push(`typography.${name}: unknown Stitch property \`${prop}\``);
    }
    if (t.fontSize && !isDim(t.fontSize)) problems.push(`typography.${name}.fontSize: invalid Dimension "${t.fontSize}"`);
    if (t.fontWeight && !isNum(t.fontWeight)) problems.push(`typography.${name}.fontWeight: expected number, got "${t.fontWeight}"`);
    if (t.lineHeight && !isDim(t.lineHeight) && !isNum(t.lineHeight)) problems.push(`typography.${name}.lineHeight: expected Dimension or number, got "${t.lineHeight}"`);
    if (t.letterSpacing && !isDim(t.letterSpacing)) problems.push(`typography.${name}.letterSpacing: invalid Dimension "${t.letterSpacing}"`);
  }
}

const COMP_ALLOWED = new Set(['backgroundColor', 'textColor', 'typography', 'rounded', 'padding', 'size', 'height', 'width']);
let refCount = 0;
if (fm.components && typeof fm.components === 'object') {
  for (const [comp, props] of Object.entries(fm.components)) {
    if (typeof props !== 'object') { problems.push(`components.${comp}: must be an object`); continue; }
    for (const [prop, val] of Object.entries(props)) {
      if (!COMP_ALLOWED.has(prop)) {
        problems.push(`components.${comp}: unsupported Stitch component property \`${prop}\``);
        continue;
      }
      if (isRef(val)) {
        refCount++;
        const resolved = resolveRef(val);
        if (resolved === undefined) {
          problems.push(`components.${comp}.${prop}: broken token reference ${val}`);
        } else if (prop !== 'typography' && typeof resolved === 'object') {
          problems.push(`components.${comp}.${prop}: reference ${val} must resolve to a primitive`);
        }
      } else if (prop === 'backgroundColor' || prop === 'textColor') {
        if (!isHex(val)) problems.push(`components.${comp}.${prop}: expected hex or token ref, got "${val}"`);
      } else if (prop === 'typography') {
        problems.push(`components.${comp}.typography: must be a {typography.*} reference, got "${val}"`);
      } else if (!isDim(val)) {
        problems.push(`components.${comp}.${prop}: expected Dimension or token ref, got "${val}"`);
      }
    }
  }
}

// 2. Validate Markdown section order & uniqueness (ignoring fenced code blocks)
const CANONICAL_SECTIONS = [
  'Overview',
  'Colors',
  'Typography',
  'Layout',
  'Elevation & Depth',
  'Shapes',
  'Components',
  "Do's and Don'ts",
];
const seenHeadings = new Set();
const headingOrder = [];
let inFence = false;
for (const line of bodyLines) {
  if (/^\s*```/.test(line)) { inFence = !inFence; continue; }
  if (inFence) continue;
  const m = line.match(/^##\s+(.+?)\s*$/);
  if (!m) continue;
  const h = m[1];
  if (seenHeadings.has(h)) problems.push(`Duplicate section heading: \`## ${h}\``);
  seenHeadings.add(h);
  headingOrder.push(h);
}

let prevIdx = -1;
for (const req of CANONICAL_SECTIONS) {
  const idx = headingOrder.indexOf(req);
  if (idx < 0) {
    problems.push(`Missing canonical Stitch section: \`## ${req}\``);
  } else {
    if (idx < prevIdx) problems.push(`Section \`## ${req}\` appears out of canonical Stitch order`);
    prevIdx = idx;
  }
}

// 3. Validate CSS token parity against design-system/tokens/*.css
function loadCssVars(files) {
  const maps = { ':root': new Map(), '.light': new Map() };
  for (const rel of files) {
    const css = readFileSync(join(root, rel), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    for (const [, sel, body] of css.matchAll(/([^{};]+)\{([^{}]*)\}/g)) {
      const target = sel.trim();
      if (target !== ':root' && target !== '.light') continue;
      for (const decl of body.split(';')) {
        const idx = decl.indexOf(':');
        if (idx < 0) continue;
        const name = decl.slice(0, idx).trim();
        if (!name.startsWith('--')) continue;
        maps[target].set(name, decl.slice(idx + 1).trim());
      }
    }
  }
  return maps;
}

const cssMaps = loadCssVars([
  'design-system/tokens/colors.css',
  'design-system/tokens/surfaces.css',
  'design-system/tokens/typography.css',
  'design-system/tokens/radii.css',
  'design-system/tokens/spacing.css',
]);

function rgbTripletToHex(triplet) {
  const nums = triplet.trim().split(/\s+/).map(Number);
  if (nums.length !== 3 || nums.some((n) => Number.isNaN(n) || n < 0 || n > 255)) return undefined;
  return '#' + nums.map((n) => n.toString(16).padStart(2, '0')).join('');
}

function resolveCssVar(scope, name, depth = 0) {
  if (depth > 10) return undefined;
  const rawVal = cssMaps[scope].get(name) ?? (scope === '.light' ? cssMaps[':root'].get(name) : undefined);
  if (!rawVal) return undefined;
  const varOnly = rawVal.match(/^var\((--[a-zA-Z0-9-]+)\)$/);
  if (varOnly) return resolveCssVar(scope, varOnly[1], depth + 1);
  const rgbVar = rawVal.match(/^rgb\(\s*var\((--[a-zA-Z0-9-]+)\)\s*\)$/);
  if (rgbVar) {
    const triplet = resolveCssVar(scope, rgbVar[1], depth + 1);
    return triplet ? rgbTripletToHex(triplet) : undefined;
  }
  return rawVal;
}

let cssChecks = 0;
function assertCssMatch(group, key, scope, cssVar, transform = (v) => v) {
  const actual = fm[group]?.[key];
  const expected = transform(resolveCssVar(scope, cssVar));
  cssChecks++;
  if (!expected) {
    problems.push(`CSS lookup failed for ${scope} ${cssVar} (mapped from ${group}.${key})`);
    return;
  }
  if (String(actual).toLowerCase() !== String(expected).toLowerCase()) {
    problems.push(`Drift: ${group}.${key} is "${actual}", but ${scope} ${cssVar} is "${expected}"`);
  }
}

const COLOR_MAP = [
  ['primary', ':root', '--color-primary-500'],
  ['secondary', ':root', '--color-water-500'],
  ['tertiary', ':root', '--color-earth-500'],
  ['neutral', ':root', '--color-text-muted'],
  ['surface', ':root', '--color-surface-base'],
  ['on-surface', ':root', '--color-text-primary'],
  ['error', ':root', '--color-danger-500'],
  ['surface-void', ':root', '--color-surface-void'],
  ['surface-base', ':root', '--color-surface-base'],
  ['surface-raised', ':root', '--color-surface-raised'],
  ['surface-elevated', ':root', '--color-surface-elevated'],
  ['surface-overlay', ':root', '--color-surface-overlay'],
  ['light-surface-void', '.light', '--color-surface-void'],
  ['light-surface-base', '.light', '--color-surface-base'],
  ['light-surface-raised', '.light', '--color-surface-raised'],
  ['light-surface-elevated', '.light', '--color-surface-elevated'],
  ['light-surface-overlay', '.light', '--color-surface-overlay'],
  ['light-text-primary', '.light', '--color-text-primary'],
  ['light-text-secondary', '.light', '--color-text-secondary'],
  ['light-text-muted', '.light', '--color-text-muted'],
  ['light-border-subtle', '.light', '--color-border-subtle'],
  ['light-border-default', '.light', '--color-border-default'],
  ['light-border-strong', '.light', '--color-border-strong'],
  ['light-air-text', '.light', '--air-text'],
  ['text-primary', ':root', '--color-text-primary'],
  ['text-secondary', ':root', '--color-text-secondary'],
  ['text-muted', ':root', '--color-text-muted'],
  ['text-disabled', ':root', '--color-text-disabled'],
  ['border-subtle', ':root', '--color-border-subtle'],
  ['border-default', ':root', '--color-border-default'],
  ['border-strong', ':root', '--color-border-strong'],
  ['on-fill', ':root', '--color-on-fill'],
  ['ink', ':root', '--color-ink'],
  ['fire-300', ':root', '--color-fire-300'],
  ['fire-400', ':root', '--color-fire-400'],
  ['fire-500', ':root', '--color-fire-500'],
  ['fire-600', ':root', '--color-fire-600'],
  ['fire-glow', ':root', '--color-fire-glow'],
  ['fire-text', ':root', '--fire-text'],
  ['fire-link', ':root', '--fire-link'],
  ['water-300', ':root', '--color-water-300'],
  ['water-500', ':root', '--color-water-500'],
  ['water-600', ':root', '--color-water-600'],
  ['water-700', ':root', '--color-water-700'],
  ['water-glow', ':root', '--color-water-glow'],
  ['water-text', ':root', '--water-text'],
  ['earth-300', ':root', '--color-earth-300'],
  ['earth-500', ':root', '--color-earth-500'],
  ['earth-600', ':root', '--color-earth-600'],
  ['earth-700', ':root', '--color-earth-700'],
  ['earth-800', ':root', '--color-earth-800'],
  ['earth-glow', ':root', '--color-earth-glow'],
  ['earth-text', ':root', '--earth-text'],
  ['air-400', ':root', '--color-air-400'],
  ['air-500', ':root', '--color-air-500'],
  ['air-600', ':root', '--color-air-600'],
  ['air-700', ':root', '--color-air-700'],
  ['air-glow', ':root', '--color-air-glow'],
  ['air-text', ':root', '--air-text'],
  ['avatar-glow', ':root', '--color-avatar-glow'],
  ['avatar-text', ':root', '--avatar-text'],
  ['avatar-amber', ':root', '--color-avatar-amber'],
  ['danger-text', ':root', '--danger-text'],
];
for (const [k, scope, cssVar] of COLOR_MAP) assertCssMatch('colors', k, scope, cssVar);

for (const [k, cssVar] of [['sm', '--radius-sm'], ['md', '--radius-md'], ['lg', '--radius-lg'], ['xl', '--radius-xl'], ['full', '--radius-full']]) {
  assertCssMatch('rounded', k, ':root', cssVar);
}

for (const [k, cssVar] of [
  ['xs', '--space-1'], ['sm', '--space-2'], ['md', '--space-4'], ['lg', '--space-6'],
  ['xl', '--space-8'], ['2xl', '--space-12'], ['3xl', '--space-16'], ['section', '--gutter-section'],
  ['gutter', '--gutter-page'], ['max-width-content', '--max-width-content'], ['max-width-prose', '--max-width-prose'],
]) {
  assertCssMatch('spacing', k, ':root', cssVar);
}

const TYPO_CHECKS = [
  ['headline-display', 'fontSize', '--text-hero', (v) => v?.match(/,\s*([^,)]+)\)$/)?.[1]?.trim()],
  ['headline-display', 'fontWeight', '--weight-extrabold'],
  ['headline-display', 'lineHeight', '--leading-tight'],
  ['headline-display', 'letterSpacing', '--tracking-display'],
  ['headline-lg', 'fontSize', '--text-display'],
  ['headline-lg', 'fontWeight', '--weight-extrabold'],
  ['headline-md', 'fontSize', '--text-3xl'],
  ['headline-md', 'fontWeight', '--weight-bold'],
  ['headline-md', 'lineHeight', '--leading-snug'],
  ['headline-md', 'letterSpacing', '--tracking-display'],
  ['headline-sm', 'fontSize', '--text-2xl'],
  ['headline-xs', 'fontSize', '--text-xl'],
  ['brush-heading', 'lineHeight', '--leading-brush'],
  ['brush-heading', 'letterSpacing', '--tracking-brush'],
  ['body-lg', 'fontSize', '--text-md'],
  ['body-md', 'fontSize', '--text-base'],
  ['body-md', 'lineHeight', '--leading-relaxed'],
  ['body-sm', 'fontSize', '--text-sm'],
  ['label-md', 'fontSize', '--text-sm'],
  ['label-md', 'letterSpacing', '--tracking-label'],
  ['label-sm', 'fontSize', '--text-xs'],
  ['label-sm', 'letterSpacing', '--tracking-label'],
  ['code', 'fontSize', '--text-sm'],
  ['stat-value', 'fontSize', '--text-3xl'],
];
for (const [role, prop, cssVar, transform] of TYPO_CHECKS) {
  const actual = fm.typography?.[role]?.[prop];
  const rawCss = resolveCssVar(':root', cssVar);
  const expected = transform ? transform(rawCss) : rawCss;
  cssChecks++;
  if (!expected || String(actual).toLowerCase() !== String(expected).toLowerCase()) {
    problems.push(`Drift: typography.${role}.${prop} is "${actual}", but :root ${cssVar} resolves to "${expected}"`);
  }
}

// 4. Programmatic WCAG 2.1 AA contrast gate (>= 4.5:1)
const hexToRgb = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const lum = ([r, g, b]) => {
  const lin = (c) => { const s = c / 255; return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4); };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
};
const contrast = (h1, h2) => {
  const l1 = lum(hexToRgb(h1));
  const l2 = lum(hexToRgb(h2));
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
};

const DARK_TEXT_KEYS = ['text-primary', 'text-secondary', 'text-muted', 'water-text', 'earth-text', 'air-text', 'avatar-text'];
const DARK_SURFACES = ['surface-void', 'surface-base', 'surface-raised', 'surface-elevated', 'surface-overlay'];
let contrastChecks = 0;
for (const tk of DARK_TEXT_KEYS) {
  const fg = fm.colors?.[tk];
  if (!isHex(fg)) continue;
  for (const sk of DARK_SURFACES) {
    const bg = fm.colors?.[sk];
    if (!isHex(bg)) continue;
    contrastChecks++;
    const cr = contrast(fg, bg);
    if (cr < 4.5) problems.push(`WCAG AA contrast fail: colors.${tk} (${fg}) on colors.${sk} (${bg}) is ${cr.toFixed(2)}:1 (< 4.5:1)`);
  }
}

// True Fire red (#dd3333) avoids salmon-pink shift: AA normal (>= 4.5:1) on void,
// AA large (>= 3.0:1) on base..elevated; small text on raised dark cards uses neutral primary ink.
const DARK_FIRE_TEXT_KEYS = ['fire-text', 'fire-link', 'danger-text'];
const DARK_FIRE_LARGE_SURFACES = ['surface-base', 'surface-raised', 'surface-elevated'];
for (const tk of DARK_FIRE_TEXT_KEYS) {
  const fg = fm.colors?.[tk];
  if (!isHex(fg)) continue;
  const voidBg = fm.colors?.['surface-void'];
  if (isHex(voidBg)) {
    contrastChecks++;
    const cr = contrast(fg, voidBg);
    if (cr < 4.5) problems.push(`WCAG AA contrast fail: colors.${tk} (${fg}) on colors.surface-void (${voidBg}) is ${cr.toFixed(2)}:1 (< 4.5:1)`);
  }
  for (const sk of DARK_FIRE_LARGE_SURFACES) {
    const bg = fm.colors?.[sk];
    if (!isHex(bg)) continue;
    contrastChecks++;
    const cr = contrast(fg, bg);
    if (cr < 3.0) problems.push(`WCAG AA large-text contrast fail: colors.${tk} (${fg}) on colors.${sk} (${bg}) is ${cr.toFixed(2)}:1 (< 3.0:1)`);
  }
}

const LIGHT_TEXT_KEYS = ['light-text-primary', 'light-text-secondary', 'light-text-muted', 'fire-500', 'water-700', 'earth-700', 'light-air-text'];
const LIGHT_SURFACES = ['light-surface-void', 'light-surface-base', 'light-surface-raised', 'light-surface-elevated', 'light-surface-overlay'];
for (const tk of LIGHT_TEXT_KEYS) {
  const fg = fm.colors?.[tk];
  if (!isHex(fg)) continue;
  for (const sk of LIGHT_SURFACES) {
    const bg = fm.colors?.[sk];
    if (!isHex(bg)) continue;
    contrastChecks++;
    const cr = contrast(fg, bg);
    if (cr < 4.5) problems.push(`WCAG AA contrast fail (light): colors.${tk} (${fg}) on ${sk} (${bg}) is ${cr.toFixed(2)}:1 (< 4.5:1)`);
  }
}

// 4b. Surface tier luminance separation gate
const DARK_TIERS = ['surface-void', 'surface-base', 'surface-raised', 'surface-elevated', 'surface-overlay'];
for (let i = 0; i < DARK_TIERS.length - 1; i++) {
  const a = fm.colors?.[DARK_TIERS[i]];
  const b = fm.colors?.[DARK_TIERS[i + 1]];
  if (!isHex(a) || !isHex(b)) continue;
  const sep = contrast(a, b);
  if (sep < 1.08) problems.push(`Surface separation too narrow (dark): ${DARK_TIERS[i]} (${a}) -> ${DARK_TIERS[i + 1]} (${b}) is ${sep.toFixed(2)}:1 (< 1.08:1)`);
}
for (let i = 0; i < LIGHT_SURFACES.length - 1; i++) {
  const a = fm.colors?.[LIGHT_SURFACES[i]];
  const b = fm.colors?.[LIGHT_SURFACES[i + 1]];
  if (!isHex(a) || !isHex(b)) continue;
  const sep = contrast(a, b);
  if (sep < 1.05) problems.push(`Surface separation too narrow (light): ${LIGHT_SURFACES[i]} (${a}) -> ${LIGHT_SURFACES[i + 1]} (${b}) is ${sep.toFixed(2)}:1 (< 1.05:1)`);
}

// 5. Provenance & SKILL.md parity check (awesome-design-skills format)
if (!seenHeadings.has('Source & Provenance')) {
  problems.push('DESIGN.md missing required `## Source & Provenance` section');
}

const skillPath = join(root, 'skills/elemental-design/SKILL.md');
if (!existsSync(skillPath)) {
  problems.push('Missing universal skill file: skills/elemental-design/SKILL.md');
} else {
  const skillRaw = readFileSync(skillPath, 'utf8').replace(/\r\n/g, '\n');
  const sLines = skillRaw.split('\n');
  const sEnd = sLines[0]?.trim() === '---' ? sLines.indexOf('---', 1) : -1;
  if (sEnd < 0) {
    problems.push('skills/elemental-design/SKILL.md: missing YAML front matter');
  } else {
    const sFm = parseFrontMatter(sLines.slice(1, sEnd));
    for (const req of ['name', 'description', 'license', 'metadata']) {
      if (!(req in sFm)) problems.push(`SKILL.md front matter missing required key \`${req}\``);
    }
    if (!sFm.metadata?.author || !sFm.metadata?.source) {
      problems.push('SKILL.md front matter `metadata` must include `author` and `source`');
    }
    if (!skillRaw.includes('<!-- TYPEUI_SH_MANAGED_START -->') || !skillRaw.includes('<!-- TYPEUI_SH_MANAGED_END -->')) {
      problems.push('SKILL.md missing TYPEUI_SH_MANAGED_START / TYPEUI_SH_MANAGED_END markers');
    }
    const SKILL_SECTIONS = ['Mission', 'Brand', 'Style Foundations', 'Accessibility', 'Writing Tone', 'Rules: Do', "Rules: Don't", 'Expected Behavior', 'Quality Gates'];
    for (const sec of SKILL_SECTIONS) {
      if (!new RegExp(`^##\\s+${sec.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*$`, 'm').test(skillRaw)) {
        problems.push(`SKILL.md missing required section \`## ${sec}\``);
      }
    }
    const tokMatch = skillRaw.match(/Tokens:\s*([^\n]+)/);
    if (!tokMatch) {
      problems.push('SKILL.md `## Style Foundations` missing `Tokens:` hex mapping line');
    } else {
      const pairs = Object.fromEntries([...tokMatch[1].matchAll(/([a-z]+)=(#[0-9a-fA-F]{6})/g)].map((m) => [m[1], m[2].toLowerCase()]));
      const expectedSkillMap = [
        ['primary', 'primary'],
        ['secondary', 'secondary'],
        ['success', 'tertiary'],
        ['warning', 'air-500'],
        ['danger', 'error'],
        ['surface', 'surface'],
        ['text', 'on-surface'],
      ];
      for (const [sKey, dKey] of expectedSkillMap) {
        const dVal = fm.colors?.[dKey]?.toLowerCase();
        if (!pairs[sKey]) problems.push(`SKILL.md Tokens line missing \`${sKey}=\``);
        else if (pairs[sKey] !== dVal) problems.push(`SKILL.md drift: ${sKey}=${pairs[sKey]} !== DESIGN.md colors.${dKey}=${dVal}`);
      }
    }

    // Validate SKILL.md typography scale, fonts, weights, and spacing scale against DESIGN.md
    const toPx = (dim) => {
      const m = String(dim).match(/^(-?\d+(?:\.\d+)?)(rem|px)$/);
      if (!m) return null;
      const n = Number(m[1]);
      return m[2] === 'rem' ? Number((n * 16).toFixed(2)) : n;
    };
    const expectedTypePx = [...new Set(Object.values(fm.typography || {}).map((t) => toPx(t.fontSize)).filter((n) => n !== null))].sort((a, b) => a - b).join('/');
    const typeLine = skillRaw.match(/Typography scale:\s*([0-9./]+)/);
    if (!typeLine) problems.push('SKILL.md missing `Typography scale:`');
    else if (typeLine[1] !== expectedTypePx) problems.push(`SKILL.md drift: Typography scale ${typeLine[1]} !== DESIGN.md ${expectedTypePx}`);

    const fontsLine = skillRaw.match(/Fonts:\s*([^\n|]+)/);
    if (!fontsLine) {
      problems.push('SKILL.md missing `Fonts:`');
    } else {
      const fontMap = Object.fromEntries([...fontsLine[1].matchAll(/([a-z]+)=([^,|]+)/g)].map((m) => [m[1].trim(), m[2].trim()]));
      for (const [fKey, role] of [['primary', 'body-md'], ['display', 'headline-display'], ['brush', 'brush-heading'], ['mono', 'code']]) {
        const expFont = fm.typography?.[role]?.fontFamily;
        if (!fontMap[fKey]) problems.push(`SKILL.md Fonts missing \`${fKey}=\``);
        else if (fontMap[fKey] !== expFont) problems.push(`SKILL.md drift: Fonts.${fKey}=${fontMap[fKey]} !== DESIGN.md typography.${role}.fontFamily=${expFont}`);
      }
    }

    const expectedWeights = [...new Set(Object.values(fm.typography || {}).map((t) => Number(t.fontWeight)).filter((n) => !Number.isNaN(n)))].sort((a, b) => a - b).join(', ');
    const weightsLine = skillRaw.match(/weights=([^\n]+)/);
    if (!weightsLine) problems.push('SKILL.md missing `weights=`');
    else if (weightsLine[1].trim() !== expectedWeights) problems.push(`SKILL.md drift: weights=${weightsLine[1].trim()} !== DESIGN.md ${expectedWeights}`);

    const expectedSpacePx = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', 'section'].map((k) => toPx(fm.spacing?.[k])).filter((n) => n !== null).join('/');
    const spaceLine = skillRaw.match(/Spacing scale:[^\n|]*\|\s*([0-9./]+)/);
    if (!spaceLine) problems.push('SKILL.md missing `Spacing scale:` numeric ladder');
    else if (spaceLine[1] !== expectedSpacePx) problems.push(`SKILL.md drift: Spacing scale ${spaceLine[1]} !== DESIGN.md ${expectedSpacePx}`);
  }
}

const BUTTON_FILL_CHECKS = [
  ['on-fill', 'fire-500'],
  ['on-fill', 'fire-400'],
  ['on-fill', 'water-700'],
  ['on-fill', 'water-600'],
  ['on-fill', 'earth-800'],
  ['on-fill', 'earth-700'],
  ['ink', 'air-600'],
  ['ink', 'air-500'],
];
for (const [fgKey, bgKey] of BUTTON_FILL_CHECKS) {
  const fg = fm.colors?.[fgKey];
  const bg = fm.colors?.[bgKey];
  if (!isHex(fg) || !isHex(bg)) continue;
  contrastChecks++;
  const cr = contrast(fg, bg);
  if (cr < 4.5) problems.push(`WCAG AA button contrast fail: colors.${fgKey} (${fg}) on colors.${bgKey} (${bg}) is ${cr.toFixed(2)}:1 (< 4.5:1)`);
}

if (problems.length) {
  console.error(`DESIGN.md check: ${problems.length} problem(s)\n  ${problems.join('\n  ')}`);
  process.exit(1);
}

const tokenCount = Object.keys(fm.colors || {}).length + Object.keys(fm.typography || {}).length + Object.keys(fm.rounded || {}).length + Object.keys(fm.spacing || {}).length + Object.keys(fm.components || {}).length;
console.log(`DESIGN.md valid (${tokenCount} tokens, ${refCount} refs, ${headingOrder.length} sections, ${cssChecks} CSS parity checks, ${contrastChecks} WCAG AA contrast checks).`);
