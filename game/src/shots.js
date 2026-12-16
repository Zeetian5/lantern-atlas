// Screenshot states: mid-hunt cover, harbour, hint pulse, win card.
import { newGame, clickPanel, useHint, startPlace } from './world.js';

function findSome(state, count, t = 1000) {
  for (let i = 0; i < count; i++) {
    const tell = state.tells.find(x => !state.found.has(x.id));
    if (tell) clickPanel(state, tell.el.x, tell.el.y, t);
  }
}

export function shotState(name) {
  if (name === 'cover') {
    const state = newGame({ sceneIndex: 0, score: 1850, stars: [0, 3, 2, 3, 0, 2, 0, 0, 3, 0, 0, 2, 0, 0, 0, 0], medals: [true, true, true, false, false, false, false, true, false, false, true, false] });
    findSome(state, 7);
    state.timeLeft = 96;
    state.mouse = { x: 118, y: 252 };
    return state;
  }
  if (name === 'harbour') {
    const state = newGame({ sceneIndex: 1, mode: 'blitz', score: 1172, stars: [3, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], medals: [true, true, false, false, false, false, false, false, false, false, false, false] });
    findSome(state, 4);
    state.timeLeft = 259;
    state.mouse = { x: 300, y: 344 };
    return state;
  }
  if (name === 'canal') {
    const state = newGame({ sceneIndex: 3, score: 940, stars: [3, 3, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], medals: [true, true, true, false, false, false, false, false, false, false, false, false] });
    findSome(state, 5);
    useHint(state, 1500);
    state.mouse = null;
    state.toast = { text: 'The loupe glows where a lie is hiding…', until: 99999 };
    return state;
  }
  // win
  const state = newGame({ sceneIndex: 15, score: 4200, stars: [3, 3, 2, 3, 2, 3, 2, 3, 3, 2, 3, 2, 3, 3, 2, 0], medals: [true, true, true, true, true, false, false, true, true, false, true, false] });
  findSome(state, 12);
  state.mouse = null;
  return state;
}
