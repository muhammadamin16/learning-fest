import './Calendar.css';
import { Table } from '../../../components/Table/Table';
import { listAccounts, teacherProfile } from '../../../data/localAccounts';

export function Calendar() {
  const rows = listAccounts().filter(item => item.role === 'teacher').flatMap(item => {
    const teacher = teacherProfile(item.id);
    return teacher.lessons.map(lesson => [lesson.date, teacher.name, lesson.title, lesson.group, lesson.time, lesson.status]);
  }).sort((left, right) => left[0].localeCompare(right[0]));
  return <section className="admin-calendar"><Table columns={['Sana', 'O‘qituvchi', 'Dars', 'Guruh', 'Vaqt', 'Holat']} rows={rows} /></section>;
}
