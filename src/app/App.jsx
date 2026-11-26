import './App.css';
import { Suspense, useEffect } from 'react';
import { Navigate, Outlet, useLocation, useRoutes } from 'react-router-dom';
import { useSession } from '../features/auth/Session';
import { accounts, canOpen } from '../features/auth/roles';
import { PageBoundary, PageLoading } from '../components/PageState/PageState';
import { PanelLayout } from '../layouts/PanelLayout/PanelLayout';
import { Login } from '../pages/Login/Login';
import { NotFound } from '../pages/NotFound/NotFound';
import { Website } from '../pages/Website/Website';
import { TeacherPublicProfile } from '../pages/TeacherPublicProfile/TeacherPublicProfile';
import { adminPages } from '../pages/SuperAdmin/routes';
import { teacherPages } from '../pages/TeacherAdmin/routes';
import { studentPages } from '../pages/StudentDashboard/routes';

function RequireRole({ required }) {
  const { role } = useSession();
  if (!canOpen(role, required)) return <Navigate to={role ? accounts[role].home : '/login'} replace />;
  return <Outlet />;
}

const panels = { admin: adminPages, teacher: teacherPages, student: studentPages };
const routes = [
  { path: '/', element: <Website /> },
  { path: '/contact', element: <Website initialSection="contact" /> },
  { path: '/login', element: <Login /> },
  { path: '/teachers/:teacherSlug', element: <TeacherPublicProfile /> },
  ...Object.entries(panels).map(([role, pages]) => ({
    path: accounts[role].home,
    element: <RequireRole required={role} />,
    children: [{
      element: <PanelLayout role={role} pages={pages} />,
      children: [
        ...pages,
        { path: '*', element: <NotFound to={accounts[role].home} label="Kabinetga qaytish" /> },
      ],
    }],
  })),
  { path: '*', element: <NotFound /> },
];

export function App() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  const page = useRoutes(routes);
  return <PageBoundary><Suspense fallback={<PageLoading />}>{page}</Suspense></PageBoundary>;
}
