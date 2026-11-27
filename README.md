# Learning Fest

React + Vite’da yozilgan ta’lim veb-sayti.

## Ishga tushirish

Node.js 24 va npm kerak.

```sh
git clone https://github.com/muhammadamin16/learning-fest.git
cd learning-fest
npm ci
npm run dev
```

Repo allaqachon yuklangan bo‘lsa, papka ichida `git pull origin main` ishlating.

## Ishlash tartibi

1. **Kirish → Mahalliy ish maydonini ochish → Super Admin** orqali boshlang.
2. **O‘qituvchilar** bo‘limida akkaunt qo‘shing. Login va vaqtinchalik parolni saqlash natijasidan oling.
3. O‘qituvchi login va vaqtinchalik parol bilan kiradi hamda yangi parol o‘rnatadi. **O‘quvchilar** bo‘limida u ham o‘quvchi akkauntini yaratib, kurs va guruh biriktirishi mumkin.
4. Bir brauzerda alohida tablar orqali rollarni oching. **Qurilmalar va sessiyalar** bo‘limida shu brauzerdagi sessiyalarni ko‘ring va yakunlang.

## Frontend imkoniyatlari

- Super Admin va Teacher Admin uchun akkauntlar, sanalar, status, bloklash, arxivlash, qurilmalar limiti, tahrirlash, tasdiqlab o‘chirish va vaqtinchalik parol berish.
- Kurslar, guruhlar, darslar, jadval, vazifalar, davomat, imtihonlar, progress, moliya va tariflar uchun qo‘shish, tahrirlash va o‘chirish.
- O‘quvchi kabinetida biriktirilgan kurs, dars materiallari, guruh jadvali, to‘lovlar va progress. Matn yoki havola orqali vazifa topshirish, Teacher Admin’da baholash va izoh yozish.
- Brauzer ichidagi o‘qituvchi–o‘quvchi yozishmalari, obuna so‘rovlari va sayt arizalarini ko‘rib chiqish.
- Super Admin o‘qituvchi nomini bosib jadval, davomat, progress va moliya statistikalarini ko‘radi.
- O‘qituvchi darsga modul, tartib raqami, matn, material va to‘g‘ridan-to‘g‘ri video fayl havolasini qo‘shadi. O‘quvchi darsni tugatganda keyingisi ochiladi va progress saqlanadi.
- Imtihonlarda savol va variantlar, vaqt va urinish limiti bor. Variantli savollar mahalliy hisoblanadi. Matnli va amaliy javoblarni o‘qituvchi tekshiradi.
- Oylik kalendar fan va guruh bo‘yicha filtrlanadi. O‘quvchi biriktirilgan darsning havolasidan uchrashuvni ochadi.
- Moliya hisobotlari XLSX formatida yuklab olinadi. PDF uchun **PDF / Chop etish** oynasida brauzerdagi PDF saqlash variantidan foydalaning. To‘lov yozuvlari fiskal tizimga ulanmagan.
- Profil rasmi va bildirishnoma sozlamalari mahalliy saqlanadi. Sayt yangi brauzerda inglizcha ochiladi. Yuqoridagi til menyusidan o‘zbekcha yoki ruscha tanlash mumkin. Tanlov brauzerda saqlanadi. Menyu, ommaviy sahifa va asosiy yangi oqimlar tarjima qilingan. Asosiy formalar va xato xabarlari ham tarjima qilingan. Foydalanuvchi kiritgan ma’lumotlar asl tilda ko‘rinadi.
- Panel sarlavhasidagi qidiruv tugmasi orqali bo‘limlar va joriy rolga tegishli yozuvlarni topish mumkin.

## Tuzilma

`src/pages` ichida `Website`, `SuperAdmin`, `TeacherAdmin`, `StudentDashboard`, `StudentProfile`, `TeacherPublicProfile` va `Login` bor. Sahifa JSX va CSS fayllari o‘z papkasida yonma-yon turadi. `src/data` akkaunt, yozuv va sessiyalar uchun mahalliy saqlash qatlamini o‘z ichiga oladi.

## Backend ulanishidan oldin

Akkaunt, sessiya va yozuvlar shu brauzerda saqlanadi. Vaqtinchalik parol bir marta ko‘rsatiladi, saqlashda parolning ochiq matni o‘rniga Web Crypto orqali hosil qilingan xesh ishlatiladi. Parol amallari uchun localhost yoki HTTPS kerak. Mahalliy rol tanlash va brauzer xotirasi ishlab chiqarish muhiti uchun autentifikatsiya yoki ruxsat nazorati bo‘lib xizmat qilmaydi.

Turli qurilmalarda ishlash, haqiqiy avtorizatsiya, fayllarni serverga yuklash, to‘lovlar, email/SMS tasdiqlash va tashqi bildirishnomalar serverga ulanish bosqichida bajariladi. Imtihonlarning mahalliy natijasi nazorat qilinadigan imtihon uchun server tekshiruvi bilan almashtiriladi.

## Tekshiruv

```sh
npm test
npm run build
npm run preview
```
