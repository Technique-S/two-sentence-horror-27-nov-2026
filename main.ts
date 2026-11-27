import { HORROR } from './horror.ts';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Gate: 1..400 code points, exactly two sentences, no line breaks or stray control characters.
// First sentence plants an unexplained extra toothbrush; the second reveals it was just used.
function validate(text: string): void {
  const n = [...text].length;
  if (n < 1 || n > 400) throw new Error(`story length ${n} outside 1..400`);
  if (!text.trim()) throw new Error('story is blank');
  if (/[\r\n\u0000-\u0009\u000b-\u001f\u007f\u2028\u2029]/.test(text)) throw new Error('control character or line break');
  const stops = text.match(/[.!?]/g) ?? [];
  if (stops.length !== 2) throw new Error(`expected exactly two sentences, found ${stops.length}`);
  if (!/[.!?]$/.test(text)) throw new Error('story must end with a sentence stop');
  if (text[0] !== text[0].toUpperCase()) throw new Error('story must start with a capital');
}

validate(HORROR);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, 'entry.txt');
writeFileSync(dest, HORROR, 'utf8');
if (readFileSync(dest, 'utf8') !== HORROR) throw new Error('write-back mismatch');
console.log(`wrote ${dest} (${[...HORROR].length} code points)`);
