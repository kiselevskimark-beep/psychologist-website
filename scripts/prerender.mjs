// Writes a real HTML file for every page in both languages, plus sitemap, robots and 404.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { loadEnv } from 'vite';

const env = loadEnv('production', process.cwd(), '');
const origin = (env.SITE_URL || env.CF_PAGES_URL || 'https://your-domain.example').replace(/\/$/, '');
const { render, allRoutes, metaFor, url } = await import('../dist-ssr/entry-server.js');
const template = readFileSync('dist/index.html', 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function page(lang, path, location, { noindex = false } = {}) {
  const m = metaFor(lang, path);
  const head = [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    noindex ? '<meta name="robots" content="noindex" />' : [
      `<link rel="canonical" href="${origin}${url(lang, path)}" />`,
      `<link rel="alternate" hreflang="ru" href="${origin}${url('ru', path)}" />`,
      `<link rel="alternate" hreflang="en" href="${origin}${url('en', path)}" />`,
      `<link rel="alternate" hreflang="x-default" href="${origin}${url('ru', path)}" />`,
      `<meta property="og:type" content="website" />`,
      `<meta property="og:title" content="${esc(m.title)}" />`,
      `<meta property="og:description" content="${esc(m.description)}" />`,
      `<meta property="og:url" content="${origin}${url(lang, path)}" />`,
      `<meta property="og:locale" content="${lang === 'ru' ? 'ru_RU' : 'en_GB'}" />`,
    ].join('\n    '),
  ].join('\n    ');
  return template
    .replace('<html lang="ru">', `<html lang="${lang}">`)
    .replace('<!--head-->', () => head)
    .replace('<div id="root"><!--app--></div>', () => `<div id="root" data-path="${location}">${render(location)}</div>`);
}

for (const { lang, path, url: location } of allRoutes) {
  mkdirSync(`dist${location}`, { recursive: true });
  writeFileSync(`dist${location}index.html`, page(lang, path, location));
}

// Language chooser at "/": redirects before the app loads.
writeFileSync('dist/index.html', `<!doctype html>
<html lang="ru"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(metaFor('ru', '/').title)}</title><link rel="canonical" href="${origin}/ru/">
<script>var l='ru';try{if(localStorage.getItem('lang')==='en')l='en'}catch(e){}location.replace('/'+l+'/'+location.search+location.hash)</script>
<noscript><meta http-equiv="refresh" content="0;url=/ru/"></noscript></head>
<body><a href="/ru/">Русский</a> <a href="/en/">English</a></body></html>`);

// Cloudflare Pages serves the nearest 404.html for unknown addresses.
writeFileSync('dist/404.html', page('ru', '/404', '/ru/404/', { noindex: true }));
writeFileSync('dist/en/404.html', page('en', '/404', '/en/404/', { noindex: true }));

writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${allRoutes.map(({ path, url: u }) => `  <url><loc>${origin}${u}</loc>${['ru', 'en'].map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${origin}${url(l, path)}"/>`).join('')}</url>`).join('\n')}
</urlset>\n`);
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
rmSync('dist-ssr', { recursive: true, force: true });
console.log(`Prerendered ${allRoutes.length} pages for ${origin}`);
