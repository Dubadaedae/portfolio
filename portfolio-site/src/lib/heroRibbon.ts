/* The big ribbon under the home hero: colorful threads on the left move slowly, meet, and lie on top of each other
   as one thin line. Along the line their colors turn black. From 768px wide, the line then fades out right before the
   words, so the words are the end of the drawing. On smaller screens it runs off the page. Browser only. Used by components/HeroRibbon.astro.
   The threads are the same ones as in the small ribbons (flows.ts). Illustrative only, never real data. */
import { CALM, CALM_FROM, GAP, isCalm, LOOP_AT, LOOP_FROM, QUIET, settle, TAU, THREAD_ORDER, THREADS, threadColors } from './flows';

const DRAW = 2800; // ms: one front draws everything, from left to right
const CALM_AT = 0.64; // here every thread has arrived in the line (`meet` in the box)
/* Where the line is fully black: 0 = where the threads meet, 1 = the end of the line.
   FADE_AT is for the line that fades into the words: the fade starts there, so a lower number makes a longer fade. */
const BLACK_AT = 0.62;
const FADE_AT = 0.52;
const FROM = -0.22; // the threads start outside the page, so no loose end shows
const THREAD = 3; // thickness of a thread, before `scale`
/* The black line: 7 threads on top of each other, always 2 to 3 threads thick together (Dae).
   Thread 3 stays in the center, so the line never opens. Threads 0 and 6 hold the two sides. The others move between them.
   0 = center, 1 = one thread away from it. */
const place = (i: number, wave: number) => (i === 3 ? 0 : i === 0 ? -0.72 + 0.2 * wave : i === 6 ? 0.72 + 0.2 * wave : 0.8 * wave);

/* The movement. Each thread has its own speed, and that speed also changes a little, so the drawing never
   moves as one block and never repeats exactly. The average is 0.52 radians a second, the speed of the sketch.
   A slower version (about 0.2) was tried on 2026-12-28 and taken back (Dae). */
const speed = (i: number) => 0.44 + 0.05 * ((i * 3) % 4);
const drift = (i: number, s: number) => speed(i) * s + 0.32 * Math.sin(0.19 * s + i * 2.1) + 0.14 * Math.sin(0.43 * s + i * 4.7);
/** The waves also get a little higher and lower, like breathing. */
const breath = (i: number, s: number) => 1 + 0.09 * Math.sin(0.27 * s + i * 1.9);

/** meet = where the threads become one line, end = where the line stops, both in px from the left. */
interface Box { W: number; H: number; meet: number; end: number; fan: number; scale: number; quiet: boolean }

/** One thread as a path, up to the point `to`. s = seconds of movement. */
function thread(i: number, to: number, s: number, { H, meet, end, fan, scale, quiet }: Box): string {
  const [middle, height, waves, start, loop, loops, loopStart] = (quiet ? QUIET : THREADS)[i];
  const shift = -drift(i, s);
  const at = (u: number) => {
    const wild = 1 - settle(CALM_FROM, CALM_AT, u);
    const wave = 0.5 * CALM * (middle + height * breath(i, s) * Math.sin(TAU * waves * u + start + shift));
    const slot = THREAD * scale * place(i, Math.sin(TAU * (0.9 + i * 0.13) * u + i * 2.4 - s * 0.22));
    const along = u + loop * (1 - settle(LOOP_FROM, LOOP_AT, u)) * Math.sin(TAU * loops * u + loopStart + shift);
    const x = along < CALM_AT ? (along / CALM_AT) * meet : meet + ((along - CALM_AT) / (1 - CALM_AT)) * (end - meet);
    // The threads fan out toward the left edge.
    const open = 1 + (fan - 1) * Math.pow(Math.min(1, Math.max(0, 1 - along / 0.55)), 1.4);
    return `${x.toFixed(1)} ${((H * fan) / 2 + wave * wild * H * open + slot * (1 - wild)).toFixed(2)}`;
  };
  if (to <= FROM) return '';
  let d = `M${at(FROM)}`;
  for (let u = FROM + 0.004; u < to; u += u < CALM_AT ? 0.004 : 0.012) d += `L${at(u)}`;
  return `${d}L${at(to)}`;
}

