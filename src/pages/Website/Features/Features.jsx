import { useLocale } from '../../../features/locale/Locale';
import './Features.css';
import { BarChart3, CalendarDays, ClipboardList, Coins, GraduationCap, Video } from 'lucide-react';


const features = [
  [CalendarDays, 'Dars jadvali', 'Guruhlar va onlayn darslar jadvalini bitta sahifada boshqaring.'],
  [Video, 'Onlayn darslar', 'O‘quvchilar dars jadvalidan Zoom havolasiga o‘tishi mumkin.'],
  [ClipboardList, 'Uyga vazifalar', 'Vazifalarni bering, topshiriqlarni kuzating va fikr bildiring.'],
  [Coins, 'To‘lovlar', 'Tushumlar, to‘lov muddatlari va qarzdorliklarni kuzating.'],
  [BarChart3, 'Ta’lim statistikasi', 'Davomat, baholar va kurs progressini ko‘rib boring.'],
  [GraduationCap, 'O‘quvchi kabineti', 'Darslar, vazifalar va natijalarni telefon orqali ham ko‘ring.'],
];

export function Features() {
  const { t } = useLocale();
  return <section id="features" className="section container"><div className="section-intro"><h2>{t('Ta’lim jarayonini bir joydan boshqaring')}</h2><p>{t('Kursni rejalashtirishdan o‘quvchilar natijalarigacha.')}</p></div>
        <div className="feature-grid">{features.map(([Icon, title, description]) => <article className="card feature" key={title}><span className="feature-icon"><Icon size={22} /></span><h3>{t(title)}</h3><p>{t(description)}</p></article>)}</div>
      </section>;
}
