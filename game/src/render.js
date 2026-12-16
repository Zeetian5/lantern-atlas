// The atlas page: cream paper frame, serif title, stat cards, two big festival
// panels, a found-toast, bottom pills and a tidy sidebar album. 1280 x 800.
import { drawPicture } from './art.js';
import { remaining, SCENES, MODES, DIFFS, MEDALS } from './world.js';

export const W = 1280, H = 800;
export const PANELS = [{ x: 24, y: 158 }, { x: 488, y: 158 }];
export const PANEL_W = 452, PANEL_H = 468;
const INK = '#3d2b23', TEAL = '#147d74', CORAL = '#e8574a', GOLD = '#c9a24b', PAPER = '#f7eeda', CARD = '#fffaf0';

function rr(ctx, x, y, w, h, r, fill, stroke) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.6; ctx.stroke(); }
}
function text(ctx, str, x, y, font, color = INK, align = 'left') {
  ctx.font = font; ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}
function fmtTime(sec) {
  sec = Math.max(0, Math.ceil(sec));
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
}

// Clickable areas, shared by render and input so they always agree.
export function hitAreas(state) {
  const areas = [];
  MODES.forEach((m, i) => areas.push({ id: 'mode:' + m.id, x: 976 + (i % 2) * 136, y: 348 + Math.floor(i / 2) * 40, w: 128, h: 32 }));
  DIFFS.forEach((d, i) => areas.push({ id: 'diff:' + d.id, x: 976 + i * 90, y: 448, w: 82, h: 30 }));
  for (let i = 0; i < 16; i++) {
    areas.push({ id: 'scene:' + i, x: 976 + (i % 4) * 68, y: 92 + Math.floor(i / 4) * 56, w: 60, h: 48 });
  }
  const pills = ['hint', 'loupe', 'pause', 'restart', 'next', 'sound'];
  pills.forEach((id, i) => areas.push({ id, x: 24 + i * 118, y: 644, w: 108, h: 38 }));
  areas.push({ id: 'prev', x: 884, y: 112, w: 26, h: 26 });
  areas.push({ id: 'nextScene', x: 914, y: 112, w: 26, h: 26 });
  return areas;
}

export function render(ctx, state, t = 0) {
  // Cream atlas paper.
  ctx.fillStyle = PAPER; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#e9d9ba';
  for (let x = 14; x < W; x += 34) for (let y = 12; y < H; y += 34) ctx.fillRect(x, y, 2, 2);
  rr(ctx, 10, 10, W - 20, H - 20, 18, null, '#d9c49a');
  rr(ctx, 16, 16, W - 32, H - 32, 14, null, '#e7d6ae');

  drawHeader(ctx, state);
  drawChapterRow(ctx, state);
  drawPanels(ctx, state, t);
  drawBottom(ctx, state, t);
  drawSidebar(ctx, state, t);
  if (state.won || state.lost) drawEndCard(ctx, state);
}

function drawHeader(ctx, state) {
  // Logo: twin lanterns in a teal seal.
  ctx.beginPath(); ctx.arc(58, 60, 30, 0, Math.PI * 2);
  ctx.fillStyle = TEAL; ctx.fill();
  ctx.strokeStyle = GOLD; ctx.lineWidth = 3; ctx.stroke();
  for (const dx of [-11, 11]) {
    ctx.beginPath(); ctx.ellipse(58 + dx, 60, 8, 11, 0, 0, Math.PI * 2);
    ctx.fillStyle = dx < 0 ? '#ffcf5c' : '#ff8fab'; ctx.fill();
    ctx.fillStyle = '#8a5a2b'; ctx.fillRect(58 + dx - 4, 46, 8, 4); ctx.fillRect(58 + dx - 4, 70, 8, 4);
  }
  text(ctx, 'Lantern Atlas', 100, 46, 'bold 42px Georgia, "Times New Roman", serif');
  text(ctx, '16 places · 192 tells · 4 modes · 12 medals — find every almost.', 102, 80, 'bold italic 16.5px Georgia, serif', '#7a5c48');

  // Giant orange counter, readable in three seconds.
  rr(ctx, 548, 24, 172, 72, 36, '#ff7a1a', '#d95d00');
  text(ctx, `${remaining(state)} LEFT`, 634, 61, 'bold 40px Georgia, serif', '#ffffff', 'center');
  // Score + time cards.
  const cards = [
    { label: 'SCORE', value: state.score.toLocaleString('en-US'), sub: `STREAK ×${state.streak}`, color: TEAL },
    { label: 'TIME', value: state.mode.time ? fmtTime(state.timeLeft) : '∞', sub: '♥'.repeat(state.hearts) + '♡'.repeat(3 - state.hearts), color: '#b84a6e' },
  ];
  cards.forEach((card, i) => {
    const x = 732 + i * 110;
    rr(ctx, x, 28, 104, 66, 12, CARD, '#e0cda4');
    text(ctx, card.label, x + 52, 44, 'bold 11px Georgia, serif', '#9a7a5c', 'center');
    text(ctx, card.value, x + 52, 66, 'bold 27px Georgia, serif', card.color, 'center');
    text(ctx, card.sub, x + 52, 85, 'bold 10.5px Georgia, serif', '#9a7a5c', 'center');
  });
}

