// Measures every downloaded image and writes content/image-sizes.json
// (local path -> {width, height}), which <BlockImage> and the carousel
// read so next/image gets real dimensions. Run after download-media.mjs.
//
//   npm i -D image-size && node scripts/image-sizes.mjs

import fs from 'node:fs/promises';
import path from 'node:path';
import { imageSize } from 'image-size';

const ROOT = 'public/media';

async function walk(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (/\.(jpe?g|png|webp|gif|avif|svg)$/i.test(e.name)) out.push(p);
  }
  return out;
}

const sizes = {};
let failed = 0;
for (const f of await walk(ROOT)) {
  try {
    const { width, height } = imageSize(await fs.readFile(f));
    sizes['/' + path.relative('public', f).replaceAll('\\', '/')] = { width, height };
  } catch {
    failed++;
  }
}
await fs.writeFile('content/image-sizes.json', JSON.stringify(sizes, null, 2));
console.log(`${Object.keys(sizes).length} images measured${failed ? `, ${failed} unreadable` : ''}`);
