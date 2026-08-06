// Crawls every rtd.sa page, catalogues every image (~510 files, ~943 MB) and
// downloads them into a categorised tree under public/media/, writing
// public/media/manifest.json (url -> local path -> pages/roles).
//
//   node scripts/download-media.mjs --core-only   # brand/home/fleet/blog covers (~226 MB)
//   node scripts/download-media.mjs               # everything incl. 381 inline blog images
//
// Resumable: already-downloaded files are skipped. Run BEFORE cancelling
// Durable — cdn.durable.co and the Vercel blob URLs die with the account.
//
// Licensing (flagged during the audit — resolve before launch):
//   - two media.gettyimages.com files are unlicensed watermarked comps; buy or replace
//   - the thenounproject.com favicon is free-tier and needs attribution or a licence

import fs from 'node:fs/promises';
import path from 'node:path';

const ORIGIN = 'https://rtd.sa';
const ROOT = 'public/media';
const SKIP_BLOG_INLINE = process.argv.includes('--core-only');
// files referenced by more than one page go to shared/ instead of the first page's folder
const SHARED_FOLDER = true;
const U = (s) => String(s).split('?')[0];

const PMAP = {
  '/': 'home',
  '/vvip': 'fleet/executive',
  '/new-page-2': 'fleet/royal',
  '/sim-vip': 'fleet/classic',
  '/new-page-2-2-2': 'booking',
  '/new-page': 'about',
  '/privacy-policy': 'legal',
  '/blog': 'blog/index',
};

async function nextData(p) {
  const html = await (await fetch(ORIGIN + p)).text();
  const m = html.match(/<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/);
  return m ? JSON.parse(m[1]).props.pageProps : null;
}

// ---- 1. crawl + categorise -------------------------------------------------
const xml = await (await fetch(ORIGIN + '/sitemap')).text();
const paths = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].replace(ORIGIN, '') || '/');

const inv = new Map(); // url -> {cat, pages:Set, roles:Set}
const add = (url, cat, page, role) => {
  if (!url || !/^https?:/.test(url)) return;
  const u = U(url);
  if (!inv.has(u)) inv.set(u, { cat, pages: new Set(), roles: new Set() });
  inv.get(u).pages.add(page);
  inv.get(u).roles.add(role);
};

let brandDone = false;
for (const p of paths) {
  const pp = await nextData(p);
  if (!pp) {
    console.warn('skip', p);
    continue;
  }
  if (!brandDone && pp.website) {
    const w = pp.website;
    add(w.header?.logo?.media?.url, 'brand', '_global', 'logo');
    add(w.footer?.logo?.media?.url, 'brand', '_global', 'footer-logo');
    add(w.favicon?.url, 'brand', '_global', 'favicon');
    brandDone = true;
  }
  if (pp.post) {
    const po = pp.post, slug = po.slug;
    add(po.Image?.url, 'blog/covers', p, 'cover:' + slug);
    add(po.banner?.url, 'blog/covers', p, 'banner:' + slug);
    if (typeof po.content === 'string' && !SKIP_BLOG_INLINE)
      [...po.content.matchAll(/src="(https?:\/\/[^"]+)"/g)].forEach((m) =>
        add(m[1], 'blog/inline', p, 'inline:' + slug),
      );
    continue;
  }
  const base = PMAP[p] ?? p.replace(/^\//, '');
  (pp.page?.blocks || []).forEach((b, i) => {
    if (!b) return;
    const tag = `${b.type}#${i}`;
    add(b.layers?.image?.media?.url, `${base}/backgrounds`, p, tag + ':bg');
    add(b.media?.url, base, p, tag + ':main');
    add(b.image?.media?.url, base, p, tag + ':main');
    (b.pictures || []).forEach((x, j) =>
      add(x?.url || x?.media?.url, `${base}/gallery`, p, `${tag}:carousel[${j}]`),
    );
    ['items', 'services', 'listings', 'plans'].forEach((k) =>
      (b[k] || []).forEach((it, j) => {
        add(it?.image?.url, base, p, `${tag}:${k}[${j}]`);
        add(it?.media?.url, base, p, `${tag}:${k}[${j}]`);
      }),
    );
    if (typeof b.content === 'string')
      [...b.content.matchAll(/src="(https?:\/\/[^"]+)"/g)].forEach((m) => add(m[1], base, p, tag + ':inline'));
  });
}
console.log(`\n${inv.size} unique images`);

// ---- 2. download into the tree --------------------------------------------
const manifest = [];
let done = 0, bytes = 0;
const failed = [];
for (const [url, meta] of inv) {
  const host = new URL(url).host;
  const cat = SHARED_FOLDER && meta.pages.size > 1 && !meta.cat.startsWith('blog') ? 'shared' : meta.cat;
  let name = path.basename(new URL(url).pathname);
  if (!path.extname(name)) name += '.jpg'; // unsplash/getty paths lack extensions
  if (name.length > 40) name = name.slice(0, 12) + '-' + name.slice(-12); // shorten Durable's 64-char hashes
  const dir = path.join(ROOT, cat);
  const dest = path.join(dir, name);
  await fs.mkdir(dir, { recursive: true });
  try {
    await fs.access(dest); // resume: already have it
  } catch {
    try {
      const r = await fetch(url);
      if (!r.ok) {
        failed.push([url, r.status]);
        continue;
      }
      const buf = Buffer.from(await r.arrayBuffer());
      await fs.writeFile(dest, buf);
      bytes += buf.length;
    } catch (e) {
      failed.push([url, e.message]);
      continue;
    }
  }
  manifest.push({
    src: url,
    host,
    local: path.relative(ROOT, dest).replaceAll('\\', '/'),
    category: cat,
    pages: [...meta.pages],
    roles: [...meta.roles],
  });
  if (++done % 25 === 0) console.log(`${done}/${inv.size}  ${(bytes / 1048576).toFixed(0)} MB`);
}
await fs.writeFile(path.join(ROOT, 'manifest.json'), JSON.stringify(manifest, null, 2));
console.log(`\ndone: ${done} files, ${(bytes / 1048576).toFixed(1)} MB`);
if (failed.length) console.log('failed:', failed);
console.log('now run: node scripts/rewrite-images.mjs --dry && node scripts/image-sizes.mjs');
