// Game state and rules for Lantern Atlas: hunt, score, combo, hints, medals.
import { buildPlace, SCENES, MODES, DIFFS, MEDALS } from './scenes.js';

export function newGame(opts = {}) {
  const state = {
    sceneIndex: opts.sceneIndex ?? 0,
    mode: MODES.find(m => m.id === opts.mode) || MODES[0],
    diff: DIFFS.find(d => d.id === opts.diff) || DIFFS[1],
    score: opts.score ?? 0,
    stars: opts.stars ?? new Array(16).fill(0),
    medals: opts.medals ?? new Array(12).fill(false),
    loupe: opts.loupe ?? true,
    sound: opts.sound ?? true,
    toast: null,
    shake: 0,
    hintTell: null,
    hintUntil: 0,
    mouse: null,
    won: false,
    lost: false,
  };
  startPlace(state, state.sceneIndex);
  return state;
}

export function startPlace(state, sceneIndex) {
  state.sceneIndex = ((sceneIndex % 16) + 16) % 16;
  const place = buildPlace(state.sceneIndex);
  state.place = place;
  state.tells = place.tells.slice(0, state.diff.tells);
  state.found = new Set();
  state.foundOrder = [];
  state.hearts = 3;
  state.streak = 0;
  state.bestStreak = 0;
  state.mistakes = 0;
  state.hintsLeft = state.mode.hints;
  state.timeLeft = state.mode.time;
  state.elapsed = 0;
  state.won = false;
  state.lost = false;
  state.hintTell = null;
  return state;
}

export function remaining(state) { return state.tells.length - state.found.size; }

// Click in panel coordinates (either panel). Returns 'found' | 'wrong' | 'done'.
export function clickPanel(state, x, y, now = 0) {
  if (state.won || state.lost) return 'done';
  let best = null, bestD = 1e9;
  for (const tell of state.tells) {
    if (state.found.has(tell.id)) continue;
    const d = Math.hypot(x - tell.el.x, y - tell.el.y);
    if (d < tell.r + 10 && d < bestD) { best = tell; bestD = d; }
  }
  if (best) {
    state.found.add(best.id);
    state.foundOrder.push(best.id);
    state.streak++;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const gain = 100 + Math.min(200, state.streak * 25);
    state.score += gain;
    state.toast = { text: `✓ Found — ${best.name}. +${gain} · ${remaining(state)} still hiding`, until: now + 2600 };
    state.hintTell = null;
    if (state.found.size === state.tells.length) winPlace(state);
    return 'found';
  }
  state.mistakes++;
  state.streak = 0;
  state.shake = now + 320;
  if (state.mode.wrong === 'heart') state.hearts--;
  if (state.mode.wrong === 'time') state.timeLeft = Math.max(0, state.timeLeft - 8);
  state.toast = { text: state.mode.wrong === 'none' ? 'Not there — keep looking.' : '✗ Not there — the atlas frowns.', until: now + 1600 };
  if (state.hearts <= 0) state.lost = true;
  return 'wrong';
}

export function useHint(state, now = 0) {
  if (state.hintsLeft <= 0 || state.won) return null;
  const open = state.tells.filter(t => !state.found.has(t.id));
  if (!open.length) return null;
  state.hintsLeft--;
  state.score = Math.max(0, state.score - 60);
  state.hintTell = open[0].id;
  state.hintUntil = now + 2400;
  state.toast = { text: 'The loupe glows where a lie is hiding…', until: now + 2000 };
  return open[0];
}

export function tick(state, dtSeconds) {
  if (state.won || state.lost) return;
  state.elapsed += dtSeconds;
  if (state.mode.time > 0) {
    state.timeLeft -= dtSeconds;
    if (state.timeLeft <= 0) { state.timeLeft = 0; state.lost = true; }
  }
}

function winPlace(state) {
  state.won = true;
  const stars = state.mistakes === 0 ? 3 : state.mistakes <= 2 ? 2 : 1;
  state.stars[state.sceneIndex] = Math.max(state.stars[state.sceneIndex], stars);
  state.score += 300 + stars * 100;
  awardMedals(state);
}

export function awardMedals(state) {
  const done = state.stars.filter(s => s > 0).length;
  const m = state.medals;
  if (state.found.size > 0) m[0] = true;
  if (state.bestStreak >= 3) m[1] = true;
  if (done >= 4) m[2] = true;
  if (done >= 8) m[3] = true;
  if (state.won && state.hintsLeft === state.mode.hints) m[4] = true;
  if (state.won && state.mode.id === 'blitz') m[5] = true;
  if (state.won && state.mode.id === 'zen') m[6] = true;
  if (state.bestStreak >= 5) m[7] = true;
  if (done >= 8) m[8] = true;
  if (done >= 16) m[9] = true;
  if (state.won && state.mistakes === 0) m[10] = true;
  if (done >= 16 && state.stars.every(s => s === 3)) m[11] = true;
  return m;
}

export { SCENES, MODES, DIFFS, MEDALS };
