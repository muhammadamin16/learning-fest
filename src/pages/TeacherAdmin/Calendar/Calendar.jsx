import './Calendar.css';
import { RecordManager } from '../../../components/RecordManager/RecordManager';
import { MonthCalendar } from '../../../components/MonthCalendar/MonthCalendar';

const fields = [
  ['name', 'Dars'], ['subject', 'Fan'], ['group', 'Guruh'], ['date', 'Sana', 'date'],
  ['start', 'Boshlanish vaqti', 'time'], ['end', 'Tugash vaqti', 'time'], ['url', 'Uchrashuv havolasi', 'url'],
  ['status', 'Holat', ['Rejalashtirilgan', 'Davom etmoqda', 'Tugatilgan', 'Bekor qilingan']],
];

function validate(event) {
  if (!event.date || !event.start) return 'Sana va boshlanish vaqtini kiriting.';
  if (event.end && event.end <= event.start) return 'Tugash vaqti boshlanish vaqtidan keyin bo‘lsin.';
  if (event.url && !/^https?:\/\//i.test(event.url)) return 'Uchrashuv havolasi HTTP yoki HTTPS bo‘lsin.';
  return '';
}

export function Calendar() {
  return <section className="teacheradmin-schedule"><RecordManager collection="schedule" fields={fields} validate={validate}
    header={rows => <MonthCalendar events={rows} />} /></section>;
}
