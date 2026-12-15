// Drawing primitives for MIRRORFALL scenes. Every scene is painted into a
// 600x360 panel with flat shapes, soft gradients and small animations driven
// by `t` (seconds). The same painter draws both panels; the right panel is
// flipped by the caller and painted with a set of active "flaw" ids, so a
// flaw is just a variant flag a scene checks while painting.

export const PW = 600;
export const PH = 360;

export function sky(c, top, mid, bottom) {
  const g = c.createLinearGradient(0, 0, 0, PH);
  g.addColorStop(0, top); g.addColorStop(0.55, mid); g.addColorStop(1, bottom);
  c.fillStyle = g; c.fillRect(0, 0, PW, PH);
}

export function sun(c, x, y, r, color = '#ffd97a', glow = 'rgba(255,205,110,0.35)') {
  const g = c.createRadialGradient(x, y, r * 0.4, x, y, r * 3.2);
  g.addColorStop(0, glow); g.addColorStop(1, 'rgba(255,205,110,0)');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 3.2, 0, 7); c.fill();
  c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
}

export function moon(c, x, y, r) {
  c.fillStyle = '#f4ecd8'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
  c.fillStyle = 'rgba(190,180,150,0.5)';
  for (const [dx, dy, dr] of [[-0.3, -0.2, 0.22], [0.25, 0.3, 0.16], [0.1, -0.45, 0.12]]) {
    c.beginPath(); c.arc(x + dx * r, y + dy * r, dr * r, 0, 7); c.fill();
  }
}

export function stars(c, rng, n, maxY = 190) {
  c.fillStyle = 'rgba(255,255,240,0.85)';
  for (let i = 0; i < n; i++) {
    const x = rng() * PW, y = rng() * maxY, r = 0.8 + rng() * 1.6;
    c.globalAlpha = 0.35 + rng() * 0.65;
    c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
  }
  c.globalAlpha = 1;
}

export function cloud(c, x, y, s, color = 'rgba(255,255,255,0.92)') {
  c.fillStyle = color;
  for (const [dx, dy, r] of [[0, 0, 22], [24, 4, 17], [-24, 5, 16], [8, -9, 15]]) {
    c.beginPath(); c.arc(x + dx * s, y + dy * s, r * s, 0, 7); c.fill();
  }
  c.fillRect(x - 38 * s, y - 2 * s, 76 * s, 14 * s);
}

export function birds(c, t, n, color = '#33415e') {
  c.strokeStyle = color; c.lineWidth = 2.2; c.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const speed = 14 + i * 4;
    const x = ((i * 173 + t * speed) % (PW + 80)) - 40;
    const y = 44 + i * 26 + Math.sin(t * 1.3 + i * 2) * 6;
    const flap = Math.sin(t * 7 + i * 1.7) * 5;
    c.beginPath();
    c.moveTo(x - 9, y + flap); c.quadraticCurveTo(x - 3, y - 4, x, y);
    c.quadraticCurveTo(x + 3, y - 4, x + 9, y + flap);
    c.stroke();
  }
}

export function hills(c, baseY, color, rng, amp = 34) {
  c.fillStyle = color;
  c.beginPath(); c.moveTo(0, PH);
  let y = baseY;
  for (let x = 0; x <= PW; x += 60) {
    y = baseY + (rng() - 0.5) * amp;
    c.quadraticCurveTo(x + 30, y - amp * 0.5, x + 60, y);
  }
  c.lineTo(PW, PH); c.closePath(); c.fill();
}

export function mountains(c, baseY, color, snow = '#eef4fb') {
  const peaks = [[-20, 150], [90, 60], [190, 130], [300, 42], [410, 120], [510, 66], [620, 140]];
  c.fillStyle = color;
  c.beginPath(); c.moveTo(0, baseY);
  for (const [x, y] of peaks) c.lineTo(x, y);
  c.lineTo(PW, baseY); c.closePath(); c.fill();
  c.fillStyle = snow;
  for (const [x, y] of peaks.slice(1, -1)) {
    if (y > 90) continue;
    c.beginPath();
    c.moveTo(x - 17, y + 26); c.lineTo(x, y); c.lineTo(x + 17, y + 26);
    c.lineTo(x + 6, y + 19); c.lineTo(x, y + 27); c.lineTo(x - 7, y + 18);
    c.closePath(); c.fill();
  }
}

