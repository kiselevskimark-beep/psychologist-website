import { useI18n } from '../lib/i18n';

export function Privacy() {
  const { t, lang } = useI18n();
  return (
    <div className="wrap max-w-4xl! py-16 lg:py-28">
      <h1 className="title [overflow-wrap:anywhere]" lang={lang} style={{ hyphens: "auto" }}>{t.privacy.title}</h1>
      <p className="mt-8 border border-espresso/30 p-5 text-sm">{t.privacy.draft}</p>
      {t.privacy.sections.map((s) => (
        <section key={s.title} className="mt-12">
          <h2 className="subtitle">{s.title}</h2>
          <p className="mt-4 max-w-prose text-umber">{s.text}</p>
        </section>
      ))}
    </div>
  );
}
