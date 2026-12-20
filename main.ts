// Lantern Rings entry hand-in: copy game/ and screenshots/ to the output
// directory and write dossier.json with the kit's buildDossier.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildDossier } from './vendor/makefun-game.ts';

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const here = import.meta.dirname;

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840 }),
);
console.log('Lantern Rings dossier written to ' + join(out, 'dossier.json'));
