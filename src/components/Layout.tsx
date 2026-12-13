import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { site } from '../content/site';
import { langs, remember, useI18n } from '../lib/i18n';
import { metaFor, url } from '../lib/routes';

const pages = [['/', 'home'], ['/about', 'about'], ['/services', 'services'], ['/products', 'products'], ['/contact', 'contact']] as const;

function LanguageSwitch({ className = '' }: { className?: string }) {
  const { lang, t } = useI18n();
  const { pathname, search, hash } = useLocation();
  const rest = pathname.replace(/^\/(ru|en)/, '').replace(/\/+$/, '') || '/';
  return (
    <div role="group" aria-label={t.nav.language} className={`flex items-center text-sm ${className}`}>
      {langs.map((l, i) => (
        <span key={l} className="flex items-center">
          {i > 0 && <span aria-hidden="true" className="h-3 w-px bg-current opacity-30" />}
          <Link to={url(l, rest) + search + hash} onClick={() => remember(l)} lang={l} hrefLang={l} aria-current={l === lang ? 'true' : undefined}
            className={`flex h-11 w-10 items-center justify-center ${l === lang ? 'font-semibold' : 'opacity-60 hover:opacity-100'}`}>
            {l.toUpperCase()}
          </Link>
        </span>
      ))}
    </div>
  );
}

function Brand() {
  const { t, to } = useI18n();
  return (
    <Link to={to('/')} className="block leading-tight">
      <span className="block font-serif text-[1.65rem]">{t.brand.name}</span>
      <span className="block text-xs tracking-wide opacity-70">{t.brand.role}</span>
    </Link>
  );
}

