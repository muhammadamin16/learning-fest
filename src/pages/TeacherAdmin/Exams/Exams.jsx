import './Exams.css';
import { RecordManager } from '../../../components/RecordManager/RecordManager';

const fields = [["name", "Test"], ["course", "Kurs"], ["format", "Savol turi", ["Variantli", "To‘g‘ri yoki noto‘g‘ri", "Matnli", "Amaliy"]], ["questions", "Savollar soni", "number"], ["duration", "Daqiqa", "number"], ["pass", "O‘tish balli", "number"]];
const seed = [{"id": "exam-1", "name": "Grammar quiz", "course": "Ingliz tili A2", "questions": "10"}];

export function Exams() {
  return <section className="teacheradmin-exams"><RecordManager collection="exams" fields={fields} seed={seed} /></section>;
}
