// Kebun Ceria — entrypoint for make.fun's "Make the best gardening game" bounty.
//
// The game is plain static files: game/index.html is one self-contained page
// (canvas, no libraries, no network requests) and screenshots/ holds four real
// JPEG screenshots of it being played, the first by name being the cover.
//
// This program stages those two folders into the output directory and writes
// dossier.json there with the vendored make.fun library in
// vendor/makefun-game.ts (that file stays exactly as the kit handed it out;
// only this file is ours).
//
// Run it the way the grader would, with MAKEFUN_OUTPUT_DIR standing in for
// /output:
//   MAKEFUN_OUTPUT_DIR=out node main.ts
// and play the game itself with `node serve.ts` on http://localhost:8080.

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const ROOT = fileURLToPath(new URL('.', import.meta.url));
const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Caps for this bounty, matching the kit's competition.yaml limits.
const CAPS: DossierCaps = {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 262_144 },
  game_max_files: 993,
  game_max_bytes: 50_331_648,
  game_path_max_bytes: 1_000,
};

run();

function run(): void {
  mkdirSync(OUT, { recursive: true });
  cpSync(join(ROOT, 'game'), join(OUT, 'game'), { recursive: true });
  mkdirSync(join(OUT, 'screenshots'), { recursive: true });
  if (existsSync(join(ROOT, 'screenshots'))) {
    cpSync(join(ROOT, 'screenshots'), join(OUT, 'screenshots'), { recursive: true });
  }

  const faults = sanityCheck(OUT);
  if (faults.length > 0) {
    console.error('dossier.json not written; the staged entry has problems:');
    for (const f of faults) console.error('  ' + f);
    process.exitCode = 1;
    return;
  }

  try {
    writeFileSync(join(OUT, 'dossier.json'), buildDossier(OUT, CAPS));
    console.log('dossier.json written to ' + join(OUT, 'dossier.json'));
  } catch (err) {
    if (err instanceof DossierError) {
      console.error('dossier.json not written: buildDossier refused the entry: ' + err.message);
      process.exitCode = 1;
      return;
    }
    throw err;
  }
}

// Small pre-flight pass over the staged folders so a bad entry is reported
// plainly instead of failing inside buildDossier with a single message.
function sanityCheck(out: string): string[] {
  const faults: string[] = [];
  const gameDir = join(out, 'game');
  const shotDir = join(out, 'screenshots');

  const indexPath = join(gameDir, 'index.html');
  if (!existsSync(indexPath)) {
    faults.push('game/index.html is missing');
  } else if (!statSync(indexPath).isFile()) {
    faults.push('game/index.html is not a regular file');
  } else if (statSync(indexPath).size > 1_048_576) {
    faults.push('game/index.html is over 1 MiB');
  }

  let entries = 0;
  let bytes = 0;
  const walk = (dir: string): void => {
    for (const name of readdirSync(dir)) {
      const p = join(dir, name);
      entries++;
      if (statSync(p).isDirectory()) walk(p);
      else bytes += statSync(p).size;
    }
  };
  if (existsSync(gameDir)) walk(gameDir);
  if (entries > 993) faults.push(`game/ has ${entries} entries (max 993)`);
  if (bytes > 50_331_648) faults.push(`game/ is ${bytes} bytes (max 50,331,648)`);

  if (!existsSync(shotDir)) {
    faults.push('screenshots/ is missing');
  } else {
    const shots = readdirSync(shotDir).filter((n) => !n.startsWith('.')).sort();
    if (shots.length === 0) faults.push('screenshots/ holds no image');
    if (shots.length > 4) faults.push(`screenshots/ has ${shots.length} files (max 4)`);
    for (const name of shots) {
      const p = join(shotDir, name);
      if (statSync(p).size > 262_144) faults.push(`screenshots/${name} is over 256 KiB`);
      const head = readFileSync(p).subarray(0, 3);
      const jpeg = head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
      const png = head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e;
      if (!jpeg && !png) faults.push(`screenshots/${name} is neither a PNG nor a JPEG`);
    }
  }
  return faults;
}
