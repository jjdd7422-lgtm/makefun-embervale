// Embervale — Open World Quest: hand-in program for make.fun's
// best-open-world-game-20261224-0000 bounty (Node 22, standard library only).
//
// The game itself is the single static page in game/index.html: it plays
// offline in a desktop browser, loads nothing over the network, and needs no
// build step. This program copies game/ and screenshots/ from beside this
// file into the output directory (/output in the grader, or
// $MAKEFUN_OUTPUT_DIR elsewhere) and writes dossier.json there with the
// vendored make.fun library, so the dossier is byte for byte what the gate
// rebuilds from the same files. Both grader runs write identical bytes:
// the copy is verbatim and buildDossier is deterministic.
//
// Local check:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play locally: node serve.ts   (then open http://localhost:8080)

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The caps this bounty grades under (kit.json / RULES.txt): dossier text at
// most 160 KiB, at most 4 screenshots of at most 256 KiB each, game/ at most
// 993 files and directories and 48 MiB in all, paths at most 1000 bytes.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

// Fail before copying anything if the entry beside this file is incomplete,
// so a broken checkout leaves no half-written output and the error names the
// missing piece instead of surfacing as a bare cpSync ENOENT.
for (const required of [join('game', 'index.html'), 'screenshots']) {
  if (!existsSync(join(repoRoot, required))) {
    console.error(`main.ts: ${required} is missing beside main.ts; nothing copied to ${outputDir}`);
    process.exit(1);
  }
}

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, 'game'), join(outputDir, 'game'), { recursive: true });
cpSync(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });

try {
  writeFileSync(join(outputDir, 'dossier.json'), buildDossier(outputDir, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
