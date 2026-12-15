// Node tests for MIRRORFALL logic + scene data. Run: node test/logic.test.mjs
import assert from 'node:assert';
import { SCENES } from '../game/src/scenes.js';
import { PW, PH } from '../game/src/art.js';
import { DIFFICULTIES, pickFlaws, hitFlaw, findScore, driftFlaw, starsFor } from '../game/src/logic.js';
import { makeRng } from '../game/src/rng.js';

let passed = 0;
const ok = (name, fn) => { fn(); passed++; console.log('ok -', name); };

ok('14 scenes, 112 flaw slots', () => {
  assert.equal(SCENES.length, 14);
  assert.equal(SCENES.reduce((n, s) => n + s.slots.length, 0), 112);
});

ok('every slot inside the panel with a fair radius', () => {
  for (const s of SCENES) for (const f of s.slots) {
    assert.ok(f.x >= 0 && f.x <= PW && f.y >= 0 && f.y <= PH, `${s.id}/${f.id} in bounds`);
    assert.ok(f.r >= 20 && f.r <= 44, `${s.id}/${f.id} radius fair`);
    assert.ok(f.label.length > 2);
  }
});

ok('slot ids unique per scene', () => {
  for (const s of SCENES) assert.equal(new Set(s.slots.map((f) => f.id)).size, s.slots.length);
});

ok('difficulty flaw counts fit every scene', () => {
  for (const d of Object.values(DIFFICULTIES))
    for (const s of SCENES) assert.ok(d.flaws <= s.slots.length);
});

ok('pickFlaws returns distinct slots', () => {
  const picked = pickFlaws(makeRng(42), SCENES[0].slots, 6);
  assert.equal(picked.length, 6);
  assert.equal(new Set(picked.map((f) => f.id)).size, 6);
});

ok('hitFlaw finds nearest unfound, ignores found and misses', () => {
  const flaws = SCENES[0].slots.slice(0, 3);
  const f0 = flaws[0];
  assert.equal(hitFlaw(flaws, new Set(), f0.x, f0.y).id, f0.id);
  assert.equal(hitFlaw(flaws, new Set([f0.id]), f0.x, f0.y), null);
  assert.equal(hitFlaw(flaws, new Set(), 2, 2), null);
});

ok('scoring grows with streak and time', () => {
  assert.ok(findScore(3, 120) > findScore(0, 120));
  assert.ok(findScore(0, 120) > findScore(0, 10));
});

ok('drift moves an unfound flaw to a spare slot', () => {
  const slots = SCENES[0].slots;
  const active = slots.slice(0, 6);
  const move = driftFlaw(makeRng(7), slots, active, new Set([active[0].id]));
  assert.ok(move);
  assert.ok(!active.some((f) => f.id === move.to.id));
  assert.notEqual(move.from.id, active[0].id);
});

ok('stars reward clean fast clears', () => {
  assert.equal(starsFor(0, 0, 150, 180), 3);
  assert.equal(starsFor(3, 0, 90, 180), 2);
  assert.equal(starsFor(9, 2, 10, 180), 1);
});

console.log(`\n${passed} tests passed`);
