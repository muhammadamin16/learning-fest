import './Exams.css';
import { Table } from '../../../components/Table/Table';


const columns = ["Test", "Kurs", "Savollar"];
const rows = [["Grammar quiz", "Ingliz tili A2", "10"]];

export function Exams() {
  return <section className="teacher-exams">
    <Table columns={columns} rows={rows} />
  </section>;
}
