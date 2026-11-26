import './Requests.css';
import { RecordManager } from '../../../components/RecordManager/RecordManager';

const fields = [
  ['name', 'Ism'], ['email', 'Email', 'email'], ['message', 'Xabar', 'multiline'],
  ['status', 'Holat', ['Yangi', 'Ko‘rib chiqilmoqda', 'Yopilgan']], ['notes', 'Ichki izoh', 'multiline'],
];

export function Requests() {
  return <section className="admin-requests">
    <p>Shu brauzerda saytdan yuborilgan arizalarni ko‘ring va holatini yangilang.</p>
    <RecordManager fields={fields} storageKey="learning-fest.requests" allowAdd={false} />
  </section>;
}
