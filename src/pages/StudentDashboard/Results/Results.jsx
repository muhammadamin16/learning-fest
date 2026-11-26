import './Results.css';
import { Link } from 'react-router-dom';
import { Table } from '../../../components/Table/Table';
import { useSession } from '../../../features/auth/Session';
import { useLocale } from '../../../features/locale/Locale';
import { studentAccount, studentRecords } from '../../../data/studentRecords';
import { courseCompletion, examAttempts } from '../../../data/learning';

export function Results() {
  const { session } = useSession();
  const { t } = useLocale();
  const student = studentAccount(session);
  const completion = courseCompletion(session);
  const progress = studentRecords(session, 'progress');
  const rows = [
    ...(student?.course ? [[student.course, String(completion.completed), String(completion.total), completion.topic || '—']] : []),
    ...progress.filter(row => row.course !== student?.course || !completion.total).map(row => [row.course || '—', row.completed || '0', row.total || '0', row.topic || '—']),
  ];
  const attempts = examAttempts(session);
  return <section className="student-results">
    <Table columns={['Kurs', 'Tugatilgan darslar', 'Jami darslar', 'Oxirgi mavzu']} rows={rows} />
    <h2>{t('Test natijalari')}</h2>
    <Table columns={['Test', 'Ball', 'Holat']} rows={attempts.map(attempt => [attempt.exam, attempt.score + '%', t(attempt.status)])} />
    <Link className="button secondary" to="/student/exams">{t('Natijalar tarixi')}</Link>
  </section>;
}