function drawChapterRow(ctx, state) {
  const scene = SCENES[state.sceneIndex];
  text(ctx, `Chapter ${state.sceneIndex + 1} of 16 · ${scene.name}`, 24, 126, 'bold 19px Georgia, serif');
  text(ctx, `${state.mode.name} · ${state.diff.name} · ${state.tells.length} tells`, 24, 146, '14px Georgia, serif', '#7a5c48');
  // Progress dots for the sixteen places.
  for (let i = 0; i < 16; i++) {
    const x = 560 + i * 19, y = 125;
    ctx.beginPath(); ctx.arc(x, y, 7.5, 0, Math.PI * 2);
    if (state.stars[i] > 0) { ctx.fillStyle = TEAL; ctx.fill(); text(ctx, '✓', x, y + 0.5, 'bold 10px Georgia, serif', '#fff', 'center'); }
    else if (i === state.sceneIndex) { ctx.fillStyle = '#ffcf5c'; ctx.fill(); ctx.strokeStyle = GOLD; ctx.lineWidth = 2; ctx.stroke(); }
    else { ctx.strokeStyle = '#c9b088'; ctx.lineWidth = 1.6; ctx.stroke(); }
  }
  for (const [x, glyph] of [[884, '‹'], [914, '›']]) {
    rr(ctx, x, 112, 26, 26, 8, CARD, '#e0cda4');
    text(ctx, glyph, x + 13, 124, 'bold 18px Georgia, serif', INK, 'center');
  }
}

function drawPanels(ctx, state, t) {
  const shakeX = state.shake > t ? Math.sin(t / 18) * 4 : 0;
  PANELS.forEach((panel, idx) => {
    const x = panel.x + (idx === 0 ? shakeX : -shakeX);
    // Frame shadow and rounded clip.
    rr(ctx, x + 4, panel.y + 6, PANEL_W, PANEL_H, 18, '#d9c49a');
    ctx.save();
    ctx.beginPath(); ctx.roundRect(x, panel.y, PANEL_W, PANEL_H, 18); ctx.clip();
    ctx.translate(x, panel.y);
    drawPicture(ctx, state.place, state.tells, idx === 1, t);
    ctx.restore();
    rr(ctx, x, panel.y, PANEL_W, PANEL_H, 18, null, '#b89a68');
    // Label pill.
    const label = idx === 0 ? 'ORIGINAL' : 'THE ALMOST';
    rr(ctx, x + 14, panel.y + 12, idx === 0 ? 104 : 118, 28, 14, idx === 0 ? TEAL : CORAL);
    text(ctx, label, x + 14 + (idx === 0 ? 52 : 59), panel.y + 27, 'bold 14px Georgia, serif', '#ffffff', 'center');
    drawMarkers(ctx, state, x, panel.y, t);
    if (state.loupe && state.mouse) drawLoupe(ctx, state, x, panel.y, t);
  });
  // ≠ badge in the seam.
  ctx.beginPath(); ctx.arc(482, 392, 21, 0, Math.PI * 2);
  ctx.fillStyle = '#3d2b23'; ctx.fill();
  ctx.strokeStyle = '#ffcf5c'; ctx.lineWidth = 2.6; ctx.stroke();
  text(ctx, '≠', 482, 393, 'bold 24px Georgia, serif', '#ffcf5c', 'center');
  // Found toast floating over the seam.
  if (state.toast && state.toast.until > t && !state.won && !state.lost) {
    const label = state.toast.text;
    ctx.font = 'bold 15.5px Georgia, serif';
    const w = ctx.measureText(label).width + 36;
    rr(ctx, 482 - w / 2, 600, w, 36, 18, '#14532d');
    text(ctx, label, 482, 619, 'bold 15.5px Georgia, serif', '#eaffea', 'center');
  }
}

