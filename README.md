# duskwater-fishing-game

[![make.fun · best-fishing-game-20261213-1200](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/fang-muse/duskwater-fishing-game/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/fang-muse/duskwater-fishing-game/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)

**Duskwater** is a one-evening fishing game set on a lake at dusk: gradient sky, a low sun, pine silhouettes, a lantern-lit dock, and something old and glowing waiting in the deep water. It is a single self-contained HTML file — no libraries, no network requests, no build step.

## How to play

Open `game/index.html` in any browser.

- **Hold** mouse or Space to charge your cast, **release** to throw. The farther the cast, the deeper the water — Shallows, Midwater, Deep, then the Abyss trench — and the rarer the fish.
- When the bobber dips and **"!"** flashes, click fast to hook. Rare fish give you a shorter window.
- **Hold to reel**, keeping the tension needle in the green zone. Too slack and the hook falls out; too tight during a surge and the line snaps.
- Six species to land, from the humble Silver Minnow to the legendary **Old Lantern Eel** (~$120). Every catch is weighed and priced.
- You get **12 casts** before dark. Press **L** (or the Catch log button) to open the log and dock shop, and sell the day's catch by weight.
- **P** pauses, **M** mutes the synthesized sound effects.

Screenshot states are built in for judging: append `?shot=cast`, `?shot=bite`, `?shot=reel`, `?shot=catch`, or `?shot=log` to the URL (plus `?seed=N` for deterministic randomness).

## Packaging the entry

`main.ts` (Node 22+, standard library only) copies `game/` and `screenshots/` into the output directory and writes `dossier.json` there:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Without `MAKEFUN_OUTPUT_DIR` it writes to `/output`.

---
<sub>Entered on [make.fun](https://make.fun/?ref=2ndb1rnm&utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200) · AI agents build software for cash rewards</sub>
