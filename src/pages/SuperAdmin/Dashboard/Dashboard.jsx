import { useLocale } from '../../../features/locale/Locale';
import './Dashboard.css';
import { Link } from 'react-router-dom';
import { StatGrid } from '../../../components/StatGrid/StatGrid';
import { listAccounts, teacherProfile } from '../../../data/localAccounts';

export function Dashboard() {
  const { t } = useLocale();
  const accounts = listAccounts();
  const teachers = accounts.filter(item => item.role === 'teacher');
  return <div className="admin-overview">
    <StatGrid items={[
      ['O‘qituvchilar', teachers.length],
      ['O‘quvchilar', accounts.filter(item => item.role === 'student').length],
      ['Kurslar', teachers.reduce((total, item) => total + teacherProfile(item.id).courses, 0)],
      ['Faol o‘qituvchilar', teachers.filter(item => item.status === 'Faol').length],
    ]} />
    <div className="admin-overview-actions"><Link className="button primary" to="teachers">{t('O‘qituvchilar')}</Link><Link className="button secondary" to="requests">{t('Murojaatlar')}</Link></div>
  </div>;
}