function drawMarkers(ctx, state, px, py, t) {
  let n = 0;
  const ordered = [...state.tells].sort((a, b) => (state.foundOrder || []).indexOf(a.id) - (state.foundOrder || []).indexOf(b.id));
  for (const tell of ordered) {
    if (!state.found.has(tell.id)) continue;
    n++;
    const x = px + tell.el.x, y = py + tell.el.y;
    ctx.beginPath(); ctx.arc(x, y, tell.r, 0, Math.PI * 2);
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 7; ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, tell.r, 0, Math.PI * 2);
    ctx.strokeStyle = '#ffb300'; ctx.lineWidth = 4.5; ctx.stroke();
    ctx.strokeStyle = '#ffffffcc'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(x, y, tell.r + 4, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(x - tell.r * 0.72, y + tell.r * 0.72, 12, 0, Math.PI * 2);
    ctx.fillStyle = TEAL; ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.stroke();
    text(ctx, String(n), x - tell.r * 0.72, y + tell.r * 0.72 + 0.5, 'bold 13px Georgia, serif', '#fff', 'center');
  }
  // Hint pulse.
  if (state.hintTell !== null && state.hintUntil > t) {
    const tell = state.tells.find(x => x.id === state.hintTell);
    if (tell && !state.found.has(tell.id)) {
      const pulse = 34 + Math.sin(t / 160) * 8;
      ctx.beginPath(); ctx.arc(px + tell.el.x, py + tell.el.y, pulse, 0, Math.PI * 2);
      ctx.strokeStyle = '#ff8fab'; ctx.lineWidth = 4; ctx.setLineDash([8, 7]); ctx.stroke();
      ctx.setLineDash([]);
    }
  }
}

function drawLoupe(ctx, state, px, py, t) {
  const rel = state.mouse;
  if (!rel) return;
  const cx = px + rel.x, cy = py + rel.y, R = 62, zoom = 2.2;
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
  ctx.translate(cx, cy); ctx.scale(zoom, zoom); ctx.translate(-rel.x, -rel.y);
  drawPicture(ctx, state.place, state.tells, px === PANELS[1].x, t);
  ctx.restore();
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.strokeStyle = GOLD; ctx.lineWidth = 5; ctx.stroke();
  ctx.strokeStyle = '#fff8e8'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(cx, cy, R - 4, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2;
    ctx.strokeStyle = '#7a5a2b'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * (R - 1), cy + Math.sin(a) * (R - 1));
    ctx.lineTo(cx + Math.cos(a) * (R + 5), cy + Math.sin(a) * (R + 5));
    ctx.stroke();
  }
  rr(ctx, cx - 34, cy + R - 4, 68, 20, 10, '#3d2b23');
  text(ctx, '2.2× LOUPE', cx, cy + R + 6, 'bold 11px Georgia, serif', '#ffcf5c', 'center');
}

