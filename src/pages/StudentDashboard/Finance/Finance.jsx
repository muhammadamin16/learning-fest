import './Finance.css';
import { Table } from '../../../components/Table/Table';
import { useSession } from '../../../features/auth/Session';
import { studentRecords } from '../../../data/studentRecords';

const seed = [{ name: 'Aziz Rustamov', amount: '350000', method: 'Naqd', status: 'To‘langan' }];

export function Finance() {
  const { session } = useSession();
  const rows = studentRecords(session, 'finance', seed).map(item => [item.date || '—', item.amount + ' so‘m', item.method || '—', item.status]);
  return <section className="student-finance"><Table columns={['Sana', 'Summa', 'To‘lov turi', 'Holat']} rows={rows} /></section>;
}
