import { useLocale } from '../../../features/locale/Locale';
import './TeacherStatistics.css';
import { LessonHistory } from './LessonHistory/LessonHistory';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { ProfileBanner } from '../../../components/ProfileBanner/ProfileBanner';
import { StatGrid } from '../../../components/StatGrid/StatGrid';
import { Table } from '../../../components/Table/Table';
import { Progress } from '../../../components/UI/UI';
import { teacherProfile } from '../../../data/localAccounts';
import { NotFound } from '../../NotFound/NotFound';

const money = amount => new Intl.NumberFormat('uz-UZ').format(amount) + ' so‘m';

export function TeacherStatistics() {
  const { t } = useLocale();
  const { teacherSlug } = useParams();
  const teacher = teacherProfile(teacherSlug);
  if (!teacher) return <NotFound to="/admin/teachers" label="O‘qituvchilar ro‘yxatiga qaytish" />;

  return <div className="teacher-statistics">
    <Link className="statistics-back" to="/admin/teachers"><ArrowLeft size={16} /> O‘qituvchilar ro‘yxatiga qaytish</Link>
    <ProfileBanner initials={teacher.initials} name={teacher.name} label="Super Admin · O‘qituvchi profili" detail={teacher.subject + ' · ' + teacher.experience + ' tajriba · ' + teacher.plan}>
      <Link className="button secondary" to={'/teachers/' + teacher.slug}>{t('Ommaviy profil')} <ArrowUpRight size={16} /></Link>
    </ProfileBanner>
    <StatGrid items={[
      ['O‘quvchilar', teacher.students], ['Kurslar', teacher.courses], ['Guruhlar', teacher.groups],
      ['Davomat', Math.round(100 * teacher.attended / Math.max(1, teacher.attended + teacher.missed)) + '%'],
    ]} />
    <div className="statistics-columns">
      <section className="card statistics-card">
        <h2>{t('Davomat va vazifalar')}</h2>
        <dl className="statistics-facts">
          <div><dt>{t('Darsga qatnashgan')}</dt><dd>{teacher.attended}</dd></div>
          <div><dt>{t('Darsga qatnashmagan')}</dt><dd>{teacher.missed}</dd></div>
          <div><dt>{t('Vazifani topshirgan')}</dt><dd>{teacher.submitted}</dd></div>
          <div><dt>{t('Vazifani topshirmagan')}</dt><dd>{teacher.pending}</dd></div>
        </dl>
      </section>
      <section className="card statistics-card">
        <h2>{t('O‘quvchilar progressi')}</h2>
        <ul className="student-progress-list">{teacher.progress.map(([name, course, percent]) => <li key={name}>
          <div><strong>{name}</strong><span>{percent}%</span></div><small>{course}</small><Progress value={percent} label={name + ' progressi'} />
        </li>)}</ul>
      </section>
    </div>
    <LessonHistory lessons={teacher.lessons} />
    <section className="statistics-section">
      <h2>{t('Moliya va obuna')}</h2>
      <StatGrid items={[
        ['Jami kurs daromadi', money(teacher.totalIncome)], ['Oylik kurs daromadi', money(teacher.monthlyIncome)],
        ['O‘quvchilar qarzi', money(teacher.courseDebt)], ['To‘langan obuna', money(teacher.subscriptionPaid)],
        ['Platforma oldidagi qarz', money(teacher.subscriptionDebt)],
      ]} />
    </section>
    <div className="statistics-columns">
      <section className="statistics-section">
        <h2>{t('To‘lovlar tarixi')}</h2>
        <Table searchable={false} columns={['Sana', 'To‘lov', 'Summa', 'Holat']} rows={teacher.transactions.map(([date, title, amount, status]) => [date, title, money(amount), status])} />
      </section>
      <section className="statistics-section">
        <h2>{t('Akkaunt faolligi')}</h2>
        <ol className="card statistics-activity">{teacher.activity.map(([time, title]) => <li key={time}><strong>{title}</strong><small>{time}</small></li>)}</ol>
      </section>
    </div>
  </div>;
}
