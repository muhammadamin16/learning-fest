import './Requests.css';
import { Empty } from '../../../components/UI/UI';
import { Table } from '../../../components/Table/Table';
import { readStorage } from '../../../lib/storage';

export function Requests() {
  const stored = readStorage('learning-fest.requests', []);
  const requests = Array.isArray(stored) ? stored.filter(entry => entry && typeof entry.name === 'string' && typeof entry.email === 'string' && typeof entry.message === 'string') : [];
  if (!requests.length) return <Empty title="Hozircha ariza yo‘q">Landing sahifasidagi ariza shu brauzerning demo kabinetida ko‘rinadi.</Empty>;
  return <div className="admin-requests"><Table columns={['Ism', 'Email', 'Xabar']} rows={requests.map(entry => [entry.name, entry.email, entry.message])} /></div>;
}
