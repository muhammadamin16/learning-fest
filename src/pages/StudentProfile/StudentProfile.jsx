import { useState } from 'react';
import { CircleHelp, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProfileBanner } from '../../components/ProfileBanner/ProfileBanner';
import { ProfileForm } from '../../components/ProfileForm/ProfileForm';
import { accounts } from '../../features/auth/roles';
import { readStorage } from '../../lib/storage';
import './StudentProfile.css';

export function StudentProfile() {
  const [name, setName] = useState(() => {
    const saved = readStorage('learning-fest.profile.student', null);
    if (typeof saved === 'string' && saved.trim()) return saved;
    return typeof saved?.name === 'string' && saved.name.trim() ? saved.name : accounts.student.name;
  });

  return <section className="student-profile">
    <ProfileBanner initials={name.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join('')} name={name} label="O‘quvchi profili" detail="Shaxsiy ma’lumotlar va yordam" />
    <div className="student-profile-grid">
      <ProfileForm role="student" fields={['name', 'phone', 'email', 'birthday', 'bio']} onSave={details => setName(details.name)} />
      <aside className="card student-profile-support">
        <span className="feature-icon"><CircleHelp size={21} /></span>
        <h2>Yordam</h2>
        <p>Learning Fest bo‘yicha savolingiz bo‘lsa, aloqa formasini oching.</p>
        <Link className="button secondary" to="/contact"><Mail size={16} /> Aloqa</Link>
      </aside>
    </div>
  </section>;
}
