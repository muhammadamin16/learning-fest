import './Courses.css';
import { Table } from '../../../components/Table/Table';


const columns = ["Kurs", "O‘qituvchi", "Progress"];
const rows = [["Ingliz tili A2", "Madina Karimova", "65%"]];

export function Courses() {
  return <section className="student-courses">
    <Table columns={columns} rows={rows} />
  </section>;
}
