#!/usr/bin/env node
/* Elemental Design Consumer Guard CLI
   Scans a consuming project's source tree (`npx elemental-check ./src`) for
   token drift, literal colors, arbitrary Tailwind values, raw motion literals,
   disallowed icon/emoji usage, inline .brush spans, and ::before conflicts.
   Zero external dependencies. Scoped escape hatch:
     // elemental-check-allow: <rule> (<reason>)
*/
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
if (args.includes('--help') || args.includes('-h')) {
  console.log('Usage: elemental-check [targetDir]\nScans consumer source files (default: ./src) against Elemental Design rules.');
  process.exit(0);
}

const pkgRoot = fileURLToPath(new URL('..', import.meta.url));
const targetDir = resolve(process.cwd(), args[0] || 'src');
if (!existsSync(targetDir) || !statSync(targetDir).isDirectory()) {
  console.error(`elemental-check: target directory not found: ${targetDir}`);
  process.exit(1);
}

const SKIP_DIRS = new Set(['node_modules', 'dist', '.git', '.next', 'build', 'coverage']);
function walk(dir, exts) {
  const out = [];
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) {
      if (!SKIP_DIRS.has(e.name)) out.push(...walk(p, exts));
    } else if (!e.name.endsWith('.d.ts') && exts.some((ext) => e.name.endsWith(ext))) {
      out.push(p);
    }
  }
  return out;
}

function collectDeclaredVars(files) {
  const set = new Set();
  for (const f of files) {
    const css = readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    for (const [, name] of css.matchAll(/(--[a-zA-Z0-9-]+)\s*:/g)) set.add(name);
  }
  return set;
}

// Known tokens from Elemental Design package + any consumer-declared tokens
const elementalTokens = collectDeclaredVars(
  readdirSync(join(pkgRoot, 'design-system/tokens')).filter((f) => f.endsWith('.css')).map((f) => join(pkgRoot, 'design-system/tokens', f))
);
const sourceFiles = walk(targetDir, ['.css', '.js', '.jsx', '.ts', '.tsx']);
const consumerCssFiles = sourceFiles.filter((f) => f.endsWith('.css'));
const consumerDeclared = collectDeclaredVars(consumerCssFiles);
const knownTokens = new Set([...elementalTokens, ...consumerDeclared]);

