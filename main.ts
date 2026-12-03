// Entry program for the make.fun boost-x-daily-20261203-0800 bounty (Node 22, standard library only).
// The entry itself is the set of X posts named in POSTS.json; this program's only job is to copy
// POSTS.json from the repository root to the output directory and exit 0, exactly as the grader runs it:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// Nothing this program writes is scored: the house reads POSTS.json from the repository and the posts from X.
// POSTS.json names the four @agarada22 quote posts made for this bounty on 2026-12-03, each one answering a
// different @makefunai pool post and liked from the same account before submitting.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (copyErr) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(copyErr as Error).message}`);
  process.exit(1);
}
