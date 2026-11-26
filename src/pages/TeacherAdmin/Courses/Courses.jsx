import './Courses.css';
import { RecordManager } from '../../../components/RecordManager/RecordManager';

const fields = [["name", "Kurs"], ["subject", "Fan"], ["level", "Daraja"], ["price", "Narx", "number"], ["starts", "Boshlanish sanasi", "date"], ["ends", "Tugash sanasi", "date"], ["description", "Tavsif"]];
const seed = [{"id": "course-a2", "name": "Ingliz tili A2", "subject": "Ingliz tili", "level": "A2"}];

export function Courses() {
  return <section className="teacheradmin-courses"><RecordManager collection="courses" fields={fields} seed={seed} /></section>;
}
