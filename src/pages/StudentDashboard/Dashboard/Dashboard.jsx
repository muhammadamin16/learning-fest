import './Dashboard.css';
import { Link } from 'react-router-dom';
import { StatGrid } from '../../../components/StatGrid/StatGrid';
import { Progress } from '../../../components/UI/UI';
import { useSession } from '../../../features/auth/Session';
import { courseCompletion } from '../../../data/learning';
import { useLocale } from '../../../features/locale/Locale';
import { studentAccount, studentRecords } from '../../../data/studentRecords';

export function Dashboard() {
  const { t } = useLocale();
  const { session } = useSession();
  const student = studentAccount(session);
  const progress = courseCompletion(session);
  const percentage = progress?.total > 0 ? Math.min(100, Math.round(100 * progress.completed / progress.total)) : 0;
  return <div className="student-overview">
    <StatGrid items={[
      ['Kurslarim', student?.course ? 1 : 0], ['Dars jadvali', studentRecords(session, 'schedule').length],
      ['Vazifalar', studentRecords(session, 'homework').length], ['Kurs progressi', percentage + '%'],
    ]} />
    <div className="student-overview-actions">
      <Link className="button primary" to="lessons">{t('Kursni davom ettirish')}</Link>
      {student?.owner && <Link className="button secondary" to={'/teachers/' + student.owner}>{t('O‘qituvchi profili')}</Link>}
    </div>
    {student?.course && <div className="card schedule"><h2>{student.course}</h2><Progress value={percentage} label="Kurs progressi" /></div>}
  </div>;
}
