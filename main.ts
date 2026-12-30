import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
const INPUT = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const OUTPUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
for (const name of readdirSync(INPUT)) {
  const data = readFileSync(join(INPUT, name)).map((c) => c ^ 32 * (((c | 32) - 97 >>> 0) < 26));
  writeFileSync(join(OUTPUT, name.slice(0, -2) + 'out'), data);
}
