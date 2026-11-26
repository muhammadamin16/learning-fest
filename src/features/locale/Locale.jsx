import { createContext, useContext, useEffect, useState } from 'react';
import { readStorage, writeStorage } from '../../lib/storage';
import { messages } from './messages';

export const languages = { uz: 'O‘zbekcha', ru: 'Русский', en: 'English' };
const LocaleContext = createContext(null);

export function LocaleProvider({ children }) {
  const [locale, setLocale] = useState(() => {
    const value = readStorage('learning-fest.locale', 'uz');
    return Object.hasOwn(languages, value) ? value : 'uz';
  });
  useEffect(() => {
    document.documentElement.lang = locale;
    writeStorage('learning-fest.locale', locale);
  }, [locale]);
  const t = value => messages[value]?.[locale] ?? value;
  return <LocaleContext.Provider value={{ locale, setLocale, t }}>{children}</LocaleContext.Provider>;
}

export function useLocale() { return useContext(LocaleContext); }
