import { useLocale } from '../../features/locale/Locale';
import './TeacherPublicProfile.css';
import { LanguageSwitcher } from '../../components/LanguageSwitcher/LanguageSwitcher';
import { ArrowUpRight, BookOpen, GraduationCap } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { ProfileBanner } from '../../components/ProfileBanner/ProfileBanner';
import { Brand, ThemeButton } from '../../components/UI/UI';
import { teacherProfile } from '../../data/localAccounts';
import { useSession } from '../../features/auth/Session';
import { NotFound } from '../NotFound/NotFound';

export function TeacherPublicProfile() {
  const { t } = useLocale();
  const { teacherSlug } = useParams();
  const { role } = useSession();
  const teacher = teacherProfile(teacherSlug);
  if (!teacher) return <NotFound />;

  return <main className="teacher-public-page">
    <div className="teacher-public-header"><Brand /><div className="nav-actions"><LanguageSwitcher /><ThemeButton /></div></div>
    <div className="teacher-public-body">
      <ProfileBanner heading="h1" initials={teacher.initials} name={teacher.name} label="O‘qituvchining ommaviy profili" detail={teacher.subject}>
        {role === 'admin' && <Link className="button secondary" to={'/admin/teachers/' + teacher.slug}>{t('Admin statistikasi')} <ArrowUpRight size={16} /></Link>}
      </ProfileBanner>
      <article className="card teacher-public-card">
        <h2>{t('O‘qituvchi haqida')}</h2>
        <p>{teacher.bio}</p>
        <dl className="teacher-public-facts">
          <div><dt><span className="feature-icon"><GraduationCap size={21} /></span>{t('Ish tajribasi')}</dt><dd>{teacher.experience}</dd></div>
          <div><dt><span className="feature-icon"><BookOpen size={21} /></span>{t('Faol kurslar')}</dt><dd>{teacher.courses}</dd></div>
        </dl>
        {!role && <Link className="button primary" to="/login">{t('Kabinetga kirish')}</Link>}
      </article>
    </div>
  </main>;
}
