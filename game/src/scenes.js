// The sixteen atlas places: warm festival nights, each with its own palette and cast.
// Panel space is 452 x 468 units; elements carry x, y, scale, colour and a label.
import { makeRng, pick, range, intRange, shuffle } from './random.js';

export const PANEL_W = 452;
export const PANEL_H = 468;

const WARM = ['#ffcf5c', '#ff9e57', '#ff6b81', '#ffd9a0', '#7fe0d4', '#a8e063', '#f78fb3', '#ffe29a'];
const COOL = ['#7fe0d4', '#6bb8ff', '#b39dff', '#8affd1', '#ffd166', '#ff8fab'];

export const SCENES = [
  { name: 'Festival of Almosts', sky: ['#2b1b4d', '#5b2a6e', '#8a3b5e'], ground: '#3a2456', accent: '#ffcf5c', hero: 'wheel' },
  { name: 'Lantern Harbour', sky: ['#10243e', '#1d4e5f', '#2a7f76'], ground: '#173a4a', accent: '#ffb35c', hero: 'lighthouse' },
  { name: 'Saffron Market', sky: ['#3d1d4e', '#7a2e4d', '#c65d3b'], ground: '#4a2545', accent: '#ffd166', hero: 'stalls' },
  { name: 'Canal of Paper Moons', sky: ['#16294d', '#274b73', '#3d7ea6'], ground: '#1d3a52', accent: '#ffe29a', hero: 'bridge' },
  { name: 'Carousel at Dusk', sky: ['#33194d', '#6e2a5e', '#b84a6e'], ground: '#40204f', accent: '#ff9e57', hero: 'carousel' },
  { name: 'The Night Tram', sky: ['#1b2340', '#33406e', '#5e4a7a'], ground: '#26304f', accent: '#7fe0d4', hero: 'tram' },
  { name: 'Ember Orchard Fair', sky: ['#2e1a3d', '#5e2a3d', '#9e4a3b'], ground: '#3d2438', accent: '#ffb35c', hero: 'trees' },
  { name: 'Violet Observatory', sky: ['#141b3d', '#2a2a5e', '#4a3b7a'], ground: '#23234a', accent: '#b39dff', hero: 'telescope' },
  { name: 'Marigold Steps', sky: ['#3d2140', '#7a3b4d', '#c97a3b'], ground: '#4d2a3d', accent: '#ffcf5c', hero: 'steps' },
  { name: 'The Gilded Bakery', sky: ['#2b1d3d', '#5e3350', '#a65a4a'], ground: '#3d2745', accent: '#ffd9a0', hero: 'bakery' },
  { name: 'Kite Post Hill', sky: ['#1d2b4d', '#3b5e7a', '#7a9e8a'], ground: '#2a4538', accent: '#ff8fab', hero: 'kites' },
  { name: 'Spice Court', sky: ['#331a2e', '#6e2a3d', '#b85a2e'], ground: '#452238', accent: '#ffd166', hero: 'stalls' },
  { name: 'River Mill Lights', sky: ['#16263d', '#274a5e', '#3d7a6e'], ground: '#1f3d3a', accent: '#ffe29a', hero: 'mill' },
  { name: 'Harvest Moon Fair', sky: ['#2e1b40', '#5e2f5e', '#9e5a4a'], ground: '#3d2850', accent: '#ffcf5c', hero: 'wheel' },
  { name: 'The Amber Bookshop', sky: ['#26183d', '#4d2a52', '#8a4a52'], ground: '#35224a', accent: '#ffb35c', hero: 'bakery' },
  { name: 'Finale of Lanterns', sky: ['#1b1440', '#3d2160', '#7a2e5e'], ground: '#2b1d4d', accent: '#ffd166', hero: 'carousel' },
];

const SIGNS = ['PIES', 'TEA', 'JAM', 'BUNS', 'TOYS', 'MAPS', 'CAKE', 'SILK', 'NUTS', 'HATS'];

