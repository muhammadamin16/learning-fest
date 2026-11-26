import { useLocale } from '../../../features/locale/Locale';
import './About.css';


export function About() {
  const { t } = useLocale();
  return <section id="about" className="section tinted"><div className="container split"><div><h2>{t('Learning Fest haqida')}</h2><p>{t('Learning Fest repetitorlar, mustaqil o‘qituvchilar va o‘quv markazlariga onlayn ta’limni tashkil qilishga yordam beradi.')}</p></div><div className="faq"><h3>{t('Ko‘p beriladigan savollar')}</h3><details><summary>{t('Kabinetni qanday ochaman?')}</summary><p>{t('Kirish sahifasidan kerakli rolni tanlang.')}</p></details><details><summary>{t('Telefon orqali ishlatish mumkinmi?')}</summary><p>{t('Ha. Sayt va kabinetlar kichik ekranlarga ham moslashadi.')}</p></details></div></div></section>;
}
