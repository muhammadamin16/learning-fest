import './Students.css';
import { Table } from '../../../components/Table/Table';


const columns = ["Ism", "Kurs", "Guruh", "Holat"];
const rows = [["Aziz Rustamov", "Ingliz tili A2", "A2-01", "Faol"]];

export function Students() {
  return <section className="admin-students">
    <Table columns={columns} rows={rows} />
  </section>;
}
