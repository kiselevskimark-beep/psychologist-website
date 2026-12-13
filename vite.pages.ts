/**
 * Part of the normal `vite build`: copies the built index.html to every address of the
 * site with that page's language, title, description, canonical and hreflang tags,
 * and writes 404.html, sitemap.xml and robots.txt. No server rendering.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import type { Plugin } from 'vite';
import { allRoutes, metaFor, url } from './src/lib/routes.ts';

type Lang = 'ru' | 'en';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export function staticPages(siteUrl: string): Plugin {
  const origin = siteUrl.replace(/\/$/, '');
  let outDir = 'dist';

  return {
    name: 'static-pages',
    apply: 'build',
    configResolved(config) { outDir = resolve(config.root, config.build.outDir); },
    writeBundle(_, bundle) {
      if (!bundle['index.html']) return; // e.g. the single-file preview build
      const template = readFileSync(resolve(outDir, 'index.html'), 'utf8');
      const write = (file: string, content: string) => {
        const target = resolve(outDir, file);
        mkdirSync(dirname(target), { recursive: true });
        writeFileSync(target, content);
      };

      const page = (lang: Lang, path: string, noindex = false) => {
        const m = metaFor(lang, path);
        const head = [
          `<title>${esc(m.title)}</title>`,
          `<meta name="description" content="${esc(m.description)}" />`,
          ...(noindex ? ['<meta name="robots" content="noindex" />'] : [
            `<link rel="canonical" href="${origin}${url(lang, path)}" />`,
            `<link rel="alternate" hreflang="ru" href="${origin}${url('ru', path)}" />`,
            `<link rel="alternate" hreflang="en" href="${origin}${url('en', path)}" />`,
            `<link rel="alternate" hreflang="x-default" href="${origin}${url('ru', path)}" />`,
            `<meta property="og:type" content="website" />`,
            `<meta property="og:title" content="${esc(m.title)}" />`,
            `<meta property="og:description" content="${esc(m.description)}" />`,
            `<meta property="og:url" content="${origin}${url(lang, path)}" />`,
            `<meta property="og:locale" content="${lang === 'ru' ? 'ru_RU' : 'en_GB'}" />`,
          ]),
        ].join('\n    ');
        return template.replace('<html lang="ru">', `<html lang="${lang}">`).replace('<!--head-->', () => head);
      };

      for (const { lang, path, url: address } of allRoutes) write(`.${address}index.html`, page(lang, path));
      write('index.html', page('ru', '/')); // "/" — the app forwards to /ru/ or /en/
      write('404.html', page('ru', '/404', true)); // Cloudflare serves the nearest 404.html
      write('en/404.html', page('en', '/404', true));

      write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${allRoutes.map(({ path, url: u }) => `  <url><loc>${origin}${u}</loc>${(['ru', 'en'] as const).map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${origin}${url(l, path)}"/>`).join('')}</url>`).join('\n')}
</urlset>
`);
      write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
    },
  };
}
