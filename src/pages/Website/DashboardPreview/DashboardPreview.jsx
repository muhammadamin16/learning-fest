import { useLocale } from '../../../features/locale/Locale';
import './DashboardPreview.css';
import { BookOpen, CalendarDays, LayoutDashboard, Users, Video } from 'lucide-react';
import { demoLessons, metrics } from '../../../data/demo';


export function DashboardPreview() {
  const { t } = useLocale();
  const bars = [42, 58, 49, 75, 61, 89, 79];
  return <div className="preview" aria-label="O‘qituvchi kabineti namunasi">
    <div className="preview-top"><div className="dots"><i /><i /><i /></div><span>learningfest / kabinet</span><span className="preview-online">{t('Interfeys namunasi')}</span></div>
    <div className="preview-body">
      <div className="preview-rail" aria-hidden="true"><LayoutDashboard /><Users /><BookOpen /><CalendarDays /></div>
      <div className="preview-content">
        <div className="preview-heading"><div><small>{t('O‘qituvchi kabineti')}</small><h2>{t('Xush kelibsiz, Madina!')}</h2></div><span className="avatar">MK</span></div>
        <div className="preview-metrics">{metrics.teacher.slice(0, 3).map(([label, value]) => <div key={label}><small>{t(label)}</small><strong>{value}</strong></div>)}</div>
        <div className="preview-chart"><div><strong>{t('Haftalik faollik')}</strong><small>{t('Davomat')}</small></div><div className="bars" role="img" aria-label="Hafta davomida davomat o‘sishi">{bars.map((height, index) => <span key={index} style={{ height: height + '%' }} />)}</div><div className="chart-labels"><span>Du</span><span>Se</span><span>Ch</span><span>Pa</span><span>Ju</span><span>Sh</span><span>Ya</span></div></div>
        <div className="preview-lesson"><span className="feature-icon"><Video size={17} /></span><div><strong>{t('Keyingi dars')}</strong><small>{demoLessons[0].title}</small></div><span>10:00</span></div>
      </div>
    </div>
  </div>;
}
