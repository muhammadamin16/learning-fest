import './Finance.css';
import { Table } from '../../../components/Table/Table';


const columns = ["Hisob", "Summa", "Holat"];
const rows = [["Pro obunasi", "199 000 so‘m", "To‘langan"]];

export function Finance() {
  return <section className="admin-finance">
    <Table columns={columns} rows={rows} />
  </section>;
}
