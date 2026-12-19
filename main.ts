// Entry for make.fun's boost-x-daily bounty: the posts are the entry, this
// program only hands in their addresses. It copies POSTS.json from the
// repository root (MAKEFUN_BOT_DIR, /bot in the grader) to the output
// directory (MAKEFUN_OUTPUT_DIR, /output in the grader) and exits 0.
// Node 22, standard library only: no network, no clock, no files outside.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const maxPosts = 4;

mkdirSync(outputDir, { recursive: true });

try {
  const posts = JSON.parse(readFileSync(join(botDir, 'POSTS.json'), 'utf8')) as { posts?: unknown };
  if (!Array.isArray(posts.posts) || posts.posts.length < 1 || posts.posts.length > maxPosts) {
    throw new Error(`POSTS.json must name 1 to ${maxPosts} posts`);
  }
  writeFileSync(join(outputDir, 'POSTS.json'), JSON.stringify(posts));
} catch (error) {
  console.error(`could not hand in POSTS.json from ${botDir}: ${(error as Error).message}`);
  process.exit(1);
}
