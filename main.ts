// Sandalwood, Weighed In Grams
// Bounty: u-anhtan7d123-kitchen-perfumery-the-inspired-by-07ebc9a2
// A 10 g concentrate specified note by note in grams, diluted
// to 20%, macerated for four weeks, patch test included.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const formula =
  "Santal-inspired, 50 g batch at 20% concentrate. Top: cardamom 0.6 g, violet leaf 0.3 g. Heart: iris 1.2 g, papyrus 0.9 g, ambrette seed 0.6 g. Base: Australian sandalwood 3.0 g, cedarwood 1.8 g, leather accord 0.9 g, white musk 0.7 g. Weigh the 10 g concentrate base-first, then heart, then top; stir into 40 g perfumer's alcohol in a dark glass bottle. Macerate 4 weeks away from light, shaking daily the first week, then chill overnight and paper-filter into a spray bottle. Safety: patch-test on the inner elbow and wait 24-48 hours; stop if it itches or reddens, keep off broken skin and away from eyes, children and open flame.";

const LIMIT = 1000;
if ([...formula].length > LIMIT) {
  throw new Error(`formula runs ${[...formula].length} chars, kit gate is ${LIMIT}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), formula, 'utf8');
