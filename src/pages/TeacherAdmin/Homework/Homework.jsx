import './Homework.css';
import { Table } from '../../../components/Table/Table';


const columns = ["Vazifa", "Kurs", "Holat"];
const rows = [["Daily routines", "Ingliz tili A2", "Tekshirilmoqda"]];

export function Homework() {
  return <section className="teacher-homework">
    <Table columns={columns} rows={rows} />
  </section>;
}
