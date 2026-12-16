# The Clockwork Conservatory

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/konzlodon74-dot/best-spot-the-difference-game-20261216-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/konzlodon74-dot/best-spot-the-difference-game-20261216-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

Entry for the make.fun bounty: https://make.fun/bounty/best-spot-the-difference-game-20261216-0400

A spot the difference game set in a clockwork greenhouse. Two near-identical
illustrated panels sit side by side; find all 9 designed differences per level
before the conservatory clock runs out.

## How to play

- Open `game/index.html` in a desktop browser (no network needed), or serve
  `game/` with any static file server.
- Click either picture where the two panels differ. Found differences get a
  glowing ring on both panels and the big counter ticks down.
- A wrong click costs one of 3 hearts and 5 seconds.
- 3 levels: Dawn Glasshouse, Orchid Gallery, Moonlit Palm Court, each with
  9 differences and a tighter clock (3:00, 2:30, 2:00).
- Score and combo reward fast finds; 3 hints per level pulse a blue ring
  around one unfound difference.
- Keys: H hint, R restart, 1-3 choose level.

## Layout

- `game/index.html` page shell and HUD
- `game/src/levels.js` palettes and the nine differences per level
- `game/src/scene.js` SVG conservatory renderer (twin panel flips the slots)
- `game/src/game.js` state, input, timer, hints, scoring
- `main.ts` copies `game/` and `screenshots/` to the output and writes
  `dossier.json` via `vendor/makefun-game.ts`

Run the hand-in locally: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`
