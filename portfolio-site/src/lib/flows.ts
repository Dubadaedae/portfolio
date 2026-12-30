/* Flow ribbons: the 08 "before → after" drawing.
   Many thin light ribbons (before) become one thick violet band (after).
   Shapes are illustrative only. They never show real data.

   Pure functions: they work on the server (Decision.astro) and in the
   browser (Flow.astro measures its box, then draws). */

export type FlowKind = 'merge' | 'tangle' | 'braid' | 'apps' | 'clues' | 'talk';
export type Orient = 'h' | 'v';
export interface DecisionOption {
  label: string;
  note?: string;
  chosen?: boolean;
}

const BEFORE = ['var(--ds-before-1)', 'var(--ds-before-2)', 'var(--ds-before-3)', 'var(--ds-before-4)'];
const AFTER = 'var(--ds-after)';

export const TAU = Math.PI * 2;

type Point = [number, number];
type Mapper = (u: number, v: number) => Point;

/** Seeded random: the same seed draws the same shape on every visit. */
export function rng(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** u = along the flow (0 → 1), v = across it. */
const mapper = (o: Orient, W: number, H: number): Mapper =>
  o === 'v' ? (u, v) => [v * W, u * H] : (u, v) => [u * W, v * H];

function curve(m: Mapper, pts: Point[]): string {
  let s = '';
  pts.forEach((p, i) => {
    const [x, y] = m(p[0], p[1]);
    if (!i) { s += `M${x.toFixed(1)} ${y.toFixed(1)}`; return; }
    const q = pts[i - 1];
    const mu = (q[0] + p[0]) / 2;
    const a = m(mu, q[1]);
    const b = m(mu, p[1]);
    s += ` C${a[0].toFixed(1)} ${a[1].toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
  });
  return s;
}

const path = (d: string, stroke: string, w: number, i: number, extra = '') =>
  `<path class="ds-rib ${extra}" pathLength="1" d="${d}" stroke="${stroke}" stroke-width="${w}" style="--i:${i}"/>`;

/* The tangle: 7 thin threads, all the same thickness, that loop and pass over and under each
   other. Then each one settles into its own place, side by side, and turns purple. Together
   they are the "after" band: the complexity is organized, not deleted.
   Each thread: [middle, wave height, waves, wave start, loop size, loops, loop start].
   Middle and height: 0 = center, 1 = edge of the box. A loop size of 0 means waves only.
   The looping threads were picked by a search, so no loop turns into a sharp corner.
   Only two threads loop. More loops looked chaotic and pulled attention from the words. */
export const THREADS = [
  [-0.55, 0.36, 1.9, 0.4, 0, 0, 0],
  [0.05, 0.84, 3.3, 2.2, 0.109, 3.3, 0.4],
  [-0.2, 0.6, 2.1, 4.4, 0, 0, 0],
  [0, 0.8, 1.8, 1.0, 0, 0, 0],
  [0.2, 0.62, 2.2, 5.7, 0, 0, 0],
  [0.12, 0.79, 2.9, 0.4, 0.105, 2.9, 2.0],
  [0.55, 0.36, 2.0, 2.0, 0, 0, 0],
];
/* The quiet version, for work rows: the same threads with low waves and no loops,
   so the drawing never competes with the title under it. */
export const QUIET = [
  [-0.7, 0.26, 1.5, 0.4, 0, 0, 0],
  [-0.42, 0.44, 1.9, 2.2, 0, 0, 0],
  [-0.2, 0.52, 1.6, 4.4, 0, 0, 0],
  [0, 0.6, 1.4, 1.0, 0, 0, 0],
  [0.2, 0.52, 1.7, 5.7, 0, 0, 0],
  [0.42, 0.44, 1.8, 3.4, 0, 0, 0],
  [0.7, 0.26, 1.6, 2.0, 0, 0, 0],
];
export const THREAD_ORDER = [0, 4, 2, 6, 5, 3, 1]; // drawing order: later threads pass on top
export const CALM = 0.94; // height of all waves: 1 = the full settings above, lower = calmer
const THREAD_W = 3; // px, thickness of one thread
const THREAD_STEP = 2.5; // px between threads in the band. Smaller than the thickness, so no gaps show.
export const CALM_FROM = 0.22; // the threads start to settle here (0 = start of the flow, 1 = end)
export const LOOP_FROM = 0.2; // the loops open up between here…
export const LOOP_AT = 0.42; // …and here
const CALM_AT = 0.64; // every thread is in its place in the band
// Colors along a thread: a soft color, a deeper one, its strong jewel color, then the band.
// So the eye goes to the place where the threads come together.
const JEWEL = ['var(--ds-draw-emerald)', 'var(--ds-draw-sapphire)', 'var(--ds-draw-amethyst)', 'var(--ds-draw-citrine)'];
// How much depth is mixed into the soft color, in %: at the start, then in the middle. Lower = paler.
// Yellow is mixed with ink, because its jewel color is the same yellow and it is the hardest one to see.
const DEPTH = [28, 42];
const DEPTH_YELLOW = 14;
export const GAP = 'var(--ds-flow-gap, var(--ds-bg))'; // the color behind the ribbon
let gradients = 0; // makes every gradient name unique on the page

/** 0 → 1 between a and b, with a very soft start and end. */
export const settle = (a: number, b: number, u: number) => {
  const t = Math.min(1, Math.max(0, (u - a) / (b - a)));
  return t * t * t * (t * (6 * t - 15) + 10);
};

/** Thread colors, muted at the first point and the band color at the second. strongAt = where the strong color starts to
    turn into the band color (0 = first point, 1 = second). */
export function threadColors([x1, y1]: Point, [x2, y2]: Point, strongAt = 0.8) {
  const id = `ds-thread-${gradients++}`;
  const defs = '<defs>' + BEFORE.map((soft, i) => {
    const yellow = i === 3;
    const deeper = (n: number) => `color-mix(in srgb, ${yellow ? 'var(--ds-text)' : JEWEL[i]} ${yellow ? DEPTH_YELLOW : n}%, ${soft})`;
    const stops = [[0, deeper(DEPTH[0])], [0.25, deeper(DEPTH[0])], [0.5, deeper(DEPTH[1])], [strongAt, JEWEL[i]], [1, AFTER]]
      .map(([at, color]) => `<stop offset="${at}" style="stop-color:${color}"/>`).join('');
    return `<linearGradient id="${id}-${i}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops}</linearGradient>`;
  }).join('') + '</defs>';
  return { defs, of: (i: number) => `url(#${id}-${i % 4})` };
}

function weave(m: Mapper, scale: number, seed: number, threads: number[][], open = false, end = 1): string {
  // open = the flow sits on the page with no box around it: its threads start inside, with round ends.
  const from = open ? 0.005 : -0.08;
  const ends = open ? 'ds-thread is-open' : 'ds-thread';
  const calmAt = CALM_AT;
  const cross = Math.max(...m(0, 1)); // size of the box across the flow, in px
  const shift = (seed - 7) * 0.9; // another seed = another tangle
  const colors = threadColors(m(0, 0), m(calmAt, 0));
  let out = colors.defs;
  const line = (i: number, to: number) => {
    const [middle, height, waves, start, loop, loops, loopStart] = threads[i];
    const place = 0.5 + ((i - (threads.length - 1) / 2) * THREAD_STEP * scale) / cross;
    let d = '';
    for (let u = from; u <= to + 0.0001; u += 0.004) {
      const wild = 1 - settle(CALM_FROM, calmAt, u);
      const v = 0.5 + 0.5 * CALM * (middle + height * Math.sin(TAU * waves * u + start + shift));
      // Loops stop early and quickly. A slow stop would squeeze a loop into a sharp corner.
      const looping = loop * (1 - settle(LOOP_FROM, LOOP_AT, u));
      const along = u + looping * Math.sin(TAU * loops * u + loopStart + shift);
      const [x, y] = m(along, place + (v - place) * wild);
      d += `${d ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(2)}`;
    }
    return d;
  };
  // A solid strip behind the finished band, so no light lines show where the threads meet.
  out += path(curve(m, [[calmAt, 0.5], [end, 0.5]]), AFTER, threads.length * THREAD_STEP * scale, threads.length, ends);
  THREAD_ORDER.forEach((i, k) => {
    // A slightly wider line in the background color sits under each thread, so crossings look woven.
    out += path(line(i, CALM_FROM + 0.2), GAP, (THREAD_W + 2.4) * scale, k, 'ds-thread');
    out += path(line(i, open ? end - 0.03 : end), colors.of(i), THREAD_W * scale, k, ends);
  });
  return out;
}

/* Work row stories: small symbols (before) → lines or threads → one symbol (after).
   apps  = many connected windows become one workspace.
   clues = scattered pieces of information go through search into one organized list.
   talk  = many small messages, in one group, become one conversation.
   Horizontal only. Symbols keep their size in px, so they are never stretched. */
const INK = JEWEL.map((c, i) => (i === 3 ? `color-mix(in srgb, var(--ds-text) ${DEPTH_YELLOW}%, ${c})` : c));
const SOFT = BEFORE;
const dot = (x: number, y: number, r: number, fill: string) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${fill}"/>`;
const box = (x: number, y: number, w: number, h: number, r: number, fill: string, stroke = 'none') =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
/** Straight lines through the points, with every corner rounded by up to r px. */
function rounded(pts: Point[], r: number): string {
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [px, py] = pts[i];
    const near = ([qx, qy]: Point) => {
      const len = Math.hypot(qx - px, qy - py) || 1;
      const k = Math.min(r, len / 2) / len;
      return `${(px + (qx - px) * k).toFixed(1)} ${(py + (qy - py) * k).toFixed(1)}`;
    };
    d += `L${near(pts[i - 1])}Q${px.toFixed(1)} ${py.toFixed(1)} ${near(pts[i + 1])}`;
  }
  const last = pts[pts.length - 1];
  return `${d}L${last[0].toFixed(1)} ${last[1].toFixed(1)}`;
}
const bubble = (x: number, y: number, w: number, h: number, fill: string) =>
  `<path fill="${fill}" d="M${x + 7} ${y}h${w - 14}a7 7 0 0 1 7 7v${h - 14}a7 7 0 0 1 -7 7h${-(w - 21)}l-7 7v-7a7 7 0 0 1 -7 -7v${-(h - 14)}a7 7 0 0 1 7 -7z"/>`;

