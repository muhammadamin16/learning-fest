import { useLocale } from '../../../features/locale/Locale';
import './Footer.css';
import { Brand } from '../../../components/UI/UI';

export function Footer({ jump }) {
  const { t } = useLocale();
  return <footer className="site-footer"><div className="container"><Brand /><span>© {new Date().getFullYear()} Learning Fest</span><button onClick={() => jump('top')}>{t('Yuqoriga ↑')}</button></div></footer>;
}