export function water(c, y, top, bottom, t) {
  const g = c.createLinearGradient(0, y, 0, PH);
  g.addColorStop(0, top); g.addColorStop(1, bottom);
  c.fillStyle = g; c.fillRect(0, y, PW, PH - y);
  c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 2; c.lineCap = 'round';
  for (let i = 0; i < 26; i++) {
    const wy = y + 10 + (i * 37) % Math.max(20, PH - y - 14);
    const wx = ((i * 89 + Math.sin(t * 0.9 + i) * 14) % (PW + 60)) - 30;
    const len = 16 + (i % 4) * 9;
    c.beginPath(); c.moveTo(wx, wy); c.lineTo(wx + len, wy); c.stroke();
  }
}

export function tree(c, x, y, s, leaf = '#3e7d4e', trunk = '#6b4a2f', round = true) {
  c.fillStyle = trunk;
  c.fillRect(x - 3 * s, y - 26 * s, 6 * s, 26 * s);
  c.fillStyle = leaf;
  if (round) {
    for (const [dx, dy, r] of [[0, -44, 21], [-16, -32, 15], [16, -32, 15], [0, -28, 16]]) {
      c.beginPath(); c.arc(x + dx * s, y + dy * s, r * s, 0, 7); c.fill();
    }
  } else {
    for (let i = 0; i < 3; i++) {
      const w = (30 - i * 7) * s, top = y - (34 + i * 20) * s;
      c.beginPath();
      c.moveTo(x - w / 2, top + 26 * s); c.lineTo(x, top); c.lineTo(x + w / 2, top + 26 * s);
      c.closePath(); c.fill();
    }
  }
}

export function house(c, x, y, w, h, wall, roof, litWindows = false, doorColor = '#5d4037') {
  c.fillStyle = wall; c.fillRect(x, y - h, w, h);
  c.fillStyle = roof;
  c.beginPath();
  c.moveTo(x - 6, y - h); c.lineTo(x + w / 2, y - h - h * 0.42); c.lineTo(x + w + 6, y - h);
  c.closePath(); c.fill();
  c.fillStyle = doorColor;
  c.fillRect(x + w / 2 - 8, y - 30, 16, 30);
  c.fillStyle = '#ffd97a';
  c.beginPath(); c.arc(x + w / 2 + 4, y - 15, 2, 0, 7); c.fill();
  const win = litWindows ? '#ffca6a' : '#bcd9ea';
  c.fillStyle = win;
  c.fillRect(x + 9, y - h + 14, 15, 15);
  c.fillRect(x + w - 24, y - h + 14, 15, 15);
  c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 1.5;
  c.strokeRect(x + 9, y - h + 14, 15, 15);
  c.strokeRect(x + w - 24, y - h + 14, 15, 15);
}

export function lamp(c, x, y, lit = true, t = 0) {
  c.strokeStyle = '#3a4157'; c.lineWidth = 4; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 62); c.stroke();
  c.beginPath(); c.moveTo(x, y - 62); c.quadraticCurveTo(x + 14, y - 66, x + 16, y - 54); c.stroke();
  if (lit) {
    const flicker = 0.85 + Math.sin(t * 9 + x) * 0.08;
    const g = c.createRadialGradient(x + 16, y - 48, 2, x + 16, y - 48, 34);
    g.addColorStop(0, `rgba(255,205,110,${0.55 * flicker})`);
    g.addColorStop(1, 'rgba(255,205,110,0)');
    c.fillStyle = g; c.beginPath(); c.arc(x + 16, y - 48, 34, 0, 7); c.fill();
  }
  c.fillStyle = lit ? '#ffd97a' : '#9aa5b5';
  c.beginPath(); c.arc(x + 16, y - 48, 6.5, 0, 7); c.fill();
  c.fillStyle = '#3a4157';
  c.beginPath(); c.moveTo(x + 7, y - 55); c.lineTo(x + 16, y - 63); c.lineTo(x + 25, y - 55); c.closePath(); c.fill();
}

export function boat(c, x, y, s, hull = '#b5523c', sail = '#f6ead2', stripe = null, t = 0) {
  const bob = Math.sin(t * 1.6 + x * 0.05) * 2.4;
  c.save(); c.translate(x, y + bob); c.scale(s, s);
  c.strokeStyle = '#6b4a2f'; c.lineWidth = 3;
  c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -58); c.stroke();
  c.fillStyle = sail;
  c.beginPath(); c.moveTo(3, -56); c.lineTo(3, -8); c.lineTo(34, -8); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(-3, -50); c.lineTo(-3, -8); c.lineTo(-26, -8); c.closePath(); c.fill();
  if (stripe) {
    c.fillStyle = stripe;
    c.beginPath(); c.moveTo(3, -34); c.lineTo(3, -24); c.lineTo(19, -24); c.lineTo(13, -34); c.closePath(); c.fill();
  }
  c.fillStyle = hull;
  c.beginPath();
  c.moveTo(-38, 0); c.lineTo(42, 0); c.lineTo(30, 15); c.lineTo(-26, 15);
  c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.75)';
  c.fillRect(-38, -3, 80, 4);
  c.restore();
}