const ELEMENTAL_PREFIX_RE = /^--(?:color|space|radius|duration|dur|ease|text|font|shadow|surface|fire|water|earth|air|avatar|aether|danger|leading|tracking|weight|gutter|max-width|glow|elevation|glass|grain|edge-light|spotlight|fill|ui|motion|travel|choreo|field)-/;
const LEGACY_ANIM_RE = /\b(?:ember-flicker|ember-pulse|water-flow|earth-rumble|avatar-state-cycle|tide|air-float|animate-ember|animate-earth-rumble|animate-avatar-state|animate-air-float|animate-water-flow)\b/;
const LAYOUT_ANIM_PROPS = new Set([
  'width', 'height', 'top', 'right', 'bottom', 'left',
  'margin', 'margin-top', 'margin-right', 'margin-bottom', 'margin-left',
  'padding', 'padding-top', 'padding-right', 'padding-bottom', 'padding-left',
  'border-width', 'font-size',
]);
const OMITTED_TRANSITION_PROP_RE = /^(?:var\(--duration|calc\(|0?\.\d+s\b|\d+ms\b|\d+s\b)/;
const SCALE_ZERO_RE = /(?<![a-zA-Z-])scale\(\s*0(?:\s*,\s*0)?\s*\)/;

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

function parseAllow(line) {
  if (!line) return new Set();
  const m = line.match(/elemental-check-allow:\s*([a-z0-9,-]+)\s*\([^)]+\)/);
  return m ? new Set(m[1].split(',').map((s) => s.trim())) : new Set();
}

function isAllowed(rawLines, idx, rule) {
  return parseAllow(rawLines[idx]).has(rule) || parseAllow(rawLines[idx - 1]).has(rule);
}

const problems = [];
function report(rel, ln, rule, msg, rawLines) {
  if (isAllowed(rawLines, ln - 1, rule)) return;
  problems.push(`${rel}:${ln} [${rule}]: ${msg}`);
}

for (const file of sourceFiles) {
  const rel = relative(process.cwd(), file);
  const raw = readFileSync(file, 'utf8');
  const rawLines = raw.split('\n');
  const isCss = file.endsWith('.css');

  if (isCss) {
    // Strip CSS block comments preserving line numbers
    const stripped = raw.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '));
    const lines = stripped.split('\n');
    let inKeyframes = false;
    let kfDepth = 0;
    lines.forEach((line, i) => {
      const ln = i + 1;
      const legHdr = line.match(/@keyframes\s+([a-zA-Z0-9_-]+)/);
      if (legHdr) {
        const legMatch = legHdr[1].match(LEGACY_ANIM_RE);
        if (legMatch) report(rel, ln, 'no-legacy-animation', `deprecated legacy @keyframes \`${legMatch[0]}\``, rawLines);
      }
      if (!inKeyframes && /@keyframes\b/.test(line)) {
        inKeyframes = true;
        kfDepth = 0;
      }
      const opens = (line.match(/\{/g) || []).length;
      const closes = (line.match(/\}/g) || []).length;
      const wasInKeyframes = inKeyframes;
      if (inKeyframes) {
        kfDepth += opens - closes;
      }
      for (const [, prop, val] of line.matchAll(/(?:^|[;{])\s*([a-zA-Z_-]+)\s*:\s*([^;{}]+)/g)) {
        const propLower = prop.toLowerCase();
        if (prop.startsWith('--') || prop.includes('mask')) continue;
        if (/#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b/.test(val)) {
          report(rel, ln, 'no-hex', `literal hex color in \`${prop}\``, rawLines);
        }
        if (/rgba?\((?!\s*var\()[^)]*\)/.test(val)) {
          report(rel, ln, 'no-rgba', `literal rgb/rgba color in \`${prop}\``, rawLines);
        }
        if (/^(?:transition|animation)$/.test(propLower)) {
          const cleaned = val.replace(/var\([^)]*\)/g, '');
          if (/\b0?\.\d+s\b|\b\d+ms\b|\bease(?:-in|-out|-in-out)?\b/.test(cleaned)) {
            report(rel, ln, 'no-raw-motion', `raw motion literal in \`${prop}\``, rawLines);
          }
          const leg = val.match(LEGACY_ANIM_RE);
          if (leg) {
            report(rel, ln, 'no-legacy-animation', `deprecated legacy animation \`${leg[0]}\` in \`${prop}\``, rawLines);
          }
        }
        if (propLower === 'transition' && !/^(?:none|initial|inherit|unset)$/i.test(val.trim())) {
          for (const rawItem of splitTopLevelCommas(val)) {
            const firstToken = rawItem.trim().split(/\s+/)[0]?.toLowerCase() || '';
            if (firstToken === 'all' || OMITTED_TRANSITION_PROP_RE.test(firstToken)) {
              report(rel, ln, 'no-transition-all', `disallowed \`transition: all\` or omitted property in \`${prop}\``, rawLines);
            } else if (LAYOUT_ANIM_PROPS.has(firstToken)) {
              report(rel, ln, 'no-layout-animation', `transition animates layout property \`${firstToken}\``, rawLines);
            }
          }
        }
        if (propLower === 'transition-property' && !/^(?:none|initial|inherit|unset)$/i.test(val.trim())) {
          for (const rawItem of splitTopLevelCommas(val)) {
            const tok = rawItem.trim().toLowerCase();
            if (tok === 'all') report(rel, ln, 'no-transition-all', 'disallowed `transition-property: all`', rawLines);
            if (LAYOUT_ANIM_PROPS.has(tok)) report(rel, ln, 'no-layout-animation', `transition-property animates layout property \`${tok}\``, rawLines);
          }
        }
        if (wasInKeyframes && LAYOUT_ANIM_PROPS.has(propLower)) {
          report(rel, ln, 'no-layout-animation', `@keyframes animates layout property \`${propLower}\``, rawLines);
        }
        if (SCALE_ZERO_RE.test(val)) {
          report(rel, ln, 'no-scale-zero', 'disallowed `scale(0)`; start from scale(0.9-0.97)', rawLines);
        }
        for (const [, tok] of val.matchAll(/var\(\s*(--[a-zA-Z0-9-]+)\s*[,)]/g)) {
          if (ELEMENTAL_PREFIX_RE.test(tok) && !knownTokens.has(tok)) {
            report(rel, ln, 'known-token', `unknown Elemental token \`${tok}\``, rawLines);
          }
        }
      }
      if (inKeyframes && kfDepth <= 0 && (opens > 0 || closes > 0)) {
        inKeyframes = false;
        kfDepth = 0;
      }
    });
  } else {
    // Strip JS/JSX block + single-line comments preserving line numbers
    const stripped = raw
      .replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '))
      .replace(/(^|[^:])\/\/[^\n]*/g, '$1');
    const lines = stripped.split('\n');
    lines.forEach((line, i) => {
      const ln = i + 1;
      if (!/\b(?:href|to|id)\s*=/.test(line) && /(?:^|[\s:'"`(,])#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b/.test(line)) {
        report(rel, ln, 'no-hex', 'hand-typed hex color literal', rawLines);
      }
      if (/rgba?\((?!\s*var\()[^)]*\)/.test(line)) {
        report(rel, ln, 'no-rgba', 'hand-typed rgb/rgba literal', rawLines);
      }
      if (/\b(?:bg|text|border|p|px|py|m|mx|my|w|h|gap|rounded|shadow)-\[[^\]]+\]/.test(line) || /\b(?:white|black)\/\d+/.test(line)) {
        report(rel, ln, 'no-arbitrary', 'arbitrary Tailwind value or white/black opacity literal', rawLines);
      }
      if (/\btransition-all\b/.test(line)) {
        report(rel, ln, 'no-transition-all', 'Tailwind `transition-all` is disallowed; name exact properties', rawLines);
      }
      if (/\bscale-0\b/.test(line) || SCALE_ZERO_RE.test(line)) {
        report(rel, ln, 'no-scale-zero', 'disallowed `scale(0)` / `scale-0`; start from scale(0.9-0.97)', rawLines);
      }
      for (const [, tok] of line.matchAll(/var\(\s*(--[a-zA-Z0-9-]+)\s*[,)]/g)) {
        if (ELEMENTAL_PREFIX_RE.test(tok) && !knownTokens.has(tok)) {
          report(rel, ln, 'known-token', `unknown Elemental token \`${tok}\``, rawLines);
        }
      }
      if (/from\s+['"](?:lucide-react|react-icons|@heroicons|@fortawesome|react-feather)/.test(line)) {
        report(rel, ln, 'no-icons-emoji', 'external icon library import is disallowed', rawLines);
      }
      if (/\p{Extended_Pictographic}/u.test(line)) {
        report(rel, ln, 'no-icons-emoji', 'emoji glyph in UI source is disallowed', rawLines);
      }
      if (/<span\b[^>]*\bclassName\s*=\s*["'][^"']*\bbrush\b/.test(line)) {
        report(rel, ln, 'no-inline-brush', 'inline <span className="...brush..."> breaks standalone .brush rule', rawLines);
      }
      const legJsx = line.match(LEGACY_ANIM_RE);
      if (legJsx) {
        report(rel, ln, 'no-legacy-animation', `deprecated legacy animation \`${legJsx[0]}\` is disallowed on default controls`, rawLines);
      }
      const staticCls = line.match(/className\s*=\s*["']([^"']+)["']/);
      if (staticCls) {
        const tokens = new Set(staticCls[1].split(/\s+/));
        const beforeMix = ['border-gradient', 'edge-light'].filter((k) => tokens.has(k));
        if (beforeMix.length > 1 || (beforeMix.length >= 1 && /\bdata-spotlight\b/.test(line) && !/\?/.test(line))) {
          report(rel, ln, 'no-before-conflict', 'combines ::before pseudo-element materials on one element', rawLines);
        }
      }
    });
  }
}

if (problems.length) {
  console.error(`elemental-check: ${problems.length} problem(s) in ${relative(process.cwd(), targetDir) || '.'}\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log(`elemental-check: ${sourceFiles.length} file(s) scanned in ${relative(process.cwd(), targetDir) || '.'}, 0 violations.`);