// Build one place: a dense, tidy element list. The same list draws both panels;
// the twelve tells are applied only when drawing THE ALMOST.
export function buildPlace(sceneIndex) {
  const scene = SCENES[sceneIndex % SCENES.length];
  const rng = makeRng(7919 * (sceneIndex + 3) + 104729);
  const els = [];
  const add = (kind, x, y, s, c, extra = {}) => els.push({ kind, x, y, s, c, flip: false, label: '', ...extra });

  // Sky dressing, identical in both panels.
  for (let i = 0; i < 46; i++) add('star', range(rng, 12, 440), range(rng, 10, 190), range(rng, 0.6, 1.6), '#fff3c9');
  add('moon', 392, 58, 1, '#ffeeb8');
  add('firework', 92, 74, 1, pick(rng, WARM));
  add('firework', 330, 118, 0.8, pick(rng, COOL));
  add('balloon', 356, 150, 1, pick(rng, WARM));
  add('kite', 60, 150, 1, pick(rng, COOL));

  // Hero landmark per place.
  const heroAt = { wheel: [118, 238], lighthouse: [96, 250], stalls: [226, 300], bridge: [226, 318], carousel: [150, 292], tram: [226, 330], trees: [110, 280], telescope: [120, 262], steps: [226, 330], bakery: [140, 300], kites: [226, 210], mill: [110, 270] };
  const [hx, hy] = heroAt[scene.hero] || [140, 280];
  add(scene.hero, hx, hy, 1, scene.accent);

  // Midground: houses, stalls, trees in a neat row.
  const rowKinds = shuffle(rng, ['house', 'stall', 'tree', 'house', 'stall', 'lamp', 'tree', 'house']);
  rowKinds.forEach((kind, i) => {
    const x = 42 + i * 54 + range(rng, -6, 6);
    if (Math.abs(x - hx) < 58 && hy > 240) return;
    add(kind, x, 348, range(rng, 1.05, 1.3), pick(rng, WARM), kind === 'stall' ? { label: pick(rng, SIGNS) } : {});
  });
  for (let i = 0; i < 4; i++) add('tent', 66 + i * 108, 302, 1, pick(rng, WARM));
  add('stall', 372, 372, 1.05, '#ff9e57', { label: pick(rng, SIGNS) });
  add('stall', 84, 384, 0.95, '#7fe0d4', { label: pick(rng, SIGNS) });

  // Strings of lanterns and bunting across the top.
  for (let row = 0; row < 2; row++) {
    const y = 96 + row * 44;
    for (let i = 0; i < 9; i++) {
      add(row === 0 ? 'lantern' : 'bunting', 34 + i * 48, y + Math.sin(i / 8 * Math.PI) * 16, 1, WARM[(i + row * 3 + sceneIndex) % WARM.length]);
    }
  }

  // Foreground crowd, cat, props.
  for (let i = 0; i < 7; i++) add('person', 40 + i * 62 + range(rng, -8, 8), 432 + (i % 2) * 14, range(rng, 0.85, 1.1), pick(rng, [...WARM, ...COOL]));
  add('cat', 318, 410, 1, '#fff6e8');
  add('crate', 262, 424, 1, '#c98a4b');
  add('barrel', 176, 428, 1, '#a66a3b');
  add('clock', 416, 300, 1, '#ffd166');
  add('flag', hx, hy - 118, 1, pick(rng, WARM));
  for (let i = 0; i < 14; i++) add('dot', range(rng, 16, 436), range(rng, 398, 456), range(rng, 0.7, 1.3), pick(rng, WARM));

  // Twelve fair tells on distinct, big, readable elements, spaced apart so
  // gold rings never overlap. Every tell must be unmistakable at thumbnail
  // size: opposite-hue recolour on the whole body, vanish, 1.55x resize,
  // a flipped person/cat/flag (painters that truly mirror), or a sign label.
  const OPPOSITE = { '#ffcf5c': '#6bb8ff', '#ff9e57': '#3d7ea6', '#ff6b81': '#2e9e6e', '#ffd9a0': '#7a4a8e', '#7fe0d4': '#e8574a', '#a8e063': '#e84a9e', '#f78fb3': '#1d8a6e', '#ffe29a': '#5e3a9e', '#6bb8ff': '#ff9e57', '#b39dff': '#e8a820', '#8affd1': '#e84a6e', '#ffd166': '#4a5ec9', '#ff8fab': '#1d8a6e', '#fff6e8': '#e8574a', '#c98a4b': '#3d7ea6', '#a66a3b': '#3d7ea6' };
  const tellable = shuffle(rng, els.filter(e => ['lantern', 'bunting', 'stall', 'person', 'balloon', 'kite', 'cat', 'flag', 'house', 'tree', 'crate', 'barrel'].includes(e.kind) && e.x > 46 && e.x < 406 && e.y > 52 && e.y < 428));
  const chosen = [];
  for (const el of tellable) {
    if (chosen.length >= 12) break;
    if (chosen.every(c => Math.hypot(c.x - el.x, c.y - el.y) > 74)) chosen.push(el);
  }
  for (const minGap of [62, 54, 46, 38]) { // relax spacing only if crowded
    for (const el of tellable) {
      if (chosen.length >= 12) break;
      if (!chosen.includes(el) && chosen.every(c => Math.hypot(c.x - el.x, c.y - el.y) > minGap)) chosen.push(el);
    }
  }
  const kinds = ['vanish', 'recolor', 'resize', 'vanish', 'recolor', 'resize', 'label', 'flip', 'recolor', 'vanish', 'resize', 'flip'];
  const tells = chosen.map((el, i) => {
    let kind = kinds[i];
    if (kind === 'label' && el.kind !== 'stall') kind = 'recolor';
    if (kind === 'flip' && !['person', 'cat', 'flag'].includes(el.kind)) kind = 'vanish';
    if (kind === 'resize' && ['stall', 'house', 'tree', 'person'].includes(el.kind)) kind = 'recolor';
    return {
      id: i, el, kind,
      alt: OPPOSITE[el.c] || '#e8574a',
      altLabel: pick(rng, SIGNS.filter(s => s !== el.label)),
      name: tellName(el, kind),
      r: el.kind === 'stall' || el.kind === 'house' ? 36 : 30,
    };
  });
  return { scene, els, tells };
}

