import { useEffect } from 'react';
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Badge, Brand, ThemeButton } from '../components/UI';
import { Login } from '../features/auth/Login';
import { useSession } from '../features/auth/Session';
import { accounts, canOpen } from '../features/auth/roles';
import { Landing } from '../features/landing/Landing';
import { Workspace } from '../features/workspace/Workspace';

function RoleRoute({ required }) {
  const { role } = useSession();
  if (!canOpen(role, required)) return <Navigate to={role ? accounts[role].home : '/login'} replace />;
  return <Workspace role={required} />;
}

function TeacherPublicProfile() {
  return <main className="auth-page">
    <div className="auth-header"><Brand /><ThemeButton /></div>
    <article className="card auth-card"><Badge>Demo profil</Badge><h1>Madina Karimova</h1><p>Ingliz tili o‘qituvchisi. A2 darajasidagi kursda grammatika va kundalik suhbatni mashq qilamiz.</p><Link className="button primary" to="/login">Demo kabinetni ochish</Link></article>
  </main>;
}

export function App() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return <Routes>
    <Route path="/" element={<Landing />} />
    <Route path="/login" element={<Login />} />
    <Route path="/teachers/madina-karimova" element={<TeacherPublicProfile />} />
    {Object.entries(accounts).map(([role, { home }]) => <Route key={role} path={home + '/:section?'} element={<RoleRoute required={role} />} />)}
    <Route path="*" element={<main className="auth-page"><div className="card auth-card"><h1>Sahifa topilmadi</h1><Link className="button primary" to="/">Bosh sahifaga qaytish</Link></div></main>} />
  </Routes>;
}
