// Drawing every atlas element: festival landmarks, stalls, crowd, cat, lanterns.
// Each painter takes (ctx, el, t) in panel coordinates, origin at el.x/el.y.
function circle(ctx, x, y, r, fill) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = fill; ctx.fill(); }
function rr(ctx, x, y, w, h, r, fill) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill();
}
function tri(ctx, x1, y1, x2, y2, x3, y3, fill) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3); ctx.closePath();
  ctx.fillStyle = fill; ctx.fill();
}
function glow(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color + 'cc'); g.addColorStop(1, color + '00');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}

const painters = {
  star(ctx, el, t) { circle(ctx, el.x, el.y, 1.6 * el.s, el.c); },
  dot(ctx, el) { glow(ctx, el.x, el.y, 7 * el.s, el.c); circle(ctx, el.x, el.y, 2.2 * el.s, el.c); },
  moon(ctx, el) {
    glow(ctx, el.x, el.y, 44, '#ffe9a8');
    circle(ctx, el.x, el.y, 21, el.c);
    circle(ctx, el.x + 9, el.y - 5, 17, '#3a2a5e');
    circle(ctx, el.x - 6, el.y + 6, 3, '#e8d28a');
  },
  firework(ctx, el, t) {
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * Math.PI * 2 + (t % 2000) / 2000 * 0.2;
      const r = 30 * el.s;
      ctx.strokeStyle = el.c; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(el.x + Math.cos(a) * r * 0.35, el.y + Math.sin(a) * r * 0.35);
      ctx.lineTo(el.x + Math.cos(a) * r, el.y + Math.sin(a) * r);
      ctx.stroke();
      circle(ctx, el.x + Math.cos(a) * r, el.y + Math.sin(a) * r, 2.6, '#fff6d8');
    }
    circle(ctx, el.x, el.y, 3.4, '#ffffff');
  },
  balloon(ctx, el) {
    const cols = [el.c, '#fff3d6', el.c, '#fff3d6', el.c];
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.ellipse(el.x + (i - 2) * 7, el.y, 9, 21, 0, 0, Math.PI * 2);
      ctx.fillStyle = cols[i]; ctx.fill();
    }
    ctx.strokeStyle = '#e8d9b8'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(el.x - 10, el.y + 18); ctx.lineTo(el.x - 6, el.y + 32);
    ctx.moveTo(el.x + 10, el.y + 18); ctx.lineTo(el.x + 6, el.y + 32); ctx.stroke();
    rr(ctx, el.x - 8, el.y + 32, 16, 11, 2, '#a66a3b');
  },
  kite(ctx, el) {
    tri(ctx, el.x, el.y - 22, el.x + 17, el.y, el.x, el.y + 26, el.c);
    tri(ctx, el.x, el.y - 22, el.x - 17, el.y, el.x, el.y + 26, '#fff3d6');
    ctx.strokeStyle = '#ffffff88'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(el.x, el.y + 26);
    ctx.quadraticCurveTo(el.x + 12, el.y + 44, el.x + 2, el.y + 62); ctx.stroke();
    for (let i = 0; i < 3; i++) tri(ctx, el.x + 6 - i * 2, el.y + 36 + i * 10, el.x + 16 - i * 2, el.y + 40 + i * 10, el.x + 6 - i * 2, el.y + 44 + i * 10, '#ffcf5c');
  },
  lantern(ctx, el, t) {
    glow(ctx, el.x, el.y, 22, el.c);
    ctx.beginPath(); ctx.ellipse(el.x, el.y, 10, 13, 0, 0, Math.PI * 2);
    ctx.fillStyle = el.c; ctx.fill();
    ctx.strokeStyle = '#00000033'; ctx.lineWidth = 1;
    for (const dx of [-6, 0, 6]) { ctx.beginPath(); ctx.ellipse(el.x, el.y, Math.abs(dx) + 3, 13, 0, 0, Math.PI * 2); ctx.stroke(); }
    rr(ctx, el.x - 5, el.y - 16, 10, 4, 1, '#8a5a2b');
    rr(ctx, el.x - 5, el.y + 12, 10, 4, 1, '#8a5a2b');
    ctx.strokeStyle = '#ffd166'; ctx.beginPath(); ctx.moveTo(el.x, el.y + 16); ctx.lineTo(el.x, el.y + 24); ctx.stroke();
  },
  bunting(ctx, el) {
    tri(ctx, el.x - 13, el.y - 8, el.x + 13, el.y - 8, el.x, el.y + 16, el.c);
    tri(ctx, el.x - 13, el.y - 8, el.x, el.y - 8, el.x, el.y + 16, '#ffffff33');
  },
  flag(ctx, el) {
    ctx.strokeStyle = '#e8d9b8'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(el.x, el.y + 16); ctx.lineTo(el.x, el.y - 18); ctx.stroke();
    tri(ctx, el.x, el.y - 18, el.x + (el.flip ? -26 : 26), el.y - 10, el.x, el.y - 2, el.c);
  },
  wheel(ctx, el, t) {
    const R = 96, rot = (t % 24000) / 24000 * Math.PI * 2;
    ctx.strokeStyle = '#ffd9a0'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(el.x, el.y, R, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#ffffff55'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(el.x, el.y, R - 14, 0, Math.PI * 2); ctx.stroke();
    const cabCols = ['#ff6b81', '#7fe0d4', '#ffcf5c', '#a8e063', '#f78fb3', '#6bb8ff', '#ffb35c', '#b39dff'];
    for (let i = 0; i < 8; i++) {
      const a = rot + i / 8 * Math.PI * 2;
      const cx = el.x + Math.cos(a) * R, cy = el.y + Math.sin(a) * R;
      ctx.strokeStyle = '#e8d9b8'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(el.x, el.y); ctx.lineTo(cx, cy); ctx.stroke();
      rr(ctx, cx - 13, cy - 4, 26, 20, 5, cabCols[i]);
      rr(ctx, cx - 13, cy - 10, 26, 8, 4, '#fff3d6');
      circle(ctx, cx, cy + 6, 3.4, '#3a2456');
    }
    ctx.strokeStyle = '#8a6a9e'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(el.x, el.y); ctx.lineTo(el.x - 52, el.y + 128);
    ctx.moveTo(el.x, el.y); ctx.lineTo(el.x + 52, el.y + 128); ctx.stroke();
    glow(ctx, el.x, el.y, 30, el.c);
    circle(ctx, el.x, el.y, 13, el.c);
    circle(ctx, el.x, el.y, 6, '#fff6d8');
  },
  carousel(ctx, el, t) {
    tri(ctx, el.x - 108, el.y - 62, el.x + 108, el.y - 62, el.x, el.y - 132, '#ff6b81');
    tri(ctx, el.x - 108, el.y - 62, el.x, el.y - 62, el.x, el.y - 132, '#fff3d6');
    tri(ctx, el.x, el.y - 62, el.x + 54, el.y - 62, el.x, el.y - 132, '#ffcf5c');
    circle(ctx, el.x, el.y - 136, 7, '#ffd166');
    rr(ctx, el.x - 112, el.y - 66, 224, 12, 6, '#ffd166');
    for (let i = 0; i < 9; i++) circle(ctx, el.x - 96 + i * 24, el.y - 60, 4, i % 2 ? '#fff6d8' : '#ff9e57');
    rr(ctx, el.x - 16, el.y - 54, 32, 128, 8, '#7a4a8e');
    const horseCols = ['#fff6e8', '#ffb35c', '#7fe0d4', '#f78fb3'];
    for (let i = 0; i < 4; i++) {
      const hx = el.x - 78 + i * 52, hy = el.y + 34 + Math.sin(t / 500 + i * 1.7) * 7;
      ctx.strokeStyle = '#e8d9b8'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(hx, el.y - 54); ctx.lineTo(hx, el.y + 74); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(hx, hy, 21, 11, 0, 0, Math.PI * 2);
      ctx.fillStyle = horseCols[i]; ctx.fill();
      circle(ctx, hx + 19, hy - 10, 7.5, horseCols[i]);
      tri(ctx, hx + 14, hy - 16, hx + 20, hy - 24, hx + 23, hy - 14, '#8a5a2b');
      ctx.strokeStyle = horseCols[i]; ctx.lineWidth = 4.4; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(hx - 13, hy + 8); ctx.lineTo(hx - 17, hy + 22);
      ctx.moveTo(hx + 12, hy + 8); ctx.lineTo(hx + 17, hy + 22); ctx.stroke();
      rr(ctx, hx - 9, hy - 9, 18, 10, 3, '#ff6b81');
    }
    rr(ctx, el.x - 112, el.y + 74, 224, 14, 7, '#5e3a72');
  },
  lighthouse(ctx, el, t) {
    const beam = ctx.createLinearGradient(el.x, el.y - 108, el.x + 300, el.y - 60);
    beam.addColorStop(0, '#ffe9a855'); beam.addColorStop(1, '#ffe9a800');
    ctx.fillStyle = beam;
    tri(ctx, el.x + 8, el.y - 112, el.x + 310, el.y - 88, el.x + 310, el.y - 28, beam);
    for (let i = 0; i < 5; i++) {
      const w = 54 - i * 5, y = el.y + 96 - i * 42;
      rr(ctx, el.x - w / 2, y - 42, w, 42, 3, i % 2 ? '#fff3d6' : '#e8574a');
    }
    rr(ctx, el.x - 17, el.y - 128, 34, 24, 4, '#2b2b4d');
    glow(ctx, el.x, el.y - 116, 34, '#ffe9a8');
    circle(ctx, el.x, el.y - 116, 9, '#fff6c9');
    tri(ctx, el.x - 22, el.y - 128, el.x + 22, el.y - 128, el.x, el.y - 148, '#2b2b4d');
    rr(ctx, el.x - 8, el.y + 58, 16, 38, 6, '#5e3a2b');
  },
  tram(ctx, el) {
    rr(ctx, el.x - 150, el.y - 58, 300, 96, 16, '#2a9d8f');
    rr(ctx, el.x - 150, el.y - 58, 300, 26, 13, '#ffd166');
    for (let i = 0; i < 5; i++) {
      rr(ctx, el.x - 132 + i * 58, el.y - 24, 44, 40, 7, '#fff3c9');
      circle(ctx, el.x - 110 + i * 58, el.y - 2, 8, ['#ff9e57', '#7a4a8e', '#e8574a', '#3d7ea6', '#a8e063'][i]);
      rr(ctx, el.x - 120 + i * 58, el.y + 6, 20, 10, 4, ['#ff6b81', '#ffd166', '#7fe0d4', '#ffb35c', '#f78fb3'][i]);
    }
    rr(ctx, el.x - 150, el.y + 22, 300, 16, 6, '#1d6e63');
    circle(ctx, el.x - 96, el.y + 48, 15, '#2b2b4d'); circle(ctx, el.x + 96, el.y + 48, 15, '#2b2b4d');
    circle(ctx, el.x - 96, el.y + 48, 6, '#c9c9d9'); circle(ctx, el.x + 96, el.y + 48, 6, '#c9c9d9');
    glow(ctx, el.x - 158, el.y + 8, 20, '#ffe9a8');
    circle(ctx, el.x - 152, el.y + 8, 6, '#fff6c9');
    ctx.strokeStyle = '#e8d9b8'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(el.x, el.y - 58); ctx.lineTo(el.x + 34, el.y - 92); ctx.stroke();
  },
  bridge(ctx, el) {
    ctx.strokeStyle = '#8a5a6e'; ctx.lineWidth = 16;
    ctx.beginPath(); ctx.arc(el.x, el.y + 66, 168, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
    ctx.strokeStyle = '#ffd9a0'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(el.x, el.y + 66, 182, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
    for (let i = 0; i < 9; i++) {
      const a = Math.PI * (1.14 + i * 0.09);
      circle(ctx, el.x + Math.cos(a) * 182, el.y + 66 + Math.sin(a) * 182, 4.4, '#ffe9a8');
    }
    for (const dx of [-120, 0, 120]) rr(ctx, el.x + dx - 9, el.y + 6, 18, 76, 4, '#6e4459');
  },
  stalls(ctx, el) {
    for (let i = 0; i < 3; i++) painters.stall(ctx, { x: el.x - 108 + i * 108, y: el.y, s: 1.25, c: ['#ff6b81', '#ffd166', '#7fe0d4'][i], label: ['SILK', 'SPICE', 'CAKE'][i] });
  },
  stall(ctx, el) {
    const s = el.s;
    rr(ctx, el.x - 30 * s, el.y - 6 * s, 60 * s, 44 * s, 4, '#6e4a3b');
    for (let i = 0; i < 5; i++) tri(ctx, el.x + (-30 + i * 12) * s, el.y - 34 * s, el.x + (-18 + i * 12) * s, el.y - 34 * s, el.x + (-24 + i * 12) * s, el.y - 12 * s, i % 2 ? '#fff3d6' : el.c);
    rr(ctx, el.x - 33 * s, el.y - 38 * s, 66 * s, 7 * s, 3, '#8a5a2b');
    rr(ctx, el.x - 21 * s, el.y + 2 * s, 42 * s, 15 * s, 3, '#fff8e8');
    ctx.fillStyle = '#7a3b2e';
    ctx.font = `bold ${Math.round(11 * s)}px Georgia, serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(el.label || 'TEA', el.x, el.y + 10 * s);
    for (let i = 0; i < 4; i++) circle(ctx, el.x + (-18 + i * 12) * s, el.y + 27 * s, 5 * s, ['#ff9e57', '#a8e063', '#ff6b81', '#ffd166'][i]);
    glow(ctx, el.x, el.y - 20 * s, 26 * s, el.c);
  },
  house(ctx, el) {
    const s = el.s;
    rr(ctx, el.x - 24 * s, el.y - 34 * s, 48 * s, 72 * s, 3, el.c);
    tri(ctx, el.x - 29 * s, el.y - 32 * s, el.x + 29 * s, el.y - 32 * s, el.x, el.y - 62 * s, el.c);
    for (const [dx, dy] of [[-13, -18], [7, -18], [-13, 4], [7, 4]]) rr(ctx, el.x + dx * s, el.y + dy * s, 11 * s, 14 * s, 2, '#ffe9a8');
    rr(ctx, el.x - 7 * s, el.y + 18 * s, 14 * s, 20 * s, 5, '#3a2a4d');
  },
  bakery(ctx, el) {
    rr(ctx, el.x - 92, el.y - 58, 184, 132, 8, '#6e4a5e');
    tri(ctx, el.x - 102, el.y - 56, el.x + 102, el.y - 56, el.x, el.y - 112, '#e8574a');
    rr(ctx, el.x - 70, el.y - 30, 140, 62, 8, '#ffe9c9');
    for (let i = 0; i < 4; i++) {
      ctx.beginPath(); ctx.ellipse(el.x - 48 + i * 32, el.y + 8, 12, 8, 0, 0, Math.PI * 2);
      ctx.fillStyle = ['#e8a85c', '#c97a3b', '#f2c078', '#a66a3b'][i]; ctx.fill();
    }
    rr(ctx, el.x - 52, el.y - 48, 104, 20, 9, '#fff8e8');
    ctx.fillStyle = '#7a3b2e'; ctx.font = 'bold 13px Georgia, serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('· BAKERY ·', el.x, el.y - 37);
    rr(ctx, el.x - 16, el.y + 38, 32, 36, 12, '#4d2f45');
    glow(ctx, el.x, el.y, 70, '#ffb35c');
  },
  mill(ctx, el, t) {
    rr(ctx, el.x - 34, el.y - 40, 68, 140, 6, '#7a5a6e');
    tri(ctx, el.x - 42, el.y - 38, el.x + 42, el.y - 38, el.x, el.y - 84, '#4d3a5e');
    const rot = (t % 9000) / 9000 * Math.PI * 2;
    for (let i = 0; i < 4; i++) {
      const a = rot + i * Math.PI / 2;
      ctx.save(); ctx.translate(el.x, el.y - 58); ctx.rotate(a);
      rr(ctx, 0, -9, 74, 18, 6, '#fff3d6');
      rr(ctx, 34, -9, 40, 18, 6, '#ffd9a0');
      ctx.restore();
    }
    circle(ctx, el.x, el.y - 58, 9, '#ffd166');
    rr(ctx, el.x - 12, el.y + 52, 24, 48, 10, '#3a2a4d');
    rr(ctx, el.x - 22, el.y - 6, 16, 20, 3, '#ffe9a8');
    rr(ctx, el.x + 8, el.y + 16, 16, 20, 3, '#ffe9a8');
  },
  telescope(ctx, el) {
    ctx.beginPath(); ctx.arc(el.x, el.y + 40, 74, Math.PI, 0);
    ctx.fillStyle = '#4d4a7a'; ctx.fill();
    rr(ctx, el.x - 78, el.y + 38, 156, 96, 6, '#3a3860');
    ctx.save(); ctx.translate(el.x + 6, el.y - 22); ctx.rotate(-0.62);
    rr(ctx, -14, -13, 128, 26, 12, '#c9a24b');
    rr(ctx, 96, -16, 26, 32, 8, '#8a6a2b');
    ctx.restore();
    rr(ctx, el.x - 30, el.y + 74, 22, 34, 9, '#ffe9a8');
    rr(ctx, el.x + 22, el.y + 74, 22, 34, 9, '#ffe9a8');
    glow(ctx, el.x + 96, el.y - 66, 26, '#b39dff');
  },
  steps(ctx, el) {
    for (let i = 0; i < 5; i++) {
      rr(ctx, el.x - 150 + i * 16, el.y + 58 - i * 30, 300 - i * 32, 30, 5, ['#6e4460', '#7a4a63', '#8a5266', '#9e5a69', '#b0626b'][i]);
      for (let j = 0; j < 7; j++) circle(ctx, el.x - 128 + i * 16 + j * 42, el.y + 72 - i * 30, 5.5, j % 2 ? '#ffcf5c' : '#ff9e57');
    }
    painters.lantern(ctx, { x: el.x - 120, y: el.y - 84, s: 1.2, c: '#ffcf5c' });
    painters.lantern(ctx, { x: el.x + 120, y: el.y - 84, s: 1.2, c: '#ff8fab' });
  },
  trees(ctx, el) {
    for (const [dx, s, c] of [[-90, 1.15, '#ff9e57'], [0, 1.4, '#ffb35c'], [92, 1.05, '#ff8fab']]) {
      painters.tree(ctx, { x: el.x + dx, y: el.y + 40, s, c });
    }
  },
  kites(ctx, el) {
    painters.kite(ctx, { x: el.x - 110, y: el.y - 30, s: 1.2, c: '#ff6b81' });
    painters.kite(ctx, { x: el.x + 6, y: el.y - 76, s: 1.4, c: '#ffd166' });
    painters.kite(ctx, { x: el.x + 116, y: el.y - 22, s: 1.1, c: '#7fe0d4' });
    painters.house(ctx, { x: el.x - 130, y: el.y + 120, s: 1.2, c: '#e8574a' });
    painters.house(ctx, { x: el.x + 132, y: el.y + 120, s: 1.2, c: '#3d7ea6' });
  },
  tree(ctx, el) {
    const s = el.s;
    rr(ctx, el.x - 4 * s, el.y - 6 * s, 8 * s, 44 * s, 3, '#5e3a2b');
    for (const [dx, dy, r] of [[0, -44, 30], [-24, -24, 22], [24, -24, 22], [0, -18, 26]]) {
      circle(ctx, el.x + dx * s, el.y + dy * s, r * s, '#2e6e5e');
    }
    for (let i = 0; i < 8; i++) {
      const a = i * 2.4;
      circle(ctx, el.x + Math.cos(a) * 24 * s, el.y - 34 * s + Math.sin(a) * 20 * s, 4.4 * s, el.c);
    }
    glow(ctx, el.x, el.y - 34 * s, 40 * s, el.c);
  },
  tent(ctx, el) {
    tri(ctx, el.x - 44, el.y + 34, el.x + 44, el.y + 34, el.x, el.y - 42, el.c);
    tri(ctx, el.x - 44, el.y + 34, el.x, el.y + 34, el.x, el.y - 42, '#fff3d633');
    tri(ctx, el.x - 15, el.y + 34, el.x + 15, el.y + 34, el.x, el.y - 6, '#3a2456');
    circle(ctx, el.x, el.y - 46, 5, '#ffd166');
    for (let i = 0; i < 5; i++) circle(ctx, el.x - 32 + i * 16, el.y + 30, 3.4, '#ffe9a8');
  },
  lamp(ctx, el) {
    ctx.strokeStyle = '#3a2a4d'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(el.x, el.y + 38); ctx.lineTo(el.x, el.y - 34); ctx.stroke();
    glow(ctx, el.x, el.y - 42, 30, '#ffe9a8');
    circle(ctx, el.x, el.y - 42, 10, '#fff3c9');
    tri(ctx, el.x - 14, el.y - 48, el.x + 14, el.y - 48, el.x, el.y - 62, '#3a2a4d');
  },
  person(ctx, el) {
    const s = el.s, dir = el.flip ? -1 : 1;
    circle(ctx, el.x, el.y - 26 * s, 9 * s, '#f2c49b');
    ctx.beginPath(); ctx.arc(el.x, el.y - 29 * s, 9.4 * s, Math.PI, 0);
    ctx.fillStyle = '#4d2f2b'; ctx.fill();
    rr(ctx, el.x - 11 * s, el.y - 17 * s, 22 * s, 34 * s, 9 * s, el.c);
    ctx.strokeStyle = el.c; ctx.lineWidth = 6 * s; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(el.x - 9 * s, el.y - 10 * s); ctx.lineTo(el.x - 17 * s, el.y + 6 * s);
    ctx.moveTo(el.x + 9 * s, el.y - 10 * s); ctx.lineTo(el.x + (9 + 10 * dir) * s, el.y - 20 * s);
    ctx.stroke();
    ctx.strokeStyle = '#3a2a4d'; ctx.lineWidth = 6.4 * s;
    ctx.beginPath();
    ctx.moveTo(el.x - 5 * s, el.y + 16 * s); ctx.lineTo(el.x - 6 * s, el.y + 34 * s);
    ctx.moveTo(el.x + 5 * s, el.y + 16 * s); ctx.lineTo(el.x + 7 * s, el.y + 34 * s);
    ctx.stroke();
    circle(ctx, el.x + 3 * dir * s, el.y - 26 * s, 1.5 * s, '#2b2b3d');
  },
  cat(ctx, el) {
    const dir = el.flip ? -1 : 1;
    ctx.beginPath(); ctx.ellipse(el.x, el.y, 19, 12, 0, 0, Math.PI * 2);
    ctx.fillStyle = el.c; ctx.fill();
    circle(ctx, el.x + 17 * dir, el.y - 9, 10, el.c);
    tri(ctx, el.x + 10 * dir, el.y - 16, el.x + 15 * dir, el.y - 26, el.x + 18 * dir, el.y - 15, el.c);
    tri(ctx, el.x + 19 * dir, el.y - 17, el.x + 25 * dir, el.y - 25, el.x + 26 * dir, el.y - 13, el.c);
    ctx.strokeStyle = el.c; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(el.x - 17 * dir, el.y - 2);
    ctx.quadraticCurveTo(el.x - 30 * dir, el.y - 18, el.x - 22 * dir, el.y - 28);
    ctx.stroke();
    circle(ctx, el.x + 20 * dir, el.y - 10, 1.8, '#2b2b3d');
    circle(ctx, el.x + 15 * dir, el.y - 3, 3, '#ffd166');
    ctx.strokeStyle = '#e8a8b8'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(el.x + 12 * dir, el.y - 4); ctx.lineTo(el.x + 22 * dir, el.y - 4); ctx.stroke();
  },
  clock(ctx, el) {
    rr(ctx, el.x - 15, el.y - 44, 30, 92, 8, '#6e4a2b');
    circle(ctx, el.x, el.y - 26, 16, '#fff8e8');
    ctx.strokeStyle = '#7a5a2b'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(el.x, el.y - 26, 16, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#3a2a1d'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(el.x, el.y - 26); ctx.lineTo(el.x, el.y - 37);
    ctx.moveTo(el.x, el.y - 26); ctx.lineTo(el.x + 8, el.y - 21);
    ctx.stroke();
    ctx.strokeStyle = '#c9a24b'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(el.x, el.y - 4); ctx.lineTo(el.x + 7, el.y + 26); ctx.stroke();
    circle(ctx, el.x + 7, el.y + 30, 7, '#ffd166');
  },
  crate(ctx, el) {
    rr(ctx, el.x - 17, el.y - 15, 34, 30, 3, el.c);
    ctx.strokeStyle = '#7a4a24'; ctx.lineWidth = 2.6;
    ctx.strokeRect(el.x - 17, el.y - 15, 34, 30);
    ctx.beginPath();
    ctx.moveTo(el.x - 17, el.y - 15); ctx.lineTo(el.x + 17, el.y + 15);
    ctx.moveTo(el.x + 17, el.y - 15); ctx.lineTo(el.x - 17, el.y + 15);
    ctx.stroke();
    for (let i = 0; i < 3; i++) circle(ctx, el.x - 9 + i * 9, el.y - 19, 6, ['#ff6b81', '#ffb35c', '#a8e063'][i]);
  },
  barrel(ctx, el) {
    ctx.beginPath(); ctx.ellipse(el.x, el.y, 16, 21, 0, 0, Math.PI * 2);
    ctx.fillStyle = el.c; ctx.fill();
    ctx.strokeStyle = '#5e3a1d'; ctx.lineWidth = 2.6;
    for (const dy of [-12, 0, 12]) {
      ctx.beginPath(); ctx.ellipse(el.x, el.y + dy, 16 - Math.abs(dy) * 0.22, 5, 0, 0, Math.PI); ctx.stroke();
    }
    circle(ctx, el.x - 5, el.y - 22, 6, '#ff9e57');
    circle(ctx, el.x + 6, el.y - 23, 6, '#ffd166');
  },
};

export function drawElement(ctx, el, t = 0) {
  const painter = painters[el.kind];
  if (!painter) return;
  if (el.s && el.s !== 1 && ['balloon', 'kite', 'lantern', 'bunting', 'cat', 'flag', 'crate', 'barrel'].includes(el.kind)) {
    ctx.save(); ctx.translate(el.x, el.y); ctx.scale(el.s, el.s); ctx.translate(-el.x, -el.y);
    painter(ctx, { ...el, s: 1 }, t); ctx.restore();
  } else painter(ctx, el, t);
}

// Draw one panel picture. When `almost` is true the twelve tells are applied.
export function drawPicture(ctx, place, tells, almost, t = 0) {
  const { scene, els } = place;
  const sky = ctx.createLinearGradient(0, 0, 0, 468);
  sky.addColorStop(0, scene.sky[0]); sky.addColorStop(0.55, scene.sky[1]); sky.addColorStop(1, scene.sky[2]);
  ctx.fillStyle = sky; ctx.fillRect(0, 0, 452, 468);
  // Distant rooftops silhouette.
  ctx.fillStyle = '#0000002e';
  for (let i = 0; i < 8; i++) {
    const x = i * 60 - 8, h = 70 + ((i * 37) % 50);
    ctx.fillRect(x, 392 - h, 52, h);
    tri(ctx, x - 3, 392 - h, x + 55, 392 - h, x + 26, 366 - h, '#0000002e');
  }
  // Ground with warm light pools.
  ctx.fillStyle = scene.ground; ctx.fillRect(0, 392, 452, 76);
  ctx.fillStyle = '#ffffff14'; ctx.fillRect(0, 392, 452, 5);
  for (let i = 0; i < 6; i++) glow(ctx, 44 + i * 74, 430, 58, '#ffb35c');

  const tellByEl = new Map(tells.map(tell => [tell.el, tell]));
  // Lantern strings first so heroes sit in front of the sky dressing.
  const order = { star: 0, moon: 1, firework: 1, balloon: 2, kite: 2, lantern: 3, bunting: 3 };
  const sorted = [...els].sort((a, b) => (order[a.kind] ?? 5) - (order[b.kind] ?? 5));
  for (const el of sorted) {
    let draw = el;
    const tell = tellByEl.get(el);
    if (almost && tell) {
      if (tell.kind === 'vanish') continue;
      draw = { ...el };
      if (tell.kind === 'recolor') draw.c = tell.alt;
      if (tell.kind === 'flip') draw.flip = !el.flip;
      if (tell.kind === 'resize') draw.s = el.s * 1.55;
      if (tell.kind === 'label') draw.label = tell.altLabel;
    }
    drawElement(ctx, draw, t);
  }
  // String lines for lanterns and bunting.
  ctx.strokeStyle = '#ffffff44'; ctx.lineWidth = 1.6;
  for (const y of [88, 132]) {
    ctx.beginPath(); ctx.moveTo(6, y - 14);
    ctx.quadraticCurveTo(226, y + 22, 446, y - 14); ctx.stroke();
  }
  // Soft vignette.
  const v = ctx.createRadialGradient(226, 220, 180, 226, 234, 380);
  v.addColorStop(0, '#00000000'); v.addColorStop(1, '#14082a55');
  ctx.fillStyle = v; ctx.fillRect(0, 0, 452, 468);
}
