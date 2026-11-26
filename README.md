# Learning Fest

React + Vite’da yozilgan onlayn ta’lim veb-sayti. Saytning bosh sahifasidan demo kabinetlarini ochish mumkin.

## Ishga tushirish

Node.js 24 va npm kerak.

```sh
git clone https://github.com/muhammadamin16/learning-fest.git
cd learning-fest
npm ci
npm run dev
```

Repo allaqachon yuklangan bo‘lsa, papka ichida `git pull origin main` ishlating.

## Sayt tuzilmasi

Sahifalar va vizual komponentlarning o‘z papkasi bor. Masalan, `TeacherAdmin/Courses/` ichida `Courses.jsx` va `Courses.css` yonma-yon joylashgan. Har bir panelning `routes.js` fayli menyu va yo‘nalishlarni belgilaydi.

| Manzil | Papka | Bo‘lim |
| --- | --- | --- |
| `#/` | `src/pages/Website` | Ommaviy sayt. Header, Hero, kabinet namunasi, imkoniyatlar, o‘qituvchilar, tariflar, FAQ, aloqa va footer |
| `#/login` | `src/pages/Login` | Demo rolini tanlash |
| `#/admin` | `src/pages/SuperAdmin` | Platforma egasi paneli. O‘qituvchilar, o‘qituvchi statistikasi, o‘quvchilar, jadval, moliya, tariflar, bildirishnomalar va murojaatlar |
| `#/teacher` | `src/pages/TeacherAdmin` | O‘qituvchi paneli. O‘quvchilar va qo‘shish shakli, qurilmalar, kurslar, guruhlar, darslar, progress, onlayn darslar, jadval, vazifalar, davomat, testlar, moliya va obuna |
| `#/teacher/profile` | `src/pages/TeacherAdmin/Profile` | O‘qituvchining o‘z profil sozlamalari |
| `#/student` | `src/pages/StudentDashboard` | O‘quvchi kabineti. Kurslar, darslar, jadval, vazifalar, to‘lovlar, natijalar va yozishmalar |
| `#/student/profile` | `src/pages/StudentProfile` | O‘quvchining alohida profil sahifasi |
| `#/teachers/madina-karimova` | `src/pages/TeacherPublicProfile` | Hammaga ochiq o‘qituvchi profili namunasi |

`src/layouts` panel qobig‘ini, `src/components` umumiy UI qismlarini, `src/data` demo ma’lumotlarini, `src/features/auth` demo sessiyasi va rollarni o‘z ichiga oladi.

## Demo oqimlari

- Landing sahifasidagi ariza Super Admin → Murojaatlar bo‘limida ko‘rinadi.
- Teacher Admin → O‘quvchilar bo‘limida demo o‘quvchi qo‘shish mumkin.
- Student Profile va Teacher Admin profil sozlamalaridagi o‘zgarishlar shu brauzerda saqlanadi.
- Telefon va emailni tasdiqlash, haqiqiy login va ruxsatlar, server ma’lumotlari, chat, Zoom va to‘lov integratsiyalari backend talab qiladi. Modul sahifalarida demo ma’lumotlari yoki bo‘sh holatlar mavjud.

## Tekshiruv

```sh
npm test
npm run build
npm run preview
```

Super Admin → O‘qituvchilar bo‘limida o‘qituvchi nomini bosib uning jadvali, davomati, vazifalari, progressi, moliyasi va akkaunt faolligini ko‘rish mumkin. Ommaviy profil statistikaga qaytish havolasini faqat Super Admin demo rolida ko‘rsatadi. Statistikalar namunaviy ma’lumotlar bilan ishlaydi.
