// MIRRORFALL — the right picture is a mirror reflection of the left.
// Spot what the mirror got wrong: 14 living scenes, 112 authored flaws,
// 3 modes (Story Trail, Time Trial, Mirror Drift where flaws relocate).
import { SCENES } from './scenes.js';
import { PW, PH } from './art.js';
import { DIFFICULTIES, MODES, pickFlaws, hitFlaw, findScore, driftFlaw, starsFor, WRONG_PENALTY_SECONDS } from './logic.js';
import { makeRng } from './rng.js';
import { sfx, setMuted, isMuted } from './audio.js';

const W = 1280, H = 720;
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');
const panel = document.createElement('canvas');
panel.width = PW; panel.height = PH;
const pctx = panel.getContext('2d');

const PANEL_Y = 168;
const LEFT_X = 24, RIGHT_X = W - 24 - PW;

const params = new URLSearchParams(location.search);
const shot = params.get('shot');

const state = {
  screen: 'menu',           // menu | play | end
  mode: 'trail',
  difficulty: 'normal',
  sceneIdx: 0,
  flaws: [],                // active flaw slots this round
  found: new Set(),
  score: 0, streak: 0, mistakes: 0, hintsLeft: 2, hintsUsed: 0,
  timeLeft: 0, totalTime: 0, driftIn: 20,
  marks: [],                // transient click marks {x,y,panel,ok,at}
  hintAt: null,             // {flaw, until}
  driftFx: null,            // {from,to,until}
  banner: null,             // {text, until}
  trailStars: {},           // sceneId -> stars
  trialCleared: 0,
  endInfo: null,
  hover: null,
  t: 0,
};

try {
  const saved = JSON.parse(localStorage.getItem('mirrorfall-stars') || '{}');
  if (saved && typeof saved === 'object') state.trailStars = saved;
} catch { /* hosted copies may block storage; progress stays in memory */ }

function saveStars() {
  try { localStorage.setItem('mirrorfall-stars', JSON.stringify(state.trailStars)); } catch { /* ignore */ }
}

function scene() { return SCENES[state.sceneIdx]; }

function startRound(sceneIdx, keepScore = false) {
  state.sceneIdx = sceneIdx;
  const diff = DIFFICULTIES[state.difficulty];
  const rng = makeRng((Date.now() % 100000) + sceneIdx * 7919);
  state.flaws = pickFlaws(rng, scene().slots, diff.flaws);
  state.found = new Set();
  state.streak = 0; state.mistakes = 0;
  state.hintsLeft = diff.hints; state.hintsUsed = 0;
  state.totalTime = state.mode === 'trial' ? 90 : diff.seconds;
  if (!keepScore) { state.timeLeft = state.totalTime; state.score = 0; state.trialCleared = 0; }
  state.driftIn = 20;
  state.marks = []; state.hintAt = null; state.driftFx = null;
  state.screen = 'play';
  announce(`${scene().name}. Find ${state.flaws.length} mirror flaws.`);
}

function announce(msg) { if (statusEl) statusEl.textContent = msg; }

function endRound(won) {
  const diff = DIFFICULTIES[state.difficulty];
  let stars = 0;
  if (won && state.mode === 'trail') {
    stars = starsFor(state.mistakes, state.hintsUsed, state.timeLeft, diff.seconds);
    const prev = state.trailStars[scene().id] || 0;
    if (stars > prev) { state.trailStars[scene().id] = stars; saveStars(); }
  }
  state.endInfo = {
    won, stars, score: state.score, sceneName: scene().name,
    found: state.found.size, total: state.flaws.length,
    cleared: state.trialCleared, mode: state.mode,
    lastScene: state.sceneIdx >= SCENES.length - 1,
  };
  state.screen = 'end';
  if (won) sfx.win(); else sfx.lose();
  announce(won ? `Scene clear. ${stars} stars.` : 'Time up.');
}

