import { useLocale } from '../../features/locale/Locale';
import './UI.css';
import { Link } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';
import { useSession } from '../../features/auth/Session';

export function Brand() {
  return <Link to="/" className="brand"><img src={import.meta.env.BASE_URL + 'brand.svg'} alt="" width="37" height="37" /><span>Learning<span>Fest</span></span></Link>;
}

export function ThemeButton() {
  const { t } = useLocale();
  const { dark, setDark } = useSession();
  return <button className="icon-button" type="button" aria-label={t(dark ? 'Yorug‘ rejim' : 'Tungi rejim')} onClick={() => setDark(!dark)}>{dark ? <Sun size={18} /> : <Moon size={18} />}</button>;
}

export function Badge({ children }) {
  return <span className="badge">{children}</span>;
}

export function Empty({ title, children }) {
  const { t } = useLocale();
  return <div className="card empty"><h2>{t(title)}</h2><p>{children}</p></div>;
}

export function Progress({ value, label }) {
  return <progress max="100" value={value} aria-label={label} />;
}
