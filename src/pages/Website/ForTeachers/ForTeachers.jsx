import { useLocale } from '../../../features/locale/Locale';
import './ForTeachers.css';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';


export function ForTeachers() {
  const { t } = useLocale();
  return <section id="teachers" className="section tinted"><div className="container split"><div><h2>{t('Kursni qanday boshlash mumkin?')}</h2><p>{t('Mustaqil o‘qituvchilar va o‘quv markazlari uchun.')}</p><Link className="button primary" to="/teachers/madina-karimova">{t('O‘qituvchi profili namunasi')} <ArrowRight size={17} /></Link></div><ol className="steps"><li>{t('Kurs va guruh yarating.')}</li><li>{t('O‘quvchilarni taklif qiling va dars jadvalini belgilang.')}</li><li>{t('Vazifalar, davomat va to‘lovlarni kuzating.')}</li></ol></div></section>;
}
