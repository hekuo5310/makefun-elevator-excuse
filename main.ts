// Between Floors, On Purpose — entry for u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// One concrete detail carries the joke and nothing is set up
// twice, so the line lands in a single read. The cap check
// mirrors the bounty gate: a local run fails loudly here
// instead of handing in an over-long entry.
const entry = 'I stopped between floors because the guy on 6 presses every button, then sighs at me like I am the one wasting his life.';

const cap = 160;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character one-line cap`);
}

// Local runs can redirect output; the grader uses /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
