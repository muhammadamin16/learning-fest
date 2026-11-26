import './Groups.css';
import { Table } from '../../../components/Table/Table';


const columns = ["Guruh", "Kurs"];
const rows = [["A2-01", "Ingliz tili"]];

export function Groups() {
  return <section className="teacher-groups">
    <Table columns={columns} rows={rows} />
  </section>;
}
