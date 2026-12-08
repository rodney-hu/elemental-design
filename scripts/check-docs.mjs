/* Fails when:
   1. A component prop is undocumented (missing /** doc comment *\/ or .prompt.md mention),
   2. Root `decisions.md` is missing or has no dated entries,
   3. `README.md` or `design-system/readme.md` repeats raw `#hex` token values (DESIGN.md is the single source),
   4. `README.md` omits required links (`DESIGN.md`, `decisions.md`, `skills/elemental-design/SKILL.md`) or uses relative-path / file-copy install instructions.
   Runs before every build. */
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = process.env.ELEMENTAL_ROOT || fileURLToPath(new URL('..', import.meta.url));
const dir = join(root, 'design-system/components/');
// Plain-language props that read naturally without a mention.
const SKIP = new Set(['children', 'value', 'label', 'header']);
const problems = [];

for (const group of readdirSync(dir, { withFileTypes: true }).filter((d) => d.isDirectory())) {
  for (const file of readdirSync(join(dir, group.name)).filter((f) => f.endsWith('.d.ts'))) {
    const lines = readFileSync(join(dir, group.name, file), 'utf8').split('\n');
    const notes = join(dir, group.name, file.replace('.d.ts', '.prompt.md'));
    const prompt = existsSync(notes) ? readFileSync(notes, 'utf8') : '';
    if (!prompt) problems.push(`${group.name}/${file}: no .prompt.md`);
    lines.forEach((line, i) => {
      const m = line.match(/^\s+([a-zA-Z]+)\??:/);
      if (!m) return;
      const name = m[1];
      if (name !== 'children' && !lines[i - 1].trim().endsWith('*/')) problems.push(`${group.name}/${file}: \`${name}\` has no doc comment`);
      if (!SKIP.has(name) && prompt && !prompt.includes(name)) problems.push(`${group.name}/${file.replace('.d.ts', '.prompt.md')}: \`${name}\` is never mentioned`);
    });
  }
}

const decisionsPath = join(root, 'decisions.md');
if (!existsSync(decisionsPath)) {
  problems.push('decisions.md missing at repo root');
} else {
  const dec = readFileSync(decisionsPath, 'utf8');
  if (!/^##\s+\d{4}-\d{2}-\d{2}\b/m.test(dec)) {
    problems.push('decisions.md must contain at least one dated `## YYYY-MM-DD` entry');
  }
}

for (const rel of ['README.md', 'design-system/readme.md']) {
  const txt = readFileSync(join(root, rel), 'utf8');
  const hexes = txt.match(/#[0-9a-fA-F]{3,8}\b/g);
  if (hexes) {
    problems.push(`${rel}: repeats ${hexes.length} raw hex literal(s) (${[...new Set(hexes)].join(', ')}); reference DESIGN.md tokens instead`);
  }
}

const readme = readFileSync(join(root, 'README.md'), 'utf8');
for (const reqLink of ['DESIGN.md', 'decisions.md', 'skills/elemental-design/SKILL.md']) {
  if (!readme.includes(reqLink)) {
    problems.push(`README.md: missing link/reference to \`${reqLink}\``);
  }
}
if (/\.\/path\/to\/elemental-design|copy `src\/fonts\/`/i.test(readme)) {
  problems.push('README.md: contains relative-path or manual font-copy install instruction; use package imports');
}

if (problems.length) {
  console.error(`Docs: ${problems.length} gap(s)\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log('Docs complete: props, decisions.md, required doc links, and package-import READMEs verified.');