function tellName(el, kind) {
  const what = { lantern: 'a lantern', bunting: 'a bunting flag', stall: 'a stall sign', person: 'a coat', balloon: 'the balloon', kite: 'the kite', cat: 'the cat', clock: 'the clock', flag: 'the wheel flag', moon: 'the moon', firework: 'a firework', house: 'a rooftop', tree: 'a tree', crate: 'the crate', barrel: 'the barrel' }[el.kind] || 'something';
  return { recolor: `${what} changed colour`, vanish: `${what} vanished`, flip: `${what} turned around`, resize: `${what} changed size`, label: `the sign now reads differently` }[kind];
}

export const MODES = [
  { id: 'classic', name: 'Classic', time: 180, hints: 3, wrong: 'heart' },
  { id: 'blitz', name: 'Blitz', time: 90, hints: 1, wrong: 'time' },
  { id: 'zen', name: 'Zen', time: 0, hints: 9, wrong: 'none' },
  { id: 'expert', name: 'Expert', time: 150, hints: 0, wrong: 'heart' },
];
export const DIFFS = [
  { id: 'easy', name: 'Easy', tells: 10 },
  { id: 'normal', name: 'Normal', tells: 12 },
  { id: 'hard', name: 'Hard', tells: 12 },
];
export const MEDALS = ['First Find', 'Sharp Eye', 'Lantern Keeper', 'Atlas Walker', 'No Hints', 'Blitz Star', 'Zen Master', 'Combo ×5', 'Half the Atlas', 'Full Atlas', 'Flawless', 'Grand Cartographer'];
