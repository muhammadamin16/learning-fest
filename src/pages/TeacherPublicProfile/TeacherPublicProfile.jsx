import './TeacherPublicProfile.css';
import { Link } from 'react-router-dom';
import { Badge, Brand, ThemeButton } from '../../components/UI/UI';

export function TeacherPublicProfile() {
  return <main className="teacher-public-page">
    <div className="teacher-public-header"><Brand /><ThemeButton /></div>
    <article className="card teacher-public-card"><Badge>Demo profil</Badge><h1>Madina Karimova</h1><p>Ingliz tili o‘qituvchisi. A2 darajasidagi kursda grammatika va kundalik suhbatni mashq qilamiz.</p><Link className="button primary" to="/login">Demo kabinetni ochish</Link></article>
  </main>;
}
