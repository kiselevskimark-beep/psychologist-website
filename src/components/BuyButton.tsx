import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Product } from '../content/catalog';
import { useI18n } from '../lib/i18n';

export function BuyButton({ product }: { product: Product }) {
  const { t, to } = useI18n();
  const ref = useRef<HTMLDialogElement>(null);
  const navigate = useNavigate();
  const name = t.products.items[product.id].name;
  if (product.paymentUrl) return <a className="btn" href={product.paymentUrl}>{t.cta.buy}</a>;
  return (
    <>
      <button type="button" className="btn" onClick={() => ref.current?.showModal()} aria-haspopup="dialog">{t.cta.buy}</button>
      <dialog ref={ref} aria-labelledby={`buy-${product.id}`} className="m-auto w-[min(30rem,calc(100%-2rem))] border border-champagne bg-ivory p-8 text-espresso backdrop:bg-charcoal/60 sm:p-10">
        <h2 id={`buy-${product.id}`} className="subtitle">{t.products.demoTitle}</h2>
        <p className="mt-4 text-umber">{t.products.demoText}</p>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <button type="button" className="btn" onClick={() => { ref.current?.close(); navigate(to('/contact', `?product=${product.id}#message`)); }}>{t.products.demoAction}</button>
          <button type="button" className="link" onClick={() => ref.current?.close()}>{t.nav.close}</button>
        </div>
      </dialog>
    </>
  );
}
