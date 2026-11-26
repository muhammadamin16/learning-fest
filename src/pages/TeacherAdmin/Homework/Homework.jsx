import { useLocale } from '../../../features/locale/Locale';
import './Homework.css';
import { RecordManager } from '../../../components/RecordManager/RecordManager';

const fields = [["name", "Vazifa"], ["course", "Kurs"], ["description", "Tavsif"], ["due", "Muddat", "date"], ["points", "Maksimal ball", "number"], ["status", "Holat", ["Yangi", "Topshirilgan", "Tekshirilmoqda", "Qabul qilindi", "Qayta bajarish"]], ["feedback", "Izoh"]];
const seed = [{"id": "hw-1", "name": "Daily routines", "course": "Ingliz tili A2", "status": "Tekshirilmoqda"}];

const submissionFields = [
  ['name', 'O‘quvchi'], ['task', 'Vazifa'], ['date', 'Sana', 'date'], ['answer', 'Javob yoki havola'],
  ['grade', 'Ball', 'number'], ['status', 'Holat', ['Topshirilgan', 'Tekshirilmoqda', 'Qabul qilindi', 'Qayta bajarish']], ['feedback', 'Izoh'],
];

export function Homework() {
  const { t } = useLocale();
  return <section className="teacheradmin-homework"><RecordManager collection="homework" fields={fields} seed={seed} /><h2>{t('Topshirilgan ishlar')}</h2><RecordManager collection="submissions" fields={submissionFields} allowAdd={false} /></section>;
}
