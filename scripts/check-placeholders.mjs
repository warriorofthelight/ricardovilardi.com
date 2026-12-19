// Lists every [BRACKETED CAPITALS] placeholder still in src/.
// Fine on previews; must print nothing before the site is shared widely.
// Exit code 1 when any are found, so it can gate a deploy.
import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';

const root = new URL('../src/', import.meta.url).pathname;
const exts = new Set(['.astro', '.md', '.mdx', '.ts', '.js', '.mjs', '.css', '.json', '.yaml', '.yml']);
const pattern = /\[[A-Z0-9][A-Z0-9 ,.'’:;/&()+\-–—]*[A-Z0-9)]\]/g;

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else if ([...exts].some((e) => entry.name.endsWith(e))) yield path;
  }
}

let count = 0;
for await (const file of walk(root)) {
  const lines = (await readFile(file, 'utf8')).split('\n');
  lines.forEach((line, i) => {
    for (const m of line.matchAll(pattern)) {
      count++;
      console.log(`src/${relative(root, file)}:${i + 1}  ${m[0]}`);
    }
  });
}

console.log(count ? `\n${count} placeholder(s) left.` : 'No placeholders left.');
process.exit(count ? 1 : 0);
