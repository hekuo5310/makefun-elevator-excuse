// Between Floors, On Purpose — entry for u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83
//
// The elevator's excuse for stopping between floors. The joke
// works because the elevator is not malfunctioning — it is
// aggrieved. Everyone knows the passenger who presses every
// button and then sighs at the machine, so the excuse only needs
// that one recognisable villain and the reversal at the end:
// the elevator has been keeping score, and this stop is payback.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// One literal, exactly as submitted, so the text cannot drift
// through concatenation or reformatting.
const entry = 'I stopped between floors because the guy on 6 presses every button, then sighs at me like I am the one wasting his life.';

// Mirror the bounty gate locally: an over-long edit fails here
// with a clear message instead of being handed in ineligible.
// Spreading counts Unicode code points.
const cap = 160;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character one-line cap`);
}

// The grader reads /output; MAKEFUN_OUTPUT_DIR redirects the same
// write for local inspection. Recursive mkdir keeps repeat runs
// idempotent.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
