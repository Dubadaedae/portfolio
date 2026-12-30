/* Font check. Runs before every build and stops it when a font is not from the design system.
   Run it alone with: npm run check:fonts

   Rules:
   1. Every font size is a --ds-size-* token, and every font weight is a --ds-w-* token.
   2. The token exists in src/styles/tokens.css.
   3. Black (900) is never used with a small text size (under about 20px).
   4. Every size token is listed in the Type table in DESIGN.md.
   5. The 20px reading size is only for long pages (READING_FILES below). Other paragraphs are 18px.
   6. Every size token is an even number of px. Big sizes that grow use round(..., 2px).
   7. Every line height is a --ds-lh-* token, and each token is an even number of px. A plain number like 1.1 also needs round(..., 2px).
   8. Where a size is set, the line height is set too, so a wrong one is never picked up from the text around it.

   A real exception needs a reason, in a comment on the same line or the line above:
   "font-exception: why". */
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const read = (file) => readFileSync(join(root, file), 'utf8').replace(/\r\n/g, '\n');
const tokens = read('src/styles/tokens.css');
const known = new Set([...tokens.matchAll(/(--ds-(?:size|w|lh)-[\w-]+)\s*:/g)].map((m) => m[1]));
const SMALL = ['lead', 'body', 'read', 'small', 'caption', 'label'];
const READING_FILES = ['src/components/ds/Prose.astro', 'src/components/CaseStudyHead.astro', 'src/pages/work/[slug].astro', 'src/pages/design-system/index.astro', 'src/styles/global.css'];
const problems = [];
const exceptions = [];

const files = readdirSync(join(root, 'src'), { recursive: true })
  .map((f) => `src/${f.replaceAll('\\', '/')}`)
  .filter((f) => /\.(astro|css|ts|js|html|svg)$/.test(f) && f !== 'src/styles/tokens.css');

for (const file of files) {
  const text = read(file);
  const lines = text.split('\n');
  // Blank out comments but keep the line breaks, so line numbers stay right.
  const code = text.replace(/\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->/g, (c) => c.replace(/[^\n]/g, ' '));

  if (!READING_FILES.includes(file)) {
    code.split('\n').forEach((line, i) => {
      if (/--ds-size-read\b|\bt-read\b/.test(line)) problems.push(`${file}:${i + 1}  the 20px reading size is only for case studies. Use --ds-size-body (18px)`);
    });
  }

  // Line heights: only tokens, and always next to a size.
  code.split('\n').forEach((line, i) => {
    if (/font-exception:/.test(lines[i] + (lines[i - 1] ?? ''))) return;
    const lh = line.match(/line-height\s*:\s*([^;}"'`]+)/)?.[1].trim();
    if (lh && lh !== 'inherit' && !/^var\(--ds-lh-[\w-]+\)$/.test(lh)) problems.push(`${file}:${i + 1}  line height is typed in: ${lh}. Use a --ds-lh-* token`);
    for (const [, name] of line.matchAll(/var\((--ds-lh-[\w-]+)\)/g)) if (!known.has(name)) problems.push(`${file}:${i + 1}  ${name} does not exist in tokens.css`);
  });
  for (const m of code.matchAll(/\{([^{}]*)\}/g)) {
    const at = m[1].search(/font(?:-size)?\s*:\s*[^;}]*var\(--ds-size-/);
    if (at < 0 || /--ds-lh-|line-height\s*:/.test(m[1])) continue;
    problems.push(`${file}:${code.slice(0, m.index + 1 + at).split('\n').length}  a size without a line height. Add line-height: var(--ds-lh-*)`);
  }

  const found = /(?<![\w-])(?:font(-size|-weight)?\s*:|(font-size|font-weight)=|(fontSize|fontWeight)\s*[:=])\s*["'`]?([^;}"'`\n]+)/g;
  for (const m of code.matchAll(found)) {
    const kind = (m[1] ?? m[2] ?? m[3] ?? '').toLowerCase();
    const value = m[4].trim();
    if (/^(inherit|unset|initial)$/.test(value)) continue;

    const n = code.slice(0, m.index).split('\n').length;
    const reason = [lines[n - 1], lines[n - 2] ?? ''].map((l) => l.match(/font-exception:\s*(.+?)\s*(\*\/|$)/)?.[1]).find(Boolean);
    if (reason) { exceptions.push(`${file}:${n}  ${reason}`); continue; }

    const add = (why) => problems.push(`${file}:${n}  ${why}\n      ${m[0].trim()}`);
    const size = value.match(/var\((--ds-size-[\w-]+)\)/)?.[1];
    const lh = value.match(/var\((--ds-lh-[\w-]+)\)/)?.[1];
    const weight = value.match(/var\((--ds-w-[\w-]+)\)/)?.[1];
    for (const name of [size, weight, lh]) if (name && !known.has(name)) add(`${name} does not exist in tokens.css`);

    // What is left after the tokens and the line height must not contain a typed-in number.
    const rest = value.replace(/var\(--ds-[\w-]+\)/g, '');
    if (kind.includes('weight')) {
      if (!weight) add('font weight is not a --ds-w-* token');
    } else if (!size || /\d/.test(rest)) {
      add('font size or weight is typed in, not a token');
    }
    if (size && weight === '--ds-w-black' && SMALL.includes(size.replace('--ds-size-', ''))) add('Black (900) is too heavy for this small size');
  }
}

// Every px value in a size or line height token must be even.
for (const [, name, raw] of tokens.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/(--ds-(?:size|lh)-[\w-]+)\s*:\s*([^;]+);/g)) {
  const bad = [...raw.matchAll(/([\d.]+)(rem|px)\b/g)].filter(([, n, unit]) => (unit === 'rem' ? n * 16 : +n) % 2 !== 0);
  if (bad.length) problems.push(`src/styles/tokens.css  ${name}: ${bad.map((b) => b[0]).join(', ')} is not an even number of px`);
  if (name.startsWith('--ds-lh-') && /^[\d.]+$/.test(raw.trim())) {
    if (+raw < 1) problems.push(`src/styles/tokens.css  ${name}: a line height is never under 1`);
    if (!new RegExp(`${name}:\\s*round\\(`).test(tokens)) problems.push(`src/styles/tokens.css  ${name} has no round(..., 2px), so it can land on an odd number`);
  }
  if (/^clamp/.test(raw) && !new RegExp(`${name}:\\s*round\\(`).test(tokens)) problems.push(`src/styles/tokens.css  ${name} grows without round(..., 2px), so it can land on an odd size`);
}

const design = read('DESIGN.md');
for (const name of known) {
  if (name.startsWith('--ds-size-') && !design.includes(`| \`${name}\` |`)) problems.push(`DESIGN.md  ${name} is missing from the Type table`);
}

if (problems.length) {
  console.error(`\nFont check: ${problems.length} problem(s). Use an existing token from src/styles/tokens.css.\n`);
  for (const p of problems) console.error(`  - ${p}`);
  console.error('');
  process.exit(1);
}
console.log(`Font check: OK. ${files.length} files, ${exceptions.length} allowed exceptions:`);
for (const e of exceptions) console.log(`  - ${e}`);
