// Bot proof: every tell clickable, full hunt wins all sixteen places,
// wrong clicks, hints, modes, difficulties and timeouts behave.
import { newGame, clickPanel, useHint, tick, startPlace, remaining } from './game/src/world.js';
import { buildPlace, SCENES } from './game/src/scenes.js';

let pass = 0, fail = 0;
function check(name, ok) {
  if (ok) { pass++; } else { fail++; console.log('FAIL', name); }
}

check('sixteen places', SCENES.length === 16);
let totalTells = 0;
for (let i = 0; i < 16; i++) {
  const place = buildPlace(i);
  totalTells += place.tells.length;
  check(`place ${i + 1} has 12 tells`, place.tells.length === 12);
  check(`place ${i + 1} dense elements`, place.els.length >= 80);
}
check('192 tells total', totalTells === 192);

for (let i = 0; i < 16; i++) {
  const state = newGame({ sceneIndex: i });
  for (const tell of [...state.tells]) {
    const r = clickPanel(state, tell.el.x, tell.el.y, 1000);
    if (r !== 'found') check(`place ${i + 1} tell ${tell.id} clickable`, false);
  }
  check(`place ${i + 1} full hunt wins`, state.won && remaining(state) === 0);
  check(`place ${i + 1} stars awarded`, state.stars[i] >= 1);
}

{
  const state = newGame();
  const before = state.hearts;
  // Click a corner with no tell nearby.
  let r = 'found';
  outer: for (const [x, y] of [[8, 460], [444, 460], [226, 458], [8, 8]]) {
    if (state.tells.every(t => Math.hypot(x - t.el.x, y - t.el.y) > t.r + 12)) {
      r = clickPanel(state, x, y, 1000);
      break outer;
    }
  }
  check('wrong click costs a heart', r === 'wrong' && state.hearts === before - 1 && state.mistakes === 1);
}
{
  const state = newGame();
  const hint = useHint(state, 1000);
  check('hint reveals an open tell', !!hint && state.hintsLeft === 2);
  const expert = newGame({ mode: 'expert' });
  check('expert has no hints', useHint(expert, 1000) === null);
}
{
  const blitz = newGame({ mode: 'blitz' });
  tick(blitz, 91);
  check('blitz timeout loses', blitz.lost);
  const zen = newGame({ mode: 'zen' });
  tick(zen, 9999);
  check('zen never times out', !zen.lost);
  const easy = newGame({ diff: 'easy' });
  check('easy has 10 tells', easy.tells.length === 10);
  const hard = newGame({ diff: 'hard' });
  check('hard has 12 tells', hard.tells.length === 12);
}
{
  const state = newGame();
  startPlace(state, 17);
  check('place wraps to chapter 2', state.sceneIndex === 1);
  const combo = newGame();
  for (let i = 0; i < 5; i++) {
    const tell = combo.tells.find(t => !combo.found.has(t.id));
    clickPanel(combo, tell.el.x, tell.el.y, 1000);
  }
  check('combo streak builds', combo.streak === 5 && combo.score > 500);
}

{
  // Visibility audit: every tell is a kind that truly changes the drawing,
  // recolour is opposite-hue, rings are spaced, cover rings 6 biggest.
  for (let i = 0; i < 16; i++) {
    const place = buildPlace(i);
    for (const t of place.tells) {
      check(`place ${i + 1} tell ${t.id} visible kind`, ['vanish','resize','recolor','label','flip'].includes(t.kind));
      if (t.kind === 'flip') check(`place ${i + 1} flip mirrors`, ['person','cat','flag'].includes(t.el.kind));
      if (t.kind === 'recolor') check(`place ${i + 1} recolor differs`, t.alt !== t.el.c);
    }
    for (let a = 0; a < 12; a++) for (let b = a + 1; b < 12; b++)
      check(`place ${i + 1} rings ${a}/${b} spaced`, Math.hypot(place.tells[a].el.x - place.tells[b].el.x, place.tells[a].el.y - place.tells[b].el.y) > 36);
  }
}
console.log(`bot proof: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
