import { products } from '../content/catalog';
import { dictionaries, langs, type Lang } from './i18n';

export const paths = ['/', '/about', '/services', '/products', ...products.map((p) => `/products/${p.id}`), '/contact', '/privacy'];
export const allRoutes = langs.flatMap((lang) => paths.map((path) => ({ lang, path, url: url(lang, path) })));

export function url(lang: Lang, path: string) {
  return `/${lang}${path === '/' ? '/' : `${path}/`}`;
}

export function metaFor(lang: Lang, path: string) {
  const t = dictionaries[lang];
  const clean = path.replace(/\/+$/, '') || '/';
  const product = products.find((p) => clean === `/products/${p.id}`);
  const keys: Record<string, keyof typeof t.meta> = { '/': 'home', '/about': 'about', '/services': 'services', '/products': 'products', '/contact': 'contact', '/privacy': 'privacy' };
  const m = product
    ? { title: t.products.items[product.id].name, description: t.products.items[product.id].short }
    : t.meta[keys[clean] ?? 'notFound'];
  return { title: `${m.title} — ${t.brand.name}`, description: m.description, known: Boolean(product || keys[clean]) };
}
