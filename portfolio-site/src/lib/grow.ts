/* The behavior of the growing bentos: GrowTiles and GrowStack. Their look is in components/ds/grow.css.
   A closed row is as tall as its longest title. An open tile is as tall as its text needs. So no tile has empty space.
   Every tile goes directly under what is above it. The others keep their size and only move. */

/** One place in the bento: first space, width in spaces, and its tiles. Two tiles share the width; when one of them opens, it takes all of it. */
type Slot = [c: number, n: number, tiles: number[]];
interface Plan {
  slots: Slot[];
  /** Tiles that are equally tall when closed. */
  rows: number[][];
  /** Narrow only: the places when every tile is open. Tiles in one inner list are equally tall. */
  all?: Slot[];
  level?: number[];
}
/** Twelve spaces: 7 + 5, then 3 + 4 + 5. */
const WIDE: Plan = { slots: [[0, 7, [0]], [7, 5, [1]], [0, 7, [2, 3]], [7, 5, [4]]], rows: [[0, 1], [2, 3, 4]] };
/** Two spaces. */
const NARROW: Record<string, Plan> = {
  tiles: { slots: [[0, 2, [0]], [0, 2, [1, 2]], [0, 2, [3, 4]]], rows: [[0], [1, 2], [3, 4]], all: [[0, 2, [0]], [0, 2, [1]], [0, 1, [2]], [1, 1, [4]], [0, 2, [3]]], level: [2, 4] },
  photos: { slots: [[0, 1, [0]], [1, 1, [1]], [0, 2, [2, 3]], [0, 2, [4]]], rows: [[0, 1], [2, 3], [4]], all: [[0, 1, [0]], [1, 1, [1]], [0, 2, [2]], [0, 2, [3]], [0, 2, [4]]], level: [0, 1] },
};
/** Widths of two closed tiles that share a slot. */
const share = (n: number) => (n === 7 ? [3, 4] : [1, 1]);

/** Place and size of a tile: column and width in spaces, top and height in px. */
interface Box { c: number; n: number; y: number; h: number }

