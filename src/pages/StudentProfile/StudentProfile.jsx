import { useLocale } from '../../features/locale/Locale';
import { AccountPreferences } from '../../components/AccountPreferences/AccountPreferences';
import { readStorage } from '../../lib/storage';
import { useState } from 'react';
import { SessionManager } from "../../components/SessionManager/SessionManager";
import { CircleHelp, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProfileBanner } from '../../components/ProfileBanner/ProfileBanner';
import { ProfileForm } from '../../components/ProfileForm/ProfileForm';
import { PasswordSettings } from "../../components/PasswordSettings/PasswordSettings";
import { useSession } from '../../features/auth/Session';
import { listAccounts } from '../../data/localAccounts';
import './StudentProfile.css';

export function StudentProfile() {
  const { t } = useLocale();
  const { session } = useSession();
  const [avatar, setAvatar] = useState(() => readStorage('learning-fest.avatar.' + session.userId, null));
  const [name, setName] = useState(() => listAccounts().find(item => item.id === session.userId)?.name ?? session.name);

  return <section className="student-profile">
    <ProfileBanner avatar={avatar} initials={name.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join('')} name={name} label={t('O‘quvchi profili')} detail={t('Shaxsiy ma’lumotlar va yordam')} />
    <div className="student-profile-grid">
      <ProfileForm role="student" fields={['name', 'phone', 'email', 'birthday', 'bio']} onSave={details => setName(details.name)} />
      <aside className="card student-profile-support">
        <span className="feature-icon"><CircleHelp size={21} /></span>
        <h2>{t('Yordam')}</h2>
        <p>{t('Learning Fest bo‘yicha savolingiz bo‘lsa, aloqa formasini oching.')}</p>
        <Link className="button secondary" to="/contact"><Mail size={16} /> Aloqa</Link>
      </aside>
    </div>
    <AccountPreferences avatar={avatar} onAvatar={setAvatar} />
    <PasswordSettings />
    <SessionManager />
  </section>;
}
