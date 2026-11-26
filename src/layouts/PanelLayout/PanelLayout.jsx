import './PanelLayout.css';
import { useState } from 'react';
import { Link, NavLink, Outlet, matchRoutes, useLocation } from 'react-router-dom';
import { Bell, LayoutDashboard, Menu } from 'lucide-react';
import { Badge, Brand, ThemeButton } from '../../components/UI/UI';
import { accounts } from '../../features/auth/roles';
import { useSession } from '../../features/auth/Session';

export function PanelLayout({ role, pages }) {
  const location = useLocation();
  const { setDemoRole } = useSession();
  const [menuOpen, setMenuOpen] = useState(false);
  const account = accounts[role];
  const home = account.home;
  const links = pages.filter(page => !page.hidden);
  const current = matchRoutes(pages, location.pathname, home)?.at(-1)?.route;
  const title = current?.title;
  const mobileLinks = [['', 'Bosh sahifa'], ['courses', 'Kurslar'], ['calendar', 'Jadval'], ['profile', 'Profil']];
  return <div className={'workspace workspace-' + role}>
    <aside className={menuOpen ? 'sidebar open' : 'sidebar'}><Brand /><nav aria-label="Kabinet bo‘limlari">
      {links.map(({ path, title: label }) => <NavLink key={path ?? 'index'} end to={path ?? '.'} onClick={() => setMenuOpen(false)}>{label === 'Boshqaruv paneli' && <LayoutDashboard size={17} />}{label}</NavLink>)}
    </nav></aside>
    <div className="workspace-panel">
      <header className="workspace-header"><button className="icon-button workspace-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Kabinet menyusi" aria-expanded={menuOpen}><Menu size={21} /></button><span className="workspace-role">{account.label}</span>
      <div className="nav-actions"><ThemeButton /><details className="account-menu"><summary className="icon-button" aria-label="Bildirishnomalar"><Bell size={18} /></summary><div>Yangi bildirishnoma yo‘q.</div></details><details className="account-menu"><summary className="avatar" aria-label="Profil menyusi">{account.name.split(' ').map(part => part[0]).slice(0, 2).join('')}</summary><div><strong>{account.name}</strong>{role !== 'admin' && <Link to={home + '/profile'}>Profil sozlamalari</Link>}<Link to="/login" onClick={() => setDemoRole(null)}>Chiqish</Link></div></details></div></header>
      <main className="workspace-content">{title && <div className="workspace-title"><div><h1>{title}</h1>{current.index && <p>Xush kelibsiz, {account.name}!</p>}</div><Badge>Frontend demo</Badge></div>}
      <Outlet /></main>
    </div>
    {role === 'student' && <nav className="bottom-nav" aria-label="Tezkor navigatsiya">{mobileLinks.map(([slug, label]) => <NavLink key={slug} end to={slug ? home + '/' + slug : home} onClick={() => setMenuOpen(false)}>{label}</NavLink>)}</nav>}
  </div>;
}
