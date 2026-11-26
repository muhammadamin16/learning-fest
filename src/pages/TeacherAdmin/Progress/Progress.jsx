import './Progress.css';
import { RecordManager } from '../../../components/RecordManager/RecordManager';

const fields = [["name", "O‘quvchi"], ["course", "Kurs"], ["completed", "Tugatilgan darslar", "number"], ["total", "Jami darslar", "number"], ["topic", "Oxirgi mavzu"]];
const seed = [{"id": "progress-1", "name": "Aziz Rustamov", "course": "Ingliz tili A2", "completed": "13", "total": "20", "topic": "Present Simple"}];

export function Progress() {
  return <section className="teacheradmin-progress"><RecordManager collection="progress" fields={fields} seed={seed} /></section>;
}
