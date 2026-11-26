import './Profile.css';
import { useState } from 'react';
import { ArrowUpRight, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProfileBanner } from '../../../components/ProfileBanner/ProfileBanner';
import { ProfileForm } from '../../../components/ProfileForm/ProfileForm';
import { PasswordSettings } from "../../../components/PasswordSettings/PasswordSettings";
import { teacherProfile } from '../../../data/localAccounts';
import { useSession } from '../../../features/auth/Session';

export function Profile() {
  const { session } = useSession();
  const teacher = teacherProfile(session.userId);
  const [name, setName] = useState(teacher?.name ?? session.name);
  if (!teacher) return <p>Profil topilmadi.</p>;
  const publicPath = '/teachers/' + teacher.slug;

  return <section className="teacher-profile">
    <ProfileBanner initials={name.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join('')} name={name} label="O‘qituvchi profili" detail={[teacher.subject, teacher.plan].filter(Boolean).join(' · ')} />
    <div className="teacher-profile-grid">
      <ProfileForm role="teacher" fields={['name', 'subject', 'experience', 'phone', 'email', 'bio']} onSave={details => setName(details.name)} />
      <aside className="card teacher-profile-public">
        <span className="feature-icon"><Eye size={20} /></span>
        <h2>Ommaviy profil</h2>
        <p>O‘quvchilar ko‘radigan profilni oching.</p>
        <Link className="button secondary" to={publicPath}>Ommaviy profilni ko‘rish <ArrowUpRight size={16} /></Link>
      </aside>
    </div>
    <PasswordSettings />
  </section>;
}