function onPanelClick(side, px, py) {
  if (state.screen !== 'play') return;
  // Right panel is mirrored: flip x back into scene coordinates.
  const sx = side === 'right' ? PW - px : px;
  const hit = hitFlaw(state.flaws, state.found, sx, py);
  if (hit) {
    state.found.add(hit.id);
    state.streak += 1;
    const gained = findScore(state.streak, state.timeLeft);
    state.score += gained;
    state.marks.push({ x: sx, y: py, ok: true, at: state.t, label: `+${gained}` });
    sfx.find(state.streak);
    announce(`Found: ${hit.label}. ${state.found.size} of ${state.flaws.length}.`);
    if (state.found.size >= state.flaws.length) {
      if (state.mode === 'trial') {
        state.trialCleared += 1;
        state.score += 250;
        banner(`Scene clear! +250 — next mirror…`);
        const next = (state.sceneIdx + 1 + Math.floor(Math.random() * 5)) % SCENES.length;
        startRound(next, true);
      } else {
        endRound(true);
      }
    }
  } else {
    state.streak = 0;
    state.mistakes += 1;
    state.timeLeft = Math.max(0, state.timeLeft - WRONG_PENALTY_SECONDS);
    state.marks.push({ x: sx, y: py, ok: false, at: state.t, label: `-${WRONG_PENALTY_SECONDS}s` });
    sfx.wrong();
    announce(`Not a flaw. Minus ${WRONG_PENALTY_SECONDS} seconds.`);
  }
}

function useHint() {
  if (state.screen !== 'play' || state.hintsLeft <= 0) return;
  const unfound = state.flaws.filter((f) => !state.found.has(f.id));
  if (!unfound.length) return;
  const flaw = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintsLeft -= 1; state.hintsUsed += 1;
  state.hintAt = { flaw, until: state.t + 2.6 };
  sfx.hint();
}

function banner(text) { state.banner = { text, until: state.t + 2.4 }; }

function doDrift() {
  const rng = makeRng(Date.now() % 100000);
  const move = driftFlaw(rng, scene().slots, state.flaws, state.found);
  if (!move) return;
  state.flaws = state.flaws.map((f) => (f.id === move.from.id ? move.to : f));
  state.driftFx = { from: move.from, to: move.to, until: state.t + 1.6 };
  banner('A flaw drifted to a new hiding place!');
  sfx.drift();
  announce('A flaw drifted.');
}

// ---------- rendering ----------
function roundRect(c, x, y, w, h, r) {
  c.beginPath(); c.roundRect(x, y, w, h, r);
}

function drawPanel(side) {
  const sc = scene();
  pctx.clearRect(0, 0, PW, PH);
  const variant = side === 'right' ? new Set(state.flaws.map((f) => f.id)) : new Set();
  sc.paint(pctx, state.t, variant);
  const x = side === 'left' ? LEFT_X : RIGHT_X;
  ctx.save();
  roundRect(ctx, x, PANEL_Y, PW, PH, 14);
  ctx.clip();
  if (side === 'right') {
    ctx.translate(x + PW, PANEL_Y);
    ctx.scale(-1, 1);
    ctx.drawImage(panel, 0, 0);
  } else {
    ctx.drawImage(panel, x, PANEL_Y);
  }
  ctx.restore();
  // frame
  ctx.strokeStyle = side === 'right' ? '#e8b4d8' : '#9fd8e8';
  ctx.lineWidth = 3;
  roundRect(ctx, x, PANEL_Y, PW, PH, 14); ctx.stroke();
  // label chip
  ctx.fillStyle = side === 'right' ? 'rgba(122,58,110,0.92)' : 'rgba(38,84,110,0.92)';
  roundRect(ctx, x + 12, PANEL_Y + 12, side === 'right' ? 168 : 118, 30, 15); ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(side === 'right' ? '⟲ THE MIRROR' : 'THE WORLD', x + 26, PANEL_Y + 28);
  drawMarkers(side, x);
}

function markerAt(x, y, r, color, pulse = 0) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.arc(x, y, r + pulse, 0, 7); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.85)';
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(x, y, r + pulse + 3.5, 0, 7); ctx.stroke();
}