/** Start the ribbon inside `root` (the element with data-hero-ribbon). */
export function mountHeroRibbon(root: HTMLElement) {
  const svg = root.querySelector('svg');
  const words = root.querySelector<HTMLElement>('[data-ribbon-words]');
  if (!svg || !words) return;
  const wide = matchMedia('(min-width: 48rem)');
  let box: Box | undefined;
  let under: SVGPathElement[] = [];
  let over: SVGPathElement[] = [];
  let time = 0; // ms since the drawing started. It stands still while the ribbon is off screen.
  let before = 0;
  let seen = false;
  let frame = 0;

  const show = () => {
    if (!box) return;
    const calm = isCalm();
    const done = calm || time >= DRAW;
    const { W, meet, end } = box;
    const s = calm ? 0 : time / 1000;
    const front = -20 + (W + 28) * (0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, time / DRAW)));
    const together = settle(meet * 0.5, meet * 1.3, front);
    THREAD_ORDER.forEach((i, k) => {
      // While they are drawn, the threads follow each other. They catch up where they meet.
      const x = done ? W + 8 : front - k * W * 0.022 * (1 - together);
      const u = x < meet ? (CALM_AT * x) / meet : CALM_AT + (1 - CALM_AT) * Math.min(1, (x - meet) / (end - meet));
      under[k].setAttribute('d', thread(i, Math.min(u, CALM_FROM + 0.2), s, box!));
      over[k].setAttribute('d', thread(i, u, s, box!));
    });
    // The front also uncovers the words, with a soft edge.
    const edge = front - (words.getBoundingClientRect().left - root.getBoundingClientRect().left);
    words.style.maskImage = done ? '' : `linear-gradient(90deg, currentColor ${edge - 48}px, transparent ${edge}px)`;
  };

  const tick = (now: number) => {
    frame = 0;
    if (!seen || isCalm()) { before = 0; return; }
    time += Math.min(50, now - (before || now));
    before = now;
    show();
    frame = requestAnimationFrame(tick);
  };
  const run = () => { if (!frame) frame = requestAnimationFrame(tick); };

  const build = () => {
    const big = wide.matches;
    const W = root.clientWidth;
    const H = root.clientHeight;
    if (!W || !H) return;
    // The line stops one step before the words.
    const end = big ? words.offsetLeft - 24 : W + 8;
    const meet = big ? Math.min(W * 0.36, end - W * 0.21) : W / 2;
    box = { W, H, meet, end, fan: svg.clientHeight / H, scale: big ? 2.2 : 1.4, quiet: !big };
    const mid = svg.clientHeight / 2;
    const black = meet + (end - meet) * (big ? FADE_AT : BLACK_AT);
    const colors = threadColors([0, mid], [black, mid], big ? 1 - (W * 0.11) / black : undefined); // from color to black: 11% of the page width
    svg.style.maskImage = big ? `linear-gradient(90deg, currentColor ${black}px, transparent ${end}px)` : '';
    const width = THREAD * box.scale;
    // A slightly wider line in the page color sits under each thread, so crossings look woven.
    svg.innerHTML = colors.defs + THREAD_ORDER.map((i) =>
      `<path stroke="${GAP}" stroke-width="${width + 2.4 * box!.scale}"/><path stroke="${colors.of(i)}" stroke-width="${width}"/>`).join('');
    const paths = [...svg.querySelectorAll('path')];
    under = paths.filter((_, n) => n % 2 === 0);
    over = paths.filter((_, n) => n % 2 === 1);
    show();
  };

  const size = new ResizeObserver(build);
  size.observe(root);
  size.observe(words); // the words get wider or narrower when the font arrives
  // It starts when it is on screen, and rests while it is not.
  new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; run(); }, { threshold: 0.35 }).observe(root);
  // The visitor turned "reduce motion" on or off while the page was open.
  new MutationObserver(() => { show(); run(); }).observe(document.documentElement, { attributeFilter: ['data-calm'] });
}
