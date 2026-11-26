import './Profile.css';
import { useState } from 'react';
import { ArrowUpRight, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProfileBanner } from '../../../components/ProfileBanner/ProfileBanner';
import { ProfileForm } from '../../../components/ProfileForm/ProfileForm';
import { findDemoTeacher } from '../../../data/demoTeachers';
import { readStorage } from '../../../lib/storage';

const teacher = findDemoTeacher('madina-karimova');
const publicPath = '/teachers/' + teacher.slug;

export function Profile() {
  const [name, setName] = useState(() => {
    const saved = readStorage('learning-fest.profile.teacher', null);
    if (typeof saved === 'string' && saved.trim()) return saved;
    return typeof saved?.name === 'string' && saved.name.trim() ? saved.name : teacher.name;
  });

  return <section className="teacher-profile">
    <ProfileBanner initials={name.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join('')} name={name} label="O‘qituvchi profili" detail={teacher.subject + ' · ' + teacher.plan} />
    <div className="teacher-profile-grid">
      <ProfileForm role="teacher" fields={['name', 'subject', 'experience', 'phone', 'email', 'bio']} onSave={details => setName(details.name)} />
      <aside className="card teacher-profile-public">
        <span className="feature-icon"><Eye size={20} /></span>
        <h2>Ommaviy profil</h2>
        <p>O‘quvchilar ko‘radigan profil namunasini oching.</p>
        <Link className="button secondary" to={publicPath}>Ommaviy profilni ko‘rish <ArrowUpRight size={16} /></Link>
      </aside>
    </div>
  </section>;
}
