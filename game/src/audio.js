// Tiny WebAudio chimes: find, wrong, hint, win. No audio files needed.
let ctx = null;
function ensure() {
  if (typeof window === 'undefined') return null;
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, at, dur, type = 'sine', gain = 0.12) {
  const c = ensure(); if (!c) return;
  const o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(gain, c.currentTime + at);
  g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + at + dur);
  o.connect(g).connect(c.destination);
  o.start(c.currentTime + at); o.stop(c.currentTime + at + dur + 0.02);
}
export const sfx = {
  found(streak = 0) { tone(660 + streak * 40, 0, 0.16); tone(990 + streak * 40, 0.07, 0.22); },
  wrong() { tone(196, 0, 0.2, 'triangle', 0.1); },
  hint() { tone(1175, 0, 0.14); tone(1568, 0.09, 0.18); },
  win() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.3)); },
  click() { tone(880, 0, 0.06, 'triangle', 0.05); },
};
