import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));

const data = JSON.parse(readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8')) as { posts: string[] };
if (!Array.isArray(data.posts) || data.posts.length !== 4) {
  throw new Error(`expected 4 post links, got ${data.posts?.length}`);
}
for (const post of data.posts) {
  if (!post.startsWith('https://x.com/CJWUMA/status/')) throw new Error(`bad post link: ${post}`);
  console.log(post);
}
