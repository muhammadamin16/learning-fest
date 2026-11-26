import { useLocale } from '../../features/locale/Locale';
import './NotFound.css';
import { Link } from 'react-router-dom';

export function NotFound({ to = '/', label = 'Bosh sahifaga qaytish' }) {
  const { t } = useLocale();
  return <section className="not-found card"><h1>{t('Sahifa topilmadi')}</h1><Link className="button primary" to={to}>{t(label)}</Link></section>;
}
