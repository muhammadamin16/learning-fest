import './Lessons.css';
import { Table } from '../../../components/Table/Table';
import { useSession } from '../../../features/auth/Session';
import { studentRecords } from '../../../data/studentRecords';

const seed = [{ id: 'lesson-1', name: 'Present Simple', course: 'Ingliz tili A2', format: 'Video' }];

export function Lessons() {
  const { session } = useSession();
  const rows = studentRecords(session, 'lessons', seed).map(item => [item.name, item.course, item.format || '—', item.material || '—']);
  return <section className="student-lessons"><Table columns={['Mavzu', 'Kurs', 'Format', 'Material']} rows={rows} renderCell={(value, column) => column === 3 && /^https?:\/\//i.test(value) ? <a href={value} target="_blank" rel="noreferrer">Materialni ochish</a> : value} /></section>;
}
