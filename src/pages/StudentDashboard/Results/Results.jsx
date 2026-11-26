import './Results.css';
import { Table } from '../../../components/Table/Table';
import { useSession } from '../../../features/auth/Session';
import { studentRecords } from '../../../data/studentRecords';

const seed = [{ name: 'Aziz Rustamov', course: 'Ingliz tili A2', completed: '13', total: '20', topic: 'Present Simple' }];

export function Results() {
  const { session } = useSession();
  const rows = studentRecords(session, 'progress', seed).map(item => [item.course || '—', item.completed || '0', item.total || '0', item.topic || '—']);
  return <section className="student-results"><Table columns={['Kurs', 'Tugatilgan darslar', 'Jami darslar', 'Oxirgi mavzu']} rows={rows} /></section>;
}
