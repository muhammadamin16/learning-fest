import './PanelLayout.css';
import { useState } from 'react';
import { Link, NavLink, Outlet, matchRoutes, useLocation } from 'react-router-dom';
import { Bell, BookOpen, CalendarDays, ChartNoAxesCombined, ClipboardList, CreditCard, GraduationCap, LayoutDashboard, Menu, MessageSquare, Monitor, UserRound, Users, X } from 'lucide-react';
import { Badge, Brand, ThemeButton } from '../../components/UI/UI';
import { accounts } from '../../features/auth/roles';
import { useSession } from '../../features/auth/Session';

const icons = {
  teachers: GraduationCap, students: Users, groups: Users, courses: BookOpen,
  lessons: BookOpen, 'online-lessons': Monitor, sessions: Monitor, calendar: CalendarDays,
  progress: ChartNoAxesCombined, results: ChartNoAxesCombined, homework: ClipboardList,
  attendance: ClipboardList, exams: ClipboardList, finance: CreditCard, plans: CreditCard,
  subscription: CreditCard, requests: MessageSquare, messages: MessageSquare,
  notifications: Bell, profile: UserRound,
};
const mobileLinks = [['', 'Bosh sahifa'], ['courses', 'Kurslar'], ['calendar', 'Jadval'], ['profile', 'Profil']];

export function PanelLayout({ role, pages }) {
  const { pathname } = useLocation();
  const { setDemoRole } = useSession();
  const [menuOpen, setMenuOpen] = useState(false);
  const { name, label, home } = accounts[role];
  const matches = matchRoutes(pages, pathname, home);
  const current = matches?.at(-1)?.route;
  const initials = name.split(' ').map(part => part[0]).slice(0, 2).join('');

  return <div className={'workspace workspace-' + role}>
    {menuOpen && <button type="button" className="sidebar-backdrop" aria-label="Menyuni yopish" onClick={() => setMenuOpen(false)} />}
    <aside className={menuOpen ? 'sidebar open' : 'sidebar'} id="panel-sidebar">
      <div className="sidebar-brand"><Brand /><button type="button" className="icon-button sidebar-close" aria-label="Yopish" onClick={() => setMenuOpen(false)}><X size={18} /></button></div>
      <p className="sidebar-caption">{label}</p>
      <nav aria-label="Kabinet bo‘limlari">
        {pages.filter(page => !page.hidden).map(({ path, title }) => {
          const Icon = icons[path] ?? LayoutDashboard;
          return <NavLink key={path ?? 'index'} end={!path} to={path ?? '.'} onClick={() => setMenuOpen(false)}><Icon size={17} aria-hidden="true" /><span>{title}</span></NavLink>;
        })}
      </nav>
    </aside>
    <div className="workspace-panel">
      <header className="workspace-header">
        <button type="button" className="icon-button workspace-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Kabinet menyusi" aria-controls="panel-sidebar" aria-expanded={menuOpen}><Menu size={21} /></button>
        <span className="workspace-role">{label}</span>
        <div className="nav-actions">
          <ThemeButton />
          <details className="account-menu"><summary className="icon-button" aria-label="Bildirishnomalar"><Bell size={18} /></summary><div>{role === 'admin' ? <Link to="/admin/notifications">Bildirishnomalarni ko‘rish</Link> : 'Yangi bildirishnoma yo‘q.'}</div></details>
          <details className="account-menu">
            <summary className="avatar" aria-label="Profil menyusi">{initials}</summary>
            <div><strong>{name}</strong>{role !== 'admin' && <Link to={home + '/profile'}>Profil sozlamalari</Link>}<Link to="/login" onClick={() => setDemoRole(null)}>Chiqish</Link></div>
          </details>
        </div>
      </header>
      <main className="workspace-content">
        {current?.title && <header className={'workspace-title' + (current.index ? ' workspace-welcome' : '')}>
          <div><h1>{current.title}</h1>{current.index && <p>Xush kelibsiz, {name}!</p>}</div><Badge>Frontend demo</Badge>
        </header>}
        <Outlet />
      </main>
    </div>
    {role === 'student' && <nav className="bottom-nav" aria-label="Tezkor navigatsiya">{mobileLinks.map(([path, title]) => {
      const Icon = icons[path] ?? LayoutDashboard;
      return <NavLink key={path} end to={path ? home + '/' + path : home} onClick={() => setMenuOpen(false)}><Icon size={17} aria-hidden="true" />{title}</NavLink>;
    })}</nav>}
  </div>;
}
