import { createContext, useContext, useEffect, useState } from 'react';
import { readStorage, writeStorage } from '../../lib/storage';
import { messages } from './messages';

export const languages = { en: 'English', uz: 'O‘zbekcha', ru: 'Русский' };
const defaultLocale = 'en';
const LocaleContext = createContext(null);

export function LocaleProvider({ children }) {
  const [locale, setLocale] = useState(() => {
    const value = readStorage('learning-fest.locale', defaultLocale);
    return Object.hasOwn(languages, value) ? value : defaultLocale;
  });
  useEffect(() => {
    document.documentElement.lang = locale;
    const title = messages['Onlayn ta’lim platformasi']?.[locale] ?? 'Onlayn ta’lim platformasi';
    document.title = 'Learning Fest — ' + title;
    writeStorage('learning-fest.locale', locale);
  }, [locale]);
  const t = value => messages[value]?.[locale] ?? value;
  return <LocaleContext.Provider value={{ locale, setLocale, t }}>{children}</LocaleContext.Provider>;
}

export function useLocale() { return useContext(LocaleContext); }
