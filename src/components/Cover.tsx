import type { Product } from '../content/catalog';
import { useI18n } from '../lib/i18n';
import { Photo } from './Photo';

const tones = {
  champagne: 'bg-champagne text-espresso',
  espresso: 'bg-espresso text-ivory',
  taupe: 'bg-taupe text-charcoal',
};

/** A designed book cover standing against a photograph. */
export function Cover({ product, large }: { product: Product; large?: boolean }) {
  const { t } = useI18n();
  const item = t.products.items[product.id];
  return (
    <div className="relative aspect-[4/5] overflow-hidden">
      <Photo name={product.photo} decorative className="absolute! inset-0" sizes={large ? '50vw' : '33vw'} />
      <div className="absolute inset-0 bg-cream/35" />
      <div className="absolute inset-x-[19%] inset-y-[12%] shadow-[0_24px_40px_-22px_rgba(38,36,33,.55)] transition-transform duration-700 group-hover:-translate-y-2">
        {product.cover ? (
          <img src={product.cover} alt={item.name} loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <div className={`@container flex h-full flex-col justify-between p-[8%] ${tones[product.tone]}`}>
            <div className="flex h-full flex-col justify-between border border-current/30 p-[9%] text-center">
              <span className="font-serif text-[8cqw] italic">{t.products.covers[product.category]}</span>
              <span className="font-serif text-[15cqw] leading-[1.02] [overflow-wrap:anywhere]">{item.name}</span>
              <span className="text-[max(5cqw,10px)] tracking-wide">{t.brand.name}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
