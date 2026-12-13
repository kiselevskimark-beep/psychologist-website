import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { products, type Product } from '../content/catalog';
import { useI18n } from '../lib/i18n';
import { PageHead } from '../components/Blocks';
import { BuyButton } from '../components/BuyButton';
import { Cover } from '../components/Cover';
import { ProductCard } from '../components/ProductCard';
import { NotFound } from './NotFound';

export function Products() {
  const { t } = useI18n();
  const [filter, setFilter] = useState<'all' | Product['category']>('all');
  const p = t.products;
  return (
    <>
      <PageHead title={p.title} lead={p.intro} />
      <div className="wrap pb-24 lg:pb-40">
        <div role="group" aria-label={p.filterLabel} className="flex flex-wrap gap-x-9 border-y border-espresso/20 py-2">
          {(['all', 'guide', 'material', 'program'] as const).map((c) => (
            <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)}
              className={`min-h-11 cursor-pointer border-b text-sm ${filter === c ? 'border-espresso font-semibold' : 'border-transparent text-umber hover:text-espresso'}`}>
              {c === 'all' ? p.all : p.categories[c]}
            </button>
          ))}
        </div>
        <h2 className="sr-only">{p.title}</h2>
        <div className="mt-14 grid gap-16 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3 lg:gap-12">
          {products.filter((x) => filter === 'all' || x.category === filter).map((x) => <ProductCard key={x.id} product={x} />)}
        </div>
      </div>
    </>
  );
}

export function ProductPage() {
  const { id } = useParams();
  const { t, to } = useI18n();
  const product = products.find((x) => x.id === id);
  if (!product) return <NotFound />;
  const p = t.products;
  const item = p.items[product.id];
  return (
    <>
      <div className="wrap pt-6"><Link to={to('/products')} className="link">{p.back}</Link></div>
      <div className="wrap rise grid gap-12 pt-6 pb-24 lg:grid-cols-12 lg:gap-16 lg:pb-36">
        <div className="lg:col-span-6"><Cover product={product} large /></div>
        <div className="lg:col-span-5 lg:col-start-8 lg:pt-10">
          <p className="text-sm text-umber">{p.categories[product.category]}</p>
          <h1 className="display mt-4">{item.name}</h1>
          <p className="mt-7 font-serif text-2xl leading-relaxed">{item.short}</p>
          <p className="mt-5 text-umber">{item.long}</p>
          <h2 className="mt-10 text-2xl">{p.includesTitle}</h2>
          <ul className="mt-3">{item.includes.map((x) => <li key={x} className="border-b border-espresso/15 py-3">{x}</li>)}</ul>
          <dl className="mt-8 flex flex-wrap gap-x-14 gap-y-4">
            <div><dt className="text-sm text-umber">{p.formatLabel}</dt><dd className="font-serif text-2xl">{item.format}</dd></div>
            <div><dt className="text-sm text-umber">{p.priceLabel}</dt><dd className="font-serif text-2xl">{p.price}</dd></div>
          </dl>
          <div className="mt-9"><BuyButton product={product} /></div>
        </div>
      </div>
      <section className="section bg-cream">
        <div className="wrap">
          <h2 className="title">{p.other}</h2>
          <div className="mt-12 grid gap-16 sm:grid-cols-2 sm:gap-10 lg:max-w-4xl">
            {products.filter((x) => x.id !== product.id).map((x) => <ProductCard key={x.id} product={x} />)}
          </div>
        </div>
      </section>
    </>
  );
}
