import { lazy } from 'react';
import { Sessions } from "./Sessions/Sessions";
import { Dashboard } from './Dashboard/Dashboard';
import { Teachers } from './Teachers/Teachers';
import { Students } from './Students/Students';
import { Plans } from './Plans/Plans';
import { Requests } from './Requests/Requests';
import { Notifications } from './Notifications/Notifications';
import { TeacherStatistics } from './TeacherStatistics/TeacherStatistics';

const Calendar = lazy(() => import('./Calendar/Calendar').then(module => ({ default: module.Calendar })));
const Finance = lazy(() => import('./Finance/Finance').then(module => ({ default: module.Finance })));

export const adminPages = [
  { index: true, title: "Boshqaruv paneli", Component: Dashboard },
  { path: 'teachers', title: "O‘qituvchilar", Component: Teachers },
  { path: 'students', title: "O‘quvchilar", Component: Students },
  { path: 'calendar', title: "Umumiy jadval", Component: Calendar },
  { path: 'finance', title: "Moliya", Component: Finance },
  { path: 'plans', title: "Tariflar", Component: Plans },
  { path: 'requests', title: "Murojaatlar", Component: Requests },
  { path: 'notifications', title: "Bildirishnomalar", Component: Notifications },
  { path: 'sessions', title: 'Qurilmalar va sessiyalar', Component: Sessions },
  { path: 'teachers/:teacherSlug', hidden: true, title: "O‘qituvchi statistikasi", Component: TeacherStatistics },
];
