# Psychologist & coach — bilingual editorial website

React, TypeScript, Vite, Tailwind CSS. Russian (default) and English. Every page is prerendered to static HTML, so no server or paid service is needed.

## Run locally

Requires Node 20.19+ (22 recommended).

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + production build into dist/
npm run preview    # serve the built site
```

## Deploy: GitHub → Cloudflare Pages

1. Create an empty repository on GitHub, then in this folder:
   ```bash
   git init && git add . && git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/YOUR-NAME/YOUR-REPO.git
   git push -u origin main
   ```
2. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git.
3. Settings: build command `npm run build`, output directory `dist`.
4. Environment variables: `SITE_URL` = the public address (e.g. `https://example.com`), `NODE_VERSION` = `22`.
5. Deploy. After adding a custom domain, update `SITE_URL` and redeploy.

Without Git: `npm run build && npx wrangler pages deploy dist`.

## Edit content

| What | File |
| --- | --- |
| Russian texts, name, prices, FAQ, testimonials | `src/content/ru.ts` |
| English texts (same structure) | `src/content/en.ts` |
| Email, social links, demo notice (`isDemo`) | `src/content/site.ts` |
| Photos | `src/content/images.ts` (put files in `public/photos/`) |
| Products, payment links, cover images | `src/content/catalog.ts` |
| Colours and type | `src/styles.css` (`@theme`) |

The type checker fails the build if a text exists in Russian but not in English.

To add a product: add its `id` to the `Product` type and list in `catalog.ts`, then its texts under `products.items` in both languages.

## Forms

By default the forms validate input and say clearly that **nothing was sent**. To receive requests, set `VITE_FORM_ENDPOINT` to any service or Cloudflare Worker that accepts a JSON `POST` (fields: `kind`, `lang`, `name`, `email`, …), then rebuild. Before collecting real data, finish the privacy policy, and add spam protection on the receiving side.

## Payments

No payments are processed. Set `paymentUrl` on a product (a hosted checkout link from your provider) and its button links there.

## Routing

- `/ru/…` and `/en/…` are real HTML files with their own title, description, canonical and `hreflang` tags; `sitemap.xml` and `robots.txt` are generated.
- `/` forwards to the last used language (Russian by default).
- Unknown addresses get `404.html`. No SPA fallback rule is needed, because every route exists as a file; a catch-all rewrite would turn missing pages into false "200 OK" answers.

## Before launch

- [ ] Replace name, `[bracketed]` placeholders, email and social links in `ru.ts`, `en.ts`, `site.ts`
- [ ] Replace the stock photos with the practitioner's own
- [ ] Replace or remove the demonstration testimonials
- [ ] Have the privacy policy and consent wording checked by a lawyer
- [ ] Connect forms and payments
- [ ] Set `isDemo: false` and `SITE_URL`

## Photography

Temporary photos load from Unsplash (free Unsplash License): Kinga Howard, H&CO, Philipp Hubert, Kelly Sikkema. If one cannot load, a generated window-light study (`public/art/`, `scripts/make_art.py`) shows in its place.
