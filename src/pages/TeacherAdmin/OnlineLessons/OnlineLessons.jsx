import { Schedule } from '../../../components/Schedule/Schedule';
import './OnlineLessons.css';

export function OnlineLessons() {
  return <section className="online-lessons">
    <p>Onlayn uchrashuv havolasi jadvalga biriktirilganda o‘quvchi kabinetida chiqadi. Hozirgi jadval demo ma’lumotlarini ko‘rsatadi.</p>
    <Schedule />
  </section>;
}
