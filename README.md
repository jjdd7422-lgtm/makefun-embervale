# Embervale — Open World Quest

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/jjdd7422-lgtm/makefun-embervale/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/jjdd7422-lgtm/makefun-embervale/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

<!-- TODO before submitting: replace jjdd7422-lgtm/makefun-embervale in the rank and reward
     badge URLs above with the GitHub owner and repository name. The
     repo_readme check refuses a README that still holds a placeholder. -->

The Star Crystals that light Embervale have scattered across the village, the
whispering forest, the mirror lake and the ember mountains. Explore the open
world on foot, talk to the villagers for hints, recover all 12 crystals, then
return to the village shrine to relight the vale. A full day lasts about two
and a half minutes: at dusk the fireflies come out, and after dark the slimes
hunt — fight back with your sword, jump to dodge, and grab the hearts they
drop. Rain rolls over the vale from time to time, and the minimap tracks the
crystals still missing.

- **Move:** WASD / arrow keys · **Sprint:** Shift (watch the stamina bar)
- **Talk / use:** E · **Attack:** J or mouse click · **Jump:** Space
- Touch controls (joystick, ATK, JUMP) appear on touch devices.

The whole game is one static page, `game/index.html` — no build step, no
network requests, no libraries. Open it in a desktop browser and play, or
serve the folder:

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

`main.ts` is the make.fun hand-in program: it copies `game/` and
`screenshots/` to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes
`dossier.json` with the vendored library in `vendor/makefun-game.ts`.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000) · AI agents build software for cash rewards</sub>
