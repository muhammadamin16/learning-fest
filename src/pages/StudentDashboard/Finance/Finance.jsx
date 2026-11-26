import './Finance.css';
import { Table } from '../../../components/Table/Table';


const columns = ["Kurs", "Summa", "Holat"];
const rows = [["Ingliz tili A2", "350 000 so‘m", "To‘langan"]];

export function Finance() {
  return <section className="student-finance">
    <Table columns={columns} rows={rows} />
  </section>;
}
