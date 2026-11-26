import './Profile.css';
import { Link } from 'react-router-dom';
import { ProfileForm } from '../../../components/ProfileForm/ProfileForm';

export function Profile() {
  return <section className="teacher-profile">
    <ProfileForm role="teacher" fields={['name', 'subject', 'experience', 'phone', 'email', 'bio']} />
    <Link className="button secondary" to="/teachers/madina-karimova">Ommaviy profilni ko‘rish</Link>
  </section>;
}
