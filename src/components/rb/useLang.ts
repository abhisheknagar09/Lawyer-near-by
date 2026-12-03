import { useEffect, useState } from 'react';

/**
 * The language bar swaps text by rewriting data-t elements, which would
 * break React-owned DOM. Islands instead listen for the `lnb:lang` event the
 * bar dispatches, and look their strings up in the same dictionaries
 * (serialised into #lnb-i18n). English is the fallback, as everywhere.
 */
type Dicts = Record<string, Record<string, string>>;

let cache: Dicts | null = null;
const dicts = (): Dicts => {
  if (cache) return cache;
  try {
    cache = JSON.parse(document.getElementById('lnb-i18n')?.textContent || '{}');
  } catch {
    cache = {};
  }
  return cache!;
};

export function useT() {
  const [lang, setLang] = useState('en');

  useEffect(() => {
    setLang(document.documentElement.lang || 'en');
    const on = (e: Event) => setLang((e as CustomEvent<string>).detail);
    document.addEventListener('lnb:lang', on);
    return () => document.removeEventListener('lnb:lang', on);
  }, []);

  return (key: string, english: string) => (lang === 'en' ? english : dicts()[lang]?.[key] ?? english);
}
