import { lazy } from 'react';
import { Dashboard } from './Dashboard/Dashboard';
import { Courses } from './Courses/Courses';
import { Homework } from './Homework/Homework';
import { Results } from './Results/Results';
import { Messages } from './Messages/Messages';
import { StudentProfile } from '../StudentProfile/StudentProfile';

const Exams = lazy(() => import('./Exams/Exams').then(module => ({ default: module.Exams })));
const Lessons = lazy(() => import('./Lessons/Lessons').then(module => ({ default: module.Lessons })));
const Calendar = lazy(() => import('./Calendar/Calendar').then(module => ({ default: module.Calendar })));
const Finance = lazy(() => import('./Finance/Finance').then(module => ({ default: module.Finance })));

export const studentPages = [
  { index: true, title: "Boshqaruv paneli", Component: Dashboard },
  { path: 'courses', title: "Kurslarim", Component: Courses },
  { path: 'lessons', title: "Darslar", Component: Lessons },
  { path: 'calendar', title: "Jadval", Component: Calendar },
  { path: 'homework', title: "Vazifalar", Component: Homework },
  { path: 'finance', title: "To‘lovlarim", Component: Finance },
  { path: 'exams', title: 'Test va imtihonlar', Component: Exams },
  { path: 'results', title: "Natijalarim", Component: Results },
  { path: 'messages', title: "O‘qituvchiga yozish", Component: Messages },
  { path: 'profile', title: "Profil", Component: StudentProfile },
];
