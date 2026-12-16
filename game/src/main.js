// Boot Lantern Atlas: canvas, game loop, timer.
import { newGame, tick } from './world.js';
import { render, W, H } from './render.js';
import { attachInput } from './input.js';

const canvas = document.getElementById('game');
canvas.width = W;
canvas.height = H;
const ctx = canvas.getContext('2d');
const state = newGame();
attachInput(canvas, state, () => performance.now());

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  tick(state, dt);
  render(ctx, state, now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
