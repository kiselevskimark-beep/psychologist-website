import { createContext, useContext } from 'react';
import { ru, type Content } from '../content/ru';
import { en } from '../content/en';

export const langs = ['ru', 'en'] as const;
export type Lang = (typeof langs)[number];
export const dictionaries: Record<Lang, Content> = { ru, en };

const Ctx = createContext<Lang>('ru');
export const LangProvider = Ctx.Provider;

export function useI18n() {
  const lang = useContext(Ctx);
  return {
    lang,
    t: dictionaries[lang],
    /** '/about' -> '/en/about/' */
    to: (path = '/', suffix = '') => `/${lang}${path === '/' ? '/' : `${path}/`}${suffix}`,
  };
}

export function remember(lang: Lang) {
  try { localStorage.setItem('lang', lang); } catch { /* storage unavailable */ }
}
