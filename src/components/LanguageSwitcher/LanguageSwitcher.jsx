import './LanguageSwitcher.css';
import { languages, useLocale } from '../../features/locale/Locale';

export function LanguageSwitcher() {
  const { locale, setLocale } = useLocale();
  return <select className="language-switcher" value={locale} aria-label="Til / Язык / Language" onChange={event => setLocale(event.target.value)}>
    {Object.entries(languages).map(([code, label]) => <option key={code} value={code} lang={code}>{label}</option>)}
  </select>;
}