function Header() {
  const { t, to } = useI18n();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const outside = document.querySelectorAll('main, footer');
    outside.forEach((el) => el.setAttribute('inert', ''));
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); toggle.current?.focus(); } };
    const mq = matchMedia('(min-width: 1024px)');
    const wide = () => { if (mq.matches) setOpen(false); };
    addEventListener('keydown', key);
    mq.addEventListener('change', wide);
    return () => {
      document.body.style.overflow = '';
      outside.forEach((el) => el.removeAttribute('inert'));
      removeEventListener('keydown', key);
      mq.removeEventListener('change', wide);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-espresso/12 bg-ivory">
      <div className="wrap flex h-20 items-center justify-between gap-6">
        <Brand />
        <nav aria-label={t.nav.main} className="hidden items-center gap-7 lg:flex xl:gap-10">
          {pages.map(([path, key]) => (
            <NavLink key={key} to={to(path)} end={path === '/'}
              className={({ isActive }) => `border-b py-2 text-sm transition-colors ${isActive ? 'border-espresso' : 'border-transparent hover:border-espresso/40'}`}>
              {t.nav[key]}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3 sm:gap-6">
          <LanguageSwitch />
          <Link to={to('/contact', '#booking')} className="btn btn-outline min-h-11! hidden! xl:inline-flex!">{t.cta.bookShort}</Link>
          <button ref={toggle} type="button" className="min-h-11 cursor-pointer text-sm font-medium lg:hidden" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
            {open ? t.nav.close : t.nav.menu}
          </button>
        </div>
      </div>
      {open && (
        <div id="mobile-menu" className="unveil absolute inset-x-0 top-full flex h-[calc(100dvh-5rem)] flex-col justify-between overflow-y-auto bg-ivory px-6 pt-6 pb-10 sm:px-10 lg:hidden" style={{ animationDuration: '.35s' }}>
          <nav aria-label={t.nav.main}>
            {pages.map(([path, key]) => (
              <NavLink key={key} to={to(path)} end={path === '/'} onClick={() => setOpen(false)}
                className={({ isActive }) => `block border-b border-espresso/12 py-4 font-serif text-4xl ${isActive ? 'italic' : ''}`}>
                {t.nav[key]}
              </NavLink>
            ))}
          </nav>
          <div className="mt-10">
            <Link to={to('/contact', '#booking')} className="btn w-full" onClick={() => setOpen(false)}>{t.cta.book}</Link>
            <a href={`mailto:${site.email}`} className="link mt-4">{site.email}</a>
          </div>
        </div>
      )}
    </header>
  );
}

function Footer() {
  const { t, to } = useI18n();
  return (
    <footer className="bg-charcoal text-cream">
      <div className="wrap py-16 lg:py-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5"><Brand /></div>
          <nav aria-label={t.footer.nav} className="md:col-span-3">
            {pages.map(([path, key]) => <Link key={key} to={to(path)} className="block w-fit py-1.5 text-sm hover:underline">{t.nav[key]}</Link>)}
          </nav>
          <div className="text-sm md:col-span-4">
            <p className="font-serif text-2xl">{t.footer.contact}</p>
            <a href={`mailto:${site.email}`} className="link mt-2">{site.email}</a>
            <div className="flex flex-wrap gap-x-6">
              {site.socials.map((s) => <a key={s.label} href={s.href} className="link" rel="noopener noreferrer" target="_blank">{s.label}</a>)}
            </div>
          </div>
        </div>
        <p className="mt-14 max-w-2xl text-sm text-champagne">{t.contact.emergency}</p>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-cream/15 pt-6 text-xs text-champagne">
          <span>© {new Date().getFullYear()} {t.brand.name}. {t.footer.rights}</span>
          <Link to={to('/privacy')} className="link text-xs!">{t.footer.privacy}</Link>
          <a href="#top" className="link text-xs!" onClick={(e) => { e.preventDefault(); scrollTo({ top: 0 }); }}>{t.footer.top}</a>
        </div>
        {site.isDemo && <p className="mt-4 text-xs text-taupe">{t.footer.demo} {t.footer.photo}.</p>}
      </div>
    </footer>
  );
}

/** Keeps <html lang>, title and SEO tags in step with client-side navigation. */
function useDocumentMeta() {
  const { lang } = useI18n();
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname.replace(/^\/(ru|en)/, '') || '/';
    const m = metaFor(lang, path);
    document.documentElement.lang = lang;
    document.title = m.title;
    const set = (sel: string, attr: string, value: string) => document.head.querySelector(sel)?.setAttribute(attr, value);
    set('meta[name="description"]', 'content', m.description);
    set('meta[property="og:title"]', 'content', m.title);
    set('meta[property="og:description"]', 'content', m.description);
    const canon = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canon) {
      const origin = new URL(canon.href).origin;
      const clean = path.replace(/\/+$/, '') || '/';
      canon.href = origin + url(lang, clean);
      set('meta[property="og:url"]', 'content', canon.href);
      set('link[hreflang="ru"]', 'href', origin + url('ru', clean));
      set('link[hreflang="en"]', 'href', origin + url('en', clean));
      set('link[hreflang="x-default"]', 'href', origin + url('ru', clean));
    }
  }, [lang, pathname]);
}

function useScrollOnNavigate() {
  const { pathname, hash } = useLocation();
  const previous = useRef<string | null>(null);
  useEffect(() => {
    const first = previous.current === null;
    const page = pathname.replace(/^\/(ru|en)/, '');
    const samePage = previous.current === page;
    previous.current = page;
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else if (!first && !samePage) {
      scrollTo({ top: 0, behavior: 'instant' });
      document.getElementById('content')?.focus({ preventScroll: true });
    }
  }, [pathname, hash]);
}

export function Layout() {
  const { t } = useI18n();
  useDocumentMeta();
  useScrollOnNavigate();
  return (
    <>
      <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-espresso focus:px-4 focus:py-3 focus:text-ivory">{t.nav.skip}</a>
      <Header />
      <main id="content" tabIndex={-1} className="outline-none"><Outlet /></main>
      <Footer />
    </>
  );
}
