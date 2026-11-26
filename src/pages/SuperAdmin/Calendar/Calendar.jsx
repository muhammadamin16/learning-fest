import './Calendar.css';
import { MonthCalendar } from '../../../components/MonthCalendar/MonthCalendar';
import { listAccounts, teacherProfile } from '../../../data/localAccounts';

export function Calendar() {
  const events = listAccounts().filter(item => item.role === 'teacher').flatMap(item => {
    const teacher = teacherProfile(item.id);
    return teacher.lessons.map(lesson => ({
      ...lesson, teacher: teacher.name, subject: lesson.subject || teacher.subject, name: lesson.title,
    }));
  });
  return <section className="admin-calendar"><MonthCalendar events={events} /></section>;
}