function drawMarkers(side, panelX) {
  const toScreen = (fx, fy) => side === 'right'
    ? [panelX + (PW - fx), PANEL_Y + fy]
    : [panelX + fx, PANEL_Y + fy];
  for (const f of state.flaws) {
    if (!state.found.has(f.id)) continue;
    const [mx, my] = toScreen(f.x, f.y);
    markerAt(mx, my, Math.min(f.r, 30), '#57e6a3');
    ctx.fillStyle = '#57e6a3';
    ctx.font = 'bold 17px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('✓', mx, my - Math.min(f.r, 30) - 8);
  }
  if (state.hintAt && state.t < state.hintAt.until) {
    const f = state.hintAt.flaw;
    const [mx, my] = toScreen(f.x, f.y);
    markerAt(mx, my, 34, '#ffd94e', Math.sin(state.t * 7) * 6);
  }
  if (state.driftFx && state.t < state.driftFx.until) {
    const fade = Math.max(0, Math.min(1, (state.driftFx.until - state.t) / 1.6));
    for (const f of [state.driftFx.from, state.driftFx.to]) {
      const [mx, my] = toScreen(f.x, f.y);
      ctx.globalAlpha = fade;
      markerAt(mx, my, 26 + (1 - fade) * 26, '#e8b4d8');
      ctx.globalAlpha = 1;
    }
  }
  for (const m of state.marks) {
    const age = state.t - m.at;
    if (age > 1.1) continue;
    const [mx, my] = toScreen(m.x, m.y);
    ctx.globalAlpha = 1 - age / 1.1;
    ctx.fillStyle = m.ok ? '#57e6a3' : '#ff7a6e';
    ctx.font = 'bold 21px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(m.ok ? m.label : '✕ ' + m.label, mx, my - 16 - age * 30);
    ctx.globalAlpha = 1;
  }
}

const buttons = [];
function button(id, x, y, w, h, label, opts = {}) {
  buttons.push({ id, x, y, w, h });
  const hover = state.hover && state.hover.x >= x && state.hover.x <= x + w && state.hover.y >= y && state.hover.y <= y + h;
  ctx.fillStyle = opts.active ? '#e4572e' : hover ? '#3d4a75' : '#2c3757';
  roundRect(ctx, x, y, w, h, 12); ctx.fill();
  ctx.strokeStyle = opts.active ? '#ffb37a' : 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#fff';
  ctx.font = `bold ${opts.font || 19}px system-ui, sans-serif`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(label, x + w / 2, y + h / 2 + 1);
  if (opts.sub) {
    ctx.font = '14px system-ui, sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.fillText(opts.sub, x + w / 2, y + h / 2 + 24);
  }
}

