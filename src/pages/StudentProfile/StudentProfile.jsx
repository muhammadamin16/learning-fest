import { Link } from 'react-router-dom';
import { ProfileForm } from '../../components/ProfileForm/ProfileForm';
import './StudentProfile.css';

export function StudentProfile() {
  return <section className="student-profile">
    <ProfileForm role="student" fields={['name', 'phone', 'email', 'birthday', 'bio']} />
    <aside className="card student-profile-support">
      <h2>Yordam</h2>
      <p>Learning Fest bo‘yicha savolingiz bo‘lsa, aloqa formasini oching.</p>
      <Link className="button secondary" to="/contact">Aloqa</Link>
    </aside>
  </section>;
}
