// Rewrites every external image URL in content/ to its local /media/ path,
// using public/media/manifest.json produced by download-media.mjs.
//
//   node scripts/rewrite-images.mjs --dry   # report only
//   node scripts/rewrite-images.mjs         # apply
//
// Handles the JSON-escaped spelling (https:\/\/cdn.durable.co\/...) that
// Durable uses for HTML stored inside JSON strings, and sorts keys
// longest-first so a short prefix never shadows a longer match. Anything
// still external afterwards lands in unmatched-images.json — feed it back
// into the downloader.

import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = 'public/media';
const CONTENT = 'content';
const PUBLIC_PREFIX = '/media';
const DRY = process.argv.includes('--dry');

const manifest = JSON.parse(await fs.readFile(path.join(ROOT, 'manifest.json'), 'utf8'));
const map = new Map();
for (const m of manifest) {
  const local = `${PUBLIC_PREFIX}/${m.local}`;
  const bare = m.src.split('?')[0];
  map.set(bare, local);
  map.set(bare.replace(/^https:/, 'http:'), local);
  map.set(bare.replace(/^https?:\/\//, '//'), local);
  map.set(bare.replace(/\//g, '\\/'), local.replace(/\//g, '\\/')); // JSON-escaped
}
console.log(`${manifest.length} assets, ${map.size} url spellings`);
const keys = [...map.keys()].sort((a, b) => b.length - a.length);

const HOSTS =
  /(cdn\.durable\.co|images\.unsplash\.com|media\.gettyimages\.com|static\.thenounproject\.com|rjdavx8ozyznxeyh\.public\.blob\.vercel-storage\.com)/;

async function walk(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (/\.(json|html|mdx?|tsx?|jsx?|css)$/.test(e.name)) out.push(p);
  }
  return out;
}

const files = await walk(CONTENT);
let touched = 0, swaps = 0;
const unmatched = new Map();
for (const f of files) {
  let src = await fs.readFile(f, 'utf8');
  const before = src;
  for (const k of keys) {
    if (!src.includes(k)) continue;
    const hits = src.split(k).length - 1;
    src = src.split(k).join(map.get(k));
    swaps += hits;
  }
  // unwrap Next/Durable image-proxy URLs that may remain
  src = src.replace(/https?:\/\/rtd\.sa\/_next\/image\?url=([^"&]+)[^"]*/g, (_, enc) => decodeURIComponent(enc));
  for (const m of src.matchAll(new RegExp(`https?:\\\\?/\\\\?/${HOSTS.source}[^"'\\\\\\s)]*`, 'g'))) {
    const u = m[0].replace(/\\\//g, '/').split('?')[0];
    unmatched.set(u, (unmatched.get(u) || 0) + 1);
  }
  if (src !== before) {
    touched++;
    if (!DRY) await fs.writeFile(f, src);
  }
}
console.log(`${DRY ? '[dry] ' : ''}${swaps} references rewritten across ${touched} files`);
if (unmatched.size) {
  console.log(`\n${unmatched.size} URLs still external (not in manifest):`);
  [...unmatched].slice(0, 20).forEach(([u, n]) => console.log(`  ${n}x  ${u}`));
  await fs.writeFile(
    'unmatched-images.json',
    JSON.stringify([...unmatched].map(([url, count]) => ({ url, count })), null, 2),
  );
}
