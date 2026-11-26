import './Calendar.css';
import { Table } from '../../../components/Table/Table';
import { useSession } from '../../../features/auth/Session';
import { studentRecords } from '../../../data/studentRecords';

export function Calendar() {
  const { session } = useSession();
  const rows = studentRecords(session, 'schedule').map(item => [item.name, item.date || '—', item.start || '—', item.status, item.url || '—']);
  return <section className="student-calendar"><Table columns={['Dars', 'Sana', 'Boshlanish', 'Holat', 'Uchrashuv']} rows={rows} renderCell={(value, column) => column === 4 && /^https?:\/\//i.test(value) ? <a href={value} target="_blank" rel="noreferrer">Darsga qo‘shilish</a> : value} /></section>;
}
