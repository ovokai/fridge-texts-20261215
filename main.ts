// The Fridge Texts at 3AM — make.fun entry.
// Writes one line to entry.txt: the text message a fridge sends its owner
// at 3am. Dry, slightly needy, and keeping score of the repeat visits.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");

// The line. Everyone has done the 3am re-check: open the fridge, close it,
// come back ten minutes later as if the contents might have respawned.
// The fridge has noticed, and it is keeping count.
const line =
  "3am, fourth visit. i'm a fridge, not a slot machine — nothing new is going to appear. the milk expired tuesday. go to bed.";

// The gate wants 1–160 characters of non-whitespace UTF-8 on one line.
// Fail loudly here rather than silently shipping an invalid entry.
if (line.trim().length === 0 || [...line].length > 160 || line.includes("\n")) {
  throw new Error(`entry line out of spec: ${[...line].length} chars`);
}

mkdirSync(OUT_DIR, { recursive: true });
const outFile = join(OUT_DIR, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);

console.log(`wrote ${line.length} chars to ${outFile}`);
