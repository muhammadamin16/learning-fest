import './Calendar.css';
import { MonthCalendar } from '../../../components/MonthCalendar/MonthCalendar';
import { useSession } from '../../../features/auth/Session';
import { studentRecords } from '../../../data/studentRecords';

export function Calendar() {
  const { session } = useSession();
  return <section className="student-calendar"><MonthCalendar events={studentRecords(session, 'schedule')} /></section>;
}
