// Builds the whole site as one HTML file for sharing a preview (not for hosting).
import { readFileSync, readdirSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { build } from 'vite';

await build({ logLevel: 'warn', publicDir: false, build: { outDir: 'dist-preview/tmp', assetsInlineLimit: 10_000_000, cssCodeSplit: false, rollupOptions: { input: 'src/preview.tsx' } } });
const dir = 'dist-preview/tmp/assets';
const read = (ext) => readdirSync(dir).filter((f) => f.endsWith(ext)).map((f) => readFileSync(`${dir}/${f}`, 'utf8')).join('\n');
let js = read('.js');
for (const f of readdirSync('public/art')) js = js.replaceAll(`/art/${f}`, `data:image/jpeg;base64,${readFileSync(`public/art/${f}`).toString('base64')}`);
mkdirSync('dist-preview', { recursive: true });
writeFileSync('dist-preview/site-preview.html', `<!doctype html>
<html lang="ru"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Private practice website</title><script>document.documentElement.classList.add('js')</script>
<style>${read('.css')}</style></head><body><div id="root"></div>
<script type="module">${js.replaceAll('</script', '<\\/script')}</script></body></html>`);
rmSync('dist-preview/tmp', { recursive: true });
