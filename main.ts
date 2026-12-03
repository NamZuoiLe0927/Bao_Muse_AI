// Hook & Ladder hands its static game folder and three real browser screenshots
// to /output, then asks the vendored house library for the judge's dossier.
// Node 22, standard library only; MAKEFUN_OUTPUT_DIR stands in for /output locally.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const repoDir = fileURLToPath(new URL('.', import.meta.url));
const target = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(target, { recursive: true });
cpSync(join(repoDir, 'game'), join(target, 'game'), { recursive: true });

const shotSource = join(repoDir, 'screenshots');
const shotTarget = join(target, 'screenshots');
if (existsSync(shotSource)) {
  cpSync(shotSource, shotTarget, { recursive: true });
} else {
  mkdirSync(shotTarget, { recursive: true });
}

const limits: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

writeFileSync(join(target, 'dossier.json'), buildDossier(target, limits));
