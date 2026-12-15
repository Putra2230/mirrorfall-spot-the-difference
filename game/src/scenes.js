// The 14 MIRRORFALL scenes. Each paint() draws one 600x360 panel; `v` is the
// set of active flaw ids (empty for the left panel). A flaw is a small,
// fair, authored change: a missing cat, a swapped sign number, a recolored
// sail. The right panel is painted with the round's flaws and then flipped,
// so the player hunts a mirror image whose reflection got a few things wrong.
import {
  PW, PH, sky, sun, moon, stars, cloud, birds, hills, mountains, water,
  tree, house, lamp, boat, person, cat, dog, sign, flag, flowers, fence,
  balloons, clockTower,
} from './art.js';
import { makeRng } from './rng.js';

const S = (id, x, y, r, label) => ({ id, x, y, r, label });

function ground(c, y, color) { c.fillStyle = color; c.fillRect(0, y, PW, PH - y); }

export const SCENES = [
  {
    id: 'harbor', name: 'Harbor Dawn', seed: 1101,
    slots: [
      S('sail-stripe', 150, 238, 34, 'sail stripe'), S('sign-num', 512, 252, 30, 'pier sign'),
      S('cat', 452, 322, 26, 'harbor cat'), S('flag-stripes', 84, 150, 30, 'flag'),
      S('buoy', 330, 316, 24, 'buoy color'), S('window', 96, 232, 24, 'lit window'),
      S('crate', 392, 318, 26, 'extra crate'), S('gull', 252, 282, 24, 'gull on post'),
    ],
    paint(c, t, v) {
      const rng = makeRng(this.seed);
      sky(c, '#7fb2dd', '#cfe3f2', '#f6d9a8');
      sun(c, 486, 66, 26);
      cloud(c, 120 + Math.sin(t * 0.14) * 10, 52, 1);
      cloud(c, 330, 38, 0.75);
      birds(c, t, 3);
      hills(c, 196, '#7d9b76', rng, 22);
      water(c, 252, '#4e8fb8', '#2e6390', t);
      // lighthouse on the left point
      c.fillStyle = '#8a7a63'; c.beginPath();
      c.moveTo(0, 262); c.lineTo(150, 262); c.lineTo(120, 232); c.lineTo(30, 232); c.closePath(); c.fill();
      for (let i = 0; i < 4; i++) {
        c.fillStyle = i % 2 ? '#f2ede0' : '#c94f42';
        c.fillRect(66 - i * 1.5, 232 - (i + 1) * 26, 34 + i * 3, 26);
      }
      c.fillStyle = '#3a4157'; c.fillRect(64, 112, 38, 16);
      c.fillStyle = '#ffd97a'; c.fillRect(74, 115, 18, 10);
      c.beginPath(); c.moveTo(60, 112); c.lineTo(83, 92); c.lineTo(106, 112); c.closePath(); c.fill();
      flag(c, 83, 128, 0, '#000', t); // pole base marker (flag drawn below at full height)
      flag(c, 84, 196, 52, '#2e7d9b', t, v.has('flag-stripes'));
      house(c, 96, 262, 62, 52, '#f0e2c8', '#a85b3f', v.has('window'));
      boat(c, 150, 292, 1.05, '#b5523c', '#f6ead2', v.has('sail-stripe') ? '#c94f42' : null, t);
      boat(c, 430, 276, 0.62, '#3f6d8e', '#fdf6e3', null, t + 2);
      // pier
      c.fillStyle = '#7a5c3e'; c.fillRect(330, 300, 270, 10);
      for (let x = 344; x < 600; x += 42) c.fillRect(x, 300, 8, 44);
      if (!v.has('gull')) {
        c.fillStyle = '#5d4a33'; c.fillRect(248, 282, 7, 40);
        c.fillStyle = '#f4f6f8';
        c.beginPath(); c.ellipse(252, 274, 13, 8, -0.2, 0, 7); c.fill();
        c.beginPath(); c.arc(263, 268, 5.5, 0, 7); c.fill();
        c.fillStyle = '#f2a33c';
        c.beginPath(); c.moveTo(268, 268); c.lineTo(276, 270); c.lineTo(268, 272); c.closePath(); c.fill();
      }
      // buoy
      c.fillStyle = v.has('buoy') ? '#f2c14e' : '#d94f3d';
      c.beginPath(); c.moveTo(318, 322); c.lineTo(330, 300); c.lineTo(342, 322); c.closePath(); c.fill();
      c.fillStyle = '#fdf6e3'; c.fillRect(323, 310, 14, 5);
      // crates on pier
      c.fillStyle = '#a87c4f'; c.fillRect(356, 274, 30, 26);
      c.strokeStyle = '#7a5c3e'; c.lineWidth = 2; c.strokeRect(356, 274, 30, 26);
      if (v.has('crate')) { c.fillStyle = '#96703f'; c.fillRect(380, 282, 26, 18); c.strokeRect(380, 282, 26, 18); }
      if (!v.has('cat')) cat(c, 452, 326, 1.05);
      person(c, 540, 302, 1, '#2e7d9b', '#3a4a6b', '#e8b48c', '#f2c14e', t * 3);
      sign(c, 512, 302, v.has('sign-num') ? 'PIER 9' : 'PIER 7');
    },
  },
  {
    id: 'market', name: 'Market Street', seed: 2202,
    slots: [
      S('awning', 128, 168, 36, 'awning color'), S('sign-word', 300, 120, 34, 'shop sign'),
      S('balloon', 486, 150, 32, 'balloon color'), S('cat', 210, 322, 26, 'market cat'),
      S('clock', 300, 66, 30, 'clock time'), S('lamp', 556, 236, 30, 'street lamp'),
      S('fruit', 128, 252, 30, 'fruit pile'), S('banner', 420, 96, 34, 'banner stripes'),
    ],
    paint(c, t, v) {
      const rng = makeRng(this.seed);
      sky(c, '#8ec3e8', '#d8ecf7', '#fbeed3');
      sun(c, 70, 54, 23);
      cloud(c, 470, 44, 0.9); cloud(c, 210, 30, 0.65);
      birds(c, t, 2);
      // back buildings
      house(c, 18, 268, 86, 118, '#e8c9a8', '#9c5a44');
      house(c, 470, 268, 92, 128, '#d9e2ec', '#5b7a99');
      clockTower(c, 272, 268, 56, 196, '#e5d3ae', '#7a4a5e', v.has('clock') ? 4 : 10, v.has('clock') ? 40 : 10);
      ground(c, 268, '#c9b18c');
      c.fillStyle = '#b39a72';
      for (let x = 0; x < PW; x += 46) c.fillRect(x, 268 + ((x / 46) % 3) * 26, 40, 5);
      // market stall left
      c.fillStyle = '#8a6a4a'; c.fillRect(58, 232, 140, 12);
      c.fillRect(64, 244, 8, 52); c.fillRect(184, 244, 8, 52);
      const awn = v.has('awning') ? '#2e7d9b' : '#c94f42';
      for (let i = 0; i < 7; i++) {
        c.fillStyle = i % 2 ? '#fdf6e3' : awn;
        c.beginPath();
        c.moveTo(50 + i * 22, 196); c.lineTo(72 + i * 22, 196); c.lineTo(78 + i * 22, 168); c.lineTo(64 + i * 22, 168);
        c.closePath(); c.fill();
      }
      // fruit crates
      const fruitCols = v.has('fruit') ? ['#7fb069', '#a7c957', '#dde5b6'] : ['#e4572e', '#f2a33c', '#d94f3d'];
      for (let row = 0; row < 2; row++) for (let i = 0; i < 6; i++) {
        c.fillStyle = fruitCols[(i + row) % 3];
        c.beginPath(); c.arc(82 + i * 19, 226 - row * 13, 8.5, 0, 7); c.fill();
      }
      c.fillStyle = '#a87c4f'; c.fillRect(66, 232, 124, 8);
      // stall right with banner
      c.fillStyle = '#8a6a4a'; c.fillRect(372, 238, 128, 12);
      c.fillRect(378, 250, 8, 46); c.fillRect(486, 250, 8, 46);
      for (let i = 0; i < 6; i++) {
        c.fillStyle = i % 2 ? '#fdf6e3' : '#3e7d4e';
        c.beginPath();
        c.moveTo(366 + i * 23, 202); c.lineTo(389 + i * 23, 202); c.lineTo(395 + i * 23, 176); c.lineTo(380 + i * 23, 176);
        c.closePath(); c.fill();
      }
      // bunting banner across the street
      c.strokeStyle = 'rgba(58,65,87,0.7)'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(120, 84); c.quadraticCurveTo(300, 116, 480, 84); c.stroke();
      const bunt = ['#e86a92', '#f2c14e', '#4ea8de', '#7fb069'];
      for (let i = 0; i < 12; i++) {
        const bx = 132 + i * 30, by = 90 + Math.sin(i / 11 * Math.PI) * 16;
        c.fillStyle = v.has('banner') && i % 2 ? '#fdf6e3' : bunt[i % 4];
        c.beginPath(); c.moveTo(bx, by); c.lineTo(bx + 16, by + 2); c.lineTo(bx + 8, by + 18); c.closePath(); c.fill();
      }
      sign(c, 300, 150, v.has('sign-word') ? 'SALE' : 'OPEN');
      balloons(c, 486, 150, t, v.has('balloon') ? ['#7b5ea7', '#f2c14e', '#4ea8de'] : ['#e86a92', '#f2c14e', '#4ea8de']);
      person(c, 486, 300, 1.05, '#e86a92');
      person(c, 128, 302, 1.05, '#f2a33c', '#3a4a6b', '#c98a5e', '#2e7d9b');
      person(c, 300, 308, 0.95, '#3e7d4e', '#5d4037', '#e8b48c', null, t * 2.4);
      if (!v.has('cat')) cat(c, 210, 326, 1, '#5b5b6e', false);
      lamp(c, 540, 300, v.has('lamp'), t);
      flowers(c, rng, 322, 10);
    },
  },
  {
    id: 'camp', name: 'Forest Camp', seed: 3303,
    slots: [
      S('tent', 150, 268, 40, 'tent color'), S('fire', 316, 300, 30, 'campfire'),
      S('owl', 470, 150, 26, 'owl'), S('sign', 540, 286, 30, 'trail sign'),
      S('pack', 238, 316, 26, 'backpack'), S('lantern', 392, 252, 26, 'lantern'),
      S('shroom', 84, 326, 24, 'mushrooms'), S('moon', 520, 62, 30, 'moon phase'),
    ],
    paint(c, t, v) {
      const rng = makeRng(this.seed);
      sky(c, '#1d2a4a', '#33507a', '#5e7fa6');
      stars(c, rng, 70);
      if (v.has('moon')) { c.fillStyle = '#f4ecd8'; c.beginPath(); c.arc(520, 62, 24, 0, 7); c.fill(); }
      else moon(c, 520, 62, 24);
      hills(c, 210, '#2c4a3e', rng, 26);
      for (const [x, s] of [[36, 1.5], [86, 1.15], [540, 1.45], [492, 1.1], [430, 0.95], [196, 0.9]]) {
        tree(c, x, 268, s, '#2f5d43', '#4a3626', false);
      }
      ground(c, 268, '#35543f');
      // owl on branch
      if (!v.has('owl')) {
        c.strokeStyle = '#4a3626'; c.lineWidth = 5;
        c.beginPath(); c.moveTo(430, 168); c.quadraticCurveTo(470, 158, 506, 166); c.stroke();
        c.fillStyle = '#8a6a4a';
        c.beginPath(); c.ellipse(470, 146, 13, 16, 0, 0, 7); c.fill();
        c.fillStyle = '#e8dcc4';
        c.beginPath(); c.arc(464, 140, 5.5, 0, 7); c.arc(476, 140, 5.5, 0, 7); c.fill();
        c.fillStyle = '#26303f';
        const blink = (t % 3.4) < 0.12 ? 0.4 : 2.2;
        c.beginPath(); c.ellipse(464, 140, 2.2, blink, 0, 0, 7); c.ellipse(476, 140, 2.2, blink, 0, 0, 7); c.fill();
        c.fillStyle = '#f2a33c';
        c.beginPath(); c.moveTo(467, 146); c.lineTo(473, 146); c.lineTo(470, 151); c.closePath(); c.fill();
      }
      // tent
      const tentCol = v.has('tent') ? '#2e7d9b' : '#e07a3f';
      c.fillStyle = tentCol;
      c.beginPath(); c.moveTo(84, 292); c.lineTo(150, 206); c.lineTo(216, 292); c.closePath(); c.fill();
      c.fillStyle = 'rgba(0,0,0,0.18)';
      c.beginPath(); c.moveTo(150, 206); c.lineTo(216, 292); c.lineTo(150, 292); c.closePath(); c.fill();
      c.fillStyle = '#3a2c20';
      c.beginPath(); c.moveTo(128, 292); c.lineTo(150, 238); c.lineTo(172, 292); c.closePath(); c.fill();
      c.fillStyle = '#ffd97a'; c.beginPath(); c.arc(150, 214, 3.5, 0, 7); c.fill();
      // campfire
      if (!v.has('fire')) {
        const fl = 1 + Math.sin(t * 11) * 0.14;
        const g = c.createRadialGradient(316, 296, 4, 316, 296, 66);
        g.addColorStop(0, 'rgba(255,170,80,0.5)'); g.addColorStop(1, 'rgba(255,170,80,0)');
        c.fillStyle = g; c.beginPath(); c.arc(316, 296, 66, 0, 7); c.fill();
        c.strokeStyle = '#5d4037'; c.lineWidth = 6; c.lineCap = 'round';
        c.beginPath(); c.moveTo(296, 308); c.lineTo(336, 300); c.moveTo(336, 308); c.lineTo(296, 300); c.stroke();
        c.fillStyle = '#e4572e';
        c.beginPath(); c.moveTo(300, 302); c.quadraticCurveTo(316, 262 * fl + 8, 332, 302); c.closePath(); c.fill();
        c.fillStyle = '#f2a33c';
        c.beginPath(); c.moveTo(307, 302); c.quadraticCurveTo(316, 276 * fl + 6, 325, 302); c.closePath(); c.fill();
        c.fillStyle = '#ffd97a';
        c.beginPath(); c.moveTo(312, 302); c.quadraticCurveTo(316, 288, 320, 302); c.closePath(); c.fill();
      } else {
        c.strokeStyle = '#5d4037'; c.lineWidth = 6; c.lineCap = 'round';
        c.beginPath(); c.moveTo(296, 308); c.lineTo(336, 300); c.moveTo(336, 308); c.lineTo(296, 300); c.stroke();
        c.fillStyle = '#6e6e7a';
        c.beginPath(); c.ellipse(316, 302, 15, 6, 0, 0, 7); c.fill();
      }
      // log seats + person
      c.fillStyle = '#6b4a2f'; c.fillRect(256, 300, 44, 12); c.fillRect(342, 300, 44, 12);
      person(c, 278, 302, 0.95, '#7b5ea7');
      // backpack
      c.fillStyle = v.has('pack') ? '#c94f42' : '#3e7d4e';
      c.beginPath(); c.roundRect(224, 296, 28, 32, 9); c.fill();
      c.fillStyle = 'rgba(0,0,0,0.2)'; c.beginPath(); c.roundRect(230, 306, 16, 14, 4); c.fill();
      // lantern on stump
      c.fillStyle = '#6b4a2f'; c.fillRect(380, 272, 24, 26);
      if (!v.has('lantern')) {
        const g = c.createRadialGradient(392, 252, 3, 392, 252, 40);
        g.addColorStop(0, 'rgba(255,205,110,0.55)'); g.addColorStop(1, 'rgba(255,205,110,0)');
        c.fillStyle = g; c.beginPath(); c.arc(392, 252, 40, 0, 7); c.fill();
        c.fillStyle = '#3a4157'; c.fillRect(384, 238, 16, 22);
        c.fillStyle = '#ffd97a'; c.fillRect(387, 242, 10, 14);
      }
      // mushrooms
      const shrooms = v.has('shroom') ? [[84, 330], [104, 336]] : [[84, 330]];
      for (const [x, y] of shrooms) {
        c.fillStyle = '#f2e8da'; c.fillRect(x - 3, y - 10, 6, 10);
        c.fillStyle = '#c94f42';
        c.beginPath(); c.arc(x, y - 10, 11, Math.PI, 0); c.fill();
        c.fillStyle = '#fdf6e3';
        c.beginPath(); c.arc(x - 4, y - 15, 2, 0, 7); c.arc(x + 4, y - 13, 1.6, 0, 7); c.fill();
      }
      sign(c, 540, 312, v.has('sign') ? 'LAKE →' : 'CAMP');
      flowers(c, rng, 330, 8, ['#b388eb', '#ffffff', '#e86a92']);
    },
  },
  {
    id: 'lighthouse', name: 'Lighthouse Point', seed: 4404,
    slots: [
      S('stripes', 300, 196, 36, 'tower stripes'), S('boat', 120, 296, 34, 'boat'),
      S('flag', 300, 84, 30, 'top flag'), S('window', 392, 282, 24, 'cottage window'),
      S('seal', 486, 316, 28, 'seal'), S('sign', 150, 322, 30, 'point sign'),
      S('beam', 300, 108, 34, 'lamp beam'), S('gulls', 470, 110, 30, 'gull flock'),
    ],
    paint(c, t, v) {
      const rng = makeRng(this.seed);
      sky(c, '#2c3e63', '#5e7fa6', '#e8a87c');
      stars(c, rng, 36, 130);
      sun(c, 96, 210, 30, '#ffb37a', 'rgba(255,160,90,0.4)');
      cloud(c, 440, 52, 0.85, 'rgba(240,230,240,0.85)');
      if (!v.has('gulls')) birds(c, t, 4, '#26303f');
      water(c, 262, '#3d6d96', '#24486a', t);
      // rocky point
      c.fillStyle = '#5d5a6e';
      c.beginPath();
      c.moveTo(196, 360); c.lineTo(236, 262); c.lineTo(366, 262); c.lineTo(420, 360);
      c.closePath(); c.fill();
      c.fillStyle = '#4c4a5c';
      c.beginPath(); c.moveTo(300, 262); c.lineTo(366, 262); c.lineTo(420, 360); c.lineTo(330, 360); c.closePath(); c.fill();
      // tower
      for (let i = 0; i < 5; i++) {
        c.fillStyle = i % 2 ? '#f2ede0' : (v.has('stripes') ? '#2e7d9b' : '#c94f42');
        const wTop = 52 - i * 3;
        c.fillRect(300 - wTop / 2, 262 - (i + 1) * 30, wTop, 30);
      }
      c.fillStyle = '#3a4157'; c.fillRect(272, 96, 56, 18);
      c.fillStyle = '#ffd97a'; c.fillRect(288, 99, 24, 12);
      c.beginPath(); c.moveTo(266, 96); c.lineTo(300, 72); c.lineTo(334, 96); c.closePath(); c.fill();
      if (!v.has('beam')) {
        const sweep = Math.sin(t * 0.5) * 0.24;
        c.save(); c.translate(300, 105); c.rotate(-0.12 + sweep);
        const g = c.createLinearGradient(0, 0, 300, 0);
        g.addColorStop(0, 'rgba(255,220,140,0.5)'); g.addColorStop(1, 'rgba(255,220,140,0)');
        c.fillStyle = g;
        c.beginPath(); c.moveTo(10, -6); c.lineTo(300, -44); c.lineTo(300, 44); c.lineTo(10, 6); c.closePath(); c.fill();
        c.restore();
      }
      flag(c, 300, 118, 46, '#c94f42', t, v.has('flag'));
      house(c, 362, 306, 60, 46, '#f0e2c8', '#7a4a5e', !v.has('window'));
      if (!v.has('boat')) boat(c, 120, 306, 0.95, '#3f6d8e', '#fdf6e3', '#2e7d9b', t);
      boat(c, 512, 288, 0.6, '#b5523c', '#f6ead2', null, t + 3);
      // seal on rock
      c.fillStyle = '#6e6e7a';
      c.beginPath(); c.ellipse(486, 330, 34, 13, 0, 0, 7); c.fill();
      if (!v.has('seal')) {
        c.fillStyle = '#9aa5b5';
        c.beginPath(); c.ellipse(486, 318, 27, 11, -0.12, 0, 7); c.fill();
        c.beginPath(); c.arc(510, 308, 9, 0, 7); c.fill();
        c.fillStyle = '#26303f'; c.beginPath(); c.arc(513, 306, 1.8, 0, 7); c.fill();
        c.strokeStyle = '#9aa5b5'; c.lineWidth = 5; c.lineCap = 'round';
        c.beginPath(); c.moveTo(462, 314); c.quadraticCurveTo(450, 306, 452, 296); c.stroke();
      }
      sign(c, 150, 348, v.has('sign') ? 'POINT 4' : 'POINT 2');
      person(c, 252, 300, 0.9, '#f2c14e');
    },
  },
  {
    id: 'station', name: 'Train Station', seed: 5505,
    slots: [
      S('clock', 300, 92, 32, 'station clock'), S('platform', 120, 150, 30, 'platform sign'),
      S('case', 420, 314, 28, 'suitcase'), S('hat', 210, 238, 26, 'traveler hat'),
      S('lamp', 540, 220, 30, 'platform lamp'), S('poster', 478, 168, 32, 'poster'),
      S('cat', 330, 326, 26, 'station cat'), S('signal', 66, 196, 24, 'signal light'),
    ],
    paint(c, t, v) {
      const rng = makeRng(this.seed);
      sky(c, '#a8c8e0', '#dcebf5', '#f6e8ce');
      cloud(c, 130, 42, 0.9); cloud(c, 470, 34, 0.7);
      hills(c, 176, '#8aa87e', rng, 20);
      // station building
      c.fillStyle = '#d9b48f'; c.fillRect(150, 130, 300, 140);
      c.fillStyle = '#8a5a44';
      c.beginPath(); c.moveTo(136, 132); c.lineTo(300, 84); c.lineTo(464, 132); c.closePath(); c.fill();
      c.fillStyle = '#fdf6e3';
      for (let i = 0; i < 5; i++) {
        c.beginPath(); c.roundRect(176 + i * 56, 196, 34, 52, [16, 16, 0, 0]); c.fill();
        c.strokeStyle = '#8a5a44'; c.lineWidth = 2.5; c.stroke();
      }
      clockTower(c, 278, 150, 44, 66, '#d9b48f', '#8a5a44', v.has('clock') ? 6 : 9, v.has('clock') ? 25 : 5);
      // platform + tracks
      ground(c, 270, '#b8a888');
      c.fillStyle = '#9c8a6e'; c.fillRect(0, 318, PW, 42);
      c.fillStyle = '#6e5a44';
      for (let x = 6; x < PW; x += 34) c.fillRect(x, 330, 22, 7);
      c.fillStyle = '#c8ccd4'; c.fillRect(0, 326, PW, 4); c.fillRect(0, 342, PW, 4);
      // train right
      c.fillStyle = '#3f6d8e'; c.beginPath(); c.roundRect(452, 196, 148, 74, 10); c.fill();
      c.fillStyle = '#2e5470'; c.fillRect(452, 238, 148, 32);
      c.fillStyle = '#dcebf5';
      for (let i = 0; i < 4; i++) c.fillRect(466 + i * 34, 208, 24, 22);
      c.fillStyle = '#26303f';
      for (const wx of [478, 512, 556, 584]) { c.beginPath(); c.arc(wx, 276, 11, 0, 7); c.fill(); }
      c.fillStyle = '#ffd97a'; c.beginPath(); c.arc(458, 252, 6, 0, 7); c.fill();
      // poster
      c.fillStyle = v.has('poster') ? '#7b5ea7' : '#e4572e';
      c.fillRect(458, 138, 40, 58);
      c.fillStyle = '#fdf6e3';
      c.beginPath(); c.arc(478, 158, 11, 0, 7); c.fill();
      c.fillRect(464, 178, 28, 4); c.fillRect(468, 186, 20, 4);
      sign(c, 120, 176, v.has('platform') ? 'PLAT 3' : 'PLAT 2');
      // signal
      c.strokeStyle = '#3a4157'; c.lineWidth = 5;
      c.beginPath(); c.moveTo(66, 270); c.lineTo(66, 176); c.stroke();
      c.fillStyle = '#26303f'; c.beginPath(); c.roundRect(54, 150, 24, 46, 6); c.fill();
      c.fillStyle = v.has('signal') ? '#57c785' : '#d94f3d';
      c.beginPath(); c.arc(66, 164, 7, 0, 7); c.fill();
      c.fillStyle = v.has('signal') ? '#5a3a3a' : '#3a5a44';
      c.beginPath(); c.arc(66, 184, 7, 0, 7); c.fill();
      // people + luggage
      person(c, 210, 302, 1.1, '#c94f42', '#3a4a6b', '#e8b48c', v.has('hat') ? null : '#f2c14e');
      person(c, 262, 306, 1, '#2e7d9b', '#5d4037', '#c98a5e', null, t * 2.2);
      person(c, 356, 300, 1.05, '#3e7d4e');
      c.fillStyle = v.has('case') ? '#7b5ea7' : '#b5523c';
      c.beginPath(); c.roundRect(402, 292, 38, 28, 5); c.fill();
      c.strokeStyle = '#5d4037'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(414, 292); c.lineTo(414, 282); c.lineTo(428, 282); c.lineTo(428, 292); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.5)'; c.fillRect(402, 303, 38, 5);
      if (!v.has('cat')) cat(c, 330, 330, 0.95, '#e08a3c');
      lamp(c, 524, 292, !v.has('lamp'), t);
      tree(c, 96, 272, 1.05);
      flowers(c, rng, 300, 6);
    },
  },
  {
    id: 'rooftop', name: 'Rooftop Garden', seed: 6606,
    slots: [
      S('pot', 110, 300, 28, 'flower pot'), S('can', 210, 318, 26, 'watering can'),
      S('cat', 470, 322, 26, 'roof cat'), S('bulb', 300, 96, 34, 'string lights'),
      S('sign', 540, 300, 30, 'garden sign'), S('birdhouse', 84, 170, 28, 'birdhouse'),
      S('tomato', 356, 262, 28, 'tomatoes'), S('umbrella', 470, 196, 36, 'umbrella stripes'),
    ],
    paint(c, t, v) {
      const rng = makeRng(this.seed);
      sky(c, '#7fb2dd', '#cfe3f2', '#fbe3b8');
      sun(c, 540, 56, 24);
      cloud(c, 150, 46, 0.9); cloud(c, 360, 30, 0.6);
      birds(c, t, 3);
      // skyline
      const skyline = [[0, 150, 70], [76, 110, 56], [140, 170, 64], [404, 130, 58], [468, 176, 66], [540, 120, 60]];
      for (const [x, h, w] of skyline) {
        c.fillStyle = '#93a7bd'; c.fillRect(x, 300 - h, w, h);
        c.fillStyle = 'rgba(255,255,255,0.55)';
        for (let wy = 300 - h + 14; wy < 286; wy += 22)
          for (let wx = x + 9; wx < x + w - 12; wx += 18) c.fillRect(wx, wy, 10, 12);
      }
      // roof deck
      ground(c, 300, '#a87c5a');
      c.fillStyle = '#96703f';
      for (let x = 0; x < PW; x += 52) c.fillRect(x, 300, 4, 60);
      c.fillStyle = '#7a5c3e'; c.fillRect(0, 292, PW, 10);
      // string lights
      c.strokeStyle = 'rgba(58,65,87,0.8)'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(30, 70); c.quadraticCurveTo(300, 128, 570, 70); c.stroke();
      const bulbCols = ['#ffd97a', '#e86a92', '#4ea8de', '#7fb069'];
      for (let i = 0; i < 13; i++) {
        const bx = 48 + i * 42, by = 78 + Math.sin(i / 12 * Math.PI) * 26;
        const col = v.has('bulb') && i === 6 ? '#d94f3d' : bulbCols[i % 4];
        const g = c.createRadialGradient(bx, by + 8, 1, bx, by + 8, 15);
        g.addColorStop(0, col); g.addColorStop(1, 'rgba(255,255,255,0)');
        c.globalAlpha = 0.5; c.fillStyle = g;
        c.beginPath(); c.arc(bx, by + 8, 15, 0, 7); c.fill();
        c.globalAlpha = 1; c.fillStyle = col;
        c.beginPath(); c.arc(bx, by + 8, 4.5, 0, 7); c.fill();
      }
      // birdhouse on pole
      c.fillStyle = '#6b4a2f'; c.fillRect(81, 196, 6, 104);
      if (!v.has('birdhouse')) {
        c.fillStyle = '#e8a87c'; c.fillRect(62, 152, 44, 44);
        c.fillStyle = '#c94f42';
        c.beginPath(); c.moveTo(56, 154); c.lineTo(84, 130); c.lineTo(112, 154); c.closePath(); c.fill();
        c.fillStyle = '#3a2c20'; c.beginPath(); c.arc(84, 170, 9, 0, 7); c.fill();
        c.fillStyle = '#4ea8de';
        c.beginPath(); c.ellipse(84, 186, 7, 5.5, 0, 0, 7); c.fill();
        c.beginPath(); c.arc(90, 182, 4, 0, 7); c.fill();
      }
      // planter boxes
      for (const px of [120, 250, 380]) {
        c.fillStyle = '#7a5230'; c.fillRect(px, 272, 96, 28);
        c.fillStyle = '#4a3626'; c.fillRect(px, 272, 96, 7);
        for (let i = 0; i < 5; i++) tree(c, px + 14 + i * 18, 276, 0.42, '#4e9a5e');
      }
      // tomatoes on the middle planter
      const tomatoes = v.has('tomato') ? 2 : 5;
      c.fillStyle = '#d94f3d';
      for (let i = 0; i < tomatoes; i++) {
        c.beginPath(); c.arc(322 + i * 17, 252 + (i % 2) * 8, 6, 0, 7); c.fill();
      }
      // big flower pot
      c.fillStyle = v.has('pot') ? '#2e7d9b' : '#c96f4a';
      c.beginPath(); c.moveTo(86, 282); c.lineTo(134, 282); c.lineTo(126, 326); c.lineTo(94, 326); c.closePath(); c.fill();
      c.fillRect(82, 274, 56, 10);
      tree(c, 110, 282, 0.85, '#e86a92');
      // watering can
      if (!v.has('can')) {
        c.fillStyle = '#57a773';
        c.beginPath(); c.roundRect(196, 302, 30, 22, 5); c.fill();
        c.strokeStyle = '#57a773'; c.lineWidth = 5; c.lineCap = 'round';
        c.beginPath(); c.moveTo(226, 308); c.lineTo(244, 296); c.stroke();
        c.beginPath(); c.arc(211, 300, 9, Math.PI, 0); c.stroke();
      }
      // umbrella + chair
      c.strokeStyle = '#e8e2d4'; c.lineWidth = 4;
      c.beginPath(); c.moveTo(470, 300); c.lineTo(470, 196); c.stroke();
      for (let i = 0; i < 6; i++) {
        c.fillStyle = i % 2 ? '#fdf6e3' : (v.has('umbrella') ? '#7b5ea7' : '#e4572e');
        c.beginPath();
        c.moveTo(470, 176);
        c.arc(470, 196, 62, Math.PI + i * Math.PI / 6, Math.PI + (i + 1) * Math.PI / 6);
        c.closePath(); c.fill();
      }
      c.fillStyle = '#5b7a99'; c.fillRect(438, 288, 64, 8); c.fillRect(438, 288, 8, -34);
      person(c, 330, 302, 1, '#f2c14e', '#3a4a6b', '#c98a5e', '#e86a92', t * 2.6);
      if (!v.has('cat')) cat(c, 470, 330, 1, '#3a3a46', false);
      sign(c, 540, 330, v.has('sign') ? 'HERBS' : 'ROOF');
      flowers(c, rng, 330, 12);
    },
  },
  {
    id: 'beach', name: 'Beach Umbrellas', seed: 7707,
    slots: [
      S('umbrella', 150, 196, 38, 'umbrella'), S('ball', 300, 322, 26, 'beach ball'),
      S('crab', 452, 330, 24, 'crab'), S('towel', 356, 306, 30, 'towel color'),
      S('sign', 540, 286, 30, 'beach sign'), S('boat', 470, 226, 32, 'sailboat'),
      S('bucket', 220, 330, 24, 'bucket'), S('gull', 96, 110, 28, 'gulls'),
    ],
    paint(c, t, v) {
      const rng = makeRng(this.seed);
      sky(c, '#6fb6e8', '#bfe3f7', '#fdf0d0');
      sun(c, 84, 56, 27);
      cloud(c, 300, 42, 0.9); cloud(c, 500, 64, 0.7);
      if (!v.has('gull')) birds(c, t, 4, '#33506e');
      water(c, 196, '#3fa7c4', '#2b7fa3', t);
      c.fillStyle = 'rgba(255,255,255,0.8)';
      c.beginPath(); c.ellipse(300, 200, 320, 9, 0, 0, 7); c.fill();
      if (!v.has('boat')) boat(c, 470, 232, 0.8, '#c94f42', '#fdf6e3', '#f2c14e', t);
      boat(c, 120, 220, 0.55, '#3f6d8e', '#f6ead2', null, t + 1);
      ground(c, 262, '#f2ddae');
      c.fillStyle = '#e8cf96';
      for (let i = 0; i < 40; i++) { const x = rng() * PW, y = 270 + rng() * 84; c.fillRect(x, y, 7, 2.5); }
      // big umbrella
      c.strokeStyle = '#e8e2d4'; c.lineWidth = 4.5;
      c.beginPath(); c.moveTo(150, 308); c.lineTo(150, 196); c.stroke();
      for (let i = 0; i < 8; i++) {
        c.fillStyle = i % 2 ? '#fdf6e3' : (v.has('umbrella') ? '#2e7d9b' : '#e4572e');
        c.beginPath();
        c.moveTo(150, 172);
        c.arc(150, 196, 74, Math.PI + i * Math.PI / 8, Math.PI + (i + 1) * Math.PI / 8);
        c.closePath(); c.fill();
      }
      // small umbrella
      c.beginPath(); c.moveTo(452, 306); c.lineTo(452, 238); c.stroke();
      for (let i = 0; i < 6; i++) {
        c.fillStyle = i % 2 ? '#fdf6e3' : '#7b5ea7';
        c.beginPath();
        c.moveTo(452, 222);
        c.arc(452, 238, 48, Math.PI + i * Math.PI / 6, Math.PI + (i + 1) * Math.PI / 6);
        c.closePath(); c.fill();
      }
      // towel
      c.save(); c.translate(356, 306); c.rotate(-0.06);
      c.fillStyle = v.has('towel') ? '#57a773' : '#e86a92';
      c.fillRect(-44, -13, 88, 26);
      c.fillStyle = 'rgba(255,255,255,0.75)';
      c.fillRect(-44, -5, 88, 4); c.fillRect(-44, 4, 88, 4);
      c.restore();
      person(c, 150, 310, 1.05, '#f2c14e', '#c94f42', '#c98a5e', '#fdf6e3');
      person(c, 452, 312, 1, '#2e7d9b', '#3a4a6b', '#e8b48c', null, t * 3);
      // beach ball
      if (!v.has('ball')) {
        const cols = ['#e4572e', '#fdf6e3', '#4ea8de', '#f2c14e'];
        for (let i = 0; i < 4; i++) {
          c.fillStyle = cols[i];
          c.beginPath(); c.moveTo(300, 322);
          c.arc(300, 322, 17, i * Math.PI / 2 + 0.4, (i + 1) * Math.PI / 2 + 0.4);
          c.closePath(); c.fill();
        }
        c.fillStyle = '#fdf6e3'; c.beginPath(); c.arc(300, 322, 4.5, 0, 7); c.fill();
      }
      // bucket + spade
      if (!v.has('bucket')) {
        c.fillStyle = '#e4572e';
        c.beginPath(); c.moveTo(208, 318); c.lineTo(232, 318); c.lineTo(228, 342); c.lineTo(212, 342); c.closePath(); c.fill();
        c.strokeStyle = '#c94f42'; c.lineWidth = 3;
        c.beginPath(); c.arc(220, 318, 11, Math.PI, 0); c.stroke();
        c.fillStyle = '#f2c14e'; c.fillRect(238, 326, 5, 16);
        c.beginPath(); c.ellipse(240, 344, 7, 5, 0, 0, 7); c.fill();
      }
      // crab
      if (!v.has('crab')) {
        const cx = 452 + Math.sin(t * 1.4) * 7;
        c.fillStyle = '#d94f3d';
        c.beginPath(); c.ellipse(cx, 332, 13, 8, 0, 0, 7); c.fill();
        for (const s of [-1, 1]) {
          c.beginPath(); c.arc(cx + s * 16, 324, 6, 0, 7); c.fill();
          c.strokeStyle = '#d94f3d'; c.lineWidth = 3; c.lineCap = 'round';
          for (let l = 0; l < 3; l++) {
            c.beginPath(); c.moveTo(cx + s * 11, 334 + l * 3); c.lineTo(cx + s * 19, 338 + l * 3); c.stroke();
          }
        }
        c.fillStyle = '#26303f';
        c.beginPath(); c.arc(cx - 4, 326, 1.8, 0, 7); c.arc(cx + 4, 326, 1.8, 0, 7); c.fill();
      }
      sign(c, 540, 316, v.has('sign') ? 'BAY 5' : 'BAY 3');
      tree(c, 44, 300, 1.25, '#3e9a5e', '#8a6a4a', true);
    },
  },
  {
    id: 'snow', name: 'Snow Cabin', seed: 8808,
    slots: [
      S('window', 196, 238, 26, 'cabin window'), S('scarf', 420, 252, 28, 'snowman scarf'),
      S('sled', 320, 326, 30, 'sled'), S('star', 96, 128, 26, 'tree star'),
      S('sign', 540, 300, 30, 'cabin sign'), S('smoke', 268, 120, 30, 'chimney smoke'),
      S('icicle', 196, 186, 30, 'icicles'), S('prints', 452, 336, 28, 'footprints'),
    ],
    paint(c, t, v) {
      const rng = makeRng(this.seed);
      sky(c, '#33456e', '#6e8ab5', '#c8d8ea');
      stars(c, rng, 46, 150);
      moon(c, 524, 58, 22);
      hills(c, 224, '#dfe9f4', rng, 24);
      for (const [x, s] of [[40, 1.4], [500, 1.35], [556, 1.05], [452, 0.9]]) {
        tree(c, x, 286, s, '#2f5d43', '#4a3626', false);
        c.fillStyle = 'rgba(255,255,255,0.85)';
        c.beginPath(); c.ellipse(x, 286 - 62 * s, 15 * s, 6 * s, 0, 0, 7); c.fill();
      }
      ground(c, 286, '#eef4fb');
      // cabin
      c.fillStyle = '#7a5230'; c.fillRect(140, 196, 150, 96);
      c.fillStyle = '#5d4037';
      for (let y = 210; y < 292; y += 16) c.fillRect(140, y, 150, 3);
      c.fillStyle = '#8a5a44';
      c.beginPath(); c.moveTo(126, 198); c.lineTo(215, 140); c.lineTo(304, 198); c.closePath(); c.fill();
      c.fillStyle = '#ffffff';
      c.beginPath(); c.moveTo(140, 188); c.lineTo(215, 140); c.lineTo(290, 188); c.lineTo(272, 188); c.lineTo(215, 154); c.lineTo(158, 188); c.closePath(); c.fill();
      // chimney + smoke
      c.fillStyle = '#6e5a4a'; c.fillRect(256, 138, 22, 40);
      if (!v.has('smoke')) {
        for (let i = 0; i < 4; i++) {
          const ph = (t * 0.24 + i * 0.25) % 1;
          c.fillStyle = `rgba(240,244,250,${0.75 - ph * 0.6})`;
          c.beginPath();
          c.arc(267 + Math.sin(ph * 6 + i) * 8 + ph * 22, 130 - ph * 62, 7 + ph * 13, 0, 7);
          c.fill();
        }
      }
      // icicles
      if (!v.has('icicle')) {
        c.fillStyle = 'rgba(190,225,245,0.9)';
        for (let i = 0; i < 7; i++) {
          const ix = 146 + i * 22, len = 12 + (i % 3) * 7;
          c.beginPath(); c.moveTo(ix, 196); c.lineTo(ix + 5, 196 + len); c.lineTo(ix + 10, 196); c.closePath(); c.fill();
        }
      }
      c.fillStyle = v.has('window') ? '#3a4a63' : '#ffca6a';
      c.fillRect(162, 224, 30, 30);
      c.strokeStyle = '#5d4037'; c.lineWidth = 3; c.strokeRect(162, 224, 30, 30);
      c.beginPath(); c.moveTo(177, 224); c.lineTo(177, 254); c.moveTo(162, 239); c.lineTo(192, 239); c.stroke();
      c.fillStyle = '#ffca6a'; c.fillRect(238, 224, 30, 30);
      c.strokeRect(238, 224, 30, 30);
      c.fillStyle = '#5d4037'; c.fillRect(202, 246, 28, 46);
      c.fillStyle = '#ffd97a'; c.beginPath(); c.arc(224, 270, 2.6, 0, 7); c.fill();
      // decorated pine
      tree(c, 96, 300, 1.55, '#2f6d43', '#4a3626', false);
      const orn = ['#e86a92', '#f2c14e', '#4ea8de', '#e4572e'];
      for (let i = 0; i < 12; i++) {
        c.fillStyle = orn[i % 4];
        c.beginPath(); c.arc(96 + Math.sin(i * 2.4) * (8 + i * 1.6), 196 + i * 8.5, 3.6, 0, 7); c.fill();
      }
      if (!v.has('star')) {
        c.fillStyle = '#ffd94e';
        c.save(); c.translate(96, 128);
        c.beginPath();
        for (let i = 0; i < 10; i++) {
          const a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 ? 6 : 14;
          c[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
        }
        c.closePath(); c.fill(); c.restore();
      }
      // snowman
      c.fillStyle = '#ffffff';
      c.beginPath(); c.arc(420, 300, 27, 0, 7); c.fill();
      c.beginPath(); c.arc(420, 262, 19, 0, 7); c.fill();
      c.beginPath(); c.arc(420, 234, 14, 0, 7); c.fill();
      c.fillStyle = v.has('scarf') ? '#2e7d9b' : '#c94f42';
      c.fillRect(404, 244, 32, 9);
      c.fillRect(428, 250, 9, 24);
      c.fillStyle = '#26303f';
      c.beginPath(); c.arc(415, 231, 2, 0, 7); c.arc(425, 231, 2, 0, 7); c.fill();
      c.fillStyle = '#e4572e';
      c.beginPath(); c.moveTo(420, 235); c.lineTo(438, 238); c.lineTo(420, 240); c.closePath(); c.fill();
      c.strokeStyle = '#6b4a2f'; c.lineWidth = 3.5; c.lineCap = 'round';
      c.beginPath(); c.moveTo(402, 262); c.lineTo(376, 244); c.moveTo(438, 262); c.lineTo(462, 240 + Math.sin(t * 2.4) * 4); c.stroke();
      // sled
      if (!v.has('sled')) {
        c.strokeStyle = '#b5523c'; c.lineWidth = 4;
        c.beginPath(); c.moveTo(292, 336); c.lineTo(348, 336); c.quadraticCurveTo(360, 336, 358, 324); c.stroke();
        c.fillStyle = '#a87c4f'; c.fillRect(298, 320, 46, 6);
        c.fillRect(304, 326, 5, 9); c.fillRect(334, 326, 5, 9);
      }
      // footprints
      if (!v.has('prints')) {
        c.fillStyle = 'rgba(160,185,210,0.8)';
        for (let i = 0; i < 5; i++) {
          c.beginPath(); c.ellipse(424 + i * 15, 338 - (i % 2) * 7, 5.5, 3, 0.4, 0, 7); c.fill();
        }
      }
      // falling snow
      c.fillStyle = 'rgba(255,255,255,0.9)';
      for (let i = 0; i < 60; i++) {
        const sx = (rng() * PW + t * (8 + rng() * 14)) % PW;
        const sy = (rng() * PH + t * (22 + rng() * 30)) % PH;
        c.beginPath(); c.arc(sx, sy, 1.4 + rng() * 1.8, 0, 7); c.fill();
      }
      sign(c, 540, 330, v.has('sign') ? 'LODGE' : 'CABIN');
      lamp(c, 356, 312, true, t);
    },
  },
  {
    id: 'oasis', name: 'Desert Oasis', seed: 9909,
    slots: [
      S('coconuts', 128, 150, 30, 'coconuts'), S('saddle', 420, 252, 32, 'camel saddle'),
      S('flag', 300, 176, 28, 'tent flag'), S('jar', 210, 326, 26, 'water jar'),
      S('sign', 540, 300, 30, 'oasis sign'), S('flower', 84, 286, 26, 'cactus flower'),
      S('rug', 330, 330, 32, 'rug pattern'), S('sun', 500, 66, 30, 'sun'),
    ],
    paint(c, t, v) {
      const rng = makeRng(this.seed);
      sky(c, '#7ec3e8', '#cdeaf7', '#fbe3b8');
      if (v.has('sun')) sun(c, 500, 66, 30, '#ffb37a'); else sun(c, 500, 66, 24);
      cloud(c, 180, 44, 0.8); cloud(c, 380, 30, 0.55);
      birds(c, t, 2, '#7a5a3a');
      // dunes
      c.fillStyle = '#ecc987';
      c.beginPath(); c.moveTo(0, 250);
      c.quadraticCurveTo(160, 196, 340, 238); c.quadraticCurveTo(480, 268, 600, 228);
      c.lineTo(600, 360); c.lineTo(0, 360); c.closePath(); c.fill();
      c.fillStyle = '#e2b96e';
      c.beginPath(); c.moveTo(0, 300);
      c.quadraticCurveTo(220, 262, 420, 296); c.quadraticCurveTo(530, 314, 600, 296);
      c.lineTo(600, 360); c.lineTo(0, 360); c.closePath(); c.fill();
      // oasis pool
      c.fillStyle = '#3fa7c4';
      c.beginPath(); c.ellipse(180, 322, 118, 24, 0, 0, 7); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.55)';
      for (let i = 0; i < 8; i++) {
        const wx = 92 + i * 24 + Math.sin(t * 1.6 + i * 2) * 5;
        c.fillRect(wx, 314 + (i % 3) * 8, 15, 2.6);
      }
      // palms
      const palm = (x, y, s, nuts) => {
        c.strokeStyle = '#8a6a4a'; c.lineWidth = 7 * s; c.lineCap = 'round';
        c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 12 * s, y - 70 * s, x + 30 * s, y - 118 * s); c.stroke();
        const tx = x + 30 * s, ty = y - 118 * s;
        c.strokeStyle = '#3e9a5e'; c.lineWidth = 5 * s;
        for (let i = 0; i < 7; i++) {
          const a = Math.PI * (0.08 + i * 0.14);
          c.beginPath(); c.moveTo(tx, ty);
          c.quadraticCurveTo(tx + Math.cos(a) * 44 * s, ty - Math.sin(a) * 34 * s - 8,
            tx + Math.cos(a) * 66 * s, ty - Math.sin(a) * 30 * s + 20 * s);
          c.stroke();
        }
        if (nuts) {
          c.fillStyle = '#6b4a2f';
          for (const [dx, dy] of [[-7, 6], [5, 8], [0, 13]]) {
            c.beginPath(); c.arc(tx + dx * s, ty + dy * s, 6 * s, 0, 7); c.fill();
          }
        }
      };
      palm(98, 322, 1.15, !v.has('coconuts'));
      palm(268, 316, 0.9, true);
      palm(540, 330, 0.75, true);
      // tent
      c.fillStyle = '#e8dcc4';
      c.beginPath(); c.moveTo(238, 306); c.lineTo(300, 226); c.lineTo(362, 306); c.closePath(); c.fill();
      c.fillStyle = '#c94f42';
      c.beginPath(); c.moveTo(238, 306); c.lineTo(300, 226); c.lineTo(318, 306); c.closePath(); c.fill();
      c.fillStyle = '#3a2c20';
      c.beginPath(); c.moveTo(284, 306); c.lineTo(300, 262); c.lineTo(316, 306); c.closePath(); c.fill();
      flag(c, 300, 252, 40, '#2e7d9b', t, v.has('flag'));
      // rug
      c.save(); c.translate(330, 332); c.rotate(-0.04);
      c.fillStyle = v.has('rug') ? '#2e7d9b' : '#b5523c';
      c.fillRect(-46, -11, 92, 22);
      c.fillStyle = '#f2c14e';
      for (let i = 0; i < 5; i++) {
        c.save(); c.translate(-32 + i * 16, 0); c.rotate(Math.PI / 4);
        c.fillRect(-4.5, -4.5, 9, 9); c.restore();
      }
      c.restore();
      // camel
      c.save(); c.translate(420, 306);
      c.fillStyle = '#d9a86c';
      c.beginPath(); c.ellipse(0, -42, 44, 22, 0, 0, 7); c.fill();
      c.beginPath(); c.ellipse(-14, -62, 15, 12, 0, 0, 7); c.fill();
      c.beginPath(); c.ellipse(14, -62, 15, 12, 0, 0, 7); c.fill();
      c.strokeStyle = '#d9a86c'; c.lineWidth = 13; c.lineCap = 'round';
      c.beginPath(); c.moveTo(38, -50); c.quadraticCurveTo(56, -78, 62, -96); c.stroke();
      c.beginPath(); c.ellipse(68, -98, 13, 8, 0.25, 0, 7); c.fill();
      c.fillStyle = '#b5854e';
      c.beginPath(); c.ellipse(58, -106, 4.5, 7, -0.4, 0, 7); c.fill();
      c.strokeStyle = '#c9965a'; c.lineWidth = 8;
      for (const dx of [-30, -18, 24, 36]) { c.beginPath(); c.moveTo(dx, -26); c.lineTo(dx, 0); c.stroke(); }
      c.beginPath(); c.moveTo(-43, -48); c.quadraticCurveTo(-54, -30, -50, -14); c.stroke();
      c.fillStyle = v.has('saddle') ? '#57a773' : '#7b5ea7';
      c.beginPath(); c.roundRect(-24, -74, 48, 20, 6); c.fill();
      c.fillStyle = '#f2c14e'; c.fillRect(-24, -60, 48, 4);
      c.fillStyle = '#26303f'; c.beginPath(); c.arc(70, -100, 2, 0, 7); c.fill();
      c.restore();
      // cactus + flower
      c.fillStyle = '#3e9a5e';
      c.beginPath(); c.roundRect(74, 262, 20, 58, 9); c.fill();
      c.beginPath(); c.roundRect(50, 278, 14, 30, 7); c.fill();
      c.fillRect(50, 296, 26, 10);
      c.beginPath(); c.roundRect(104, 272, 14, 34, 7); c.fill();
      c.fillRect(92, 294, 26, 10);
      if (!v.has('flower')) {
        c.fillStyle = '#e86a92';
        for (let p = 0; p < 6; p++) {
          const a = p / 6 * Math.PI * 2;
          c.beginPath(); c.arc(84 + Math.cos(a) * 6, 256 + Math.sin(a) * 6, 5, 0, 7); c.fill();
        }
        c.fillStyle = '#f2c14e'; c.beginPath(); c.arc(84, 256, 4, 0, 7); c.fill();
      }
      if (!v.has('jar')) {
        c.fillStyle = '#b5523c';
        c.beginPath(); c.ellipse(210, 326, 13, 16, 0, 0, 7); c.fill();
        c.fillRect(203, 302, 14, 10);
        c.fillStyle = '#8a3f2c'; c.fillRect(201, 300, 18, 5);
      }
      person(c, 356, 318, 1, '#fdf6e3', '#7a5230', '#c98a5e', '#c94f42');
      sign(c, 540, 330, v.has('sign') ? 'WELL' : 'OASIS');
      void rng;
    },
  },
  {
    id: 'park', name: 'City Park', seed: 10110,
    slots: [
      S('hat', 180, 248, 26, 'bench hat'), S('dog', 300, 322, 30, 'dog spot'),
      S('balloon', 470, 140, 32, 'balloons'), S('sign', 84, 300, 30, 'park sign'),
      S('lamp', 540, 226, 30, 'park lamp'), S('duck', 420, 330, 26, 'duck'),
      S('kite', 330, 92, 34, 'kite'), S('fountain', 300, 236, 36, 'fountain'),
    ],
    paint(c, t, v) {
      const rng = makeRng(this.seed);
      sky(c, '#8ec3e8', '#d8ecf7', '#fdf0d0');
      sun(c, 66, 52, 23);
      cloud(c, 300, 40, 0.85); cloud(c, 510, 58, 0.65);
      birds(c, t, 3);
      // kite
      const kx = 330 + Math.sin(t * 0.9) * 16, ky = 92 + Math.cos(t * 1.3) * 9;
      c.strokeStyle = 'rgba(58,65,87,0.55)'; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(392, 306); c.quadraticCurveTo(360, 200, kx, ky + 22); c.stroke();
      c.fillStyle = v.has('kite') ? '#57a773' : '#e4572e';
      c.beginPath(); c.moveTo(kx, ky - 26); c.lineTo(kx + 20, ky); c.lineTo(kx, ky + 30); c.lineTo(kx - 20, ky); c.closePath(); c.fill();
      c.fillStyle = '#f2c14e';
      c.beginPath(); c.moveTo(kx, ky - 26); c.lineTo(kx + 20, ky); c.lineTo(kx, ky); c.closePath(); c.fill();
      // skyline + trees
      for (const [x, h, w] of [[0, 120, 62], [510, 140, 70], [440, 96, 54]]) {
        c.fillStyle = '#a8bccd'; c.fillRect(x, 280 - h, w, h);
        c.fillStyle = 'rgba(255,255,255,0.6)';
        for (let wy = 280 - h + 12; wy < 266; wy += 20)
          for (let wx = x + 8; wx < x + w - 11; wx += 16) c.fillRect(wx, wy, 9, 11);
      }
      ground(c, 280, '#7fb069');
      c.fillStyle = '#e8dcc0';
      c.beginPath(); c.moveTo(0, 360); c.lineTo(210, 292); c.lineTo(390, 292); c.lineTo(600, 360); c.closePath(); c.fill();
      for (const [x, s] of [[70, 1.35], [140, 1.0], [478, 1.25], [548, 0.95]]) tree(c, x, 296, s);
      // fountain
      c.fillStyle = '#b8c4d4';
      c.beginPath(); c.ellipse(300, 282, 74, 17, 0, 0, 7); c.fill();
      c.fillStyle = '#5db8d6';
      c.beginPath(); c.ellipse(300, 278, 64, 13, 0, 0, 7); c.fill();
      c.fillStyle = '#9fb2c8'; c.fillRect(292, 232, 16, 44);
      c.beginPath(); c.ellipse(300, 232, 26, 8, 0, 0, 7); c.fill();
      if (!v.has('fountain')) {
        c.strokeStyle = 'rgba(120,200,235,0.85)'; c.lineWidth = 3; c.lineCap = 'round';
        for (const dx of [-34, -17, 0, 17, 34]) {
          const hgt = 34 - Math.abs(dx) * 0.45 + Math.sin(t * 6 + dx) * 3;
          c.beginPath(); c.moveTo(300, 226);
          c.quadraticCurveTo(300 + dx * 0.6, 226 - hgt, 300 + dx * 1.7, 272);
          c.stroke();
        }
        c.fillStyle = 'rgba(255,255,255,0.8)';
        for (let i = 0; i < 10; i++) {
          c.beginPath(); c.arc(262 + i * 8.5, 272 + Math.sin(t * 7 + i * 2) * 2.5, 2.2, 0, 7); c.fill();
        }
      }
      // bench + reader
      c.fillStyle = '#7a5230';
      c.fillRect(140, 282, 84, 7); c.fillRect(140, 262, 84, 6); c.fillRect(140, 272, 84, 6);
      c.fillStyle = '#3a4157'; c.fillRect(148, 289, 7, 20); c.fillRect(209, 289, 7, 20);
      person(c, 180, 292, 1.05, '#7b5ea7', '#3a4a6b', '#e8b48c', v.has('hat') ? null : '#e86a92');
      c.fillStyle = '#fdf6e3'; c.fillRect(188, 262, 22, 15);
      c.strokeStyle = '#b8a888'; c.lineWidth = 1.5; c.strokeRect(188, 262, 22, 15);
      dog(c, 300, 332, 1.05, '#8a6a4a', !v.has('dog'));
      person(c, 392, 310, 1.05, '#e4572e', '#3a4a6b', '#c98a5e', '#2e7d9b');
      balloons(c, 470, 140, t, v.has('balloon') ? ['#57a773', '#f2c14e', '#e86a92'] : ['#e86a92', '#f2c14e', '#4ea8de']);
      person(c, 470, 312, 0.9, '#f2c14e');
      // pond + duck
      c.fillStyle = '#5db8d6';
      c.beginPath(); c.ellipse(452, 338, 66, 15, 0, 0, 7); c.fill();
      if (!v.has('duck')) {
        const dx = 420 + Math.sin(t * 0.8) * 9;
        c.fillStyle = '#fdf6e3';
        c.beginPath(); c.ellipse(dx, 334, 15, 8.5, 0, 0, 7); c.fill();
        c.beginPath(); c.arc(dx + 13, 326, 6.5, 0, 7); c.fill();
        c.fillStyle = '#f2a33c';
        c.beginPath(); c.moveTo(dx + 19, 326); c.lineTo(dx + 27, 328); c.lineTo(dx + 19, 330); c.closePath(); c.fill();
        c.fillStyle = '#26303f'; c.beginPath(); c.arc(dx + 14.5, 324.5, 1.4, 0, 7); c.fill();
      }
      sign(c, 84, 330, v.has('sign') ? 'PARK 9' : 'PARK');
      lamp(c, 524, 300, !v.has('lamp'), t);
      flowers(c, rng, 316, 16);
    },
  },
  {
    id: 'farm', name: 'Farmyard', seed: 11111,
    slots: [
      S('barn-door', 150, 262, 34, 'barn door'), S('cow', 420, 296, 34, 'cow spots'),
      S('sign', 540, 296, 30, 'farm sign'), S('hat', 300, 216, 28, 'scarecrow hat'),
      S('eggs', 238, 330, 26, 'egg basket'), S('sunflower', 84, 262, 30, 'sunflowers'),
      S('tractor', 486, 322, 34, 'tractor wheel'), S('hen', 356, 330, 24, 'hen'),
    ],
    paint(c, t, v) {
      const rng = makeRng(this.seed);
      sky(c, '#7fb2dd', '#cfe3f2', '#fbeed3');
      sun(c, 524, 56, 25);
      cloud(c, 150, 44, 0.95); cloud(c, 360, 30, 0.6);
      birds(c, t, 3);
      hills(c, 206, '#8fbc72', rng, 22);
      ground(c, 262, '#a7c957');
      c.fillStyle = '#e8d9a8';
      c.beginPath(); c.moveTo(230, 360); c.lineTo(300, 282); c.lineTo(356, 282); c.lineTo(470, 360); c.closePath(); c.fill();
      // barn
      c.fillStyle = '#b5523c'; c.fillRect(70, 176, 160, 110);
      c.fillStyle = '#8a3f2c';
      c.beginPath(); c.moveTo(58, 178); c.lineTo(150, 118); c.lineTo(242, 178); c.closePath(); c.fill();
      c.fillStyle = '#fdf6e3'; c.fillRect(132, 140, 36, 30);
      c.strokeStyle = '#8a3f2c'; c.lineWidth = 3; c.strokeRect(132, 140, 36, 30);
      c.beginPath(); c.moveTo(132, 140); c.lineTo(168, 170); c.moveTo(168, 140); c.lineTo(132, 170); c.stroke();
      // big door with X brace (flaw removes the brace)
      c.fillStyle = '#9c4633'; c.fillRect(112, 222, 76, 64);
      c.strokeStyle = '#fdf6e3'; c.lineWidth = 5;
      c.strokeRect(112, 222, 76, 64);
      if (!v.has('barn-door')) {
        c.beginPath(); c.moveTo(112, 222); c.lineTo(188, 286); c.moveTo(188, 222); c.lineTo(112, 286); c.stroke();
      }
      c.fillStyle = '#fdf6e3'; c.fillRect(84, 196, 24, 24); c.fillRect(192, 196, 24, 24);
      // silo
      c.fillStyle = '#c8ccd4'; c.fillRect(238, 150, 40, 136);
      c.beginPath(); c.arc(258, 150, 20, Math.PI, 0); c.fill();
      c.fillStyle = 'rgba(0,0,0,0.12)';
      for (let y = 176; y < 286; y += 26) c.fillRect(238, y, 40, 3);
      // scarecrow
      c.strokeStyle = '#6b4a2f'; c.lineWidth = 5; c.lineCap = 'round';
      c.beginPath(); c.moveTo(300, 300); c.lineTo(300, 216); c.stroke();
      c.beginPath(); c.moveTo(268, 238); c.lineTo(332, 238); c.stroke();
      c.fillStyle = '#e4572e'; c.beginPath(); c.roundRect(284, 230, 32, 38, 6); c.fill();
      c.fillStyle = '#f2d492'; c.beginPath(); c.arc(300, 216, 13, 0, 7); c.fill();
      c.fillStyle = '#26303f';
      c.beginPath(); c.arc(295, 214, 1.8, 0, 7); c.arc(305, 214, 1.8, 0, 7); c.fill();
      c.strokeStyle = '#26303f'; c.lineWidth = 2;
      c.beginPath(); c.arc(300, 219, 6, 0.2, Math.PI - 0.2); c.stroke();
      if (!v.has('hat')) {
        c.fillStyle = '#f2c14e';
        c.beginPath(); c.ellipse(300, 206, 21, 5, 0, 0, 7); c.fill();
        c.beginPath(); c.roundRect(288, 190, 24, 17, 4); c.fill();
      }
      c.strokeStyle = '#f2d492'; c.lineWidth = 3;
      for (const hx of [268, 332]) for (let i = 0; i < 4; i++) {
        c.beginPath(); c.moveTo(hx, 238); c.lineTo(hx + (hx < 300 ? -8 : 8), 230 + i * 5); c.stroke();
      }
      // cow
      c.save(); c.translate(420, 318);
      c.fillStyle = '#fdf6e3';
      c.beginPath(); c.ellipse(0, -34, 46, 25, 0, 0, 7); c.fill();
      if (!v.has('cow')) {
        c.fillStyle = '#5d4a3a';
        c.beginPath(); c.ellipse(-18, -42, 15, 10, 0.4, 0, 7); c.fill();
        c.beginPath(); c.ellipse(16, -26, 12, 8, -0.3, 0, 7); c.fill();
        c.beginPath(); c.ellipse(2, -50, 9, 6, 0.2, 0, 7); c.fill();
      }
      c.fillStyle = '#fdf6e3';
      c.beginPath(); c.ellipse(52, -44, 15, 12, 0.2, 0, 7); c.fill();
      c.fillStyle = '#e8a8b8';
      c.beginPath(); c.ellipse(62, -36, 9, 7, 0.2, 0, 7); c.fill();
      c.fillStyle = '#5d4a3a';
      c.beginPath(); c.arc(59, -37, 1.8, 0, 7); c.arc(66, -35, 1.8, 0, 7); c.fill();
      c.fillStyle = '#26303f'; c.beginPath(); c.arc(48, -48, 2.2, 0, 7); c.fill();
      c.strokeStyle = '#e8dcc4'; c.lineWidth = 4; c.lineCap = 'round';
      c.beginPath(); c.moveTo(42, -56); c.quadraticCurveTo(36, -64, 30, -62); c.stroke();
      c.fillStyle = '#fdf6e3';
      for (const dx of [-34, -20, 26, 38]) c.fillRect(dx - 4, -18, 9, 18);
      c.fillStyle = '#5d4a3a';
      for (const dx of [-34, -20, 26, 38]) c.fillRect(dx - 4, -4, 9, 4);
      c.strokeStyle = '#e8dcc4'; c.lineWidth = 4;
      c.beginPath(); c.moveTo(-45, -44); c.quadraticCurveTo(-54, -24, -50, -8 + Math.sin(t * 2.6) * 3); c.stroke();
      c.restore();
      // tractor
      c.fillStyle = '#3e7d4e';
      c.beginPath(); c.roundRect(452, 292, 66, 26, 6); c.fill();
      c.fillRect(492, 262, 30, 34);
      c.fillStyle = '#bfe3f7'; c.fillRect(498, 268, 19, 20);
      c.fillStyle = '#26303f';
      c.beginPath(); c.arc(486, 324, v.has('tractor') ? 13 : 19, 0, 7); c.fill();
      c.beginPath(); c.arc(524, 330, 12, 0, 7); c.fill();
      c.fillStyle = '#c8ccd4';
      c.beginPath(); c.arc(486, 324, v.has('tractor') ? 6 : 9, 0, 7); c.fill();
      c.beginPath(); c.arc(524, 330, 5.5, 0, 7); c.fill();
      // sunflowers
      const heads = v.has('sunflower') ? [[64, 240], [104, 252]] : [[64, 240], [84, 226], [104, 252]];
      for (const [x, y] of heads) {
        c.strokeStyle = '#3e7d4e'; c.lineWidth = 4;
        c.beginPath(); c.moveTo(x, 306); c.quadraticCurveTo(x + 4, (y + 306) / 2, x, y + 12); c.stroke();
        c.fillStyle = '#f2c14e';
        for (let p = 0; p < 10; p++) {
          const a = p / 10 * Math.PI * 2;
          c.beginPath(); c.ellipse(x + Math.cos(a) * 13, y + Math.sin(a) * 13, 7, 4, a, 0, 7); c.fill();
        }
        c.fillStyle = '#6b4a2f'; c.beginPath(); c.arc(x, y, 10, 0, 7); c.fill();
      }
      // egg basket
      if (!v.has('eggs')) {
        c.fillStyle = '#a87c4f';
        c.beginPath(); c.moveTo(220, 326); c.lineTo(256, 326); c.lineTo(250, 346); c.lineTo(226, 346); c.closePath(); c.fill();
        c.fillStyle = '#fdf6e3';
        for (const [ex, ey] of [[230, 322], [242, 320], [236, 315]]) {
          c.beginPath(); c.ellipse(ex, ey, 6, 7.5, 0, 0, 7); c.fill();
        }
      }
      // hen
      if (!v.has('hen')) {
        const hx = 356 + Math.sin(t * 1.1) * 6;
        c.fillStyle = '#fdf6e3';
        c.beginPath(); c.ellipse(hx, 330, 14, 10, -0.15, 0, 7); c.fill();
        c.beginPath(); c.arc(hx + 12, 320, 6.5, 0, 7); c.fill();
        c.fillStyle = '#d94f3d';
        c.beginPath(); c.arc(hx + 10, 313, 3.4, 0, 7); c.arc(hx + 15, 314, 3, 0, 7); c.fill();
        c.fillStyle = '#f2a33c';
        c.beginPath(); c.moveTo(hx + 18, 320); c.lineTo(hx + 25, 322); c.lineTo(hx + 18, 324); c.closePath(); c.fill();
        c.strokeStyle = '#f2a33c'; c.lineWidth = 2.4;
        c.beginPath(); c.moveTo(hx - 4, 339); c.lineTo(hx - 4, 346); c.moveTo(hx + 5, 339); c.lineTo(hx + 5, 346); c.stroke();
      }
      fence(c, 330, 292, 110);
      sign(c, 540, 326, v.has('sign') ? 'EGGS' : 'FARM');
      flowers(c, rng, 330, 10);
    },
  },
  {
    id: 'pier', name: 'Fishing Pier', seed: 12112,
    slots: [
      S('bucket', 180, 322, 26, 'fish bucket'), S('sign', 84, 262, 30, 'pier sign'),
      S('stripe', 420, 252, 34, 'boat stripe'), S('pelican', 520, 190, 30, 'pelican'),
      S('lantern', 300, 226, 28, 'pier lantern'), S('crate', 250, 326, 28, 'fish crate'),
      S('flag', 556, 130, 30, 'harbor flag'), S('rod', 356, 262, 32, 'fishing rod'),
    ],
    paint(c, t, v) {
      const rng = makeRng(this.seed);
      sky(c, '#f2b880', '#f7d9ae', '#fdeeda');
      sun(c, 110, 84, 28, '#ffcf8a');
      cloud(c, 340, 48, 0.9, 'rgba(255,244,230,0.92)');
      cloud(c, 520, 84, 0.6, 'rgba(255,244,230,0.85)');
      birds(c, t, 4, '#7a5a44');
      hills(c, 208, '#9a8a72', rng, 18);
      water(c, 230, '#4e8fb8', '#2e6390', t);
      // sun glitter path
      c.fillStyle = 'rgba(255,205,130,0.5)';
      for (let i = 0; i < 14; i++) {
        const gy = 238 + i * 8.5, gw = 16 + i * 4.5;
        c.fillRect(110 - gw / 2 + Math.sin(t * 2.4 + i * 1.7) * 7, gy, gw, 3);
      }
      boat(c, 420, 272, 1.0, '#3f6d8e', '#fdf6e3', v.has('stripe') ? '#57a773' : '#c94f42', t);
      boat(c, 150, 252, 0.6, '#b5523c', '#f6ead2', null, t + 2);
      // pier deck
      c.fillStyle = '#8a6a4a'; c.fillRect(0, 296, PW, 14);
      c.fillStyle = '#75573c';
      for (let x = 0; x < PW; x += 34) c.fillRect(x, 296, 3, 14);
      for (let x = 24; x < PW; x += 76) c.fillRect(x, 310, 10, 50);
      // posts with lanterns
      for (const px of [300, 470]) {
        c.fillStyle = '#6b4a2f'; c.fillRect(px - 3, 226, 7, 72);
      }
      if (!v.has('lantern')) lamp(c, 284, 298, true, t);
      lamp(c, 454, 298, true, t + 1);
      // pelican on post
      c.fillStyle = '#6b4a2f'; c.fillRect(516, 196, 9, 100);
      if (!v.has('pelican')) {
        c.fillStyle = '#f4f6f8';
        c.beginPath(); c.ellipse(520, 182, 19, 12, -0.15, 0, 7); c.fill();
        c.strokeStyle = '#f4f6f8'; c.lineWidth = 7; c.lineCap = 'round';
        c.beginPath(); c.moveTo(534, 178); c.quadraticCurveTo(544, 162, 538, 152); c.stroke();
        c.beginPath(); c.arc(538, 150, 7.5, 0, 7); c.fill();
        c.fillStyle = '#f2a33c';
        c.beginPath(); c.moveTo(544, 148); c.lineTo(572, 156); c.lineTo(545, 158); c.closePath(); c.fill();
        c.fillStyle = '#26303f'; c.beginPath(); c.arc(540, 148, 1.8, 0, 7); c.fill();
        c.fillStyle = '#d8dee6';
        c.beginPath(); c.ellipse(514, 180, 13, 7.5, -0.3, 0, 7); c.fill();
      }
      // fisher with rod
      person(c, 356, 298, 1.1, '#2e7d9b', '#5d4037', '#c98a5e', '#f2c14e');
      if (!v.has('rod')) {
        const bend = Math.sin(t * 1.8) * 4;
        c.strokeStyle = '#5d4037'; c.lineWidth = 3.2; c.lineCap = 'round';
        c.beginPath(); c.moveTo(364, 262);
        c.quadraticCurveTo(404, 224 + bend, 448, 210 + bend * 1.6); c.stroke();
        c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 1.4;
        c.beginPath(); c.moveTo(448, 210 + bend * 1.6); c.lineTo(448, 292); c.stroke();
        c.fillStyle = '#d94f3d'; c.beginPath(); c.arc(448, 288, 4, 0, 7); c.fill();
      }
      person(c, 120, 298, 1.05, '#e86a92', '#3a4a6b', '#e8b48c', null, t * 2.8);
      // fish bucket
      if (!v.has('bucket')) {
        c.fillStyle = '#57a773';
        c.beginPath(); c.moveTo(164, 310); c.lineTo(196, 310); c.lineTo(191, 338); c.lineTo(169, 338); c.closePath(); c.fill();
        c.fillStyle = '#9fd8e8'; c.beginPath(); c.ellipse(180, 310, 16, 4.5, 0, 0, 7); c.fill();
        c.fillStyle = '#c8ccd4';
        c.beginPath(); c.ellipse(176, 306, 10, 4.5, -0.5, 0, 7); c.fill();
        c.beginPath(); c.moveTo(186, 300); c.lineTo(194, 294); c.lineTo(192, 304); c.closePath(); c.fill();
      }
      // fish crate
      c.fillStyle = '#a87c4f'; c.fillRect(228, 306, 46, 26);
      c.strokeStyle = '#7a5c3e'; c.lineWidth = 2; c.strokeRect(228, 306, 46, 26);
      if (!v.has('crate')) {
        c.fillStyle = '#b8c4d4';
        for (const [fx, fy, a] of [[242, 302, -0.4], [258, 300, 0.3], [250, 296, 0]]) {
          c.save(); c.translate(fx, fy); c.rotate(a);
          c.beginPath(); c.ellipse(0, 0, 12, 4.8, 0, 0, 7); c.fill();
          c.beginPath(); c.moveTo(11, 0); c.lineTo(18, -5); c.lineTo(18, 5); c.closePath(); c.fill();
          c.restore();
        }
      }
      // coiled rope + net
      c.strokeStyle = '#c9b18c'; c.lineWidth = 4;
      for (let i = 0; i < 3; i++) { c.beginPath(); c.ellipse(520, 330 - i * 5, 20 - i * 4, 6.5, 0, 0, 7); c.stroke(); }
      flag(c, 556, 196, 66, '#e4572e', t, v.has('flag'));
      sign(c, 84, 296, v.has('sign') ? 'PIER 8' : 'PIER 6');
      cat(c, 452, 332, 0.95, '#3a3a46');
    },
  },
  {
    id: 'lake', name: 'Mountain Lake', seed: 13113,
    slots: [
      S('window', 132, 262, 26, 'cabin window'), S('canoe', 330, 316, 34, 'canoe color'),
      S('pine', 520, 238, 32, 'lone pine'), S('sign', 220, 322, 30, 'lake sign'),
      S('tent', 452, 292, 34, 'tent'), S('fire', 262, 322, 28, 'campfire'),
      S('eagle', 300, 84, 32, 'eagle'), S('dock', 150, 322, 30, 'dock lantern'),
    ],
    paint(c, t, v) {
      const rng = makeRng(this.seed);
      sky(c, '#6fa8d8', '#bcd9f0', '#f2e4c4');
      sun(c, 84, 58, 24);
      cloud(c, 300, 42, 0.9); cloud(c, 500, 66, 0.65);
      mountains(c, 238, '#6e87a8');
      hills(c, 246, '#4e7a5e', rng, 20);
      // eagle
      if (!v.has('eagle')) {
        const ex = 300 + Math.sin(t * 0.4) * 60, ey = 84 + Math.cos(t * 0.55) * 12;
        const flap = Math.sin(t * 3.2) * 7;
        c.fillStyle = '#5d4630';
        c.beginPath(); c.ellipse(ex, ey, 13, 6, 0, 0, 7); c.fill();
        c.beginPath();
        c.moveTo(ex - 4, ey); c.quadraticCurveTo(ex - 30, ey - 14 - flap, ex - 46, ey - 4 - flap);
        c.quadraticCurveTo(ex - 26, ey + 2, ex - 4, ey + 4); c.closePath(); c.fill();
        c.beginPath();
        c.moveTo(ex + 4, ey); c.quadraticCurveTo(ex + 30, ey - 14 - flap, ex + 46, ey - 4 - flap);
        c.quadraticCurveTo(ex + 26, ey + 2, ex + 4, ey + 4); c.closePath(); c.fill();
        c.fillStyle = '#fdf6e3'; c.beginPath(); c.arc(ex + 14, ey - 2, 5.5, 0, 7); c.fill();
        c.fillStyle = '#f2a33c';
        c.beginPath(); c.moveTo(ex + 19, ey - 3); c.lineTo(ex + 26, ey); c.lineTo(ex + 19, ey + 2); c.closePath(); c.fill();
      } else birds(c, t, 2);
      water(c, 268, '#4e94c4', '#2e6390', t);
      // mountain reflection shimmer
      c.fillStyle = 'rgba(255,255,255,0.35)';
      for (let i = 0; i < 12; i++) c.fillRect(60 + i * 42 + Math.sin(t * 2 + i) * 6, 282 + (i % 4) * 16, 26, 2.6);
      // shore
      c.fillStyle = '#5e8a5e';
      c.beginPath(); c.moveTo(0, 360); c.lineTo(0, 300);
      c.quadraticCurveTo(200, 282, 420, 300); c.quadraticCurveTo(540, 310, 600, 300);
      c.lineTo(600, 360); c.closePath(); c.fill();
      // cabin
      house(c, 84, 306, 96, 66, '#a87c5a', '#6e4a34', !v.has('window'));
      c.fillStyle = '#6e5a4a'; c.fillRect(156, 214, 16, 30);
      // dock
      c.fillStyle = '#8a6a4a'; c.fillRect(196, 306, 120, 9);
      for (let x = 208; x < 316; x += 36) c.fillRect(x, 306, 8, 34);
      if (!v.has('dock')) lamp(c, 300, 306, true, t);
      // canoe
      c.save(); c.translate(330, 322 + Math.sin(t * 1.5) * 2);
      c.fillStyle = v.has('canoe') ? '#57a773' : '#c94f42';
      c.beginPath();
      c.moveTo(-52, 0); c.quadraticCurveTo(0, 17, 52, 0);
      c.quadraticCurveTo(30, -7, 0, -7); c.quadraticCurveTo(-30, -7, -52, 0);
      c.closePath(); c.fill();
      c.fillStyle = '#8a6a4a'; c.fillRect(-30, -8, 60, 4);
      c.restore();
      person(c, 330, 318, 0.85, '#f2c14e', '#3a4a6b', '#c98a5e', '#c94f42');
      // tent + fire
      if (!v.has('tent')) {
        c.fillStyle = '#e07a3f';
        c.beginPath(); c.moveTo(404, 318); c.lineTo(452, 258); c.lineTo(500, 318); c.closePath(); c.fill();
        c.fillStyle = 'rgba(0,0,0,0.16)';
        c.beginPath(); c.moveTo(452, 258); c.lineTo(500, 318); c.lineTo(452, 318); c.closePath(); c.fill();
        c.fillStyle = '#3a2c20';
        c.beginPath(); c.moveTo(436, 318); c.lineTo(452, 282); c.lineTo(468, 318); c.closePath(); c.fill();
      }
      if (!v.has('fire')) {
        const fl = 1 + Math.sin(t * 10) * 0.15;
        c.fillStyle = '#e4572e';
        c.beginPath(); c.moveTo(248, 330); c.quadraticCurveTo(262, 298 * fl + 6, 276, 330); c.closePath(); c.fill();
        c.fillStyle = '#f2a33c';
        c.beginPath(); c.moveTo(254, 330); c.quadraticCurveTo(262, 310 * fl + 5, 270, 330); c.closePath(); c.fill();
        c.strokeStyle = '#5d4037'; c.lineWidth = 5; c.lineCap = 'round';
        c.beginPath(); c.moveTo(246, 334); c.lineTo(278, 328); c.stroke();
      }
      for (const [x, s] of [[36, 1.3], [216, 1.0], [566, 1.25]]) tree(c, x, 312, s, '#2f5d43', '#4a3626', false);
      if (!v.has('pine')) tree(c, 520, 300, 1.5, '#2f5d43', '#4a3626', false);
      sign(c, 220, 352, v.has('sign') ? 'LAKE 2' : 'LAKE');
      flowers(c, rng, 334, 12);
    },
  },
  {
    id: 'fair', name: 'Night Fair', seed: 14114,
    slots: [
      S('cabin', 150, 150, 40, 'wheel cabin'), S('lights', 340, 84, 36, 'string lights'),
      S('sign', 470, 150, 32, 'fair sign'), S('balloon', 540, 230, 30, 'balloons'),
      S('horse', 400, 292, 32, 'carousel horse'), S('booth', 96, 286, 34, 'ticket booth'),
      S('moon', 540, 58, 28, 'moon'), S('popcorn', 250, 306, 28, 'popcorn cart'),
    ],
    paint(c, t, v) {
      const rng = makeRng(this.seed);
      sky(c, '#232a4e', '#3d4470', '#7a5a7e');
      stars(c, rng, 80, 200);
      if (!v.has('moon')) moon(c, 540, 58, 21);
      hills(c, 262, '#2c3554', rng, 18);
      ground(c, 300, '#3a4066');
      c.fillStyle = '#323a5e';
      for (let x = 0; x < PW; x += 48) c.fillRect(x, 300 + ((x / 48) % 3) * 18, 42, 5);
      // ferris wheel
      const wx = 150, wy = 168, wr = 104;
      c.strokeStyle = '#8a93b8'; c.lineWidth = 5;
      c.beginPath(); c.moveTo(wx, wy); c.lineTo(wx - 52, 306); c.moveTo(wx, wy); c.lineTo(wx + 52, 306); c.stroke();
      c.lineWidth = 3.5;
      c.beginPath(); c.arc(wx, wy, wr, 0, 7); c.stroke();
      c.beginPath(); c.arc(wx, wy, wr * 0.72, 0, 7); c.stroke();
      const cabinCols = ['#e86a92', '#f2c14e', '#4ea8de', '#7fb069', '#e4572e', '#b388eb'];
      for (let i = 0; i < 10; i++) {
        const a = t * 0.14 + i * Math.PI / 5;
        const cxp = wx + Math.cos(a) * wr, cyp = wy + Math.sin(a) * wr;
        c.strokeStyle = 'rgba(200,210,235,0.7)'; c.lineWidth = 2;
        c.beginPath(); c.moveTo(wx, wy); c.lineTo(cxp, cyp); c.stroke();
        const col = v.has('cabin') && i === 2 ? '#fdf6e3' : cabinCols[i % 6];
        c.fillStyle = col;
        c.beginPath(); c.roundRect(cxp - 13, cyp - 2, 26, 20, 6); c.fill();
        c.fillStyle = 'rgba(255,255,255,0.75)'; c.fillRect(cxp - 8, cyp + 3, 16, 7);
        c.fillStyle = '#ffd97a';
        c.beginPath(); c.arc(wx + Math.cos(a + 0.31) * wr, wy + Math.sin(a + 0.31) * wr, 3.2, 0, 7); c.fill();
      }
      c.fillStyle = '#ffd97a'; c.beginPath(); c.arc(wx, wy, 9, 0, 7); c.fill();
      // string lights
      c.strokeStyle = 'rgba(220,225,245,0.6)'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(250, 60); c.quadraticCurveTo(400, 112, 570, 62); c.stroke();
      const bulbCols = ['#ffd97a', '#e86a92', '#4ea8de', '#7fb069'];
      for (let i = 0; i < 11; i++) {
        const bx = 268 + i * 29, by = 68 + Math.sin(i / 10 * Math.PI) * 24;
        const col = v.has('lights') && i % 3 === 0 ? '#3a4066' : bulbCols[i % 4];
        if (col !== '#3a4066') {
          const g = c.createRadialGradient(bx, by + 7, 1, bx, by + 7, 14);
          g.addColorStop(0, col); g.addColorStop(1, 'rgba(255,255,255,0)');
          c.globalAlpha = 0.55; c.fillStyle = g;
          c.beginPath(); c.arc(bx, by + 7, 14, 0, 7); c.fill();
          c.globalAlpha = 1;
        }
        c.fillStyle = col;
        c.beginPath(); c.arc(bx, by + 7, 4.2, 0, 7); c.fill();
      }
      sign(c, 470, 180, v.has('sign') ? 'FAIR!' : 'FAIR');
      // carousel
      c.fillStyle = '#7b5ea7';
      c.beginPath(); c.moveTo(322, 216); c.lineTo(400, 168); c.lineTo(478, 216); c.closePath(); c.fill();
      c.fillStyle = '#e86a92';
      for (let i = 0; i < 6; i++) {
        c.beginPath();
        c.moveTo(400, 168);
        c.lineTo(322 + i * 26, 216); c.lineTo(348 + i * 26, 216);
        c.closePath(); if (i % 2) c.fill();
      }
      c.fillStyle = '#ffd97a'; c.beginPath(); c.arc(400, 164, 6, 0, 7); c.fill();
      c.fillStyle = '#5d4a7a'; c.fillRect(330, 216, 140, 10);
      c.fillStyle = '#8a93b8'; c.fillRect(394, 226, 12, 74);
      const horseCols = ['#fdf6e3', '#e8a87c', '#b8c4d4'];
      for (let i = 0; i < 3; i++) {
        const hx = 352 + i * 48, hy = 282 + Math.sin(t * 2.6 + i * 2.1) * 7;
        c.strokeStyle = '#c8ccd4'; c.lineWidth = 3;
        c.beginPath(); c.moveTo(hx, 226); c.lineTo(hx, 306); c.stroke();
        if (v.has('horse') && i === 1) continue;
        c.fillStyle = horseCols[i];
        c.beginPath(); c.ellipse(hx, hy, 19, 10, 0, 0, 7); c.fill();
        c.beginPath(); c.ellipse(hx + 19, hy - 10, 8, 6, 0.5, 0, 7); c.fill();
        c.fillStyle = '#e86a92'; c.fillRect(hx - 8, hy - 13, 16, 8);
        c.strokeStyle = horseCols[i]; c.lineWidth = 4.5; c.lineCap = 'round';
        for (const dx of [-13, -6, 9, 15]) {
          c.beginPath(); c.moveTo(hx + dx, hy + 7); c.lineTo(hx + dx + (dx < 0 ? -4 : 4), hy + 20); c.stroke();
        }
        c.beginPath(); c.moveTo(hx - 18, hy - 4); c.quadraticCurveTo(hx - 27, hy + 6, hx - 24, hy + 16); c.stroke();
      }
      c.fillStyle = '#5d4a7a'; c.fillRect(322, 306, 156, 10);
      // ticket booth
      c.fillStyle = '#e8dcc4'; c.fillRect(62, 248, 68, 58);
      for (let i = 0; i < 5; i++) {
        c.fillStyle = i % 2 ? '#fdf6e3' : (v.has('booth') ? '#2e7d9b' : '#c94f42');
        c.beginPath();
        c.moveTo(56 + i * 16, 248); c.lineTo(72 + i * 16, 248); c.lineTo(68 + i * 16, 228); c.lineTo(60 + i * 16, 228);
        c.closePath(); c.fill();
      }
      c.fillStyle = '#3a2c20'; c.fillRect(78, 262, 36, 30);
      c.fillStyle = '#ffd97a'; c.font = 'bold 13px system-ui, sans-serif';
      c.textAlign = 'center'; c.fillText('TIX', 96, 258);
      person(c, 96, 306, 0.9, '#f2c14e');
      // popcorn cart
      if (!v.has('popcorn')) {
        c.fillStyle = '#c94f42'; c.fillRect(222, 282, 56, 34);
        c.fillStyle = 'rgba(200,230,245,0.85)'; c.fillRect(228, 256, 44, 28);
        c.fillStyle = '#fdf6e3';
        for (let i = 0; i < 9; i++) {
          c.beginPath(); c.arc(234 + (i % 5) * 9, 276 - Math.floor(i / 5) * 9, 5, 0, 7); c.fill();
        }
        c.fillStyle = '#3a4157';
        c.beginPath(); c.arc(236, 322, 8, 0, 7); c.arc(266, 322, 8, 0, 7); c.fill();
        c.fillStyle = '#ffd97a'; c.font = 'bold 11px system-ui, sans-serif';
        c.fillText('POP', 250, 302);
      }
      balloons(c, 540, 230, t, v.has('balloon') ? ['#57a773', '#e86a92', '#f2c14e'] : ['#e86a92', '#f2c14e', '#4ea8de']);
      person(c, 540, 314, 1, '#4ea8de', '#3a4a6b', '#c98a5e', '#f2c14e', t * 2.6);
      person(c, 300, 318, 0.95, '#e86a92');
      lamp(c, 186, 318, true, t);
    },
  },
];
