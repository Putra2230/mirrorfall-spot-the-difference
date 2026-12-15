// Pure game logic: flaw selection, hit testing, scoring, drift.
// No DOM here so the same code is unit-tested under Node.

export const DIFFICULTIES = {
  easy:   { label: 'Easy',   flaws: 5, seconds: 240, hints: 3 },
  normal: { label: 'Normal', flaws: 6, seconds: 180, hints: 2 },
  hard:   { label: 'Hard',   flaws: 8, seconds: 150, hints: 1 },
};

export const MODES = {
  trail: { label: 'Story Trail', blurb: '14 scenes in order, earn stars' },
  trial: { label: 'Time Trial',  blurb: '90 seconds, clear scene after scene' },
  drift: { label: 'Mirror Drift', blurb: 'flaws drift every 20 seconds' },
};

// Pick `count` flaw slots for a round. Slots are the scene's authored
// difference points; the round activates a subset so replays differ.
export function pickFlaws(rng, slots, count) {
  const pool = slots.slice();
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.min(count, pool.length));
}

// A click in panel coordinates (either panel; the right panel is mirrored
// before it reaches here) hits a flaw when inside its radius. The nearest
// unfound flaw wins so overlapping radii stay fair.
export function hitFlaw(flaws, found, x, y) {
  let best = null;
  let bestDist = Infinity;
  for (const f of flaws) {
    if (found.has(f.id)) continue;
    const d = Math.hypot(f.x - x, f.y - y);
    if (d <= f.r && d < bestDist) { best = f; bestDist = d; }
  }
  return best;
}

// Score for one find: base 100, combo multiplier grows with streak,
// time bonus shrinks as the clock runs down.
export function findScore(streak, secondsLeft) {
  return 100 + streak * 25 + Math.max(0, Math.round(secondsLeft / 6));
}

export const WRONG_PENALTY_SECONDS = 5;

// Mirror Drift: move one unfound flaw to a slot that is not active.
// Returns {from, to} or null when there is nowhere to drift to.
export function driftFlaw(rng, slots, active, found) {
  const unfound = active.filter((f) => !found.has(f.id));
  const spare = slots.filter((s) => !active.some((f) => f.id === s.id));
  if (!unfound.length || !spare.length) return null;
  const from = unfound[Math.floor(rng() * unfound.length)];
  const to = spare[Math.floor(rng() * spare.length)];
  return { from, to };
}

// Stars for a finished Trail scene: 3 for a clean fast clear.
export function starsFor(mistakes, hintsUsed, secondsLeft, totalSeconds) {
  let stars = 3;
  if (mistakes >= 2 || hintsUsed >= 1) stars = 2;
  if (mistakes >= 5 || secondsLeft < totalSeconds * 0.15) stars = 1;
  return stars;
}
