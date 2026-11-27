import { useLocale } from '../../../features/locale/Locale';
import { AccountPreferences } from '../../../components/AccountPreferences/AccountPreferences';
import { readStorage } from '../../../lib/storage';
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
  const { t } = useLocale();
  const { session } = useSession();
  const [avatar, setAvatar] = useState(() => readStorage('learning-fest.avatar.' + session.userId, null));
  const teacher = teacherProfile(session.userId);
  const [name, setName] = useState(teacher?.name ?? session.name);
  if (!teacher) return <p>{t('Profil topilmadi.')}</p>;
  const publicPath = '/teachers/' + teacher.slug;

  return <section className="teacher-profile">
    <ProfileBanner avatar={avatar} initials={name.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join('')} name={name} label={t('O‘qituvchi profili')} detail={[teacher.subject, teacher.plan].filter(Boolean).join(' · ')} />
    <div className="teacher-profile-grid">
      <ProfileForm role="teacher" fields={['name', 'subject', 'experience', 'phone', 'email', 'bio']} onSave={details => setName(details.name)} />
      <aside className="card teacher-profile-public">
        <span className="feature-icon"><Eye size={20} /></span>
        <h2>{t('Ommaviy profil')}</h2>
        <p>{t('O‘quvchilar ko‘radigan profilni oching.')}</p>
        <Link className="button secondary" to={publicPath}>{t('Ommaviy profilni ko‘rish')} <ArrowUpRight size={16} /></Link>
      </aside>
    </div>
    <AccountPreferences avatar={avatar} onAvatar={setAvatar} />
    <PasswordSettings />
  </section>;
}
