# Learning Fest

React va Vite asosidagi onlayn ta’lim boshqaruv platformasining frontend demosi.

## Ishga tushirish

Node.js 24 va npm kerak.

```sh
npm ci
npm run dev
```

Terminal ko‘rsatgan manzilni oching. Bosh sahifadagi **Kirish** orqali Super Admin, o‘qituvchi yoki o‘quvchi demo kabinetini tanlang. Mobil o‘quvchi kabinetida pastki navigatsiya bor.

## Tekshiruv

```sh
npm test
npm run build
npm run preview
```

## Tarkib

| Katalog | Vazifasi |
| --- | --- |
| `src/app` | Router va rollar bo‘yicha navigatsiya |
| `src/features/auth` | Demo sessiyasi va rol tanlash |
| `src/features/landing` | Landing, tariflar, savollar va ariza shakli |
| `src/features/workspace` | Uchta kabinet va namunaviy modul ma’lumotlari |
| `src/components`, `src/styles` | Umumiy komponentlar, mavzular va moslashuvchan dizayn |
| `src/lib` | Brauzer xotirasi bilan ishlash |

## Bosqichlar

1. Frontend arxitekturasi, demo sessiyasi va rolga mos yo‘nalishlar tayyor. Brauzer xotirasi tanlangan rol, mavzu, profil nomi va arizalarni saqlaydi. Haqiqiy autentifikatsiya, serverda ruxsatlarni tekshirish va ma’lumotlar bazasi backend bosqichida qo‘shiladi.
2. O‘zbekcha landing, umumiy UI komponentlari, yorug‘ va qorong‘i mavzular tayyor. Landing arizasi shu brauzerda Super Admin → Murojaatlar bo‘limiga tushadi. Hozircha demo ma’lumotlaridan foydalaning.

Keyingi bosqichlar uchun kabinet yo‘nalishlari va namunaviy ekranlar bor. Kurs va dars tahrirlash, real moliya, Zoom, bildirishnomalar, server integratsiyalari va ruscha/inglizcha tarjimalar qolgan.