function drawBackground() {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1b2340'); g.addColorStop(0.6, '#232c52'); g.addColorStop(1, '#31264e');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // faint mirror shards
  ctx.fillStyle = 'rgba(160,200,255,0.05)';
  for (let i = 0; i < 14; i++) {
    const x = (i * 197) % W, y = (i * 131) % H;
    ctx.save(); ctx.translate(x, y); ctx.rotate(i * 0.7);
    ctx.beginPath(); ctx.moveTo(0, -26); ctx.lineTo(14, 18); ctx.lineTo(-16, 12); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
}

function drawHUD() {
  ctx.fillStyle = 'rgba(16,20,38,0.88)';
  roundRect(ctx, 24, 20, W - 48, 76, 16); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 27px system-ui, sans-serif';
  ctx.fillText(scene().name, 48, 48);
  ctx.font = '16px system-ui, sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  ctx.fillText(`${MODES[state.mode].label} · ${DIFFICULTIES[state.difficulty].label} · Scene ${state.sceneIdx + 1}/14`, 48, 76);
  // found counter — the number the whole game turns on
  const remaining = state.flaws.length - state.found.size;
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd94e';
  ctx.font = 'bold 40px system-ui, sans-serif';
  ctx.fillText(`${state.found.size} / ${state.flaws.length}`, W / 2, 46);
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.fillText(remaining === 1 ? '1 flaw remains' : `${remaining} flaws remain`, W / 2, 78);
  // flaw pips
  for (let i = 0; i < state.flaws.length; i++) {
    ctx.fillStyle = i < state.found.size ? '#57e6a3' : 'rgba(255,255,255,0.28)';
    ctx.beginPath();
    ctx.arc(W / 2 + (i - (state.flaws.length - 1) / 2) * 22, 108, 6.5, 0, 7);
    ctx.fill();
  }
  // timer + score right
  const secs = Math.max(0, Math.ceil(state.timeLeft));
  ctx.textAlign = 'right';
  ctx.fillStyle = state.timeLeft < 20 ? '#ff7a6e' : '#fff';
  ctx.font = 'bold 34px system-ui, sans-serif';
  ctx.fillText(`${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`, W - 48, 46);
  ctx.font = '16px system-ui, sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  ctx.fillText(`Score ${state.score}${state.streak > 1 ? ` · streak ×${state.streak}` : ''}`, W - 48, 78);
  // timer bar
  const frac = state.totalTime ? Math.max(0, state.timeLeft / state.totalTime) : 0;
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  roundRect(ctx, 24, 130, W - 48, 12, 6); ctx.fill();
  ctx.fillStyle = state.timeLeft < 20 ? '#ff7a6e' : '#57c7e6';
  if (frac > 0) { roundRect(ctx, 24, 130, (W - 48) * frac, 12, 6); ctx.fill(); }
  if (state.mode === 'drift') {
    ctx.textAlign = 'center';
    ctx.fillStyle = '#e8b4d8';
    ctx.font = 'bold 16px system-ui, sans-serif';
    ctx.fillText(`⟲ next drift in ${Math.ceil(state.driftIn)}s`, W / 2, 158);
  }
}

function drawPlay() {
  drawPanel('left');
  drawPanel('right');
  drawHUD();
  button('hint', 24, H - 92, 210, 56, `💡 Hint (${state.hintsLeft})`, { font: 19 });
  button('menu', W - 234, H - 92, 210, 56, '☰ Menu', { font: 19 });
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(255,255,255,0.72)';
  ctx.font = '17px system-ui, sans-serif';
  ctx.fillText('The right picture is a mirror reflection. Click a flaw on either side — wrong clicks cost 5 seconds.', W / 2, H - 62);
  if (state.banner && state.t < state.banner.until) {
    const a = Math.min(1, (state.banner.until - state.t) / 0.5);
    ctx.globalAlpha = a;
    ctx.fillStyle = 'rgba(90,40,90,0.92)';
    roundRect(ctx, W / 2 - 300, 196, 600, 52, 26); ctx.fill();
    ctx.fillStyle = '#ffe9f8';
    ctx.font = 'bold 23px system-ui, sans-serif';
    ctx.fillText(state.banner.text, W / 2, 223);
    ctx.globalAlpha = 1;
  }
}

function drawMenu() {
  ctx.textAlign = 'center';
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 74px system-ui, sans-serif';
  ctx.fillText('MIRRORFALL', W / 2, 86);
  ctx.font = '21px system-ui, sans-serif';
  ctx.fillStyle = '#cfe0ff';
  ctx.fillText('The right world is a reflection. Spot what the mirror got wrong.', W / 2, 124);
  ctx.font = 'bold 17px system-ui, sans-serif';
  ctx.fillStyle = '#ffd94e';
  ctx.fillText('14 living scenes · 112 mirror flaws · 3 modes', W / 2, 152);
  // mode cards
  const modes = Object.keys(MODES);
  modes.forEach((m, i) => {
    button(`mode:${m}`, 190 + i * 310, 178, 280, 74, MODES[m].label, {
      active: state.mode === m, font: 23, sub: MODES[m].blurb,
    });
  });
  // difficulty
  Object.keys(DIFFICULTIES).forEach((d, i) => {
    const diff = DIFFICULTIES[d];
    button(`diff:${d}`, 390 + i * 176, 268, 160, 48, `${diff.label} · ${diff.flaws}`, {
      active: state.difficulty === d, font: 18,
    });
  });
  // scene grid with live thumbnails
  const cols = 7, tw = 158, th = 96, gap = 12;
  const gx = (W - (cols * tw + (cols - 1) * gap)) / 2, gy = 336;
  SCENES.forEach((sc, i) => {
    const x = gx + (i % cols) * (tw + gap);
    const y = gy + Math.floor(i / cols) * (th + gap + 22);
    pctx.clearRect(0, 0, PW, PH);
    sc.paint(pctx, state.t, new Set());
    ctx.save();
    roundRect(ctx, x, y, tw, th, 10); ctx.clip();
    ctx.drawImage(panel, x, y, tw, th);
    ctx.restore();
    ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.lineWidth = 2;
    roundRect(ctx, x, y, tw, th, 10); ctx.stroke();
    buttons.push({ id: `scene:${i}`, x, y, w: tw, h: th });
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 15px system-ui, sans-serif';
    ctx.fillText(sc.name, x + tw / 2, y + th + 14);
    const stars = state.trailStars[sc.id] || 0;
    if (stars) {
      ctx.fillStyle = '#ffd94e';
      ctx.font = '15px system-ui, sans-serif';
      ctx.fillText('★'.repeat(stars) + '☆'.repeat(3 - stars), x + tw - 34, y + 16);
    }
  });
  ctx.fillStyle = 'rgba(255,255,255,0.72)';
  ctx.font = '16px system-ui, sans-serif';
  ctx.fillText('Pick a scene to start · H = hint · M = mute · Esc = menu', W / 2, H - 22);
}

function drawEnd() {
  drawPanel('left');
  drawPanel('right');
  drawHUD();
  ctx.fillStyle = 'rgba(12,14,30,0.72)';
  ctx.fillRect(0, 0, W, H);
  const e = state.endInfo;
  ctx.fillStyle = 'rgba(28,34,64,0.97)';
  roundRect(ctx, W / 2 - 320, 150, 640, 420, 22); ctx.fill();
  ctx.strokeStyle = e.won ? '#57e6a3' : '#ff7a6e'; ctx.lineWidth = 3; ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 52px system-ui, sans-serif';
  ctx.fillText(e.won ? 'Mirror mended!' : 'The mirror wins…', W / 2, 232);
  ctx.font = '21px system-ui, sans-serif';
  ctx.fillStyle = '#cfe0ff';
  ctx.fillText(`${e.sceneName} — found ${e.found} of ${e.total} flaws`, W / 2, 272);
  if (e.won && e.mode === 'trail') {
    ctx.font = '54px system-ui, sans-serif';
    ctx.fillStyle = '#ffd94e';
    ctx.fillText('★'.repeat(e.stars) + '☆'.repeat(3 - e.stars), W / 2, 336);
  }
  if (e.mode === 'trial') {
    ctx.font = 'bold 30px system-ui, sans-serif';
    ctx.fillStyle = '#ffd94e';
    ctx.fillText(`${e.cleared} scene${e.cleared === 1 ? '' : 's'} cleared`, W / 2, 336);
  }
  ctx.font = 'bold 30px system-ui, sans-serif';
  ctx.fillStyle = '#fff';
  ctx.fillText(`Score ${e.score}`, W / 2, 392);
  if (e.won && e.mode !== 'trial' && !e.lastScene) {
    button('next', W / 2 - 260, 448, 240, 60, 'Next scene ▶', { font: 21 });
    button('menu', W / 2 + 20, 448, 240, 60, '☰ Menu', { font: 21 });
  } else {
    button('retry', W / 2 - 260, 448, 240, 60, '↻ Play again', { font: 21 });
    button('menu', W / 2 + 20, 448, 240, 60, '☰ Menu', { font: 21 });
  }
}

// ---------- input ----------
function toLogical(ev) {
  const r = canvas.getBoundingClientRect();
  const scale = Math.min(r.width / W, r.height / H);
  const ox = (r.width - W * scale) / 2, oy = (r.height - H * scale) / 2;
  return { x: (ev.clientX - r.left - ox) / scale, y: (ev.clientY - r.top - oy) / scale };
}

canvas.addEventListener('pointermove', (ev) => { state.hover = toLogical(ev); });
canvas.addEventListener('pointerdown', (ev) => {
  const p = toLogical(ev);
  for (const b of buttons) {
    if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) {
      handleButton(b.id);
      return;
    }
  }
  if (state.screen === 'play') {
    if (p.x >= LEFT_X && p.x <= LEFT_X + PW && p.y >= PANEL_Y && p.y <= PANEL_Y + PH) {
      onPanelClick('left', p.x - LEFT_X, p.y - PANEL_Y);
    } else if (p.x >= RIGHT_X && p.x <= RIGHT_X + PW && p.y >= PANEL_Y && p.y <= PANEL_Y + PH) {
      onPanelClick('right', p.x - RIGHT_X, p.y - PANEL_Y);
    }
  }
});

