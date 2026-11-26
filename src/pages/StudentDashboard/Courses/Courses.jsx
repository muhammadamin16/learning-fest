import './Courses.css';
import { Table } from '../../../components/Table/Table';
import { useSession } from '../../../features/auth/Session';
import { listAccounts } from '../../../data/localAccounts';
import { studentAccount } from '../../../data/studentRecords';

export function Courses() {
  const { session } = useSession();
  const student = studentAccount(session);
  const teacher = listAccounts().find(item => item.id === student?.owner);
  const rows = student?.course ? [[student.course, teacher?.name ?? '—', student.group || '—']] : [];
  return <section className="student-courses"><Table columns={['Kurs', 'O‘qituvchi', 'Guruh']} rows={rows} /></section>;
}
