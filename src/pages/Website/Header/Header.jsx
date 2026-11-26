import './Header.css';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { Brand, ThemeButton } from '../../../components/UI/UI';


const navigation = [['top', 'Bosh sahifa'], ['features', 'Imkoniyatlar'], ['teachers', 'O‘qituvchilar uchun'], ['plans', 'Tariflar'], ['about', 'Biz haqimizda'], ['contact', 'Aloqa']];
export function Header({ jump }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return <header className="site-header" id="top"><div className="container site-nav">
      <Brand />
      <nav aria-label="Asosiy navigatsiya" className={menuOpen ? 'site-links open' : 'site-links'}>
        {navigation.map(([id, label]) => <button type="button" key={id} onClick={() => { setMenuOpen(false); jump(id); }}>{label}</button>)}
      </nav>
      <div className="nav-actions"><ThemeButton /><Link className="login-link" to="/login">Kirish</Link><button className="button primary nav-start" onClick={() => jump('contact')}>Boshlash</button><button className="icon-button menu-toggle" aria-label="Menyu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><Menu size={21} /></button></div>
    </div></header>;
}
