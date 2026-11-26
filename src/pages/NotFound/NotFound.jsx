import './NotFound.css';
import { Link } from 'react-router-dom';

export function NotFound({ to = '/', label = 'Bosh sahifaga qaytish' }) {
  return <section className="not-found card"><h1>Sahifa topilmadi</h1><Link className="button primary" to={to}>{label}</Link></section>;
}
