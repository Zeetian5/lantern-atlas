// Mouse and keyboard: click either panel, twin loupe follows, pills and album.
import { PANELS, PANEL_W, PANEL_H, hitAreas } from './render.js';
import { clickPanel, useHint, startPlace, MODES, DIFFS } from './world.js';
import { sfx } from './audio.js';

export function panelAt(x, y) {
  for (let i = 0; i < 2; i++) {
    const p = PANELS[i];
    if (x >= p.x && x <= p.x + PANEL_W && y >= p.y && y <= p.y + PANEL_H) {
      return { panel: i, x: x - p.x, y: y - p.y };
    }
  }
  return null;
}

export function attachInput(canvas, state, now) {
  const pos = (ev) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (ev.clientX - rect.left) * canvas.width / rect.width,
      y: (ev.clientY - rect.top) * canvas.height / rect.height,
    };
  };
  canvas.addEventListener('mousemove', (ev) => {
    const p = pos(ev);
    const hit = panelAt(p.x, p.y);
    state.mouse = hit ? { x: hit.x, y: hit.y } : null;
  });
  canvas.addEventListener('mouseleave', () => { state.mouse = null; });
  canvas.addEventListener('click', (ev) => {
    const p = pos(ev);
    const t = now();
    if (state.won || state.lost) {
      if (p.x > 540 && p.x < 740 && p.y > 440 && p.y < 530) {
        startPlace(state, state.won ? state.sceneIndex + 1 : state.sceneIndex);
        if (state.sound) sfx.click();
      }
      return;
    }
    const hit = panelAt(p.x, p.y);
    if (hit) {
      const result = clickPanel(state, hit.x, hit.y, t);
      if (state.sound) {
        if (result === 'found') state.won ? sfx.win() : sfx.found(state.streak);
        else if (result === 'wrong') sfx.wrong();
      }
      return;
    }
    for (const area of hitAreas(state)) {
      if (p.x >= area.x && p.x <= area.x + area.w && p.y >= area.y && p.y <= area.y + area.h) {
        act(state, area.id, t);
        return;
      }
    }
  });
  window.addEventListener('keydown', (ev) => {
    const t = now();
    const key = ev.key.toLowerCase();
    if (key === 'h') { if (useHint(state, t) && state.sound) sfx.hint(); }
    else if (key === 'l') state.loupe = !state.loupe;
    else if (key === 'n') startPlace(state, state.sceneIndex + 1);
    else if (key === 'r') startPlace(state, state.sceneIndex);
    else if (key === 'm') state.sound = !state.sound;
    else if (key >= '1' && key <= '4') { state.mode = MODES[Number(key) - 1]; startPlace(state, state.sceneIndex); }
  });
}

function act(state, id, t) {
  if (id === 'hint') { if (useHint(state, t) && state.sound) sfx.hint(); return; }
  if (id === 'loupe') { state.loupe = !state.loupe; return; }
  if (id === 'sound') { state.sound = !state.sound; return; }
  if (id === 'restart' || id === 'pause') { startPlace(state, state.sceneIndex); return; }
  if (id === 'next' || id === 'nextScene') { startPlace(state, state.sceneIndex + 1); return; }
  if (id === 'prev') { startPlace(state, state.sceneIndex - 1); return; }
  if (id.startsWith('scene:')) { startPlace(state, Number(id.slice(6))); return; }
  if (id.startsWith('mode:')) {
    state.mode = MODES.find(m => m.id === id.slice(5)) || state.mode;
    startPlace(state, state.sceneIndex);
    return;
  }
  if (id.startsWith('diff:')) {
    state.diff = DIFFS.find(d => d.id === id.slice(5)) || state.diff;
    startPlace(state, state.sceneIndex);
  }
}
