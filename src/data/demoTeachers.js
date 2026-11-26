import { demoLessons } from './demo.js';

export const demoTeachers = [
  {
    slug: 'madina-karimova', name: 'Madina Karimova', initials: 'MK', subject: 'Ingliz tili',
    plan: 'Pro', experience: '6 yil', bio: 'A2 darajasidagi kursda grammatika va kundalik suhbatni mashq qilamiz.',
    students: 24, courses: 3, groups: 2, lessons: [
      { date: '2026-11-18', title: 'Ingliz tili · Past Simple', group: 'A2-01', time: '14:30 – 15:30', day: 'Chorshanba', format: 'Zoom', status: 'Tugatilgan' },
      ...demoLessons.map((lesson, index) => ({
        ...lesson, date: ['2026-11-23', '2026-11-25', '2026-11-27'][index], format: index === 0 ? 'Zoom' : 'Onlayn', status: index === 0 ? 'Keyingi dars' : 'Rejalashtirilgan',
      })),
    ],
    attended: 22, missed: 2, submitted: 18, pending: 6,
    progress: [['Aziz Rustamov', 'Ingliz tili A2', 65], ['Malika Sobirova', 'Ingliz tili A2', 80], ['Kamron Usmonov', 'Speaking Club', 45]],
    totalIncome: 12450000, monthlyIncome: 4200000, courseDebt: 350000, subscriptionPaid: 199000, subscriptionDebt: 0,
    transactions: [['18 noyabr', 'A2 kursi uchun to‘lov', 350000, 'Qabul qilindi'], ['12 noyabr', 'Pro obunasi', 199000, 'To‘langan']],
    activity: [['26 noyabr · 09:15', 'Kabinetga kirildi'], ['25 noyabr · 16:20', 'Vazifa tekshirildi'], ['24 noyabr · 10:00', 'Dars jadvali yangilandi']],
  },
  {
    slug: 'bekzod-aliyev', name: 'Bekzod Aliyev', initials: 'BA', subject: 'Matematika',
    plan: 'Basic', experience: '4 yil', bio: 'Algebra va geometriyani amaliy misollar yordamida o‘rgataman.',
    students: 16, courses: 2, groups: 2,
    lessons: [
      { date: '2026-11-19', title: 'Algebra · Kasrlar', group: 'ALG-01', time: '11:00 – 12:00', day: 'Payshanba', format: 'Zoom', status: 'Tugatilgan' },
      { date: '2026-11-24', title: 'Algebra · Chiziqli tenglamalar', group: 'ALG-01', time: '11:00 – 12:00', day: 'Seshanba', format: 'Zoom', status: 'Keyingi dars' },
      { date: '2026-11-26', title: 'Geometriya · Uchburchaklar', group: 'GEO-01', time: '15:00 – 16:00', day: 'Payshanba', format: 'Onlayn', status: 'Rejalashtirilgan' },
    ],
    attended: 14, missed: 2, submitted: 12, pending: 4,
    progress: [['Javohir Sobirov', 'Algebra', 70], ['Diyora Hakimova', 'Geometriya', 55]],
    totalIncome: 6450000, monthlyIncome: 2350000, courseDebt: 250000, subscriptionPaid: 0, subscriptionDebt: 99000,
    transactions: [['20 noyabr', 'Algebra kursi uchun to‘lov', 250000, 'Qabul qilindi'], ['14 noyabr', 'Basic obunasi', 99000, 'Kutilmoqda']],
    activity: [['26 noyabr · 08:40', 'Kabinetga kirildi'], ['25 noyabr · 14:00', 'Davomat belgilandi']],
  },
];

export function findDemoTeacher(slug) {
  return demoTeachers.find(teacher => teacher.slug === slug);
}
