import { useState } from 'react';
import { Link, NavLink, useParams } from 'react-router-dom';
import { Bell, CalendarDays, LayoutDashboard, Menu, Search } from 'lucide-react';
import { Badge, Brand, Empty, Progress, ThemeButton } from '../../components/UI';
import { readStorage, writeStorage } from '../../lib/storage';
import { accounts } from '../auth/roles';
import { useSession } from '../auth/Session';
import { demoLessons, metrics, modules } from './data';

function Table({ columns, rows, searchable = true }) {
  const [query, setQuery] = useState('');
  const results = rows.filter(row => row.join(' ').toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));
  return <div className="card table-card">
    {searchable && <label className="search"><Search size={18} /><input placeholder="Qidirish…" aria-label="Jadvaldan qidirish" value={query} onChange={event => setQuery(event.target.value)} /></label>}
    <div className="table-scroll"><table><thead><tr>{columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
      <tbody>{results.map((row, index) => <tr key={index}>{row.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}</tr>)}</tbody>
    </table></div>
    {!results.length && <p className="table-empty">Ma’lumot topilmadi.</p>}
  </div>;
}

function Schedule() {
  return <div className="card schedule"><h2>Haftalik darslar</h2>{demoLessons.map(lesson => <div className="lesson" key={lesson.title}><span className="feature-icon"><CalendarDays size={19} /></span><div><strong>{lesson.title}</strong><small>{lesson.day} · {lesson.group}</small></div><span>{lesson.time}</span></div>)}</div>;
}

function Dashboard({ role }) {
  return <>
    <div className="stat-grid">{metrics[role].map(([label, value]) => <article className="card stat" key={label}><span>{label}</span><strong>{value}</strong></article>)}</div>
    {role === 'student' && <div className="card schedule"><h2>Ingliz tili A2</h2><Progress value={65} label="Kurs progressi" /></div>}
    <Schedule />
  </>;
}

function Requests() {
  const stored = readStorage('learning-fest.requests', []);
  const requests = Array.isArray(stored) ? stored.filter(entry => entry && typeof entry.name === 'string' && typeof entry.email === 'string' && typeof entry.message === 'string') : [];
  if (!requests.length) return <Empty title="Hozircha ariza yo‘q">Landing sahifasidagi ariza shu brauzerning demo kabinetida ko‘rinadi.</Empty>;
  return <Table columns={['Ism', 'Email', 'Xabar']} rows={requests.map(entry => [entry.name, entry.email, entry.message])} />;
}

function Profile({ role }) {
  const key = 'learning-fest.profile.' + role;
  const [name, setName] = useState(() => {
    const saved = readStorage(key, null);
    return typeof saved === 'string' ? saved : accounts[role].name;
  });
  const [status, setStatus] = useState('');
  return <form className="card contact-form profile-form" onSubmit={event => {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setStatus('Ismingizni kiriting.');
      return;
    }
    const saved = writeStorage(key, trimmed);
    if (saved) setName(trimmed);
    setStatus(saved ? 'Profil saqlandi.' : 'Profilni saqlab bo‘lmadi.');
  }}>
    <label>Ism va familiya<input required maxLength="100" value={name} onChange={event => { setName(event.target.value); setStatus(''); }} /></label>
    <button className="button primary">Saqlash</button><p role="status" className="form-status">{status}</p>
    {role === 'teacher' && <Link to="/teachers/madina-karimova">Ommaviy profil namunasi</Link>}
  </form>;
}

const emptyModules = {
  sessions: ['Qurilmalar va sessiyalar', 'Demo kirish brauzerdagi mahalliy holatdan foydalanadi.'],
  notifications: ['Yangi bildirishnoma yo‘q', 'Platforma xabarlari shu yerda ko‘rinadi.'],
  messages: ['Suhbatlar yo‘q', 'O‘qituvchi bilan yozishmalar shu yerda ko‘rinadi.'],
};

function WorkspaceContent({ role, section, item }) {
  if (!section) return <Dashboard role={role} />;
  if (!item) return <Empty title="Sahifa topilmadi"><Link to={accounts[role].home}>Kabinetga qaytish</Link></Empty>;
  if (section === 'calendar') return <Schedule />;
  if (section === 'requests') return <Requests />;
  if (section === 'profile') return <Profile role={role} />;
  if (item?.[2]) return <Table columns={item[2]} rows={item[3]} />;
  if (emptyModules[section]) {
    const [heading, detail] = emptyModules[section];
    return <Empty title={heading}>{detail}</Empty>;
  }
  return <Empty title="Sahifa topilmadi"><Link to={accounts[role].home}>Kabinetga qaytish</Link></Empty>;
}

export function Workspace({ role }) {
  const { section } = useParams();
  const { setDemoRole } = useSession();
  const [menuOpen, setMenuOpen] = useState(false);
  const account = accounts[role];
  const links = [['', 'Boshqaruv paneli'], ...modules[role]];
  const item = section && modules[role].find(([slug]) => slug === section);
  const title = section ? item?.[1] ?? 'Sahifa topilmadi' : 'Boshqaruv paneli';
  const home = account.home;
  const mobileLinks = [['', 'Bosh sahifa'], ['courses', 'Kurslar'], ['calendar', 'Jadval'], ['profile', 'Profil']];
  return <div className={'workspace workspace-' + role}>
    <aside className={menuOpen ? 'sidebar open' : 'sidebar'}><Brand /><nav aria-label="Kabinet bo‘limlari">
      {links.map(([slug, label]) => <NavLink key={slug} end to={slug ? home + '/' + slug : home} onClick={() => setMenuOpen(false)}>{!slug && <LayoutDashboard size={17} />}{label}</NavLink>)}
    </nav></aside>
    <div className="workspace-panel">
      <header className="workspace-header"><button className="icon-button workspace-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Kabinet menyusi" aria-expanded={menuOpen}><Menu size={21} /></button><span className="workspace-role">{account.label}</span>
      <div className="nav-actions"><ThemeButton /><details className="account-menu"><summary className="icon-button" aria-label="Bildirishnomalar"><Bell size={18} /></summary><div>Yangi bildirishnoma yo‘q.</div></details><details className="account-menu"><summary className="avatar" aria-label="Profil menyusi">{account.name.split(' ').map(part => part[0]).slice(0, 2).join('')}</summary><div><strong>{account.name}</strong><Link to="/login" onClick={() => setDemoRole(null)}>Chiqish</Link></div></details></div></header>
      <main className="workspace-content"><div className="workspace-title"><div><h1>{title}</h1>{!section && <p>Xush kelibsiz, {account.name}!</p>}</div><Badge>Demo</Badge></div>
      <WorkspaceContent key={role + '/' + section} role={role} section={section} item={item} /></main>
    </div>
    {role === 'student' && <nav className="bottom-nav" aria-label="Tezkor navigatsiya">{mobileLinks.map(([slug, label]) => <NavLink key={slug} end to={slug ? home + '/' + slug : home} onClick={() => setMenuOpen(false)}>{label}</NavLink>)}</nav>}
  </div>;
}