function story(kind: 'apps' | 'clues' | 'talk', W: number, H: number, scale: number, seed: number): string {
  const m = mapper('h', W, H);
  const mid = H / 2;
  if (kind === 'apps') {
    // Scattered windows on one dashed path that ends at the platform. Only 3 extra links:
    // with more, the drawing turned into a net.
    const x = W - 59;
    const px: Point[] = [[0.03, 0.24], [0.1, 0.74], [0.17, 0.2], [0.24, 0.62], [0.31, 0.14], [0.36, 0.84], [0.44, 0.36], [0.5, 0.76]].map(([u, v]) => [(u / 0.64) * x + 6, v * H]);
    const links = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [0, 2], [3, 5], [4, 6]];
    const line = ([ax, ay]: number[], [bx, by]: number[]) => `M${ax.toFixed(1)} ${ay.toFixed(1)}L${bx.toFixed(1)} ${by.toFixed(1)}`;
    const net = links.map(([a, b]) => line(px[a], px[b])).join('') + line(px[7], [x, mid]);
    const windows = px.map(([a, b], i) =>
      box(a - 8, b - 6.5, 16, 13, 3, GAP, INK[i % 4]) + `<path d="M${(a - 8).toFixed(1)} ${(b - 2.5).toFixed(1)}h16" stroke="${INK[i % 4]}" stroke-width="2"/>`).join('');
    const panels = SOFT.map((c, i) => box(x + 7 + (i % 2) * 24, mid - 8 + (i > 1 ? 14 : 0), 21, 11, 2, c)).join('');
    return `<path d="${net}" fill="none" stroke="var(--ds-text-muted)" stroke-width="1.5" stroke-dasharray="3 3"/>` + windows
      + box(x, mid - 25, 59, 50, 7, AFTER) + `<path d="M${x + 7} ${mid - 15}h45" stroke="${SOFT[2]}" stroke-width="2"/>` + panels;
  }
  if (kind === 'clues') {
    // Scattered pieces of information → search → a soft purple band → one organized list,
    // with the match highlighted. The pieces and the list rows share the same colors.
    const lens = W * 0.52;
    const view = W - 72;
    // A softer band than the hero's: thinner, and it fades in from light to full purple.
    const fade = `ds-band-${gradients++}`;
    const soft = `<defs><linearGradient id="${fade}" gradientUnits="userSpaceOnUse" x1="${lens + 17}" y1="0" x2="${view}" y2="0">`
      + `<stop offset="0" style="stop-color:color-mix(in srgb, ${AFTER} 45%, ${SOFT[2]})"/><stop offset="1" style="stop-color:${AFTER}"/></linearGradient></defs>`;
    const colors = threadColors([0, 0], [lens, 0]);
    const pieces = [[0.2, 0.08, -24], [0.05, 0.24, 18], [0.27, 0.35, 32], [0.12, 0.51, -14], [0.29, 0.66, -30], [0.04, 0.78, 26], [0.19, 0.93, 12]];
    let lines = '';
    let marks = '';
    pieces.forEach(([u, v, turn], i) => {
      const x = u * W + 4;
      const y = v * H;
      const into = mid + (i - 3) * THREAD_STEP;
      lines += path(rounded([[x, y], [lens - 58, y], [lens - 26, into], [lens, into]], 14), colors.of(i), THREAD_W * scale, i, 'ds-thread');
      marks += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${turn})">${box(-10, -4.5, 20, 9, 3, INK[i % 4], GAP)}</g>`;
    });
    // The list: 4 tidy rows. The third one is the match.
    const rows = [0, 1, 2, 3].map((i) => {
      const y = mid - 21 + i * 14;
      const match = i === 2;
      return (match ? box(view + 6, y - 7, 60, 14, 4, GAP) : '')
        + dot(view + 14, y, 3.5, match ? AFTER : SOFT[i]) + box(view + 22, y - 3, match ? 38 : [34, 28, 0, 32][i], 6, 3, match ? AFTER : SOFT[i]);
    }).join('');
    return colors.defs + soft + lines + marks
      + path(`M${lens.toFixed(1)} ${mid}H${view + 8}`, `url(#${fade})`, 11 * scale, 6, 'ds-thread')
      + `<path d="M${(lens + 12).toFixed(1)} ${mid + 12}l11 11" stroke="${AFTER}" stroke-width="7" stroke-linecap="round"/>`
      + `<circle cx="${lens.toFixed(1)}" cy="${mid}" r="17" fill="${GAP}" stroke="${AFTER}" stroke-width="5"/>`
      + box(view, mid - 33, 72, 66, 9, AFTER) + rows;
  }
  // talk: many small, unfinished messages stand together in one group. One line leaves the group and becomes one conversation.
  const group = 122;
  const x = W - 66;
  const pale = (i: number) => `color-mix(in srgb, ${SOFT[i]} 30%, ${GAP})`;
  // [left, top, color, tail on the right]. Two staggered rows.
  const small: [number, number, number, boolean][] = [[8, 8, 0, false], [44, 11, 2, true], [80, 7, 3, false], [16, 38, 1, true], [52, 41, 0, false], [86, 36, 2, true]];
  const messages = small.map(([a, b, i, right]) => {
    const y = mid - 36 + b;
    return `<g transform="translate(${right ? a + 28 : a} ${y}) scale(${right ? -1 : 1} 1)">`
      + `<path d="M5 0h18a5 5 0 0 1 5 5v7a5 5 0 0 1 -5 5h-12l-6 5v-5a5 5 0 0 1 -5 -5v-7a5 5 0 0 1 5 -5z" fill="${pale(i)}" stroke="${INK[i]}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0.1 3.4"/></g>`
      + [-1, 0, 1].map((k) => dot(a + 14 + k * 5.5, y + 8.5, 1.4, INK[i])).join('');
  }).join('');
  // The line starts almost as pale as the group and ends in the full color of the big message.
  const fade = `ds-band-${gradients++}`;
  const soft = `<defs><linearGradient id="${fade}" gradientUnits="userSpaceOnUse" x1="${group}" y1="0" x2="${x}" y2="0">`
    + `<stop offset="0" style="stop-color:color-mix(in srgb, ${AFTER} 18%, ${GAP})"/><stop offset="1" style="stop-color:${AFTER}"/></linearGradient></defs>`;
  return soft + path(`M${group} ${mid}H${x + 8}`, `url(#${fade})`, 6 * scale, 2, 'ds-thread')
    + box(0, mid - 35, group, 70, 12, `color-mix(in srgb, ${AFTER} 9%, ${GAP})`) + messages
    + bubble(x, mid - 25, 66, 44, AFTER) + [-1, 0, 1].map((k) => dot(x + 33 + k * 14, mid - 3, 4, GAP)).join('');
}

