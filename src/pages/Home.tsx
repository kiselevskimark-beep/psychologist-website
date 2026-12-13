import { Link } from 'react-router-dom';
import { products } from '../content/catalog';
import { useI18n } from '../lib/i18n';
import { FinalCta, Philosophy, ServiceRows, Signature, Testimonials } from '../components/Blocks';
import { Photo } from '../components/Photo';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';

export function Home() {
  const { t, to } = useI18n();
  const { hero, about } = t.home;
  return (
    <>
      <section className="relative grid lg:min-h-[min(calc(100svh-5rem),58rem)] lg:grid-cols-12">
        <div className="rise flex flex-col justify-center px-6 pt-12 pb-10 sm:px-10 lg:col-span-6 lg:py-20 lg:pr-12 lg:pl-[max(4rem,calc((100vw-86rem)/2+4rem))]">
          <h1 className="display max-w-[9.5em]">{hero.title}</h1>
          <p className="lead mt-7 max-w-md">{hero.text}</p>
          <div className="mt-9 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-8">
            <Link to={to('/contact', '#booking')} className="btn max-sm:w-full">{t.cta.book}</Link>
            <Link to={to('/about')} className="link">{t.cta.more}</Link>
          </div>
          <p className="mt-12 flex items-center gap-4 text-sm text-umber"><span aria-hidden="true" className="h-px w-12 bg-current" />{hero.note}</p>
        </div>
        <div className="relative max-lg:ml-10 max-lg:sm:ml-32 lg:col-span-6">
          <Photo name="portrait" priority sizes="(min-width: 1024px) 50vw, 90vw" className="unveil h-[70svh] max-h-[44rem] min-h-[26rem] lg:absolute! lg:inset-0 lg:h-auto lg:max-h-none" />
          <div className="absolute bottom-6 -left-6 w-28 border-[6px] border-ivory sm:w-44 lg:bottom-12 lg:-left-20 lg:w-52">
            <Photo name="plant" decorative sizes="220px" className="aspect-[4/5]" />
          </div>
        </div>
      </section>

      <section className="section">
        <Reveal className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Photo name="portrait" sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[3/4] max-lg:mr-10" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-16">
            <h2 className="title">{about.title}</h2>
            <p className="mt-8 font-serif text-2xl leading-relaxed">{about.intro}</p>
            <dl className="mt-10">
              {about.items.map((item) => (
                <div key={item.title} className="grid gap-2 border-t border-espresso/20 py-6 sm:grid-cols-[11rem_1fr] sm:gap-8">
                  <dt className="font-serif text-xl leading-snug">{item.title}</dt>
                  <dd className="text-umber">{item.text}</dd>
                </div>
              ))}
            </dl>
            <Signature className="mt-6" />
            <Link to={to('/about')} className="link mt-8">{t.cta.about}</Link>
          </div>
        </Reveal>
      </section>

      <Philosophy />

      <section className="section">
        <Reveal className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="title">{t.home.servicesTitle}</h2>
            <Link to={to('/services')} className="link">{t.cta.allServices}</Link>
          </div>
          <ServiceRows />
        </Reveal>
      </section>

      <section className="section bg-cream">
        <Reveal className="wrap">
          <div className="grid items-end gap-6 lg:grid-cols-12">
            <h2 className="title lg:col-span-6">{t.home.productsTitle}</h2>
            <p className="max-w-sm text-umber lg:col-span-4">{t.home.productsText}</p>
            <Link to={to('/products')} className="link lg:col-span-2 lg:justify-self-end">{t.cta.allProducts}</Link>
          </div>
          <div className="mt-14 grid gap-14 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3 lg:gap-12">
            {products.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </Reveal>
      </section>

      <Testimonials />
      <FinalCta />
    </>
  );
}
