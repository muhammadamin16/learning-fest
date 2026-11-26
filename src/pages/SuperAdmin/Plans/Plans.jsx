import './Plans.css';
import { Table } from '../../../components/Table/Table';


const columns = ["Tarif", "Oylik narx", "O‘quvchi limiti"];
const rows = [["Basic", "99 000 so‘m", "30"], ["Pro", "199 000 so‘m", "100"]];

export function Plans() {
  return <section className="admin-plans">
    <Table columns={columns} rows={rows} />
  </section>;
}
