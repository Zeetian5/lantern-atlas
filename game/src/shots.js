// Screenshot states: mid-hunt cover, harbour, hint pulse, win card.
// Cover rings ONLY the six biggest, unmistakable differences (vanish /
// resize / opposite-hue recolour), so every gold ring visibly differs
// between panels and the toast names the last ringed tell.
import { newGame, clickPanel, useHint } from './world.js';

const STRENGTH = { vanish: 20, resize: 20, recolor: 17, label: 8, flip: 8 };
function findBiggest(state, count, t = 1000) {
  const SIZE = { stall: 3, house: 3, balloon: 3, cat: 3, person: 3, tree: 3, lantern: 2, kite: 2, crate: 2, barrel: 2, bunting: 0, flag: 1 };
  const sorted = [...state.tells].sort((a, b) => (STRENGTH[b.kind] + SIZE[b.el.kind] * 3) - (STRENGTH[a.kind] + SIZE[a.el.kind] * 3));
  for (const tell of sorted.slice(0, count)) clickPanel(state, tell.el.x, tell.el.y, t);
}

export function shotState(name) {
  if (name === 'cover') {
    const state = newGame({ sceneIndex: 0, score: 1850, stars: [0, 3, 2, 3, 0, 2, 0, 0, 3, 0, 0, 2, 0, 0, 0, 0], medals: [true, true, true, false, false, false, false, true, false, false, true, false] });
    findBiggest(state, 6); // 6 found, giant counter reads 6 LEFT
    state.timeLeft = 96;
    state.mouse = null; // no loupe blob over the panels on the cover
    return state;
  }
  if (name === 'harbour') {
    const state = newGame({ sceneIndex: 1, mode: 'blitz', score: 1172, stars: [3, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], medals: [true, true, false, false, false, false, false, false, false, false, false, false] });
    findBiggest(state, 5);
    state.timeLeft = 259;
    state.mouse = { x: 226, y: 96 };
    return state;
  }
  if (name === 'canal') {
    const state = newGame({ sceneIndex: 3, score: 940, stars: [3, 3, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], medals: [true, true, true, false, false, false, false, false, false, false, false, false] });
    findBiggest(state, 5);
    useHint(state, 1500);
    state.mouse = null;
    state.toast = { text: 'The loupe glows where a lie is hiding…', until: 99999 };
    return state;
  }
  // win
  const state = newGame({ sceneIndex: 15, score: 4200, stars: [3, 3, 2, 3, 2, 3, 2, 3, 3, 2, 3, 2, 3, 3, 2, 0], medals: [true, true, true, true, true, false, false, true, true, false, true, false] });
  findBiggest(state, 12);
  state.mouse = null;
  return state;
}
