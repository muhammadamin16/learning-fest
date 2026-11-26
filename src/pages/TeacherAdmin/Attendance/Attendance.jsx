import './Attendance.css';
import { RecordManager } from '../../../components/RecordManager/RecordManager';

const fields = [["name", "O‘quvchi"], ["lesson", "Dars"], ["date", "Sana", "date"], ["status", "Holat", ["Qatnashdi", "Qatnashmadi", "Kechikdi", "Sababli"]]];
const seed = [{"id": "attendance-1", "name": "Aziz Rustamov", "lesson": "Present Simple", "status": "Qatnashdi"}];

export function Attendance() {
  return <section className="teacheradmin-attendance"><RecordManager collection="attendance" fields={fields} seed={seed} /></section>;
}
