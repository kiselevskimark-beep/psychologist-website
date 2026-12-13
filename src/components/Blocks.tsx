import { Link } from 'react-router-dom';
import { serviceIds } from '../content/catalog';
import { useI18n } from '../lib/i18n';
import { Reveal } from './Reveal';

export function PageHead({ title, lead }: { title: string; lead: string }) {
  return (
    <div className="wrap rise pt-16 pb-14 sm:pt-24 lg:pt-32 lg:pb-20">
      <div className="grid items-end gap-6 lg:grid-cols-12">
        <h1 className="display lg:col-span-7">{title}</h1>
        <p className="lead max-w-md lg:col-span-4 lg:col-start-9">{lead}</p>
      </div>
    </div>
  );
}

export function Philosophy() {
  const { t } = useI18n();
  return (
    <section className="section bg-espresso text-ivory">
      <Reveal className="wrap">
        <h2 className="max-w-[12em]" style={{ fontSize: 'clamp(2.8rem, 7vw, 7rem)', lineHeight: 1 }}>{t.philosophy.title}</h2>
        <p className="mt-8 max-w-md text-champagne lg:ml-auto lg:mr-[8%]">{t.philosophy.lead}</p>
        <ol className="mt-16 lg:mt-24">
          {t.philosophy.items.map((item, i) => (
            <li key={item.title} className="grid grid-cols-[4.5rem_1fr] items-baseline gap-x-4 border-t border-champagne/25 py-8 md:grid-cols-12 md:py-12">
              <span aria-hidden="true" className="font-serif text-6xl leading-none text-taupe italic md:col-span-2 md:text-8xl">{i + 1}</span>
              <h3 className="subtitle md:col-span-5">{item.title}</h3>
              <p className="col-start-2 mt-3 max-w-md text-champagne md:col-span-5 md:col-start-8 md:mt-0">{item.text}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}

export function ServiceRows() {
  const { t, to } = useI18n();
  return (
    <div className="mt-14 border-b border-espresso/20">
      {serviceIds.map((id) => {
        const s = t.services.items[id];
        return (
          <article key={id} className="group grid gap-6 border-t border-espresso/20 py-10 lg:grid-cols-12 lg:gap-10 lg:py-14">
            <h3 className="subtitle transition-transform duration-500 lg:col-span-4 lg:group-hover:translate-x-2">{s.name}</h3>
            <div className="lg:col-span-5">
              <p>{s.short}</p>
              <dl className="mt-5 space-y-1 text-sm text-umber">
                {([['formatLabel', s.format], ['durationLabel', s.duration], ['priceLabel', s.price]] as const).map(([k, v]) => (
                  <div key={k} className="flex gap-4"><dt className="w-28 shrink-0">{t.services[k]}</dt><dd className="text-espresso">{v}</dd></div>
                ))}
              </dl>
            </div>
            <div className="lg:col-span-3 lg:text-right">
              <Link to={to('/contact', `?service=${id}#booking`)} className="btn btn-outline" aria-label={`${t.cta.book}: ${s.name}`}>{t.cta.bookShort}</Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function Testimonials() {
  const { t } = useI18n();
  return (
    <section className="section">
      <Reveal className="wrap">
        <h2 className="title">{t.testimonials.title}</h2>
        <p className="mt-4 text-sm text-umber">{t.testimonials.note}</p>
        <div className="mt-14 grid border-y border-espresso/20 lg:grid-cols-3 lg:divide-x lg:divide-espresso/20 max-lg:divide-y max-lg:divide-espresso/20">
          {t.testimonials.items.map((item) => (
            <figure key={item.quote} className="flex flex-col py-10 lg:px-10 lg:py-14 lg:first:pl-0 lg:last:pr-0">
              <p className="text-xs text-umber">{t.testimonials.demo}</p>
              <blockquote className="mt-5 font-serif text-[1.75rem] leading-snug italic">«{item.quote}»</blockquote>
              <figcaption className="mt-auto pt-8 text-sm text-umber">{item.who}</figcaption>
            </figure>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

export function FinalCta() {
  const { t, to } = useI18n();
  return (
    <section className="section bg-champagne">
      <Reveal className="wrap text-center">
        <h2 className="mx-auto max-w-[13em]" style={{ fontSize: 'clamp(2.6rem, 6vw, 6rem)' }}>{t.finalCta.title}</h2>
        <p className="mx-auto mt-7 max-w-md">{t.finalCta.text}</p>
        <Link to={to('/contact', '#booking')} className="btn mt-10">{t.cta.book}</Link>
      </Reveal>
    </section>
  );
}

export function Signature({ className = '' }: { className?: string }) {
  const { t } = useI18n();
  return (
    <div className={`w-fit ${className}`}>
      <p className="-rotate-3 font-script text-3xl">{t.brand.name}</p>
      <svg aria-hidden="true" viewBox="0 0 220 24" className="-mt-1 w-52 text-umber" fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round">
        <path d="M4 18C52 10 120 6 178 8c22 1 30 5 16 8-10 2-22-1-18-7 3-5 18-7 40-6" />
      </svg>
    </div>
  );
}