export function person(c, x, y, s, shirt, pants = '#3a4a6b', skin = '#e8b48c', hat = null, wave = 0) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.strokeStyle = pants; c.lineWidth = 5; c.lineCap = 'round';
  c.beginPath(); c.moveTo(0, -16); c.lineTo(-5, 0); c.moveTo(0, -16); c.lineTo(5, 0); c.stroke();
  c.fillStyle = shirt;
  c.beginPath(); c.roundRect(-7, -34, 14, 20, 5); c.fill();
  c.strokeStyle = shirt; c.lineWidth = 4.5;
  c.beginPath(); c.moveTo(-6, -30); c.lineTo(-12, -18); c.stroke();
  const wa = wave ? Math.sin(wave) * 0.7 : 0;
  c.beginPath(); c.moveTo(6, -30); c.lineTo(12 + wa * 6, -20 - Math.abs(wa) * 8); c.stroke();
  c.fillStyle = skin; c.beginPath(); c.arc(0, -41, 7, 0, 7); c.fill();
  if (hat) {
    c.fillStyle = hat;
    c.beginPath(); c.arc(0, -43, 7.5, Math.PI, 0); c.fill();
    c.fillRect(-10, -44, 20, 3);
  }
  c.restore();
}

export function cat(c, x, y, s, color = '#e08a3c', tailUp = true) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = color;
  c.beginPath(); c.ellipse(0, -8, 13, 8, 0, 0, 7); c.fill();
  c.beginPath(); c.arc(12, -14, 7, 0, 7); c.fill();
  for (const dx of [7, 15]) {
    c.beginPath(); c.moveTo(dx - 3, -19); c.lineTo(dx, -26); c.lineTo(dx + 3, -19); c.closePath(); c.fill();
  }
  c.strokeStyle = color; c.lineWidth = 3.5; c.lineCap = 'round';
  c.beginPath();
  c.moveTo(-12, -10);
  if (tailUp) c.quadraticCurveTo(-20, -18, -17, -28);
  else c.quadraticCurveTo(-20, -4, -24, -2);
  c.stroke();
  c.fillStyle = '#26303f';
  c.beginPath(); c.arc(14.5, -15, 1.4, 0, 7); c.fill();
  c.restore();
}

export function dog(c, x, y, s, color = '#8a6a4a', spot = true) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = color;
  c.beginPath(); c.ellipse(0, -12, 16, 9, 0, 0, 7); c.fill();
  c.beginPath(); c.arc(16, -19, 8, 0, 7); c.fill();
  c.beginPath(); c.ellipse(22, -15, 6, 4, 0.3, 0, 7); c.fill();
  c.fillStyle = '#6e5439';
  c.beginPath(); c.ellipse(12, -24, 4, 7, 0.4, 0, 7); c.fill();
  if (spot) { c.fillStyle = '#f2e8da'; c.beginPath(); c.ellipse(-4, -14, 7, 5.5, 0.2, 0, 7); c.fill(); }
  c.strokeStyle = color; c.lineWidth = 4; c.lineCap = 'round';
  for (const dx of [-11, -5, 8, 13]) { c.beginPath(); c.moveTo(dx, -6); c.lineTo(dx, 0); c.stroke(); }
  c.beginPath(); c.moveTo(-15, -16); c.quadraticCurveTo(-23, -22, -21, -29); c.stroke();
  c.fillStyle = '#26303f'; c.beginPath(); c.arc(18, -20, 1.5, 0, 7); c.fill();
  c.restore();
}

export function sign(c, x, y, text, board = '#7a5230', fg = '#fdf6e3') {
  c.fillStyle = '#5d4037'; c.fillRect(x - 2.5, y - 34, 5, 34);
  c.font = 'bold 15px system-ui, sans-serif';
  const w = Math.max(44, c.measureText(text).width + 18);
  c.fillStyle = board;
  c.beginPath(); c.roundRect(x - w / 2, y - 58, w, 26, 5); c.fill();
  c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText(text, x, y - 44);
}

