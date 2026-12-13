import { Link } from 'react-router-dom';
import type { Product } from '../content/catalog';
import { useI18n } from '../lib/i18n';
import { Cover } from './Cover';
import { BuyButton } from './BuyButton';

export function ProductCard({ product }: { product: Product }) {
  const { t, to } = useI18n();
  const item = t.products.items[product.id];
  const href = to(`/products/${product.id}`);
  return (
    <article className="flex h-full flex-col">
      <Link to={href} className="group block" tabIndex={-1} aria-hidden="true"><Cover product={product} /></Link>
      <h3 className="subtitle mt-7"><Link to={href} className="hover:italic">{item.name}</Link></h3>
      <p className="mt-3 text-umber">{item.short}</p>
      <div className="mt-auto pt-6">
        <p className="border-t border-espresso/20 pt-4 text-sm">{t.products.priceLabel}: {t.products.price}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-7 gap-y-2">
          <BuyButton product={product} />
          <Link to={href} className="link" aria-label={`${t.cta.details}: ${item.name}`}>{t.cta.details}</Link>
        </div>
      </div>
    </article>
  );
}