function handleButton(id) {
  sfx.click();
  if (id.startsWith('mode:')) state.mode = id.slice(5);
  else if (id.startsWith('diff:')) state.difficulty = id.slice(5);
  else if (id.startsWith('scene:')) startRound(Number(id.slice(6)));
  else if (id === 'hint') useHint();
  else if (id === 'menu') state.screen = 'menu';
  else if (id === 'next') startRound(Math.min(SCENES.length - 1, state.sceneIdx + 1));
  else if (id === 'retry') startRound(state.sceneIdx);
}

window.addEventListener('keydown', (ev) => {
  if (ev.key === 'h' || ev.key === 'H') useHint();
  else if (ev.key === 'm' || ev.key === 'M') setMuted(!isMuted());
  else if (ev.key === 'Escape') state.screen = 'menu';
  else if (ev.key === ' ' && state.screen === 'end') {
    ev.preventDefault();
    if (state.endInfo.won && state.endInfo.mode !== 'trial' && !state.endInfo.lastScene) {
      startRound(state.sceneIdx + 1);
    } else startRound(state.sceneIdx);
  }
});

function resize() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.floor(innerWidth * dpr);
  canvas.height = Math.floor(innerHeight * dpr);
}
window.addEventListener('resize', resize);
resize();

// Screenshot staging: ?shot=menu|play|drift|win picks a composed state so
// screenshots/ are real renders of the game itself.
if (shot) {
  const idx = Math.max(0, SCENES.findIndex((s) => s.id === (params.get('scene') || 'harbor')));
  if (shot === 'play' || shot === 'drift' || shot === 'win') {
    if (shot === 'drift') state.mode = 'drift';
    startRound(idx);
    state.score = 740; state.streak = 3;
    state.timeLeft = state.totalTime * 0.62;
    // pre-find three flaws so markers + counter tell the story
    for (const f of state.flaws.slice(0, 3)) state.found.add(f.id);
    if (shot === 'drift') {
      const unfound = state.flaws.find((f) => !state.found.has(f.id));
      state.driftFx = { from: unfound, to: unfound, until: 1e9 };
      state.banner = { text: '⟲ A flaw drifted to a new hiding place!', until: 1e9 };
      state.driftIn = 7;
    }
    if (shot === 'win') {
      for (const f of state.flaws) state.found.add(f.id);
      endRound(true);
    }
  }
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  state.t += dt;
  if (state.screen === 'play' && !shot) {
    state.timeLeft -= dt;
    if (state.mode === 'drift') {
      state.driftIn -= dt;
      if (state.driftIn <= 0) { doDrift(); state.driftIn = 20; }
    }
    if (state.timeLeft <= 0) { state.timeLeft = 0; endRound(false); }
  }
  const r = canvas.getBoundingClientRect();
  const scale = Math.min(r.width / W, r.height / H) * (canvas.width / r.width);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#141a2e';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(scale, 0, 0, scale, (canvas.width - W * scale) / 2, (canvas.height - H * scale) / 2);
  buttons.length = 0;
  drawBackground();
  if (state.screen === 'menu') drawMenu();
  else if (state.screen === 'play') drawPlay();
  else drawEnd();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
