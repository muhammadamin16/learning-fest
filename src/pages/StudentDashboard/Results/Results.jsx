import './Results.css';
import { Table } from '../../../components/Table/Table';


const columns = ["Test", "Kurs", "Natija"];
const rows = [["Grammar quiz", "Ingliz tili A2", "8 / 10"]];

export function Results() {
  return <section className="student-results">
    <Table columns={columns} rows={rows} />
  </section>;
}
