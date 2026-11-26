import './Finance.css';
import { Table } from '../../../components/Table/Table';


const columns = ["O‘quvchi", "Summa", "Holat"];
const rows = [["Aziz Rustamov", "350 000 so‘m", "To‘langan"]];

export function Finance() {
  return <section className="teacher-finance">
    <Table columns={columns} rows={rows} />
  </section>;
}
