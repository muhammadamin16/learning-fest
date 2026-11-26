import './Dashboard.css';
import { Link } from 'react-router-dom';
import { StatGrid } from '../../../components/StatGrid/StatGrid';
import { Schedule } from '../../../components/Schedule/Schedule';
import { metrics } from '../../../data/demo';

export function Dashboard() {
  return <div className="teacher-overview">
    <StatGrid items={metrics.teacher} />
    <div className="teacher-overview-actions"><Link className="button primary" to="courses">Kurslar</Link><Link className="button secondary" to="profile">Profil sozlamalari</Link></div>
    <Schedule />
  </div>;
}
