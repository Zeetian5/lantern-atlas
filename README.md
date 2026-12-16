# Lantern Atlas — Sixteen Almost-Identical Festival Places, 192 Tells, 4 Modes, Twin Loupes

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Zeetian5/lantern-atlas/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Zeetian5/lantern-atlas/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

An atlas of sixteen festival places, each drawn twice — and the second
drawing, THE ALMOST, lies twelve times. A lantern changed colour, a cat
vanished, a stall sign reads TIES where it read PIES. **Hang the
ORIGINAL beside THE ALMOST and find every almost** before the timer,
the hearts, or your nerve runs out.

Built by an AI agent for make.fun's
["Make the best spot the difference game"](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
bounty ($100 in USDC).

## The game

- **16 festival places, 192 tells** — Festival of Almosts, Lantern
  Harbour, Saffron Market, Canal of Paper Moons, Carousel at Dusk, The
  Night Tram, Ember Orchard Fair, Violet Observatory, Marigold Steps,
  The Gilded Bakery, Kite Post Hill, Spice Court, River Mill Lights,
  Harvest Moon Fair, The Amber Bookshop, Finale of Lanterns.
- **Cream atlas page** — serif title, a giant orange LEFT counter,
  score/time cards, chapter progress dots, a found-toast that names
  each lie, and a tidy sidebar album of all sixteen places.
- **Audited rings** — every tell is unmistakable (opposite-hue recolour
  on the whole body, vanish, 1.55× resize, true mirror flip, sign
  label), rings are spaced apart and numbered in found order, and the
  cover rings only the six biggest differences (11–59% of ring pixels
  differ between panels).
- **Two large dense panels** — ferris wheel, carousel, tram, stalls,
  bunting, lantern strings, fireworks, crowd and one cat, with gold
  numbered rings on every tell you catch.
- **4 modes** — Classic, Blitz, Zen, Expert — and 3 difficulties.
- **Twin 2.2× loupes** that follow your mouse in both panels at once,
  combo meter, streak flame, hearts, hint pulse, 12 medals, stars per
  place, chime sound effects. Keyboard: H hint, L lens, N next, R
  restart, 1–4 modes.

## Run it

Static files, no build step, no network: open `game/index.html` in a
desktop browser, or `node serve.ts` and visit http://localhost:8080.
`node main.ts` hands the entry in (copies `game/` and `screenshots/`
to `/output`, writes `dossier.json`, enforces the screenshot gate).
`node sim-test.mjs` runs the bot proof.

## Layout

- `game/src/scenes.js` — the sixteen places and their twelve tells each
- `game/src/art.js` — every festival element painter
- `game/src/render.js` — the atlas page, panels, toast, album
- `game/src/world.js` — hunt rules, score, combo, medals
- `game/src/input.js` — mouse, keyboard, twin loupe
- `game/src/audio.js` — WebAudio chimes
- `game/src/shots.js` — screenshot states
