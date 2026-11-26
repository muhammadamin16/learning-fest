import { useLocale } from '../../../features/locale/Locale';
import './Dashboard.css';
import { Link } from 'react-router-dom';
import { StatGrid } from '../../../components/StatGrid/StatGrid';
import { teacherProfile } from '../../../data/localAccounts';
import { useSession } from '../../../features/auth/Session';

export function Dashboard() {
  const { t } = useLocale();
  const { session } = useSession();
  const teacher = teacherProfile(session.userId);
  if (!teacher) return <p>{t('Profil topilmadi.')}</p>;
  return <div className="teacher-overview">
    <StatGrid items={[
      ['O‘quvchilar', teacher.students], ['Kurslar', teacher.courses], ['Guruhlar', teacher.groups],
      ['Darslar', teacher.lessons.length],
    ]} />
    <div className="teacher-overview-actions">
      <Link className="button primary" to="courses">{t('Kurslar')}</Link><Link className="button secondary" to="calendar">{t('Dars jadvali')}</Link>
      <Link className="button secondary" to="profile">{t('Profil sozlamalari')}</Link>
    </div>
  </div>;
}
