import './Subscription.css';
import { Table } from '../../../components/Table/Table';


const columns = ["Tarif", "Oylik narx", "Holat"];
const rows = [["Pro", "199 000 so‘m", "Faol"]];

export function Subscription() {
  return <section className="teacher-subscription">
    <Table columns={columns} rows={rows} />
  </section>;
}
