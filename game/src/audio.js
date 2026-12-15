// Tiny synthesized sound effects with WebAudio — no audio files, no network.
let ctx = null;
let muted = false;

function ac() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; }
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export function setMuted(m) { muted = m; }
export function isMuted() { return muted; }

function tone(freq, dur, type = 'sine', gain = 0.12, when = 0, slideTo = null) {
  if (muted) return;
  const c = ac();
  if (!c) return;
  const t0 = c.currentTime + when;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(gain, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(c.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

export const sfx = {
  find(streak = 0) { tone(660 + streak * 60, 0.16, 'sine', 0.14); tone(990 + streak * 60, 0.22, 'sine', 0.1, 0.07); },
  wrong() { tone(180, 0.2, 'square', 0.05, 0, 120); },
  hint() { tone(1180, 0.3, 'triangle', 0.09, 0, 1560); },
  drift() { tone(440, 0.45, 'sine', 0.09, 0, 880); tone(445, 0.45, 'sine', 0.06, 0.05, 885); },
  win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.32, 'triangle', 0.12, i * 0.11)); },
  lose() { [392, 330, 262].forEach((f, i) => tone(f, 0.3, 'triangle', 0.1, i * 0.14)); },
  click() { tone(840, 0.06, 'triangle', 0.06); },
};
