/* Token check. Runs before every build and stops it when a color, a space or a corner is not from the design system.
   Run it together with the font check: npm run check:design

   Rules:
   1. Colors: no typed-in colors (#hex, rgb(), white...). Use a --ds-* color token. --p-* names stay inside tokens.css.
   2. Space: margin, padding and gap use --ds-space-* or --ds-gutter, not px or rem.
      em is fine: it follows the size of the letters, like the space between an icon and its title.
      1px and 2px inside calc() are fine: they make up for the thickness of a border.
   3. Corners: border-radius uses --ds-radius-*. 50% (a circle), 0 and inherit are fine.
   4. Every --ds-space-* and --ds-radius-* name exists in tokens.css.

   It cannot tell if a token is the right one for its job. People still have to check that.

   A real exception needs a reason, in a comment on the same line or the line above:
   "space-exception: why", "color-exception: why" or "radius-exception: why". */
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const read = (file) => readFileSync(join(root, file), 'utf8').replace(/\r\n/g, '\n');
const known = new Set([...read('src/styles/tokens.css').matchAll(/(--ds-[\w-]+)\s*:/g)].map((m) => m[1]));
const NAMED = 'white|black|red|green|blue|yellow|orange|purple|pink|gray|grey|gold|silver|brown|navy|teal|violet|indigo';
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

  const each = (pattern, kind, test) => {
    for (const m of code.matchAll(pattern)) {
      const message = test(m);
      if (!message) continue;
      const line = code.slice(0, m.index).split('\n').length;
      const near = `${lines[line - 2] ?? ''}\n${lines[line - 1]}`;
      const why = near.match(new RegExp(`${kind}-exception:\\s*(\\S[^\\n]*?)\\s*(?:\\*/|-->|\\n|$)`));
      if (why) exceptions.push(`${file}:${line}  ${why[1]}`);
      else problems.push(`${file}:${line}  "${m[0].trim()}"  ${message}`);
    }
  };

  each(/(?<!href=["'])(?<![\w&])#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![\w-])/gi, 'color', () => 'typed-in color. Use a --ds-* color token');
  each(/\b(?:rgba?|hsla?|hwb|oklch|oklab|lab|lch)\(\s*[\d.]+[^)]*\)/gi, 'color', () => 'typed-in color. Use a --ds-* color token');
  each(new RegExp(`(?<![\\w-])(?:color|background|background-color|fill|stroke|border(?:-[a-z]+)*|outline|box-shadow)\\s*[:=]\\s*["']?[^;}"'\\n]*(?<![\\w-])(?:${NAMED})(?![\\w-])`, 'g'), 'color', () => 'typed-in color. Use a --ds-* color token');
  each(/var\(\s*--p-[\w-]+/g, 'color', () => 'raw palette name. Use a --ds-* token');

  each(/(?<![\w-])(?:margin|padding|gap|row-gap|column-gap)(?:-[a-z-]+)?\s*:\s*[^;}"'`\n]+/g, 'space', (m) => {
    const value = m[0].replace(/calc\((?:[^()]|\([^()]*\))*\)/g, (c) => c.replace(/(?<![\w.])[12]px\b/g, ''));
    return /(?<![\w.-])-?(?!0(?:px|rem)\b)[\d.]+(?:px|rem)\b/.test(value) && 'typed-in space. Use --ds-space-1 to 9 (4, 8, 12, 16, 24, 32, 48, 72, 96px)';
  });

  each(/(?<![\w-])border(?:-[a-z]+)*-radius\s*:\s*([^;}"'`\n]+)/g, 'radius', (m) => {
    const value = m[1].replace(/var\(--ds-radius-[\w-]+\)/g, '').trim();
    return value && !/^(?:(?:0|50%|inherit)\s*)+$/.test(value) && 'typed-in corner. Use --ds-radius-s, -m or -pill';
  });
  each(/var\(\s*(--ds-(?:space|radius)-[\w-]+)/g, 'space', (m) => !known.has(m[1]) && 'this token does not exist in tokens.css');
}

if (problems.length) {
  console.error(`\nToken check: ${problems.length} problem(s). Use an existing token from src/styles/tokens.css.\n`);
  for (const p of problems) console.error(`  - ${p}`);
  console.error('');
  process.exit(1);
}
console.log(`Token check: OK. ${files.length} files, ${exceptions.length} allowed exceptions:`);
for (const e of exceptions) console.log(`  - ${e}`);
