import './Lessons.css';
import { RecordManager } from '../../../components/RecordManager/RecordManager';

const fields = [["name", "Mavzu"], ["course", "Kurs"], ["module", "Modul"], ["format", "Format", ["Video", "Onlayn", "Matn"]], ["material", "Material havolasi", "url"], ["duration", "Daqiqa", "number"]];
const seed = [{"id": "lesson-1", "name": "Present Simple", "course": "Ingliz tili A2", "format": "Video"}];

export function Lessons() {
  return <section className="teacheradmin-lessons"><RecordManager collection="lessons" fields={fields} seed={seed} /></section>;
}