export function flag(c, x, y, h, color, t = 0, stripes = false) {
  c.strokeStyle = '#e8e2d4'; c.lineWidth = 3;
  c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - h); c.stroke();
  const wave = Math.sin(t * 5 + x * 0.1) * 3;
  c.fillStyle = color;
  c.beginPath();
  c.moveTo(x, y - h);
  c.quadraticCurveTo(x + 16, y - h + 3 + wave, x + 32, y - h + 7 + wave);
  c.quadraticCurveTo(x + 16, y - h + 13 + wave, x, y - h + 17);
  c.closePath(); c.fill();
  if (stripes) {
    c.fillStyle = 'rgba(255,255,255,0.85)';
    c.beginPath();
    c.moveTo(x, y - h + 6);
    c.quadraticCurveTo(x + 16, y - h + 9 + wave, x + 30, y - h + 12 + wave);
    c.quadraticCurveTo(x + 16, y - h + 14 + wave, x, y - h + 11);
    c.closePath(); c.fill();
  }
}

export function flowers(c, rng, y, n, colors = ['#e86a92', '#f2c14e', '#ffffff', '#b388eb']) {
  for (let i = 0; i < n; i++) {
    const x = rng() * PW, fy = y + rng() * (PH - y - 8);
    c.strokeStyle = '#3e7d4e'; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(x, fy); c.lineTo(x, fy - 7); c.stroke();
    c.fillStyle = colors[i % colors.length];
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      c.beginPath(); c.arc(x + Math.cos(a) * 3, fy - 9 + Math.sin(a) * 3, 2.6, 0, 7); c.fill();
    }
    c.fillStyle = '#f2c14e';
    c.beginPath(); c.arc(x, fy - 9, 2, 0, 7); c.fill();
  }
}

export function fence(c, x, y, len, color = '#8a6a4a') {
  c.fillStyle = color;
  c.fillRect(x, y - 16, len, 4);
  c.fillRect(x, y - 7, len, 4);
  for (let px = x; px <= x + len; px += 22) {
    c.beginPath();
    c.moveTo(px, y); c.lineTo(px, y - 24); c.lineTo(px + 5, y - 29); c.lineTo(px + 10, y - 24); c.lineTo(px + 10, y);
    c.closePath(); c.fill();
  }
}

export function balloons(c, x, y, t, colors = ['#e86a92', '#f2c14e', '#4ea8de']) {
  colors.forEach((col, i) => {
    const bx = x + (i - 1) * 17 + Math.sin(t * 1.8 + i * 2) * 3;
    const by = y - i * 9 + Math.cos(t * 2.2 + i) * 3;
    c.strokeStyle = 'rgba(60,60,80,0.6)'; c.lineWidth = 1.2;
    c.beginPath(); c.moveTo(x, y + 44); c.quadraticCurveTo(bx, by + 26, bx, by + 15); c.stroke();
    c.fillStyle = col;
    c.beginPath(); c.ellipse(bx, by, 12, 15, 0, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.5)';
    c.beginPath(); c.ellipse(bx - 4, by - 5, 3.5, 5.5, -0.4, 0, 7); c.fill();
  });
}

export function clockTower(c, x, y, w, h, wall, roof, hour, minute) {
  c.fillStyle = wall; c.fillRect(x, y - h, w, h);
  c.fillStyle = roof;
  c.beginPath();
  c.moveTo(x - 5, y - h); c.lineTo(x + w / 2, y - h - 34); c.lineTo(x + w + 5, y - h);
  c.closePath(); c.fill();
  const cx = x + w / 2, cy = y - h + 34;
  c.fillStyle = '#fdf6e3'; c.beginPath(); c.arc(cx, cy, 19, 0, 7); c.fill();
  c.strokeStyle = '#3a4157'; c.lineWidth = 3; c.stroke();
  const ha = ((hour % 12) + minute / 60) / 12 * Math.PI * 2 - Math.PI / 2;
  const ma = minute / 60 * Math.PI * 2 - Math.PI / 2;
  c.lineWidth = 3.5; c.lineCap = 'round';
  c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(ha) * 10, cy + Math.sin(ha) * 10); c.stroke();
  c.lineWidth = 2.5;
  c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(ma) * 15, cy + Math.sin(ma) * 15); c.stroke();
  c.fillStyle = '#5d4037';
  c.beginPath(); c.roundRect(cx - 9, y - 34, 18, 34, [9, 9, 0, 0]); c.fill();
}
