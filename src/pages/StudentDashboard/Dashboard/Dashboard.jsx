import './Dashboard.css';
import { Link } from 'react-router-dom';
import { StatGrid } from '../../../components/StatGrid/StatGrid';
import { Schedule } from '../../../components/Schedule/Schedule';
import { metrics } from '../../../data/demo';
import { Progress } from '../../../components/UI/UI';

export function Dashboard() {
  return <div className="student-overview">
    <StatGrid items={metrics.student} />
    <div className="student-overview-actions"><Link className="button primary" to="lessons">Kursni davom ettirish</Link><Link className="button secondary" to="/teachers/madina-karimova">O‘qituvchi profili</Link></div>
    <div className="card schedule"><h2>Ingliz tili A2</h2><Progress value={65} label="Kurs progressi" /></div>
    <Schedule />
  </div>;
}