function drawBottom(ctx, state, t) {
  const pills = [
    { id: 'hint', label: `💡 Hint ${state.hintsLeft}`, active: state.hintsLeft > 0 },
    { id: 'loupe', label: state.loupe ? '🔍 Lens on' : '🔍 Lens off', active: state.loupe },
    { id: 'pause', label: '⏸ Pause', active: false },
    { id: 'restart', label: '↺ Restart', active: false },
    { id: 'next', label: 'Atlas ›', active: false },
    { id: 'sound', label: state.sound ? '♪ Sound on' : '♪ Muted', active: state.sound },
  ];
  pills.forEach((pill, i) => {
    const x = 24 + i * 118;
    rr(ctx, x, 644, 108, 38, 19, pill.active ? '#ffcf5c' : CARD, '#e0cda4');
    text(ctx, pill.label, x + 54, 664, 'bold 14.5px Georgia, serif', INK, 'center');
  });
  // Found pips.
  state.tells.forEach((tell, i) => {
    const x = 44 + i * 34, y = 712;
    ctx.beginPath(); ctx.arc(x, y, 12, 0, Math.PI * 2);
    if (state.found.has(tell.id)) {
      ctx.fillStyle = TEAL; ctx.fill();
      text(ctx, '✓', x, y + 0.5, 'bold 13px Georgia, serif', '#fff', 'center');
    } else {
      ctx.strokeStyle = '#c9b088'; ctx.lineWidth = 2; ctx.stroke();
      text(ctx, '?', x, y + 0.5, 'bold 12px Georgia, serif', '#b89a68', 'center');
    }
  });
  text(ctx, 'Click either picture to mark a lie · H hint · L lens · N next place', 24, 752, 'italic 14.5px Georgia, serif', '#7a5c48');
  text(ctx, `${state.found.size}/${state.tells.length} found`, 940, 712, 'bold 17px Georgia, serif', TEAL, 'right');
}