function shape(kind: FlowKind, m: Mapper, scale: number, seed: number): string {
  const r = rng(seed);
  let out = '';
  let k = 0;
  const g0 = 0.46, g1 = 0.54;
  if (kind === 'tangle') {
    out = weave(m, scale, seed, THREADS);
  } else if (kind === 'braid') {
    [0.22, 0.78].forEach((v, i) => {
      const pts: Point[] = [[0, v], [0.3, v], [g0, 0.5 + (v - 0.5) * 0.1]];
      for (let j = 1; j <= 6; j++) pts.push([g1 + (j * (1 - g1)) / 6, 0.5 + (j % 2 ? 1 : -1) * (i ? 1 : -1) * 0.12]);
      out += path(curve(m, pts), i ? AFTER : BEFORE[1], 7 * scale, k++);
    });
  } else {
    out = weave(m, scale, seed, QUIET, true, 0.97);
  }
  return out;
}

/** A flow as an SVG string. W and H should match the box, so strokes are not stretched. */
export function flowSvg(kind: FlowKind, W = 400, H = 120, o: Orient = 'h', seed = 1, scale = 1): string {
  const drawing = kind === 'apps' || kind === 'clues' || kind === 'talk' ? story(kind, W, H, scale, seed) : shape(kind, mapper(o, W, H), scale, seed);
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true" focusable="false">${drawing}</svg>`;
}

