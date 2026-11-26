import './Lessons.css';
import { Table } from '../../../components/Table/Table';


const columns = ["Mavzu", "Kurs", "Format"];
const rows = [["Present Simple", "Ingliz tili A2", "Video"]];

export function Lessons() {
  return <section className="teacher-lessons">
    <Table columns={columns} rows={rows} />
  </section>;
}
