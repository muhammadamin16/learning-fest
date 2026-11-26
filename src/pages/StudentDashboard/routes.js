import { Dashboard } from './Dashboard/Dashboard';
import { Courses } from './Courses/Courses';
import { Lessons } from './Lessons/Lessons';
import { Calendar } from './Calendar/Calendar';
import { Homework } from './Homework/Homework';
import { Finance } from './Finance/Finance';
import { Results } from './Results/Results';
import { Messages } from './Messages/Messages';
import { StudentProfile } from '../StudentProfile/StudentProfile';

export const studentPages = [
  { index: true, title: "Boshqaruv paneli", Component: Dashboard },
  { path: 'courses', title: "Kurslarim", Component: Courses },
  { path: 'lessons', title: "Darslar", Component: Lessons },
  { path: 'calendar', title: "Jadval", Component: Calendar },
  { path: 'homework', title: "Vazifalar", Component: Homework },
  { path: 'finance', title: "To‘lovlarim", Component: Finance },
  { path: 'results', title: "Natijalarim", Component: Results },
  { path: 'messages', title: "O‘qituvchiga yozish", Component: Messages },
  { path: 'profile', title: "Profil", Component: StudentProfile },
];
