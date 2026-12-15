# mirrorfall-spot-the-difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Putra2230/mirrorfall-spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Putra2230/mirrorfall-spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**MIRRORFALL: the right world is a reflection — spot what the mirror got wrong. 14 living scenes, 112 mirror flaws, 3 modes.**

A spot-the-difference game with a twist: the right picture is not a copy, it is a
mirror image. Every scene is painted live on canvas — ferris wheels turn, campfires
flicker, gulls flap, snow falls — identically on both sides, except for a handful of
authored "flaws" the mirror got wrong: a missing cat, a swapped pier number, a sail
that gained a stripe. Click a flaw on either side; wrong clicks cost 5 seconds.

- **14 scenes** — Harbor Dawn, Market Street, Forest Camp, Lighthouse Point, Train
  Station, Rooftop Garden, Beach Umbrellas, Snow Cabin, Desert Oasis, City Park,
  Farmyard, Fishing Pier, Mountain Lake, Night Fair — each with 8 authored flaw
  slots (112 in all), drawn from shared painting primitives, no image assets.
- **3 modes** — Story Trail (14 scenes in order, star ratings), Time Trial
  (90 seconds, clear scene after scene), and Mirror Drift, where every 20 seconds
  an unfound flaw drifts to a new hiding place.
- **3 difficulties** — 5 / 6 / 8 flaws per round, hint system, streak scoring,
  synthesized sound effects, keyboard shortcuts (H hint, M mute, Esc menu).

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # hand-in: copies game/ + screenshots/, writes dossier.json
node test/logic.test.mjs                              # logic + scene-data tests
```

To play, serve `game/` with any static HTTP server and open `game/index.html`
in desktop Chrome. No network requests, no build step, no dependencies.

---

<sub>Entered on [make.fun](https://make.fun/?ref=y42a41xa&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
