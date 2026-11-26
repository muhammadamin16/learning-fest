import { Link } from 'react-router-dom';
import { Table } from '../../../components/Table/Table';
import { readDemoStudents } from '../../../data/demoStudents';
import './Students.css';

const columns = ['Ism', 'Kurs', 'Guruh', 'Holat'];

export function Students() {
  const rows = [
    ['Aziz Rustamov', 'Ingliz tili A2', 'A2-01', 'Faol'],
    ...readDemoStudents().map(student => [student.name, '—', student.group, 'Demo']),
  ];
  return <section className="teacher-students">
    <Link className="button primary" to="new">O‘quvchi qo‘shish</Link>
    <Table columns={columns} rows={rows} />
  </section>;
}