/** A decision: one trunk splits into options. The chosen one continues thick;
    the others stop short in gray. Returns the SVG and where each number badge sits (in %). */
export function decisionDrawing(options: DecisionOption[], W = 600, H = 170) {
  const m = mapper('h', W, H);
  const n = options.length;
  const vs = options.map((_, i) => (n === 1 ? 0.5 : 0.16 + i * (0.68 / (n - 1))));
  let s = path(curve(m, [[0, 0.5], [0.22, 0.5]]), 'var(--ds-text-muted)', 5, 0);
  const badges = options.map((opt, i) => {
    const v = vs[i];
    s += opt.chosen
      ? path(curve(m, [[0.22, 0.5], [0.58, v], [0.96, v]]), AFTER, 14, 1)
      : path(curve(m, [[0.22, 0.5], [0.48, v], [0.62, v]]), 'var(--ds-unchosen)', 6, 1);
    const [x, y] = m(opt.chosen ? 0.96 : 0.62, v);
    return { n: i + 1, chosen: !!opt.chosen, left: (x / W) * 100, top: (y / H) * 100 };
  });
  return { svg: `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true" focusable="false">${s}</svg>`, badges };
}

/** Draw one box at its real size. Does nothing if the size is the same as last time. */
function drawFlow(el: HTMLElement) {
  const d = el.dataset;
  const W = Math.round(el.clientWidth) || 400;
  const H = Math.round(el.clientHeight) || 120;
  const size = `${W}x${H}`;
  if (d.size === size) return;
  const redraw = !!d.size;
  d.size = size;
  el.innerHTML = flowSvg((d.flow as FlowKind) || 'merge', W, H, (d.o as Orient) || 'h', Number(d.seed) || 1, Number(d.scale) || 1);
  // After a resize, show the ribbons at once. Only the first drawing is animated.
  if (redraw) el.querySelectorAll<SVGPathElement>('.ds-rib').forEach((p) => {
    p.style.animation = 'none';
    p.style.strokeDashoffset = '0';
  });
}

