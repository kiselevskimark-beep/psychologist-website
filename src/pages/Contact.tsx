import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { products, serviceIds } from '../content/catalog';
import { site } from '../content/site';
import { useI18n } from '../lib/i18n';
import { PageHead } from '../components/Blocks';
import { Form } from '../components/Form';
import { Photo } from '../components/Photo';

export function Contact() {
  const { t } = useI18n();
  const { search } = useLocation();
  const c = t.contact;
  // read after mount so the prerendered HTML matches the first client render
  const [preset, setPreset] = useState<{ booking?: Record<string, string>; message?: Record<string, string> }>({});
  useEffect(() => {
    const q = new URLSearchParams(search);
    const service = serviceIds.find((id) => id === q.get('service'));
    const product = products.find((p) => p.id === q.get('product'));
    setPreset({
      booking: service && { service },
      message: product && { message: `${t.products.demoMessage} «${t.products.items[product.id].name}».` },
    });
  }, [search, t]);

  return (
    <>
      <PageHead title={c.title} lead={c.intro} />
      <div className="wrap grid gap-16 border-t border-espresso/20 py-16 lg:grid-cols-12 lg:py-24">
        <aside className="lg:col-span-4">
          <dl className="space-y-8">
            <div><dt className="text-sm text-umber">{c.emailLabel}</dt><dd><a className="link font-serif text-2xl! font-normal!" href={`mailto:${site.email}`}>{site.email}</a></dd></div>
            <div><dt className="text-sm text-umber">{c.socialsLabel}</dt><dd className="flex flex-wrap gap-x-7">{site.socials.map((s) => <a key={s.label} className="link" href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>)}</dd></div>
            <div><dt className="text-sm text-umber">{c.hoursLabel}</dt><dd>{c.hours}</dd></div>
          </dl>
          <p className="mt-10 border-t border-espresso/20 pt-6 text-sm text-umber">{c.emergency}</p>
          <Photo name="chair" sizes="30vw" className="mt-10 aspect-[4/5] max-lg:hidden" />
        </aside>
        <div className="lg:col-span-7 lg:col-start-6">
          <section id="booking" aria-labelledby="booking-title">
            <h2 id="booking-title" className="title mb-10">{c.bookingTitle}</h2>
            <Form kind="booking" preset={preset.booking} />
          </section>
          <section id="message" aria-labelledby="message-title" className="mt-24 border-t border-espresso/20 pt-16">
            <h2 id="message-title" className="title mb-10">{c.messageTitle}</h2>
            <Form kind="message" preset={preset.message} />
          </section>
        </div>
      </div>
    </>
  );
}
