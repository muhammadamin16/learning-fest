import './StatGrid.css';
import { useLocale } from '../../features/locale/Locale';
export function StatGrid({ items }) {
  const { t } = useLocale();
  return <div className="stat-grid">{items.map(([label, value]) => <article className="card stat" key={label}><span>{t(label)}</span><strong>{value}</strong></article>)}</div>;
}
