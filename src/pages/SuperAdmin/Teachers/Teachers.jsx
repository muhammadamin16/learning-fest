import './Teachers.css';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Table } from '../../../components/Table/Table';
import { demoTeachers } from '../../../data/demoTeachers';

const columns = ['O‘qituvchi', 'Fan', 'Tarif', 'Holat'];
const rows = demoTeachers.map(teacher => [teacher.name, teacher.subject, teacher.plan, 'Faol']);

function teacherCell(value, column, row) {
  if (column !== 0) return value;
  const teacher = demoTeachers[rows.indexOf(row)];
  return <Link className="teacher-row-link" to={teacher.slug}>
    <span className="avatar">{teacher.initials}</span><span><strong>{value}</strong><small>Profil va statistika</small></span><ArrowUpRight size={16} aria-hidden="true" />
  </Link>;
}

export function Teachers() {
  return <section className="admin-teachers">
    <Table columns={columns} rows={rows} renderCell={teacherCell} />
  </section>;
}
