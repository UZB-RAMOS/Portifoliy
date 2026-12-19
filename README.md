# Javohirbek G‘iyosov — shaxsiy portfolio

### 👉 [Saytni ochish: uzb-ramos.github.io/Portifoliy](https://uzb-ramos.github.io/Portifoliy/)

[![Portfolio sayti: ism chapdan, portret o‘ngdan kirib keladi](docs/sayt-kirishi.webp)](https://uzb-ramos.github.io/Portifoliy/)

Frontend dasturchi va AI muhandisligini o‘rganuvchining ikki tilli (o‘zbek / ingliz) portfolio sayti.
Sayt bir necha sahifadan iborat. “Loyihalar” sahifasida 6 ta jonli demo bor: ular shu saytning o‘zida ochiladi,
o‘rnatish yoki ro‘yxatdan o‘tishni talab qilmaydi.

## Ishga tushirish

Kerak: Node.js 20+ (npm bilan).

```powershell
npm install
npm run dev        # http://localhost:5180
npm run build      # tip tekshiruvi + dist/ papkaga tayyor sayt
npm run preview    # tayyor buildni ko‘rish: http://localhost:4180
npm run lint       # oxlint
```

## Sahifalar

| Manzil | Nima bor |
| --- | --- |
| `/` | Bosh sahifa: ism, qisqa tanishuv va fonsiz portret; jonli demolar vitrinasi, katta loyihalar, ish jarayoni, aloqa |
| `/projects` | Barcha loyihalar: 6 ta jonli demo va sayt tashqarisidagi katta loyihalar (filtr bilan) |
| `/projects/:id` | Bitta loyiha: g‘oya, maqsad, yondashuv, qarorlar, holat, texnologiyalar |
| `/demo/:id` | Jonli demo (ingichka sarlavha bilan, to‘liq ekran) |
| `/about` | Men haqimda, ko‘nikmalar, o‘rganish yo‘li |
| `/lab` | AI laboratoriya |
| `/contact` | Aloqa |
| boshqa manzil | “Bu sahifa topilmadi” |

Router tashqi kutubxonasiz yozilgan (`src/router/`): History API, “Orqaga” bosilganda sahifa avvalgi joyiga
qaytadi, yangi sahifa tepadan ochiladi, `#bo‘lim` havolalari ishlaydi.

### Hostingga qo‘yganda

Sayt bir sahifali ilova (SPA): `/projects/tarkib` kabi manzilni to‘g‘ridan-to‘g‘ri ochganda server
`index.html` ni qaytarishi kerak. Buning uchun tayyor sozlamalar bor:

- **Netlify / Cloudflare Pages** — `public/_redirects` (buildda `dist/` ga ko‘chadi).
- **Vercel** — `vercel.json`.
- **GitHub Pages** — `.github/workflows/deploy.yml` hammasini o‘zi qiladi (pastga qarang).

### GitHub Pages

Kod: https://github.com/UZB-RAMOS/Portifoliy — sayt: https://uzb-ramos.github.io/Portifoliy/

- `main` tarmog‘iga kod yuklanganda GitHub Actions saytni yig‘adi va `gh-pages` tarmog‘iga joylaydi (1–2 daqiqa).
  Natijani repozitoriyning **Actions** bo‘limida ko‘rish mumkin.
- Bir martalik sozlama: **Settings → Pages → Build and deployment → Source: Deploy from a branch → `gh-pages` / `(root)`**.
- Sayt ichki manzilda (`/Portifoliy/`) turgani uchun build `BASE_PATH` va `SITE_URL` bilan yig‘iladi
  (`vite.config.ts`). Kodda yo‘llar oddiy yoziladi (`/projects`, `/portrait/portrait.webp`) —
  `Link` va `withBase()` (`src/router/router.ts`) ularga `/Portifoliy` ni o‘zi qo‘shadi. Yangi rasm qo‘shsangiz, `src` ni `withBase()` orqali bering.
- `assets-src/` (asl fotosuratlar) va `.claude/` GitHub’ga yuklanmaydi (`.gitignore`) — ular faqat shu kompyuterda.

## Jonli demolar

Har bir demo — `src/demos/<id>/` papkasida, alohida JS bo‘lagi bo‘lib faqat ochilganda yuklanadi
(`src/demos/registry.ts`). Ma’lumotlar faqat brauzerda (localStorage) saqlanadi, hech qayerga yuborilmaydi.
Hammasi AI dasturlash agenti yordamida qurilgan va loyiha sahifalarida shunday deb yozilgan.

| Demo | Nima qiladi | Cheklov |
| --- | --- | --- |
| `task-manager` | Kanban doska + “render laboratoriyasi”: React.memo/useCallback yoqilganda va o‘chirilganda nechta karta qayta chizilishini sanaydi | — |
| `lotin-kirill` | O‘zbek lotin ⇄ kirill o‘girgichi, .txt ochish va yuklab olish | Ruschadan o‘zlashgan ba’zi so‘zlarda ъ/ц kabi harflar qo‘lda tuzatilishi mumkin |
| `jovo-lite` | Ikki varaq orasidagi chat: xabar, “yozmoqda…”, onlayn ro‘yxati, “o‘qildi” | BroadcastChannel — faqat bitta brauzer ichida ishlaydi, server yo‘q |
| `tarkib` | Futbol tarkibi quruvchi: 6 sxema, sudrash, forma ranglari, Instagram uchun PNG (4:5 va 9:16) | — |
| `algoritmlar` | 5 ta saralash algoritmi qadamma-qadam, bir xil ma’lumotda solishtirish | — |
| `token-lab` | BPE tokenizatorini kiritilgan matnda noldan o‘qitish | O‘quv namunasi: haqiqiy modellarning tokenlari boshqacha |

Yangi demo qo‘shish:
1. `src/demos/<id>/Komponent.tsx` yarating (default export).
2. `src/demos/registry.ts` ga `lazy(() => load(import(...)))` qo‘shing.
3. `src/content/projectGroups.ts` dagi `DEMO_ORDER` ga `id` ni yozing.
4. `src/content/projects.ts` ga `status: 'demo'` va `links: { demo: '/demo/<id>' }` bilan loyiha qo‘shing.
5. Muqova uchun demoning haqiqiy skrinshotini `public/covers/<id>.webp` ga qo‘ying (1280×800). Oynani 860–1040 px kenglikda suratga oling — kartada yozuvlari o‘qiladi.

## Ma’lumotlarni o‘zgartirish

Barcha matnlar `src/content/` papkasida. Har bir matn ikki tilda yoziladi: `{ uz: '...', en: '...' }`.

| Fayl | Nima bor |
| --- | --- |
| `profile.ts` | Ism, rollar, sarlavha, “Men haqimda” matni, ish jarayoni, **aloqa ma’lumotlari** |
| `skills.ts` | Ko‘nikmalar guruhlari |
| `projects.ts` | Loyihalar, ularning holati, texnologiyalari va batafsil tavsifi |
| `projectGroups.ts` | Demolar tartibi va loyihalarni guruhlash |
| `lab.ts` | AI laboratoriya yo‘nalishlari |
| `journey.ts` | O‘rganish yo‘li (o‘rganilgan / hozir / reja) |
| `ui.ts` | Tugma, menyu va sarlavha matnlari (ikki tilda) |

### Aloqa ma’lumotlarini qo‘shish

`src/content/profile.ts` dagi `contact` bo‘limini to‘ldiring. Bo‘sh qolgan maydon saytda umuman chiqmaydi,
hammasi bo‘sh bo‘lsa “Aloqa havolalari tez orada shu yerda paydo bo‘ladi” degan yozuv turadi.

```ts
contact: {
  email: 'siz@example.com',               // "Email yozish" va "Emailni nusxalash" tugmalari paydo bo‘ladi
  telegram: '@username',                   // t.me havolasi avtomatik yasaladi.
                                           // Email bo‘lmasa, Telegram asosiy “Telegram’da yozish” tugmasi bo‘ladi
  github: 'https://github.com/username',
  linkedin: 'https://www.linkedin.com/in/username',
  other: [],                               // masalan: [{ label: 'YouTube', url: 'https://...' }]
},
```

Ochiq saytga uy manzili, telefon raqami, parol yoki API kalitini qo‘ymang.

Hamkorlik holatini ko‘rsatish uchun `availability` maydoniga matn yozing (hozir `null`, ya’ni ko‘rinmaydi).

### Loyiha qo‘shish yoki tahrirlash

`src/content/projects.ts` dagi ro‘yxatga yangi obyekt qo‘shing. Muhim maydonlar:

- `status`: `'demo'` (saytda ochiladi) · `'mvp'` (ishlaydi) · `'in-progress'` · `'learning'` · `'concept'` · `'planned'` · `'experiment'`
- `category`: `'web'` · `'ai'` · `'creative'` (filtrlar shu bo‘yicha ishlaydi)
- `featured: true` — sayt tashqarisidagi loyihalar ro‘yxatida birinchi turadi
- `links.github` / `links.demo` — faqat haqiqiy havola bo‘lsa yozing; bo‘sh bo‘lsa tugma chiqmaydi
- `aiAssisted: true` — loyiha AI kod agentlari yordamida qurilganini ochiq ko‘rsatadi

Muqova:

```ts
// Haqiqiy skrinshot bo‘lsa — public/covers/ ga .webp qo‘ying
cover: { kind: 'image', image: { src: '/covers/rasm.webp', alt: { uz: '...', en: '...' } } },

// Skrinshot bo‘lmasa — loyiha nima qilishini ko‘rsatadigan chizma (src/components/ui/SketchCover.tsx):
// 'approval' | 'lesson' | 'store' | 'travel' | 'video'
cover: { kind: 'sketch', sketch: 'approval', alt: { uz: 'Chizma: ...', en: 'Drawing: ...' } },
```

Saytda rasm uchun `<img>` emas, `Img` (`src/components/ui/Img.tsx`) ishlating: internet uzilib rasm yuklanmasa, u o‘zi qayta so‘raydi.

Ikonalar ro‘yxati `src/content/types.ts` dagi `IconName` turida.

## Ranglar

`src/index.css` dagi `@theme` bo‘limida:

| Nom | Rang | Qayerda |
| --- | --- | --- |
| `ink` | `#0E1013` | asosiy fon (chuqur grafit) |
| `ink-2` | `#181B20` | kartochkalar va bo‘limlar |
| `fg` | `#F2F4F7` | matn (sutdek oq) |
| `accent` | `#8FA1B3` | aksent (yumshoq ko‘k-po‘lat) |

`ink-3`, `fg-2`, `muted`, `faint`, `accent-2`, `accent-3` — shu ranglarning oraliq tuslari.

## Portret va ulashish rasmi

`public/portrait/portrait.webp` (bosh sahifa boshidagi va “Men haqimda” sahifasidagi fonsiz portret) va `public/og-image.jpg`
(ijtimoiy tarmoqlardagi ulashish rasmi) `assets-src/portrait-original.jpg` dan yasalgan.

```powershell
pip install numpy pillow opencv-python
python scripts/portrait/process_portrait.py             # portret + og-image
python scripts/portrait/process_portrait.py --og-only   # faqat og-image (masalan, ranglar o‘zgarsa)
```

`assets-src/turnaround.jpg` — avvalgi 3D model uchun berilgan model varag‘i (3D bosh sahifa egasining
so‘rovi bilan olib tashlangan; rasm manba sifatida saqlab qo‘yilgan).

## Domen ulanganda

1. `index.html` dagi `og:image` va `twitter:image` ni to‘liq manzilga almashtiring (`https://domeningiz/og-image.jpg`),
   `og:url` va `<link rel="canonical">` qo‘shing.
2. `src/content/profile.ts` dagi `siteUrl` ni to‘ldiring.
3. `public/sitemap.xml` yarating (yuqoridagi sahifalar va `/projects/<id>` lar) va `public/robots.txt` dagi
   `Sitemap:` qatorini izohdan chiqaring.

## Tekshirish

- Tizimda “harakatni kamaytirish” (Reduce motion) yoqilgan bo‘lsa, kirish animatsiyalari o‘chadi.
- Klaviatura: har sahifada “Asosiy kontentga o‘tish” havolasi bor; Tarkib demosida o‘yinchini strelkalar bilan surish mumkin.
- JOVO Lite’ni sinash uchun demoni ikki varaqda oching (“Yangi varaqda ochish” tugmasi).
- Moslashuvchanlik (2026-12-18): 14 sahifa 19 o‘lchamda tekshirilgan — 320 px telefondan 2560 px ekrangacha,
  yotiq telefon, planshet va telefondagi “Kompyuter versiyasi” rejimi (920–1023 px) ham.
- Bosh sahifa boshi 640 px dan ikki ustunli (yozuv chapda, portret o‘ngda). Portret o‘lchami `src/index.css`
  dagi `.hero-portrait` da; `svh` ni bilmaydigan eski brauzerlar uchun `@supports` ichida `vh` li zaxirasi bor.
- Hech narsa ekrandan chiqib ketmaydi, matn kesilmaydi.
- Sensorli ekranlar: tugmalar barmoq uchun kattalashadi (`pointer-coarse:` — kompyuterdagi ko‘rinish o‘zgarmaydi),
  iPhone’da maydon bosilganda sahifa kattalashib ketmaydi (16 px qoidasi `src/index.css` oxirida),
  yotiq iPhone’dagi “chelak” uchun `safe-area` chekinishlari bor.
- Yangi grid yozsangiz, mobil uchun `grid-cols-1`, keng ustun uchun `minmax(0,1fr)` qo‘ying — aks holda
  ichidagi keng element (masalan, SVG) ustunni ekrandan kengaytirib yuboradi.

## Harakat

Har narsa o‘zi turadigan joyga eng yaqin tomondan keladi: ism chapdan, portret o‘ngdan, sarlavha so‘zlari chapdan,
tepadan, pastdan va o‘ngdan, kartalar o‘z ustuni tomonidan. Hammasi bitta ritmga bo‘ysunadi.

| Nimani o‘zgartirish | Qayerda |
| --- | --- |
| Tezlik, zarb (70 ms) va masofa | `src/index.css`, “Harakat” bo‘limi: `--enter-time`, `--beat-time`, `--far` |
| Qaysi so‘z qaysi tomondan | `src/motion/Stage.tsx`, `sideOf()` |
| Yangi narsani harakatga qo‘shish | `<Slide from="left">…</Slide>`; sarlavha uchun `<Stage><Words text="…" /></Stage>` |
| Navbat va ekranga kirishni kuzatish | `src/motion/conductor.ts` |

- Faqat `transform` va `opacity` ishlatiladi, animatsiya kutubxonasi kerak emas.
- “Orqaga” bosilganda sahifa harakatsiz, avvalgi joyida ochiladi.
- Qurilmada “harakatni kamaytirish” yoqilgan bo‘lsa, hammasi darhol joyida turadi.

## Texnologiyalar

React 19, TypeScript, Vite, Tailwind CSS 4, Motion (animatsiya), lucide-react (ikonalar),
Manrope va Noto Serif shriftlari (sayt ichida, tashqi so‘rovsiz).

## Tuzilma

```
src/
  pages/            sahifalar (Home, Projects, Project, Demo, About, Lab, Contact, NotFound)
  router/           router, Link, scroll boshqaruvi
  demos/            6 ta jonli demo (har biri o‘z papkasida) va registry
  content/          matnlar va ma’lumotlar (shu yerni tahrirlang)
  components/
    hero/           bosh sahifa: tanishuv va demolar vitrinasi
    sections/       About, Skills, AiLab, Journey, Contact
    projects/       loyiha kartasi va muqovasi
    layout/         Header, Footer, til almashtirgich
    ui/             umumiy kichik komponentlar
  i18n/             til konteksti
  hooks/            media so‘rovlar, sahifa sarlavhasi
scripts/portrait/   fonsiz portret va ulashish rasmi skripti
public/covers/      loyiha muqovalari (haqiqiy skrinshotlar)
```
