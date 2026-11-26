import './Groups.css';
import { RecordManager } from '../../../components/RecordManager/RecordManager';

const fields = [["name", "Guruh"], ["course", "Kurs"], ["starts", "Boshlanish sanasi", "date"], ["limit", "O‘quvchilar limiti", "number"]];
const seed = [{"id": "group-a2", "name": "A2-01", "course": "Ingliz tili A2"}];

export function Groups() {
  return <section className="teacheradmin-groups"><RecordManager collection="groups" fields={fields} seed={seed} /></section>;
}
