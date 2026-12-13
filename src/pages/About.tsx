import { useI18n } from '../lib/i18n';
import { FinalCta, PageHead, Philosophy, Signature } from '../components/Blocks';
import { Photo } from '../components/Photo';
import { Reveal } from '../components/Reveal';

export function About() {
  const { t } = useI18n();
  const a = t.about;
  return (
    <>
      <PageHead title={a.title} lead={a.lead} />
      <div className="wrap grid grid-cols-12 items-end gap-4 sm:gap-8">
        <Photo name="portrait" priority sizes="(min-width: 1024px) 58vw, 66vw" className="unveil col-span-8 aspect-[4/5] lg:col-span-7 lg:aspect-[6/5]" />
        <Photo name="chair" sizes="33vw" className="col-span-4 aspect-[3/5] lg:col-span-4 lg:col-start-9 lg:aspect-[3/4]" />
      </div>

      <section className="section">
        <Reveal className="wrap grid gap-10 lg:grid-cols-12">
          <h2 className="title lg:col-span-4">{a.bioTitle}</h2>
          <div className="lg:col-span-6 lg:col-start-6">
            {a.bio.map((p) => <p key={p} className="mb-6 max-w-prose">{p}</p>)}
            <h3 className="subtitle mt-12">{a.personalTitle}</h3>
            <p className="mt-5 font-serif text-2xl leading-relaxed italic">{a.personal}</p>
            <Signature className="mt-8" />
          </div>
        </Reveal>
      </section>

      <Philosophy />

      <section className="section">
        <Reveal className="wrap grid gap-10 lg:grid-cols-12">
          <h2 className="title lg:col-span-4">{a.eduTitle}</h2>
          <ul className="border-b border-espresso/20 lg:col-span-7 lg:col-start-6">
            {a.edu.map((e) => (
              <li key={e.title} className="grid gap-1 border-t border-espresso/20 py-6 sm:grid-cols-[7rem_1fr]">
                <span className="font-serif text-xl text-umber">{e.year}</span>
                <span><span className="block">{e.title}</span><span className="text-sm text-umber">{e.place}</span></span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="section bg-cream">
        <Reveal className="wrap">
          <h2 className="title">{a.methodTitle}</h2>
          <ol className="mt-14 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
            {a.method.map((m, i) => (
              <li key={m.title} className="border-t border-espresso/25 pt-6 pb-10">
                <span className="font-serif text-5xl text-umber italic" aria-hidden="true">{i + 1}</span>
                <h3 className="mt-6 text-2xl">{m.title}</h3>
                <p className="mt-3 text-umber">{m.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      <FinalCta />
    </>
  );
}
