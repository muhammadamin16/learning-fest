export const modules = {
  admin: [
    ['teachers', 'O‘qituvchilar', ['Ism', 'Fan', 'Tarif', 'Holat'], [['Madina Karimova', 'Ingliz tili', 'Pro', 'Faol'], ['Bekzod Aliyev', 'Matematika', 'Basic', 'Faol']]],
    ['students', 'O‘quvchilar', ['Ism', 'Kurs', 'Guruh', 'Holat'], [['Aziz Rustamov', 'Ingliz tili A2', 'A2-01', 'Faol']]],
    ['calendar', 'Umumiy jadval'],
    ['finance', 'Moliya', ['Hisob', 'Summa', 'Holat'], [['Pro obunasi', '199 000 so‘m', 'To‘langan']]],
    ['plans', 'Tariflar', ['Tarif', 'Oylik narx', 'O‘quvchi limiti'], [['Basic', '99 000 so‘m', '30'], ['Pro', '199 000 so‘m', '100']]],
    ['requests', 'Murojaatlar'],
    ['notifications', 'Bildirishnomalar'],
  ],
  teacher: [
    ['students', 'O‘quvchilar', ['Ism', 'Kurs', 'Holat'], [['Aziz Rustamov', 'Ingliz tili A2', 'Faol']]],
    ['courses', 'Kurslar', ['Kurs', 'Daraja', 'Guruh'], [['Ingliz tili', 'A2', 'A2-01']]],
    ['groups', 'Guruhlar', ['Guruh', 'Kurs'], [['A2-01', 'Ingliz tili']]],
    ['lessons', 'Darslar', ['Mavzu', 'Kurs', 'Format'], [['Present Simple', 'Ingliz tili A2', 'Video']]],
    ['calendar', 'Jadval'],
    ['sessions', 'Qurilmalar va sessiyalar'],
    ['homework', 'Uyga vazifalar', ['Vazifa', 'Kurs', 'Holat'], [['Daily routines', 'Ingliz tili A2', 'Tekshirilmoqda']]],
    ['attendance', 'Davomat', ['O‘quvchi', 'Dars', 'Holat'], [['Aziz Rustamov', 'Present Simple', 'Qatnashdi']]],
    ['exams', 'Testlar', ['Test', 'Kurs', 'Savollar'], [['Grammar quiz', 'Ingliz tili A2', '10']]],
    ['finance', 'Moliya', ['O‘quvchi', 'Summa', 'Holat'], [['Aziz Rustamov', '350 000 so‘m', 'To‘langan']]],
    ['subscription', 'Obuna', ['Tarif', 'Oylik narx', 'Holat'], [['Pro', '199 000 so‘m', 'Faol']]],
    ['profile', 'Profil'],
  ],
  student: [
    ['courses', 'Kurslarim', ['Kurs', 'O‘qituvchi', 'Progress'], [['Ingliz tili A2', 'Madina Karimova', '65%']]],
    ['lessons', 'Darslar', ['Mavzu', 'Kurs', 'Format'], [['Present Simple', 'Ingliz tili A2', 'Video']]],
    ['calendar', 'Jadval'],
    ['homework', 'Vazifalar', ['Vazifa', 'Kurs', 'Holat'], [['Daily routines', 'Ingliz tili A2', 'Tekshirilmoqda']]],
    ['finance', 'To‘lovlarim', ['Kurs', 'Summa', 'Holat'], [['Ingliz tili A2', '350 000 so‘m', 'To‘langan']]],
    ['results', 'Natijalarim', ['Test', 'Kurs', 'Natija'], [['Grammar quiz', 'Ingliz tili A2', '8 / 10']]],
    ['messages', 'O‘qituvchiga yozish'],
    ['profile', 'Profil'],
  ],
};

export const demoLessons = [
  { title: 'Ingliz tili · Present Simple', group: 'A2-01', time: '10:00 – 11:00', day: 'Dushanba' },
  { title: 'Ingliz tili · Speaking practice', group: 'A2-01', time: '14:30 – 15:30', day: 'Chorshanba' },
  { title: 'Ingliz tili · Reading club', group: 'A2-01', time: '16:00 – 17:00', day: 'Juma' },
];

export const metrics = {
  admin: [['O‘qituvchilar', '24'], ['O‘quvchilar', '186'], ['Kurslar', '18'], ['Faol obunalar', '21']],
  teacher: [['O‘quvchilar', '24'], ['Faol kurslar', '3'], ['Bugungi darslar', '2'], ['O‘rtacha davomat', '92%']],
  student: [['Kurslarim', '1'], ['Darslar', '8'], ['Vazifalar', '3'], ['Kurs progressi', '65%']],
};

export const plans = [
  { name: 'Sinov', price: '0 so‘m', period: '14 kun', features: ['10 tagacha o‘quvchi', '1 ta guruh', 'Jadval va uyga vazifalar'] },
  { name: 'Basic', price: '99 000 so‘m', period: 'oyiga', features: ['30 tagacha o‘quvchi', '5 tagacha guruh', 'Davomat va hisobotlar'] },
  { name: 'Pro', price: '199 000 so‘m', period: 'oyiga', features: ['100 tagacha o‘quvchi', '20 tagacha guruh', 'Moliya va batafsil statistika'] },
  { name: 'Business', price: 'Kelishuv asosida', period: 'o‘quv markazlari uchun', features: ['Bir nechta o‘qituvchi', 'Moslashtirilgan limitlar', 'Ustuvor yordam'] },
];