/** Browser only: draw every [data-flow] box inside root, and draw it again when its size changes. */
export function mountFlows(root: ParentNode = document) {
  const watcher = new ResizeObserver((entries) => entries.forEach((e) => drawFlow(e.target as HTMLElement)));
  root.querySelectorAll<HTMLElement>('[data-flow]').forEach((el) => {
    drawFlow(el);
    watcher.observe(el);
  });
}

/** Browser only: play the drawing again (catalog demo). */
export function replayFlows(root: ParentNode = document) {
  root.querySelectorAll<SVGPathElement>('.ds-rib').forEach((p) => {
    p.style.animation = 'none';
    void p.getBoundingClientRect();
    p.style.animation = '';
    p.style.strokeDashoffset = '';
  });
}

/** Calm mode (no motion). Follows the "reduce motion" setting of the visitor's computer or phone.
    The site has no switch for it (removed from the footer on 2026-12-28). The design system page has one, for testing. */
export function isCalm(): boolean {
  return document.documentElement.hasAttribute('data-calm');
}
/** Turn calm mode on or off on this page. It is not saved. */
export function applyCalm(on: boolean) {
  document.documentElement.toggleAttribute('data-calm', on);
  document.querySelectorAll<HTMLElement>('[data-calm-btn]').forEach((b) =>
    b.setAttribute('aria-pressed', String((b.dataset.calmBtn === '1') === on)),
  );
}
