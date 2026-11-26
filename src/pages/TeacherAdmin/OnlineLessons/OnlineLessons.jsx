import { useLocale } from '../../../features/locale/Locale';
import './OnlineLessons.css';
import { Link } from 'react-router-dom';
import { Table } from '../../../components/Table/Table';
import { listRecords, recordKey } from '../../../data/localRecords';
import { useSession } from '../../../features/auth/Session';

export function OnlineLessons() {
  const { t } = useLocale();
  const { session } = useSession();
  const lessons = listRecords(recordKey('schedule', session.userId));
  const rows = lessons.filter(lesson => /^https?:\/\//i.test(lesson.url)).map(lesson => [lesson.name, lesson.date, lesson.start, lesson.url]);
  return <section className="online-lessons">
    <Link className="button primary" to="/teacher/calendar">{t('Jadvalni boshqarish')}</Link>
    <Table columns={['Dars', 'Sana', 'Vaqt', 'Uchrashuv']} rows={rows} renderCell={(value, column) => column === 3 ? <a href={value} target="_blank" rel="noreferrer">{t('Havolani ochish')}</a> : value} />
  </section>;
}
