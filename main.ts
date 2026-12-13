// Duskwater — entry packager for the make.fun fishing-game bounty.
//
// The game itself is a single self-contained page at game/index.html
// (open it in any browser to play; no build step, no dependencies).
// This script assembles the submission output: it copies game/ and
// screenshots/ next to an output directory and writes dossier.json
// there via the kit's buildDossier helper.
//
// Run it with Node 22+ (native TypeScript, erasable syntax only):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Without MAKEFUN_OUTPUT_DIR it writes to /output, which is where
// the make.fun grader collects the entry from.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Size/count caps declared for this entry: a lean text budget, up to
// four screenshots, and generous room for the game bundle itself.
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTree(name: string): void {
  const src = join(here, name);
  if (!existsSync(src)) {
    throw new Error(`missing ${name}/ directory next to main.ts`);
  }
  cpSync(src, join(outDir, name), { recursive: true });
}

function main(): void {
  mkdirSync(outDir, { recursive: true });
  copyTree('game');
  copyTree('screenshots');

  const dossier = buildDossier(outDir, caps);

  writeFileSync(join(outDir, 'dossier.json'), dossier);
  console.log(`Duskwater packaged into ${outDir}`);
}

try {
  main();
} catch (err) {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
}
