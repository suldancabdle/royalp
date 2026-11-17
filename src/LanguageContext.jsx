import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { dictionaries } from './i18n';

const LanguageContext = createContext(null);
const LANG_KEY = 'royalLang';

function getStoredLanguage() {
  try {
    const stored = localStorage.getItem(LANG_KEY);
    if (stored === 'en' || stored === 'so') return stored;
  } catch (e) {
    /* ignore */
  }
  return 'en';
}

function setMeta(selector, value) {
  const node = document.querySelector(selector);
  if (node && value) node.setAttribute('content', value);
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getStoredLanguage);

  const t = useCallback(
    (key) => {
      const dict = dictionaries[lang] || dictionaries.en;
      if (dict[key] != null) return dict[key];
      if (dictionaries.en[key] != null) return dictionaries.en[key];
      return key;
    },
    [lang]
  );

  useEffect(() => {
    const dict = dictionaries[lang] || dictionaries.en;
    document.documentElement.lang = lang;
    if (dict['meta.title']) document.title = dict['meta.title'];
    setMeta('meta[name="description"]', dict['meta.description']);
    setMeta('meta[property="og:title"]', dict['meta.title']);
    setMeta('meta[property="og:description"]', dict['meta.description']);
    setMeta('meta[property="og:locale"]', lang === 'so' ? 'so_SO' : 'en_US');
    setMeta('meta[name="twitter:title"]', dict['meta.title']);
    setMeta('meta[name="twitter:description"]', dict['meta.description']);
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (e) {
      /* ignore */
    }
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, t }), [lang, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
