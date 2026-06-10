import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { en } from './en';
import { zh } from './zh';

type Lang = 'en' | 'zh';
const STORAGE_KEY = 'ascii-ui-lang';

const dicts: Record<Lang, any> = { en, zh };

interface I18nContext {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (path: string) => string;
}

const Ctx = createContext<I18nContext>({
  lang: 'en', setLang: () => {}, t: (p: string) => p,
});

function lookup(obj: any, path: string): string | undefined {
  const keys = path.split('.');
  let cur = obj;
  for (const k of keys) {
    if (!cur || typeof cur !== 'object' || !(k in cur)) return undefined;
    cur = cur[k];
  }
  return typeof cur === 'string' ? cur : undefined;
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'zh') return saved;
    } catch { /* */ }
    return 'en';
  });

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { localStorage.setItem(STORAGE_KEY, l); } catch { /* */ }
  }, []);

  const t = useCallback((path: string): string => {
    return lookup(dicts[lang], path) || lookup(dicts.en, path) || path;
  }, [lang]);

  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}

export function useT() {
  return useContext(Ctx).t;
}

export function useLang(): [Lang, (l: Lang) => void] {
  const { lang, setLang } = useContext(Ctx);
  return [lang, setLang];
}
