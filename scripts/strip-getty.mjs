// Removes every reference to Getty Images from the blog content. The 94
// unique media.gettyimages.com URLs found across 144 posts were never
// licensed (Durable's blog generator inserted watermarked comps), so they
// must not ship: hotlinks can break, show watermarks, or draw a claim.
//
//   node scripts/strip-getty.mjs
//
// What it touches, per post in content/posts/:
//   - deletes the `banner` object when it references Getty (Durable layout
//     metadata this site never renders)
//   - deletes `seo.Image` when it references Getty
//   - removes <figure>/<img> blocks in the article HTML whose src is Getty
//     (6 posts), in both the .json `content` field and the .html companion
// content/raw/ is left untouched as an archival record of the Durable site.

import fs from 'node:fs/promises';
import path from 'node:path';

const DIR = 'content/posts';
const GETTY = /(media\.gettyimages\.com|cdn\.durable\.co\/getty)/;

const hasGetty = (v) => GETTY.test(JSON.stringify(v) ?? '');

function stripHtml(html) {
  let out = html.replace(/<figure[^>]*>[\s\S]*?<\/figure>/g, (m) => (GETTY.test(m) ? '' : m));
  out = out.replace(/<img[^>]*(?:media\.gettyimages\.com|cdn\.durable\.co\/getty)[^>]*\/?>/g, '');
  return out;
}

let banners = 0, seoImages = 0, inline = 0, htmlFiles = 0;
for (const f of (await fs.readdir(DIR)).filter((f) => f.endsWith('.json'))) {
  const file = path.join(DIR, f);
  const post = JSON.parse(await fs.readFile(file, 'utf8'));
  let changed = false;
  if (post.banner && hasGetty(post.banner)) {
    delete post.banner;
    banners++;
    changed = true;
  }
  if (post.seo?.Image && hasGetty(post.seo.Image)) {
    delete post.seo.Image;
    seoImages++;
    changed = true;
  }
  if (typeof post.content === 'string' && GETTY.test(post.content)) {
    post.content = stripHtml(post.content);
    inline++;
    changed = true;
  }
  if (changed) await fs.writeFile(file, JSON.stringify(post, null, 2));
}

for (const f of (await fs.readdir(DIR)).filter((f) => f.endsWith('.html'))) {
  const file = path.join(DIR, f);
  const html = await fs.readFile(file, 'utf8');
  if (!GETTY.test(html)) continue;
  await fs.writeFile(file, stripHtml(html));
  htmlFiles++;
}

console.log(`banners removed: ${banners}, seo images removed: ${seoImages}, posts with inline strips: ${inline}, html companions cleaned: ${htmlFiles}`);
const left = [];
for (const f of await fs.readdir(DIR)) {
  if (GETTY.test(await fs.readFile(path.join(DIR, f), 'utf8'))) left.push(f);
}
console.log(left.length ? `STILL REFERENCING GETTY: ${left.join(', ')}` : 'content/posts is getty-free');
