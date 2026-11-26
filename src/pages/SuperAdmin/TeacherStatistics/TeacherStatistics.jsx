import './TeacherStatistics.css';
import { Link } from 'react-router-dom';
import { StatGrid } from '../../../components/StatGrid/StatGrid';
import { Schedule } from '../../../components/Schedule/Schedule';
import { metrics } from '../../../data/demo';

export function TeacherStatistics() {
  return <section className="teacher-statistics">
    <h2>Madina Karimova</h2><p>Ingliz tili · Demo o‘qituvchi</p>
    <StatGrid items={metrics.teacher} />
    <Schedule />
    <Link className="button secondary" to="/admin/teachers">O‘qituvchilar ro‘yxatiga qaytish</Link>
  </section>;
}
