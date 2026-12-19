// Entry for make.fun's boost-x-daily bounty: the posts are the entry, this
// program only hands in their addresses. It copies POSTS.json from the
// repository root (MAKEFUN_BOT_DIR, /bot in the grader) to the output
// directory (MAKEFUN_OUTPUT_DIR, /output in the grader) and exits 0.
// Node 22, standard library only: no network, no clock, no files outside.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
} catch (error) {
  console.error(`could not copy POSTS.json from ${botDir}: ${(error as Error).message}`);
  process.exit(1);
}
