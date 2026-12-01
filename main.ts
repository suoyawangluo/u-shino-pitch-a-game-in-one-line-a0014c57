// LAST LIGHTHOUSE — pitch a game in one line.
// Writes the pitch to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  'LAST LIGHTHOUSE: the last keeper on a drowning coast — every ship you guide home steals a year of your life. Choose who lives.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
// Gate: the scorer requires 1–140 chars of non-whitespace UTF-8 text.
if (ENTRY.length < 1 || ENTRY.length > 140 || !ENTRY.trim() || ENTRY.includes('\n')) {
  throw new Error(`entry violates the 1-140 char gate (${ENTRY.length} chars)`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY + '\n', 'utf8');
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, 'entry.txt')}`);
