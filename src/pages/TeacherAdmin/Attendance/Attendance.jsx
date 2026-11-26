import './Attendance.css';
import { Table } from '../../../components/Table/Table';


const columns = ["O‘quvchi", "Dars", "Holat"];
const rows = [["Aziz Rustamov", "Present Simple", "Qatnashdi"]];

export function Attendance() {
  return <section className="teacher-attendance">
    <Table columns={columns} rows={rows} />
  </section>;
}