export function grow(wrap: HTMLElement, kind: 'tiles' | 'photos') {
  const tiles = [...wrap.querySelectorAll<HTMLElement>('.ds-grow__tile')];
  if (tiles.length !== 5) throw new Error('A growing bento needs exactly 5 tiles.');
  const grid = wrap.querySelector<HTMLElement>('.ds-grow')!;
  const titles = tiles.map((t) => t.querySelector<HTMLElement>('.ds-grow__title')!);
  const buttons = titles.map((t) => t.querySelector('button')!);
  const bodies = tiles.map((t) => t.querySelector<HTMLElement>('.ds-grow__body')!);
  const views = tiles.map((t) => t.querySelector<HTMLElement>('[data-photos]'));
  const toggle = wrap.querySelector<HTMLButtonElement>('[data-grow-all]')!;
  const hint = wrap.querySelector<HTMLElement>('.ds-grow__hint')!;
  let plan = WIDE;
  let cols = 12;
  let gap = 0;
  let all = false;
  let closed: number[] = []; // heights in px
  let opened: number[] = [];
  let every: number[] = []; // with all tiles open
  let boxes: Box[] = [];
  let first = -1; // the tile on top while a slot of two is stacked
  let open = -1;
  let aim = -1;
  let timer = 0;
  let pointer = '';
  let from = [0, 0]; // where the mouse was when it opened a tile

  const allSlots = () => plan.all ?? plan.slots;
  const slotOf = (i: number, slots = plan.slots) => slots.find((s) => s[2].includes(i))!;
  /** Width in spaces of a closed tile. */
  const small = (i: number) => {
    const [, n, list] = slotOf(i);
    return list.length === 1 ? n : share(n)[list.indexOf(i)];
  };

  const draw = () => {
    const floor: number[] = Array(cols).fill(0); // the first free px in every space
    boxes = [];
    const put = (i: number, c: number, n: number, h: number) => {
      const y = Math.max(...floor.slice(c, c + n));
      boxes[i] = { c, n, y, h };
      floor.fill(y + h + gap, c, c + n);
    };
    if (all) allSlots().forEach(([c, n, list]) => list.forEach((i) => put(i, c, n, every[i])));
    else plan.slots.forEach(([c, n, list]) => {
      if (!list.includes(open)) { let x = c; list.forEach((i) => { put(i, x, small(i), closed[i]); x += small(i); }); }
      else [...list].sort((a, b) => Number(b === first) - Number(a === first)).forEach((i) => put(i, c, i === open ? n : small(i), i === open ? opened[i] : closed[i]));
    });
    grid.style.setProperty('--tall', `${Math.max(...boxes.map((b) => b.y + b.h))}px`);
    boxes.forEach((b, i) => {
      const set = (name: string, value: string) => tiles[i].style.setProperty(name, value);
      const isOpen = all || i === open;
      set('--c', String(b.c));
      set('--n', String(b.n));
      set('--full', String(slotOf(i, all ? allSlots() : plan.slots)[1]));
      set('--y', `${b.y}px`);
      set('--h', `${b.h}px`);
      tiles[i].classList.toggle('is-open', isOpen);
      buttons[i].setAttribute('aria-expanded', String(isOpen));
    });
  };

  const show = (k: number) => {
    if (all) return;
    clearTimeout(timer);
    aim = k;
    // Going from one tile to the other in the same slot keeps their order, so the new one stays under the mouse.
    if (k >= 0 && !(open >= 0 && slotOf(k)[2].includes(open))) first = k;
    open = k;
    draw();
  };
  /** Waits a moment, so a mouse that only passes by opens nothing. */
  const soon = (k: number, ms: number) => {
    if (k === aim) return;
    aim = k;
    clearTimeout(timer);
    timer = window.setTimeout(() => show(k), ms);
  };

  const measure = () => {
    const width = wrap.clientWidth;
    const next = width >= 960 ? 'l' : width >= 748 ? 'm' : 's';
    if (next !== wrap.dataset.grow) {
      wrap.classList.add('is-still');
      wrap.dataset.grow = next;
      cols = next === 's' ? 2 : 12;
      plan = next === 's' ? NARROW[kind] : WIDE;
      requestAnimationFrame(() => requestAnimationFrame(() => wrap.classList.remove('is-still')));
    }
    gap = parseFloat(getComputedStyle(grid).rowGap) || 0;
    const pad = parseFloat(getComputedStyle(tiles[0]).paddingTop);
    const frame = 2 + 2 * pad; // borders and padding
    tiles.forEach((t) => t.style.removeProperty('--title'));
    /** Heights of the title and the text in a tile this many spaces wide. Sets the final widths for a moment, because the tile may still be moving. */
    const parts = (i: number, n: number) => {
      const inner = n * ((width + gap) / cols) - gap - 2 - 2 * pad;
      titles[i].style.width = `${inner - parseFloat(getComputedStyle(titles[i]).marginRight)}px`;
      bodies[i].style.width = `${inner}px`;
      const found = { title: titles[i].offsetHeight, text: bodies[i].offsetHeight };
      titles[i].style.width = '';
      bodies[i].style.width = '';
      return found;
    };
    const short = tiles.map((_, i) => parts(i, small(i)));
    plan.rows.forEach((row) => {
      const title = Math.max(...row.map((i) => short[i].title));
      row.forEach((i) => {
        const view = views[i];
        // Photos next to each other start at the same height. In a closed tile, they touch the bottom edge.
        if (view) tiles[i].style.setProperty('--title', `${title}px`);
        closed[i] = Math.ceil(view ? 2 + pad + title + parseFloat(getComputedStyle(view).marginTop) + view.offsetHeight : frame + title);
      });
    });
    const tall = (i: number, n: number) => {
      const { title, text } = parts(i, n);
      return Math.ceil(views[i] ? closed[i] + text + pad : frame + title + text);
    };
    opened = tiles.map((_, i) => tall(i, slotOf(i)[1]));
    every = tiles.map((_, i) => tall(i, slotOf(i, allSlots())[1]));
    if (plan.level) { const h = Math.max(...plan.level.map((i) => every[i])); plan.level.forEach((i) => { every[i] = h; }); }
    draw();
  };
  let last = 0;
  new ResizeObserver(() => { if (wrap.clientWidth !== last) { last = wrap.clientWidth; measure(); } }).observe(wrap);
  // The title and photo sizes follow the window, also when the bento keeps its width.
  addEventListener('resize', measure);
  document.fonts.ready.then(measure);

  toggle.addEventListener('click', () => {
    clearTimeout(timer);
    all = !all;
    open = aim = -1;
    // Keep the height of the sentence, so nothing jumps.
    hint.style.minHeight = all ? `${hint.offsetHeight}px` : '';
    hint.classList.toggle('is-all', all);
    toggle.textContent = (all ? toggle.dataset.less : toggle.dataset.more) ?? '';
    buttons.forEach((b) => { b.disabled = all; });
    draw();
  });

  /** A photo gallery sits inside the bento in the code, but it is a layer of its own. */
  const inGallery = (e: Event) => !!(e.target as Element).closest('dialog');
  // Uses the final places, not the moving tiles, so nothing flickers while tiles slide.
  grid.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || e.buttons || inGallery(e)) return;
    const area = grid.getBoundingClientRect();
    const x = ((e.clientX - area.left) / (area.width + gap)) * cols;
    const y = e.clientY - area.top;
    const k = boxes.findIndex((b) => x >= b.c && x < b.c + b.n && y >= b.y && y < b.y + b.h);
    // When a tile opens, the ones around it move. A mouse that hardly moved did not choose one of those.
    if (open >= 0 && k !== open && Math.hypot(e.clientX - from[0], e.clientY - from[1]) < 24) return;
    if (k >= 0 && k !== aim) from = [e.clientX, e.clientY];
    if (k >= 0) soon(k, 120);
  });
  grid.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') soon(-1, 160); });
  wrap.addEventListener('pointerdown', (e) => { pointer = e.pointerType; });
  wrap.addEventListener('keydown', (e) => {
    pointer = '';
    if (e.key !== 'Escape' || inGallery(e)) return;
    // A closed tile hides its links, so the focus goes back to the title first.
    const k = bodies.findIndex((b) => b.contains(document.activeElement));
    if (k >= 0 && !all) buttons[k].focus();
    show(-1);
  });
  wrap.addEventListener('focusout', (e) => { if (!grid.contains(e.relatedTarget as Node) && !grid.matches(':hover')) show(-1); });
  // Keyboard focus anywhere in a tile opens it, also when the gallery closes and gives the focus back.
  grid.addEventListener('focusin', (e) => {
    const el = e.target as Element;
    if (!inGallery(e) && el.matches(':focus-visible')) show(tiles.findIndex((t) => t.contains(el)));
  });
  buttons.forEach((b, i) => b.addEventListener('click', () => show(open === i && pointer !== 'mouse' ? -1 : i)));
}
