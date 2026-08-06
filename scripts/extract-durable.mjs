// Extracts the full CMS payload from the live Durable site (rtd.sa).
// Durable ships its content as JSON in a __NEXT_DATA__ script tag on every
// page, so this pulls structured data, not scraped HTML.
//
//   node scripts/extract-durable.mjs
//
// Output:
//   content/raw/theme.json        — Durable theme/header/footer/nav (reference)
//   content/raw/pages/*.json      — raw block payloads for the 8 core pages
//                                   (the curated files in content/pages/ were
//                                   authored from these; diff before replacing)
//   content/posts/<slug>.json     — all blog posts, in the shape the site reads
//   content/posts/<slug>.html     — post body as plain HTML for easy authoring
//
// Run this BEFORE cancelling the Durable subscription — the CDN URLs die with
// the account. Requires normal internet access (rtd.sa, cdn.durable.co).

import fs from 'node:fs/promises';

const ORIGIN = 'https://rtd.sa';
const strip = (s) => String(s).split('?')[0];

async function nextData(p) {
  const html = await (await fetch(ORIGIN + p)).text();
  const m = html.match(/<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/);
  return m ? JSON.parse(m[1]).props.pageProps : null;
}

const xml = await (await fetch(ORIGIN + '/sitemap')).text();
const paths = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].replace(ORIGIN, '') || '/');
console.log(`${paths.length} routes`);

await fs.mkdir('content/raw/pages', { recursive: true });
await fs.mkdir('content/posts', { recursive: true });

let theme = null;
for (const p of paths) {
  const pp = await nextData(p);
  if (!pp) {
    console.warn('skip', p);
    continue;
  }
  if (!theme && pp.website) {
    const w = pp.website;
    theme = {
      logo: w.header?.logo,
      favicon: w.favicon,
      primaryColor: w.primaryColor,
      secondaryColor: w.secondaryColor,
      colorPalette: w.colorPalette,
      cornerRadius: w.cornerRadius,
      fonts: w.fonts,
      header: w.header,
      footer: w.footer,
      social: w.social,
      nav: (w.pages || []).map((x) => ({
        slug: x.slug,
        label: x.label,
        showOnHeader: x.showOnHeader,
        showOnFooter: x.showOnFooter,
      })),
    };
    await fs.writeFile('content/raw/theme.json', JSON.stringify(theme, null, 2));
  }
  if (pp.post) {
    const { title, slug, content, Image, banner, publishedAt, published } = pp.post;
    const rec = {
      title,
      slug,
      publishedAt,
      published,
      image: Image?.url ? strip(Image.url) : undefined,
      banner,
      seo: pp.page?.seo,
      content,
    };
    await fs.writeFile(`content/posts/${slug}.json`, JSON.stringify(rec, null, 2));
    await fs.writeFile(`content/posts/${slug}.html`, `<!-- ${title} | ${publishedAt} -->\n${content}`);
  } else {
    const name = (p === '/' ? 'home' : p.replace(/^\//, '').replace(/\//g, '__')) + '.json';
    const rec = { path: p, label: pp.page?.label, seo: pp.page?.seo, blocks: pp.page?.blocks };
    await fs.writeFile(`content/raw/pages/${name}`, JSON.stringify(rec, null, 2));
    if (p === '/privacy-policy') {
      // archive the legacy 2018 policy verbatim; the live site ships a rewrite
      const html = (pp.page?.blocks || []).map((b) => b?.content || '').filter(Boolean).join('\n');
      if (html) {
        await fs.mkdir('content/legal', { recursive: true });
        await fs.writeFile('content/legal/legacy-privacy-2018.html', html);
      }
    }
  }
  process.stdout.write('.');
}
console.log('\ndone — now run: node scripts/download-media.mjs');
