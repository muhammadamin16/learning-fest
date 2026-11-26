import './Courses.css';
import { Table } from '../../../components/Table/Table';


const columns = ["Kurs", "Daraja", "Guruh"];
const rows = [["Ingliz tili", "A2", "A2-01"]];

export function Courses() {
  return <section className="teacher-courses">
    <Table columns={columns} rows={rows} />
  </section>;
}
