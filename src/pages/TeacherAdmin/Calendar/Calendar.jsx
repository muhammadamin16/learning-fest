import './Calendar.css';
import { RecordManager } from '../../../components/RecordManager/RecordManager';

const fields = [["name", "Dars"], ["group", "Guruh"], ["date", "Sana", "date"], ["start", "Boshlanish vaqti", "time"], ["end", "Tugash vaqti", "time"], ["url", "Uchrashuv havolasi", "url"], ["status", "Holat", ["Rejalashtirilgan", "Davom etmoqda", "Tugatilgan", "Bekor qilingan"]]];
const seed = [];

export function Calendar() {
  return <section className="teacheradmin-schedule"><RecordManager collection="schedule" fields={fields} seed={seed} /></section>;
}