function drawSidebar(ctx, state, t) {
  rr(ctx, 956, 24, 300, 752, 16, CARD, '#e0cda4');
  text(ctx, 'THE ATLAS', 976, 48, 'bold 17px Georgia, serif');
  text(ctx, '16 PLACES · 192 TELLS', 1236, 48, 'bold 12px Georgia, serif', '#9a7a5c', 'right');
  const done = state.stars.filter(s => s > 0).length;
  rr(ctx, 976, 62, 260, 10, 5, '#eadfc6');
  rr(ctx, 976, 62, 260 * done / 16, 10, 5, TEAL);
  text(ctx, `Authenticated ${done}/16 places`, 976, 84, '13px Georgia, serif', '#7a5c48');

  // Album of sixteen place thumbnails.
  for (let i = 0; i < 16; i++) {
    const x = 976 + (i % 4) * 68, y = 92 + Math.floor(i / 4) * 56;
    const scene = SCENES[i];
    const g = ctx.createLinearGradient(x, y, x, y + 48);
    g.addColorStop(0, scene.sky[0]); g.addColorStop(1, scene.sky[2]);
    ctx.save();
    ctx.beginPath(); ctx.roundRect(x, y, 60, 48, 8); ctx.clip();
    ctx.fillStyle = g; ctx.fillRect(x, y, 60, 48);
    ctx.beginPath(); ctx.arc(x + 44, y + 13, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#ffeeb8'; ctx.fill();
    ctx.fillStyle = scene.ground; ctx.fillRect(x, y + 36, 60, 12);
    for (let j = 0; j < 4; j++) {
      ctx.beginPath(); ctx.arc(x + 10 + j * 14, y + 24 + (j % 2) * 5, 3.6, 0, Math.PI * 2);
      ctx.fillStyle = ['#ffcf5c', '#ff8fab', '#7fe0d4', '#ffb35c'][j]; ctx.fill();
    }
    ctx.restore();
    rr(ctx, x, y, 60, 48, 8, null, i === state.sceneIndex ? GOLD : '#e0cda4');
    if (i === state.sceneIndex) rr(ctx, x - 2, y - 2, 64, 52, 10, null, GOLD);
    if (state.stars[i] > 0) text(ctx, '★'.repeat(state.stars[i]), x + 30, y + 42, '11px Georgia, serif', '#ffcf5c', 'center');
    text(ctx, String(i + 1), x + 9, y + 10, 'bold 10px Georgia, serif', '#ffffffcc', 'center');
  }

  text(ctx, 'MODE', 976, 332, 'bold 13px Georgia, serif', '#9a7a5c');
  MODES.forEach((mode, i) => {
    const x = 976 + (i % 2) * 136, y = 348 + Math.floor(i / 2) * 40;
    const active = state.mode.id === mode.id;
    rr(ctx, x, y, 128, 32, 16, active ? TEAL : '#f3e8d2', '#e0cda4');
    text(ctx, mode.name, x + 64, y + 17, 'bold 14.5px Georgia, serif', active ? '#fff' : INK, 'center');
  });
  text(ctx, 'DIFFICULTY', 976, 436, 'bold 13px Georgia, serif', '#9a7a5c');
  DIFFS.forEach((diff, i) => {
    const x = 976 + i * 90;
    const active = state.diff.id === diff.id;
    rr(ctx, x, 448, 82, 30, 15, active ? '#ffcf5c' : '#f3e8d2', '#e0cda4');
    text(ctx, diff.name, x + 41, 464, 'bold 13.5px Georgia, serif', INK, 'center');
  });

  // Combo meter.
  text(ctx, `COMBO  ${'🔥'.repeat(Math.min(5, state.streak))}${state.streak ? ' ×' + state.streak : ''}`, 976, 494, 'bold 14px Georgia, serif');
  rr(ctx, 976, 508, 260, 12, 6, '#eadfc6');
  const comboW = 260 * Math.min(1, state.streak / 6);
  if (comboW > 4) rr(ctx, 976, 508, comboW, 12, 6, '#ff9e57');
  text(ctx, `Mistakes ${state.mistakes} · Hints left ${state.hintsLeft}`, 976, 538, '13.5px Georgia, serif', '#7a5c48');

  text(ctx, 'MEDALS', 976, 570, 'bold 13px Georgia, serif', '#9a7a5c');
  const earned = state.medals.filter(Boolean).length;
  text(ctx, `${earned}/12`, 1236, 570, 'bold 13px Georgia, serif', TEAL, 'right');
  MEDALS.forEach((name, i) => {
    const x = 976 + (i % 6) * 44, y = 592 + Math.floor(i / 6) * 52;
    ctx.beginPath(); ctx.arc(x + 18, y + 16, 15, 0, Math.PI * 2);
    ctx.fillStyle = state.medals[i] ? '#ffd166' : '#efe3cb'; ctx.fill();
    ctx.strokeStyle = state.medals[i] ? GOLD : '#d9c49a'; ctx.lineWidth = 2; ctx.stroke();
    text(ctx, state.medals[i] ? '★' : '·', x + 18, y + 17, 'bold 15px Georgia, serif', state.medals[i] ? '#8a5a00' : '#c9b088', 'center');
  });
  text(ctx, 'Daily seed · every place twice-told', 1106, 716, 'italic 13.5px Georgia, serif', '#7a5c48', 'center');
  text(ctx, 'Lantern Atlas', 1106, 742, 'bold 15px Georgia, serif', GOLD, 'center');
}

function drawEndCard(ctx, state) {
  ctx.fillStyle = '#2b1b3d99'; ctx.fillRect(0, 0, W, H);
  rr(ctx, 390, 250, 500, 300, 22, CARD, GOLD);
  if (state.won) {
    const stars = state.stars[state.sceneIndex];
    text(ctx, 'Place authenticated!', 640, 316, 'bold 36px Georgia, serif', INK, 'center');
    text(ctx, '★'.repeat(stars) + '☆'.repeat(3 - stars), 640, 368, '44px Georgia, serif', '#e8a820', 'center');
    text(ctx, `${SCENES[state.sceneIndex].name} · ${state.tells.length} tells found`, 640, 416, '18px Georgia, serif', '#7a5c48', 'center');
    text(ctx, `Score ${state.score.toLocaleString('en-US')} · mistakes ${state.mistakes}`, 640, 448, 'bold 19px Georgia, serif', TEAL, 'center');
    rr(ctx, 540, 478, 200, 44, 22, TEAL);
    text(ctx, 'Next place ›', 640, 501, 'bold 18px Georgia, serif', '#fff', 'center');
  } else {
    text(ctx, 'The lanterns dim…', 640, 330, 'bold 36px Georgia, serif', INK, 'center');
    text(ctx, `${remaining(state)} tells were still hiding in ${SCENES[state.sceneIndex].name}.`, 640, 386, '18px Georgia, serif', '#7a5c48', 'center');
    rr(ctx, 540, 448, 200, 44, 22, CORAL);
    text(ctx, 'Try again ↺', 640, 471, 'bold 18px Georgia, serif', '#fff', 'center');
  }
}
