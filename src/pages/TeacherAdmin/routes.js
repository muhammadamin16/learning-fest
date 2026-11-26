import { lazy } from 'react';
import { Messages } from "./Messages/Messages";
import { NewStudent } from './NewStudent/NewStudent';
import { Progress } from './Progress/Progress';
import { OnlineLessons } from './OnlineLessons/OnlineLessons';
import { Dashboard } from './Dashboard/Dashboard';
import { Students } from './Students/Students';
import { Courses } from './Courses/Courses';
import { Groups } from './Groups/Groups';
import { Lessons } from './Lessons/Lessons';
import { Sessions } from './Sessions/Sessions';
import { Homework } from './Homework/Homework';
import { Attendance } from './Attendance/Attendance';
import { Subscription } from './Subscription/Subscription';
import { Profile } from './Profile/Profile';

const Exams = lazy(() => import('./Exams/Exams').then(module => ({ default: module.Exams })));
const Calendar = lazy(() => import('./Calendar/Calendar').then(module => ({ default: module.Calendar })));
const Finance = lazy(() => import('./Finance/Finance').then(module => ({ default: module.Finance })));

export const teacherPages = [
  { path: 'students/new', title: "O‘quvchi qo‘shish", hidden: true, Component: NewStudent },
  { index: true, title: "Boshqaruv paneli", Component: Dashboard },
  { path: 'students', title: "O‘quvchilar", Component: Students },
  { path: 'courses', title: "Kurslar", Component: Courses },
  { path: 'groups', title: "Guruhlar", Component: Groups },
  { path: 'lessons', title: "Darslar", Component: Lessons },
  { path: 'progress', title: "Dars progressi", Component: Progress },
  { path: 'online-lessons', title: "Onlayn darslar", Component: OnlineLessons },
  { path: 'calendar', title: "Jadval", Component: Calendar },
  { path: 'sessions', title: "Qurilmalar va sessiyalar", Component: Sessions },
  { path: 'homework', title: "Uyga vazifalar", Component: Homework },
  { path: 'messages', title: 'Xabarlar', Component: Messages },
  { path: 'attendance', title: "Davomat", Component: Attendance },
  { path: 'exams', title: "Testlar", Component: Exams },
  { path: 'finance', title: "Moliya", Component: Finance },
  { path: 'subscription', title: "Obuna", Component: Subscription },
  { path: 'profile', title: "Profil", Component: Profile },
];
