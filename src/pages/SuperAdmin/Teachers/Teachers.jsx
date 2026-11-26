import './Teachers.css';
import { Table } from '../../../components/Table/Table';
import { Link } from 'react-router-dom';

const columns = ["Ism", "Fan", "Tarif", "Holat"];
const rows = [["Madina Karimova", "Ingliz tili", "Pro", "Faol"], ["Bekzod Aliyev", "Matematika", "Basic", "Faol"]];

export function Teachers() {
  return <section className="admin-teachers">
    <Link className="button secondary" to="madina-karimova">Madina Karimova statistikasi</Link>
    <Table columns={columns} rows={rows} />
  </section>;
}
