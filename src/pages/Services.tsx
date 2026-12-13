import { Link } from 'react-router-dom';
import { serviceIds } from '../content/catalog';
import type { PhotoKey } from '../content/images';
import { useI18n } from '../lib/i18n';
import { FinalCta, PageHead } from '../components/Blocks';
import { Photo } from '../components/Photo';
import { Reveal } from '../components/Reveal';

const images: PhotoKey[] = ['chair', 'plant', 'notebook'];

export function Services() {
  const { t, to } = useI18n();
  const s = t.services;
  return (
    <>
      <PageHead title={s.title} lead={s.intro} />

      {serviceIds.map((id, i) => {
        const item = s.items[id];
        const flip = i % 2 === 1;
        return (
          <section key={id} id={id} className={`border-t border-espresso/15 py-16 lg:py-28 ${flip ? 'bg-cream' : ''}`}>
            <Reveal className="wrap grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <Photo name={images[i]} sizes="(min-width: 1024px) 40vw, 100vw" className={`aspect-[4/3] lg:col-span-5 lg:aspect-[4/5] ${flip ? 'lg:order-2 lg:col-start-8' : ''}`} />
              <div className={`lg:col-span-6 ${flip ? 'lg:col-start-1 lg:row-start-1' : 'lg:col-start-7'}`}>
                <h2 className="title">{item.name}</h2>
                <p className="mt-6 max-w-prose">{item.long}</p>
                <h3 className="mt-9 text-2xl">{s.forLabel}</h3>
                <ul className="mt-3">{item.for.map((f) => <li key={f} className="border-b border-espresso/15 py-3 text-umber">{f}</li>)}</ul>
                <dl className="mt-8 grid gap-6 sm:grid-cols-3">
                  {([['formatLabel', item.format], ['durationLabel', item.duration], ['priceLabel', item.price]] as const).map(([k, v]) => (
                    <div key={k}><dt className="text-sm text-umber">{s[k]}</dt><dd className="mt-1 font-serif text-xl leading-snug">{v}</dd></div>
                  ))}
                </dl>
                <Link to={to('/contact', `?service=${id}#booking`)} className="btn mt-10 max-sm:w-full">{t.cta.book}</Link>
              </div>
            </Reveal>
          </section>
        );
      })}

      <section className="section border-t border-espresso/15">
        <Reveal className="wrap">
          <h2 className="title">{s.formatsTitle}</h2>
          <div className="mt-12 grid gap-x-10 md:grid-cols-3">
            {s.formats.map((f) => (
              <div key={f.title} className="border-t border-espresso/25 py-7">
                <h3 className="text-2xl">{f.title}</h3>
                <p className="mt-3 text-umber">{f.text}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="section bg-cream" id="faq">
        <Reveal className="wrap grid gap-10 lg:grid-cols-12">
          <h2 className="title lg:col-span-4">{s.faqTitle}</h2>
          <div className="border-b border-espresso/20 lg:col-span-7 lg:col-start-6">
            {s.faq.map((f) => (
              <details key={f.q} className="group border-t border-espresso/20">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-serif text-2xl leading-snug [&::-webkit-details-marker]:hidden">
                  {f.q}<span aria-hidden="true" className="text-3xl font-light transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-prose pb-7 text-umber">{f.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </section>

      <FinalCta />
    </>
  );
}
