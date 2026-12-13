import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { serviceIds } from '../content/catalog';
import { site } from '../content/site';
import { useI18n } from '../lib/i18n';

type Kind = 'booking' | 'message';
type Values = Record<string, string>;
type ErrorKey = 'name' | 'email' | 'service' | 'message' | 'consent';

const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;

function validate(kind: Kind, v: Values) {
  const e: Partial<Record<ErrorKey, true>> = {};
  if ((v.name ?? '').trim().length < 2) e.name = true;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((v.email ?? '').trim())) e.email = true;
  if (kind === 'booking' && !v.service) e.service = true;
  if (kind === 'message' && (v.message ?? '').trim().length < 10) e.message = true;
  if (!v.consent) e.consent = true;
  return e;
}

export function Form({ kind, preset }: { kind: Kind; preset?: Values }) {
  const { t, to, lang } = useI18n();
  const f = t.form;
  const uid = useId();
  const [values, setValues] = useState<Values>({ format: 'online' });
  const [errors, setErrors] = useState<Partial<Record<ErrorKey, true>>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'demo' | 'failed'>('idle');
  const result = useRef<HTMLDivElement>(null);

  const presetKey = JSON.stringify(preset ?? {});
  useEffect(() => { setValues((v) => ({ ...v, ...JSON.parse(presetKey) })); }, [presetKey]);
  useEffect(() => { if (status === 'sent' || status === 'demo') result.current?.focus(); }, [status]);

  const set = (name: string, value: string) => {
    const next = { ...values, [name]: value };
    setValues(next);
    if (errors[name as ErrorKey] && !validate(kind, next)[name as ErrorKey]) setErrors(({ [name as ErrorKey]: _, ...rest }) => rest);
  };

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate(kind, values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) { (event.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus(); return; }
    if (values.website) return; // honeypot
    if (!endpoint) { setStatus('demo'); return; }
    setStatus('sending');
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ ...values, kind, lang }) });
      setStatus(res.ok ? 'sent' : 'failed');
    } catch { setStatus('failed'); }
  }

  if (status === 'sent' || status === 'demo') {
    return (
      <div ref={result} tabIndex={-1} role="status" className="border border-espresso/30 p-8 outline-none sm:p-10">
        <h3 className="subtitle">{status === 'sent' ? f.successTitle : f.demoTitle}</h3>
        <p className="mt-4 text-umber">{status === 'sent' ? f.successText : f.demoText}</p>
        {status === 'demo' && <a className="link" href={`mailto:${site.email}`}>{site.email}</a>}
        <div><button type="button" className="link mt-4" onClick={() => { setValues({ format: 'online', ...preset }); setStatus('idle'); }}>{f.again}</button></div>
      </div>
    );
  }

  const attrs = (name: string, error?: ErrorKey) => ({
    id: `${uid}${name}`, name, className: 'field', value: values[name] ?? '',
    onChange: (e: { target: { value: string } }) => set(name, e.target.value),
    ...(error && errors[error] ? { 'aria-invalid': true, 'aria-describedby': `${uid}${name}-error` } : {}),
  });
  const label = (name: string, text: string, optional?: boolean) => (
    <label htmlFor={`${uid}${name}`} className="block text-sm text-umber">{text}{optional && <span> ({f.optional})</span>}</label>
  );
  const error = (name: ErrorKey) => errors[name] && <p id={`${uid}${name}-error`} className="mt-2 text-sm text-[#8a3324]">{f.errors[name]}</p>;

  return (
    <form noValidate onSubmit={submit} className="grid gap-7 sm:grid-cols-2">
      <div>{label('name', f.name)}<input {...attrs('name', 'name')} autoComplete="name" required />{error('name')}</div>
      <div>{label('email', f.email)}<input {...attrs('email', 'email')} type="email" autoComplete="email" required />{error('email')}</div>
      {kind === 'booking' ? (
        <>
          <div>{label('phone', f.phone, true)}<input {...attrs('phone')} autoComplete="tel" /></div>
          <div>{label('service', f.service)}
            <select {...attrs('service', 'service')} required>
              <option value="">—</option>
              {serviceIds.map((id) => <option key={id} value={id}>{t.services.items[id].name}</option>)}
              <option value="unsure">{f.unsure}</option>
            </select>{error('service')}
          </div>
          <fieldset>
            <legend className="text-sm text-umber">{f.format}</legend>
            <div className="flex gap-8 pt-2">
              {(['online', 'offline'] as const).map((v) => (
                <label key={v} className="flex min-h-11 cursor-pointer items-center gap-3">
                  <input type="radio" name="format" value={v} checked={values.format === v} onChange={() => set('format', v)} className="h-4 w-4 accent-espresso" />{f[v]}
                </label>
              ))}
            </div>
          </fieldset>
          <div>{label('time', f.time, true)}<input {...attrs('time')} placeholder={f.timeHint} /></div>
          <div className="sm:col-span-2">{label('comment', f.comment, true)}<textarea {...attrs('comment')} rows={3} /><p className="mt-2 text-sm text-umber">{f.commentHint}</p></div>
        </>
      ) : (
        <div className="sm:col-span-2">{label('message', f.message)}<textarea {...attrs('message', 'message')} rows={5} required />{error('message')}</div>
      )}
      <div className="hidden" aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" value={values.website ?? ''} onChange={(e) => set('website', e.target.value)} /></div>
      <div className="sm:col-span-2">
        <div className="flex items-start gap-3 text-sm">
          <input id={`${uid}consent`} name="consent" type="checkbox" checked={Boolean(values.consent)} onChange={(e) => set('consent', e.target.checked ? 'yes' : '')}
            className="mt-1 h-5 w-5 shrink-0 accent-espresso" aria-invalid={errors.consent ? true : undefined} aria-describedby={errors.consent ? `${uid}consent-error` : undefined} />
          <p><label htmlFor={`${uid}consent`}>{f.consent}</label> <Link to={to('/privacy')} className="underline underline-offset-4">{f.consentLink}</Link></p>
        </div>
        {error('consent')}
      </div>
      <div className="sm:col-span-2">
        <button type="submit" className="btn max-sm:w-full" disabled={status === 'sending'}>{status === 'sending' ? f.sending : kind === 'booking' ? f.sendBooking : f.sendMessage}</button>
        {status === 'failed' && <p role="alert" className="mt-3 text-sm text-[#8a3324]">{f.errors.failed} <a className="underline" href={`mailto:${site.email}`}>{site.email}</a></p>}
      </div>
    </form>
  );
}
