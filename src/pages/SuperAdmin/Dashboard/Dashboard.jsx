import './Dashboard.css';
import { Link } from 'react-router-dom';
import { StatGrid } from '../../../components/StatGrid/StatGrid';
import { Schedule } from '../../../components/Schedule/Schedule';
import { metrics } from '../../../data/demo';

export function Dashboard() {
  return <div className="admin-overview">
    <StatGrid items={metrics.admin} />
    <div className="admin-overview-actions"><Link className="button primary" to="teachers">O‘qituvchilar</Link><Link className="button secondary" to="requests">Murojaatlar</Link></div>
    <Schedule />
  </div>;
}
