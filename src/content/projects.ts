import type { Project } from './types'

/**
 * Loyihalar.
 *
 * Holatlar (status):
 *   mvp          — ishlaydigan birinchi versiya bor
 *   in-progress  — kod bor, ish davom etmoqda
 *   learning     — o'quv/amaliyot loyihasi
 *   concept      — g'oya va reja bosqichi
 *   planned      — texnik topshiriq tayyor, kod hali yozilmagan
 *   experiment   — tajriba
 *
 * Yangi loyiha qo'shish: shu ro'yxatga yangi obyekt qo'shing (namuna sifatida pastdagilardan birini nusxalang).
 * links.github / links.demo faqat haqiqiy, ochiq havola bo'lsa to'ldiriladi — aks holda tugma chiqmaydi.
 * Rasm qo'shish: faylni public/covers/ ga qo'ying va cover: { kind: 'image', image: { src: '/covers/fayl.webp', alt: {...} } }
 */
export const projects: Project[] = [
  /* ------------------------------------------------------------------
     Jonli demolar — shu saytning ichida ishlaydi (src/demos/*).
     Skrinshotlar haqiqiy: demo sahifasidan olingan (public/covers/*.webp).
     ------------------------------------------------------------------ */
  {
    id: 'lotin-kirill',
    title: 'Lotin ⇄ Kirill',
    tagline: { uz: 'O‘zbek yozuvlari o‘girgichi', en: 'Uzbek script converter' },
    category: 'web',
    status: 'demo',
    aiAssisted: true,
    summary: {
      uz: 'O‘zbekcha matnni lotin yozuvidan kirillga va aksincha o‘giradi: sh, ch, o‘, g‘, ye, yo va tutuq belgisi qoidalari bilan. Natijani nusxalash yoki .txt fayl qilib yuklab olish mumkin.',
      en: 'Converts Uzbek text between the Latin and Cyrillic scripts, following the rules for sh, ch, o‘, g‘, ye, yo and the apostrophe. Copy the result or download it as a .txt file.',
    },
    stack: ['React', 'TypeScript', 'Unicode', 'File API'],
    features: [
      { uz: 'Ikki yo‘nalishda, yozish bilan bir vaqtda o‘girish', en: 'Live conversion in both directions as you type' },
      { uz: 'Bosh harflar: “Shahar” → “Шаҳар”, “SHAHAR” → “ШАҲАР”', en: 'Capitals handled: “Shahar” → “Шаҳар”, “SHAHAR” → “ШАҲАР”' },
      { uz: 'e/э, ye/е, ц va “s’h” kabi qoidalar', en: 'Rules such as e/э, ye/е, ц and “s’h”' },
      { uz: 'Tutuq belgisi uslubini tanlash: o‘, oʻ yoki o\'', en: 'Choose the apostrophe style: o‘, oʻ or o\'' },
      { uz: '.txt faylni ochish va natijani yuklab olish', en: 'Open a .txt file and download the result' },
    ],
    cover: {
      kind: 'image',
      image: {
        src: '/covers/lotin-kirill.webp',
        alt: { uz: 'Lotin ⇄ Kirill o‘girgichi: chapda lotincha matn, o‘ngda kirillcha natija', en: 'Latin ⇄ Cyrillic converter: Latin text on the left, the Cyrillic result on the right' },
      },
    },
    links: { demo: '/demo/lotin-kirill' },
    caseStudy: {
      idea: {
        uz: 'O‘zbek tilida ikki yozuv yonma-yon yashaydi: ko‘plab kitob va hujjatlar kirillda, yangilari lotinda. Ularni qo‘lda ko‘chirish sekin va xatoga boy.',
        en: 'Uzbek lives in two scripts side by side: many books and documents are in Cyrillic, newer ones in Latin. Retyping them by hand is slow and error-prone.',
      },
      goal: {
        uz: 'Qoidalarni to‘g‘ri bajaradigan, tez va internetsiz ishlaydigan o‘girgich.',
        en: 'A converter that follows the rules, works fast and needs no internet connection.',
      },
      approach: {
        uz: 'Matn belgima-belgi o‘qiladi: avval ikki harfli birikmalar (sh, ch, o‘, g‘, yo…), keyin so‘z boshidagi va unlidan keyingi e/ye kabi holatlar tekshiriladi. Hammasi brauzerda, serversiz. Demo AI dasturlash agenti yordamida qurilgan.',
        en: 'The text is read character by character: two-letter combinations first (sh, ch, o‘, g‘, yo…), then context rules such as e/ye at the start of a word or after a vowel. Everything runs in the browser, no server. The demo was built with an AI coding agent.',
      },
      decisions: [
        {
          uz: '“Is’hoq” kabi so‘zlarda tutuq belgisi “s” va “h” ni ajratib turadi — bu holat “sh” deb o‘qilmaydi.',
          en: 'In words like “Is’hoq” the apostrophe separates “s” and “h”, so it isn’t read as “sh”.',
        },
        {
          uz: 'Ruschadan o‘zlashgan so‘zlar (ь, ъ, ц) har doim bir qoidaga bo‘ysunmaydi — bu cheklov ilovaning o‘zida ochiq yozilgan.',
          en: 'Words borrowed from Russian (ь, ъ, ц) don’t always follow one rule — the app says so openly.',
        },
      ],
      status: {
        uz: 'Ishlaydi: shu saytda ochiladi va internetsiz ham o‘giradi.',
        en: 'Works: it opens right on this site and converts without an internet connection.',
      },
    },
  },
  {
    id: 'jovo-lite',
    title: 'JOVO Lite',
    tagline: { uz: 'Varaqlar orasidagi real-time chat', en: 'Real-time chat between browser tabs' },
    category: 'web',
    status: 'demo',
    aiAssisted: true,
    summary: {
      uz: 'Saytni ikkita varaqda oching va ular o‘rtasida yozishing: xabarlar, “yozmoqda…” holati, onlayn ro‘yxati va “o‘qildi” belgilari sahifani yangilamasdan keladi. Server yo‘q — hammasi brauzerning BroadcastChannel API’si orqali.',
      en: 'Open the site in two tabs and chat between them: messages, typing indicators, an online list and read receipts arrive without a reload. No server — it all runs on the browser’s BroadcastChannel API.',
    },
    stack: ['React', 'TypeScript', 'BroadcastChannel API', 'localStorage', 'sessionStorage'],
    features: [
      { uz: 'Varaqlar orasida bir zumda keladigan xabarlar', en: 'Messages that arrive instantly between tabs' },
      { uz: '“Yozmoqda…” ko‘rsatkichi', en: 'A “typing…” indicator' },
      { uz: 'Onlayn ro‘yxati: har 3 soniyada “tirikman” signali', en: 'An online list driven by a heartbeat every 3 seconds' },
      { uz: 'Yuborildi va o‘qildi belgilari', en: 'Sent and read receipts' },
      { uz: 'Yozishmalar tarixi brauzerda saqlanadi', en: 'Chat history is kept in the browser' },
    ],
    cover: {
      kind: 'image',
      image: {
        src: '/covers/jovo-lite.webp',
        alt: { uz: 'JOVO Lite: ikki varaq o‘rtasidagi yozishma va onlayn ro‘yxati', en: 'JOVO Lite: a conversation between two tabs and the online list' },
      },
    },
    links: { demo: '/demo/jovo-lite' },
    caseStudy: {
      idea: {
        uz: 'JOVO Messenger’da real-time qism Socket.IO server orqali ishlaydi. Shu g‘oyaning eng kichik, serversiz nusxasini hamma o‘z brauzerida sinab ko‘rishi mumkin bo‘lsin.',
        en: 'In JOVO Messenger the real-time part runs through a Socket.IO server. This is the smallest, serverless version of that idea, so anyone can try it in their own browser.',
      },
      goal: {
        uz: 'Real-time chatning asosiy hodisalarini — xabar, yozish, onlayn holat, o‘qildi — bitta sahifada ko‘rinadigan qilish.',
        en: 'Make the core events of a real-time chat — message, typing, presence, read — visible on one page.',
      },
      approach: {
        uz: 'Har bir varaq o‘ziga ism va rang oladi. Hodisalar BroadcastChannel orqali boshqa varaqlarga uzatiladi, tarix localStorage’da saqlanadi. Signal kelmay qolgan varaq onlayn ro‘yxatidan chiqadi. Demo AI dasturlash agenti yordamida qurilgan.',
        en: 'Each tab gets a name and a colour. Events travel to the other tabs over BroadcastChannel, and history is kept in localStorage. A tab whose heartbeat stops drops off the online list. The demo was built with an AI coding agent.',
      },
      decisions: [
        {
          uz: 'Bu demo faqat bitta brauzer ichida ishlaydi — boshqa kompyuterga xabar yubormaydi. Haqiqiy messenjer uchun server kerak; JOVO Messenger’da u bor.',
          en: 'This demo only works inside one browser — it can’t message another computer. A real messenger needs a server, and JOVO Messenger has one.',
        },
      ],
      status: {
        uz: 'Ishlaydi: shu saytda ochiladi. Sinash uchun uni ikkinchi varaqda ham oching.',
        en: 'Works: it opens right on this site. Open it in a second tab to try it.',
      },
    },
  },
  {
    id: 'tarkib',
    title: 'Tarkib',
    tagline: { uz: 'Futbol tarkibi quruvchi', en: 'Football lineup builder' },
    category: 'creative',
    status: 'demo',
    aiAssisted: true,
    summary: {
      uz: 'Sxemani tanlang (4-3-3, 4-2-3-1, 3-5-2…), o‘yinchilar ismi va raqamini yozing, kerak bo‘lsa ularni maydonda suring. Tayyor tarkibni Instagram post (4:5) yoki Reels (9:16) uchun PNG rasm qilib yuklab olasiz.',
      en: 'Pick a formation (4-3-3, 4-2-3-1, 3-5-2…), type the players’ names and numbers, and drag them around the pitch if you like. Download the lineup as a PNG for an Instagram post (4:5) or Reels (9:16).',
    },
    stack: ['React', 'TypeScript', 'SVG', 'Canvas 2D', 'Pointer Events'],
    features: [
      { uz: '6 ta sxema, almashtirganda o‘yinchilar yangi joyiga suriladi', en: '6 formations; players glide to their new spots when you switch' },
      { uz: 'O‘yinchini sichqoncha yoki barmoq bilan surish', en: 'Drag players with a mouse or a finger' },
      { uz: 'Forma va maydon ranglarini tanlash', en: 'Choose kit and pitch colours' },
      { uz: 'PNG eksport: 1080 × 1350 yoki 1080 × 1920', en: 'PNG export: 1080 × 1350 or 1080 × 1920' },
      { uz: 'Tarkib brauzerda saqlanadi', en: 'The lineup is saved in the browser' },
    ],
    cover: {
      kind: 'image',
      image: {
        src: '/covers/tarkib.webp',
        alt: { uz: 'Tarkib: futbol maydonida 4-3-3 sxemasidagi o‘n bir o‘yinchi', en: 'Tarkib: eleven players in a 4-3-3 formation on a football pitch' },
      },
    },
    links: { demo: '/demo/tarkib' },
    caseStudy: {
      idea: {
        uz: 'Futbol taqqoslash videolari uchun tarkib rasmlari har safar qo‘lda yig‘iladi. Buni bir daqiqalik ishga aylantirish mumkin.',
        en: 'Lineup graphics for football comparison videos are put together by hand every time. That can be a one-minute job.',
      },
      goal: {
        uz: 'Bir daqiqada toza tarkib rasmini tayyorlab, post yoki Reels formatida yuklab olish.',
        en: 'Make a clean lineup graphic in a minute and download it in post or Reels format.',
      },
      approach: {
        uz: 'Maydon SVG’da chiziladi, o‘yinchilar Pointer Events bilan suriladi. Eksportda xuddi shu tarkib Canvas’da katta o‘lchamda qayta chiziladi va PNG bo‘lib yuklanadi. Demo AI dasturlash agenti yordamida qurilgan.',
        en: 'The pitch is drawn in SVG and players move with Pointer Events. On export the same lineup is redrawn on a large Canvas and saved as a PNG. The demo was built with an AI coding agent.',
      },
      decisions: [
        {
          uz: 'Klub gerblari va o‘yinchi rasmlari yo‘q — faqat siz yozgan matn. Shuning uchun mualliflik huquqi muammosi chiqmaydi.',
          en: 'No club crests or player photos — only the text you type, so there are no copyright issues.',
        },
      ],
      status: {
        uz: 'Ishlaydi: shu saytda ochiladi, kompyuter va telefonda.',
        en: 'Works: it opens right on this site, on desktop and on phones.',
      },
    },
  },
  {
    id: 'algoritmlar',
    title: 'Algoritmlar ichidan',
    tagline: { uz: 'Saralash algoritmlari, qadamma-qadam', en: 'Sorting algorithms, step by step' },
    category: 'web',
    status: 'demo',
    aiAssisted: true,
    summary: {
      uz: 'Beshta saralash algoritmi ustunlarda jonli ishlaydi: qaysi elementlar taqqoslanayotgani va qaysilari almashayotgani ko‘rinib turadi. Qadamma-qadam yurish, tezlikni o‘zgartirish va bir xil ma’lumotda algoritmlarni solishtirish mumkin.',
      en: 'Five sorting algorithms run live as bars, so you can see which elements are being compared and which are swapped. Step through, change the speed and compare the algorithms on the same data.',
    },
    stack: ['React', 'TypeScript', 'requestAnimationFrame', 'Big-O'],
    features: [
      { uz: 'Bubble, Selection, Insertion, Merge va Quick sort', en: 'Bubble, Selection, Insertion, Merge and Quick sort' },
      { uz: 'Taqqoslash va yozish hisoblagichlari', en: 'Comparison and write counters' },
      { uz: 'Qadam oldinga va orqaga, tezlik slayderi', en: 'Step forward and back, a speed slider' },
      { uz: '4 xil boshlang‘ich ma’lumot: tasodifiy, deyarli saralangan, teskari, takroriy', en: '4 starting datasets: random, nearly sorted, reversed, many duplicates' },
      { uz: 'Bir xil ma’lumotda beshala algoritmni solishtirish', en: 'All five algorithms compared on the same data' },
    ],
    cover: {
      kind: 'image',
      image: {
        src: '/covers/algoritmlar.webp',
        alt: { uz: 'Algoritmlar ichidan: saralanayotgan ustunlar va hisoblagichlar', en: 'Algoritmlar ichidan: bars being sorted, with counters' },
      },
    },
    links: { demo: '/demo/algoritmlar' },
    caseStudy: {
      idea: {
        uz: '“O(n log n)” degan yozuvni yodlash oson, uni ko‘z bilan ko‘rish esa boshqa narsa.',
        en: 'Memorising “O(n log n)” is easy; seeing it with your own eyes is something else.',
      },
      goal: {
        uz: 'Algoritm ichida nima bo‘layotganini qadamma-qadam ko‘rsatish va farqni raqamlarda solishtirish.',
        en: 'Show what happens inside an algorithm step by step, and compare the difference in numbers.',
      },
      approach: {
        uz: 'Har bir algoritm o‘z qadamlarini yozib chiqadi: taqqosla, almashtir, joyiga qo‘y. Pleyer shu ro‘yxatni istalgan tezlikda o‘ynatadi; orqaga qaytish uchun holat boshidan qayta hisoblanadi. Demo AI dasturlash agenti yordamida qurilgan.',
        en: 'Each algorithm records its steps: compare, swap, write. A player runs that list at any speed; stepping back recomputes the state from the start. The demo was built with an AI coding agent.',
      },
      status: {
        uz: 'Ishlaydi: shu saytda ochiladi.',
        en: 'Works: it opens right on this site.',
      },
    },
  },
  {
    id: 'token-lab',
    title: 'Token laboratoriyasi',
    tagline: { uz: 'LLM matnni qanday bo‘ladi', en: 'How an LLM splits text' },
    category: 'ai',
    status: 'demo',
    aiAssisted: true,
    summary: {
      uz: 'Katta til modellari matnni so‘zlab emas, tokenlab o‘qiydi. Bu demo BPE algoritmini sizning matningizda noldan o‘qitadi: har bir birlashtirishdan keyin tokenlar qanday kattalashib, soni qanday kamayishini ko‘rasiz.',
      en: 'Large language models read text as tokens, not words. This demo trains the BPE algorithm from scratch on your own text, so you can watch the tokens grow and their count drop after every merge.',
    },
    stack: ['React', 'TypeScript', 'BPE', 'Unicode regex', 'SVG chart'],
    features: [
      { uz: 'BPE tokenizatorini brauzerning o‘zida o‘qitish', en: 'Trains a BPE tokenizer right in the browser' },
      { uz: 'Birlashtirishlar soni slayderi va qadamma-qadam rejim', en: 'A merge-count slider and a step-by-step mode' },
      { uz: 'Har bir token alohida bo‘lak bo‘lib ko‘rinadi, bo‘shliq «·» bilan belgilanadi', en: 'Every token shows as its own chip, with spaces marked as “·”' },
      { uz: 'Tokenlar soni qanday kamayishini ko‘rsatuvchi grafik', en: 'A chart of how the token count falls' },
      { uz: 'O‘zbekcha, inglizcha va kod namunalari', en: 'Uzbek, English and code samples' },
    ],
    cover: {
      kind: 'image',
      image: {
        src: '/covers/token-lab.webp',
        alt: { uz: 'Token laboratoriyasi: tokenlarga bo‘lingan o‘zbekcha matn va tokenlar soni grafigi', en: 'Token lab: Uzbek text split into tokens, with a chart of the token count' },
      },
    },
    links: { demo: '/demo/token-lab' },
    caseStudy: {
      idea: {
        uz: 'LLM API’larda narx ham, kontekst limiti ham tokenlarda o‘lchanadi. Lekin token aslida nima va u qayerdan paydo bo‘ladi?',
        en: 'With LLM APIs both the price and the context limit are measured in tokens. But what is a token, and where does it come from?',
      },
      goal: {
        uz: 'Tokenizatsiyani qora quti emas, ko‘z oldida bo‘ladigan jarayonga aylantirish.',
        en: 'Turn tokenisation from a black box into a process you can watch.',
      },
      approach: {
        uz: 'Matn avval so‘zlarga (oldidagi bo‘shliq bilan birga), keyin har bir so‘z harflarga bo‘linadi. Eng ko‘p uchraydigan qo‘shni juftlik bitta tokenga birlashtiriladi va bu takrorlanadi. Demo AI dasturlash agenti yordamida qurilgan.',
        en: 'The text is split into words (each with its leading space), then each word into characters. The most frequent neighbouring pair is merged into one token, and that repeats. The demo was built with an AI coding agent.',
      },
      decisions: [
        {
          uz: 'Bu o‘quv namunasi: haqiqiy modellar tokenizatorni ulkan matnlar to‘plamida o‘qitadi va lug‘atida 100 mingdan ortiq token bo‘ladi. Shuning uchun bu yerdagi tokenlar ChatGPT’nikiga to‘liq mos kelmaydi.',
          en: 'This is a teaching model: real models train their tokenizer on huge text collections with 100,000+ tokens in the vocabulary, so the tokens here won’t match ChatGPT’s exactly.',
        },
      ],
      status: {
        uz: 'Ishlaydi: shu saytda ochiladi.',
        en: 'Works: it opens right on this site.',
      },
    },
  },

  {
    id: 'jovo-messenger',
    title: 'JOVO Messenger',
    tagline: { uz: 'Real-time messenjer', en: 'Real-time messenger' },
    category: 'web',
    status: 'in-progress',
    featured: true,
    aiAssisted: true,
    summary: {
      uz: 'Telegram axborot arxitekturasidan ilhomlangan, lekin o‘z nomi, logosi va kod bazasiga ega real-time messenjer. Ro‘yxatdan o‘tish, sessiyalar, qidiruv va jonli chat ishlaydi.',
      en: 'A real-time messenger inspired by Telegram’s information architecture, with its own name, logo and codebase. Sign-up, sessions, search and live chat already work.',
    },
    stack: ['React 19', 'TypeScript', 'Vite PWA', 'NestJS', 'Socket.IO', 'PostgreSQL', 'Prisma', 'Vitest'],
    features: [
      { uz: 'Email va parol bilan ro‘yxatdan o‘tish, OTP tasdiqlash (development rejimida)', en: 'Email and password sign-up with OTP verification (development mode)' },
      { uz: 'Sessiyalar va bir brauzerda bir nechta akkaunt', en: 'Sessions and multiple accounts in one browser' },
      { uz: 'Foydalanuvchi qidiruvi va bevosita chat', en: 'User search and direct chats' },
      { uz: 'Sahifani yangilamasdan keladigan xabarlar, typing va o‘qildi holati', en: 'Messages without page reloads, typing and read states' },
      { uz: 'Xabarlar bazada saqlanadi va qayta yuklanadi', en: 'Messages persist in the database and reload' },
    ],
    cover: {
      kind: 'image',
      image: {
        src: '/covers/jovo-messenger.webp',
        alt: {
          uz: 'JOVO Messenger: chapda suhbatlar ro‘yxati, o‘ngda ochiq suhbat (namuna akkauntlar bilan)',
          en: 'JOVO Messenger: the chat list on the left and an open conversation on the right (demo accounts)',
        },
      },
    },
    links: {},
    caseStudy: {
      idea: {
        uz: 'Messenjer oddiy ko‘rinadi, lekin ichida ko‘p narsa bor: sessiyalar, real-time hodisalar, ma’lumotlar bazasi, xavfsizlik. Men buni sirtidan emas, ichidan ko‘rmoqchi edim.',
        en: 'A messenger looks simple, but there’s a lot inside: sessions, real-time events, a database, security. I wanted to see it from the inside, not just the surface.',
      },
      goal: {
        uz: 'Ikki foydalanuvchi turli brauzerlardan bir-biriga yozganda xabar sahifani yangilamasdan yetib boradigan, to‘liq ishlaydigan vertikal kesim qurish.',
        en: 'Build a working vertical slice where two users in different browsers message each other and messages arrive without a page reload.',
      },
      approach: {
        uz: 'Monorepo (npm workspaces): React + TypeScript web ilova, NestJS API va Socket.IO. Oddiy kompyuterda Docker’siz ishga tushishi uchun PGlite bazasi bilan lokal rejim qo‘shildi. Loyiha AI dasturlash agentlari yordamida qurildi — men talablarni qo‘ydim, natijani o‘qidim va sinab ko‘rdim.',
        en: 'A monorepo (npm workspaces): a React + TypeScript web app, a NestJS API and Socket.IO. A local mode with a PGlite database lets it run on a normal laptop without Docker. It was built with AI coding agents — I set the requirements, read the output and tested it.',
      },
      decisions: [
        {
          uz: 'Ochiq da’vo qilinmaydigan narsalar aniq yozilgan: E2EE, xavfsiz qo‘ng‘iroqlar yoki production tayyorlik yo‘q.',
          en: 'What it does not claim is written down: no E2EE, no secure calls, not production-ready.',
        },
        {
          uz: 'Unit testlardan tashqari, alohida bazada xavfsizlik testlari: IDOR, xabar egaligi, sessiyani bekor qilish.',
          en: 'Besides unit tests, security tests against a separate database: IDOR, message ownership, session revocation.',
        },
      ],
      challenges: [
        {
          uz: 'Bog‘liqliklar xavfsizligi: npm audit bilan topilgan zaifliklarni kamaytirish, qolganini hujjatlashtirish.',
          en: 'Dependency security: reducing the vulnerabilities npm audit found and documenting the rest.',
        },
      ],
      learned: [
        {
          uz: 'Real-time hodisa oqimi, sessiya boshqaruvi, migratsiyalar va monorepo tuzilmasi.',
          en: 'Real-time event flow, session management, database migrations and monorepo structure.',
        },
      ],
      status: {
        uz: 'Jarayonda. Lokal kompyuterda ishlaydi; worker xizmati va media saqlash hali ulanmagan, internetga joylanmagan.',
        en: 'In progress. Runs locally; the worker service and media storage are not wired up yet, and it isn’t deployed.',
      },
    },
  },
  {
    id: 'javohirbek-ai',
    title: 'JAVOHIRBEK AI Yordamchi',
    tagline: { uz: 'Telegram AI yordamchi', en: 'Telegram AI assistant' },
    category: 'ai',
    status: 'in-progress',
    featured: true,
    aiAssisted: true,
    summary: {
      uz: 'Telegram Business uchun shaxsiy AI yordamchi: mening uslubimda javob qoralamasini tayyorlaydi, lekin men tasdiqlamagunimcha hech kimga yubormaydi.',
      en: 'A personal AI assistant for Telegram Business: it drafts replies in my style, but sends nothing until I approve it.',
    },
    stack: ['Python', 'aiogram 3', 'OpenAI Responses API', 'aiohttp', 'pytest', 'Docker'],
    features: [
      { uz: 'Javob qoralamasi: yuborish, tahrirlash yoki bekor qilish tugmalari', en: 'Reply drafts with send, edit and cancel buttons' },
      { uz: 'Har bir chat uchun alohida suhbat tarixi', en: 'Separate conversation history per chat' },
      { uz: 'O‘zbek, rus va ingliz tilidagi xabarga o‘sha tilda javob', en: 'Replies in the language of the message: Uzbek, Russian or English' },
      { uz: 'Toshkent vaqti bo‘yicha eslatmalar va kunlik reja', en: 'Reminders and a daily agenda in Tashkent time' },
      { uz: 'Futbol natijalari va veb-qidiruv uchun tashqi vositalar', en: 'External tools for football fixtures and web search' },
    ],
    cover: {
      kind: 'sketch',
      sketch: 'approval',
      alt: {
        uz: 'Chizma: kelgan xabar, AI tayyorlagan qoralama va yuborish, tahrirlash, bekor qilish tugmalari',
        en: 'Drawing: an incoming message, the AI draft, and send, edit and cancel buttons',
      },
    },
    links: {},
    caseStudy: {
      idea: {
        uz: 'Kun davomida ko‘p xabar keladi. AI javob tayyorlab bersa vaqt tejaladi — lekin u mening nomimdan o‘zboshimchalik bilan gapirmasligi kerak.',
        en: 'Lots of messages arrive during the day. An AI that drafts replies saves time — but it must never speak for me on its own.',
      },
      goal: {
        uz: 'Foydali, lekin ehtiyotkor yordamchi: har bir javob egasining nazorati ostida bo‘lsin.',
        en: 'A helpful but careful assistant: every reply stays under the owner’s control.',
      },
      approach: {
        uz: 'Telegram long polling, OpenAI Responses API va profil fayli (yozish uslubim). Standart rejim — “preview”: qoralama menga tasdiq kartasi bo‘lib keladi. Kod AI dasturlash agentlari bilan birga yozilgan; men qoidalarni belgiladim va testlar orqali tekshirdim.',
        en: 'Telegram long polling, the OpenAI Responses API and a profile file with my writing style. The default is “preview” mode: each draft comes to me as an approval card. The code was written together with AI coding agents; I defined the rules and checked them through tests.',
      },
      decisions: [
        {
          uz: 'Pul, qarz, uchrashuv, manzil, karta, parol va kodlar haqida avtomatik kelishuv qilinmaydi.',
          en: 'No automatic agreements about money, debts, meetings, addresses, cards, passwords or codes.',
        },
        {
          uz: 'Egasi chatga o‘zi yozsa, bot o‘sha chatda ma’lum vaqt jim turadi — javoblar “poyga”si bo‘lmaydi.',
          en: 'When the owner writes in a chat, the bot stays silent there for a while — no racing the owner.',
        },
        {
          uz: 'Faqat egasiga tegishli vositalarni server tomonidagi ruxsat shlyuzi tekshiradi.',
          en: 'A server-side permission gateway guards the owner-only tools.',
        },
      ],
      challenges: [
        {
          uz: 'Takroriy xabarlar, bot-bot sikllari, API limitlari va timeout — har biri uchun alohida xatti-harakat yozildi.',
          en: 'Duplicate updates, bot-to-bot loops, API limits and timeouts — each got its own defined behaviour.',
        },
      ],
      learned: [
        {
          uz: 'Agent xavfsizligi, xotirani foydalanuvchilar bo‘yicha ajratish va tashqi ma’lumotni “ishonchsiz” deb qabul qilish.',
          en: 'Agent safety, isolating memory per user, and treating external data as untrusted.',
        },
      ],
      status: {
        uz: 'MVP kodda tayyor va offline testlardan o‘tadi. Haqiqiy API kalitlari bilan sinov va serverga joylash hali qilinmagan.',
        en: 'The MVP is complete in code and passes offline tests. Real API-key testing and deployment haven’t been done yet.',
      },
    },
  },
  {
    id: 'toshkent-sarguzashti',
    title: 'Toshkent Sarguzashti',
    tagline: { uz: '3D ochiq dunyo o‘yini', en: '3D open-world game' },
    category: 'creative',
    status: 'mvp',
    aiAssisted: true,
    summary: {
      uz: 'Toshkent mahallalaridan ilhomlangan original 3D ochiq dunyo o‘yini: tungi shahar, trafik, topshiriqlar va Windows uchun tayyor build.',
      en: 'An original 3D open-world game inspired by Tashkent’s neighbourhoods: a night city, traffic, missions and a ready Windows build.',
    },
    stack: ['Godot 4', 'GDScript', 'OpenGL 3.3'],
    features: [
      { uz: '210 × 210 o‘lchamli protsedural shahar, 100 ta ishlaydigan svetofor', en: 'A 210 × 210 procedural city with 100 working traffic lights' },
      { uz: 'Svetoforda to‘xtaydigan 16 ta trafik avtomobili, istalganini boshqarish mumkin', en: '16 traffic cars that stop at lights — and you can drive any of them' },
      { uz: 'JSON orqali yuklanadigan 4 bosqichli topshiriq', en: 'A 4-step mission loaded from JSON' },
      { uz: 'Do‘konlar, inventar, HUD, minimap va save/load', en: 'Shops, inventory, HUD, minimap and save/load' },
    ],
    cover: {
      kind: 'image',
      image: {
        src: '/covers/toshkent-night.webp',
        alt: {
          uz: 'Toshkent Sarguzashti: tungi chorrahada farasi yoniq avtomobil va HUD',
          en: 'Toshkent Sarguzashti: a car with headlights on at a night-time crossroads, with the HUD',
        },
      },
    },
    gallery: [
      {
        src: '/covers/toshkent-street.webp',
        alt: { uz: 'O‘yinchi shahar ko‘chasida', en: 'The player on a city street' },
      },
      {
        src: '/covers/toshkent-store.webp',
        alt: { uz: 'Do‘kon va xarid oynasi', en: 'The shop and purchase window' },
      },
      {
        src: '/covers/toshkent-menu.webp',
        alt: { uz: 'Asosiy menyu', en: 'The main menu' },
      },
    ],
    links: {},
    caseStudy: {
      idea: {
        uz: 'O‘yin — bu ko‘p tizim bir vaqtda ishlaydigan joy: fizika, sun’iy trafik, yorug‘lik, UI. Shuni o‘z shahrimiz muhitida sinab ko‘rmoqchi edim.',
        en: 'A game is many systems running at once: physics, AI traffic, lighting, UI. I wanted to try that in a setting from my own city.',
      },
      goal: {
        uz: 'Yuklab olib o‘ynasa bo‘ladigan, boshqa o‘yinlarning aktivlarisiz yaratilgan original MVP.',
        en: 'An original, downloadable and playable MVP built without other games’ assets.',
      },
      approach: {
        uz: 'Godot 4 da protsedural shahar, bo‘g‘inli original personajlar va avtomobillar. AI dasturlash agentlari bilan qurildi; har bir versiya o‘lchov va self-test bilan tekshirildi.',
        en: 'A procedural city, jointed original characters and cars in Godot 4. Built with AI coding agents; every version was checked with measurements and a self-test.',
      },
      decisions: [
        {
          uz: 'Mashhur o‘yinlarning kodi, xaritasi, modellari va logotiplari ishlatilmagan — hammasi original.',
          en: 'No code, maps, models or logos from well-known games — everything is original.',
        },
      ],
      challenges: [
        {
          uz: 'O‘yin qotayotgan edi. Sabab bitta emas, bir nechta yuk ekan: yuqori segmentli meshlar, yuzlab alohida chiziladigan obyektlar, har kadr qayta hisoblanadigan svetoforlar va 57 ta uzoq masofali chiroq.',
          en: 'The game stuttered. The cause wasn’t one bug but several loads: high-segment meshes, hundreds of separately drawn objects, traffic lights recalculated every frame and 57 long-range lights.',
        },
      ],
      metrics: [
        { label: { uz: 'O‘rtacha FPS', en: 'Average FPS' }, before: '7.8', after: '29.7' },
        { label: { uz: 'Kadrdagi draw call', en: 'Draw calls per frame' }, before: '4 677', after: '537' },
        { label: { uz: 'Asosiy kadr vaqti', en: 'Main frame time' }, before: '69.8 ms', after: '22.6 ms' },
      ],
      learned: [
        {
          uz: 'MultiMesh, masofa bo‘yicha LOD va keshlash — unumdorlik taxmin bilan emas, o‘lchov bilan tuzatiladi.',
          en: 'MultiMesh, distance-based LOD and caching — performance is fixed by measuring, not guessing.',
        },
      ],
      status: {
        uz: 'MVP: Windows uchun 0.4.4 versiyali build tayyor (bir xil AMD Radeon kompyuterida o‘lchangan). Mobil versiya yo‘q.',
        en: 'MVP: a Windows build, version 0.4.4, is ready (measured on the same AMD Radeon machine). No mobile version.',
      },
    },
  },
  {
    id: 'professor-lingo',
    title: 'Professor Lingo',
    tagline: { uz: 'AI ingliz tili ustozi', en: 'AI English tutor' },
    category: 'ai',
    status: 'in-progress',
    aiAssisted: true,
    summary: {
      uz: 'Ingliz tilini o‘zbek tilida tushuntiradigan shaxsiy AI ustoz: CEFR darajalari, kunlik darslar va takrorlash xotirasi.',
      en: 'A personal AI tutor that explains English in Uzbek: CEFR levels, daily lessons and spaced-repetition memory.',
    },
    stack: ['Python', 'SQLite', 'Telegram Bot API', 'Hermes Agent', 'AGENTS.md / SOUL.md / SKILL.md'],
    features: [
      { uz: 'Pre-A1 dan C2 gacha CEFR darslari, testlar va mashqlar', en: 'CEFR lessons from Pre-A1 to C2, quizzes and exercises' },
      { uz: 'SQLite xotira va spaced repetition', en: 'SQLite memory and spaced repetition' },
      { uz: 'Har kuni 19:00 da (Toshkent vaqti) dars', en: 'A daily lesson at 19:00 Tashkent time' },
      { uz: 'Faqat egasi foydalana oladi', en: 'Only the owner can use it' },
    ],
    cover: {
      kind: 'sketch',
      sketch: 'lesson',
      alt: {
        uz: 'Chizma: Pre-A1 dan C2 gacha ko‘tariladigan zinapoya, so‘z kartasi va 19:00 dagi dars',
        en: 'Drawing: steps rising from Pre-A1 to C2, a word card and the 19:00 lesson',
      },
    },
    links: {},
    caseStudy: {
      idea: {
        uz: 'Ingliz tilini o‘rganishda eng qiyini — har kuni davom ettirish va tushunmagan joyni ona tilida so‘ray olish.',
        en: 'The hardest part of learning English is keeping it daily and being able to ask about the unclear parts in your own language.',
      },
      goal: {
        uz: 'Darajamga moslashadigan, o‘zbek tilida tushuntiradigan va o‘tilganini eslab qoladigan ustoz.',
        en: 'A tutor that adapts to my level, explains in Uzbek and remembers what we covered.',
      },
      approach: {
        uz: 'Agentning xatti-harakati uchta faylga bo‘lingan: AGENTS.md (qoidalar), SOUL.md (shaxsiyat), SKILL.md (dars berish ko‘nikmasi). Python bot Telegram, SQLite xotira va rejalashtiruvchini birlashtiradi.',
        en: 'The agent’s behaviour is split into three files: AGENTS.md (rules), SOUL.md (persona) and SKILL.md (teaching skill). A Python bot ties together Telegram, SQLite memory and a scheduler.',
      },
      learned: [
        {
          uz: 'Agent ko‘rsatmalarini qismlarga ajratish va xotirani tuzilmali saqlash.',
          en: 'Splitting agent instructions into parts and storing memory in a structured way.',
        },
      ],
      status: {
        uz: 'Jarayonda. Kod va testlar bor; Telegram token va AI backend sozlamalari hali yakunlanmagan.',
        en: 'In progress. The code and tests exist; the Telegram token and AI backend setup aren’t finished yet.',
      },
    },
  },
  {
    id: 'ecommerce',
    title: 'E-commerce Frontend',
    tagline: { uz: 'Internet-do‘kon interfeysi', en: 'Online store interface' },
    category: 'web',
    status: 'learning',
    summary: {
      uz: 'Uzum Market kabi zamonaviy do‘konlardan ilhomlangan o‘quv loyiha: mahsulot katalogi, routing va real API’dan ma’lumot.',
      en: 'A learning project inspired by modern stores like Uzum Market: a product catalogue, routing and data from a real API.',
    },
    stack: ['React', 'JavaScript', 'Tailwind CSS', 'React Router', 'Axios', 'Fake Store API'],
    features: [
      { uz: 'Mahsulotlar katalogi', en: 'Product catalogue' },
      { uz: 'Komponentlarga asoslangan UI', en: 'Component-based UI' },
      { uz: 'Sahifalar orasida routing', en: 'Routing between pages' },
      { uz: 'API orqali ma’lumot yuklash', en: 'Loading data from an API' },
      { uz: 'Responsive dizayn', en: 'Responsive design' },
    ],
    cover: {
      kind: 'sketch',
      sketch: 'store',
      alt: {
        uz: 'Chizma: internet-do‘kon katalogi — qidiruv, savat va mahsulot kartalari',
        en: 'Drawing: an online store catalogue with search, a cart and product cards',
      },
    },
    links: {},
    caseStudy: {
      idea: {
        uz: 'Internet-do‘kon frontendning deyarli hamma asosiy mavzusini bir joyga yig‘adi: ro‘yxatlar, sahifalar, holat va tarmoq so‘rovlari.',
        en: 'An online store brings almost every core frontend topic together: lists, pages, state and network requests.',
      },
      goal: {
        uz: 'Real API’dan kelgan mahsulotlarni ko‘rsatadigan, sahifalari routing bilan bog‘langan interfeys qurish.',
        en: 'Build an interface that shows products from a real API, with pages connected through routing.',
      },
      approach: {
        uz: 'React komponentlari, React Router va Fake Store API. Uslublar Tailwind CSS bilan.',
        en: 'React components, React Router and the Fake Store API, styled with Tailwind CSS.',
      },
      learned: [
        {
          uz: 'Ma’lumot oqimi, yuklanish va xato holatlari, komponentlarni qayta ishlatish.',
          en: 'Data flow, loading and error states, and reusing components.',
        },
      ],
      status: {
        uz: 'O‘quv loyiha. Kodi hali GitHub’ga joylanmagan — havola qo‘shilgach shu yerda paydo bo‘ladi.',
        en: 'Learning project. The code isn’t on GitHub yet — the link will appear here once added.',
      },
    },
  },
  {
    id: 'task-manager',
    title: 'JAVOHIR Task Manager',
    tagline: { uz: 'Kanban doska va render laboratoriyasi', en: 'Kanban board with a render lab' },
    category: 'web',
    status: 'demo',
    aiAssisted: true,
    summary: {
      uz: 'Vazifalarni ustunlar orasida sudrab boshqaradigan kanban doska. Ichida “render laboratoriyasi” bor: React.memo va useCallback yoqilganda va o‘chirilganda nechta karta qayta chizilishini jonli sanaydi.',
      en: 'A kanban board where you drag tasks between columns. Inside is a “render lab” that counts, live, how many cards re-render with React.memo and useCallback switched on and off.',
    },
    stack: ['React 19', 'TypeScript', 'React.memo', 'useCallback', 'Drag and Drop', 'localStorage'],
    features: [
      { uz: 'Vazifa qo‘shish, tahrirlash, o‘chirish va ustunlar orasida sudrash', en: 'Add, edit and delete tasks, and drag them between columns' },
      { uz: 'Qidiruv va muhimlik bo‘yicha filtr', en: 'Search and priority filters' },
      { uz: 'Har bir kartada render hisoblagichi', en: 'A render counter on every card' },
      { uz: 'Bir bosishda 50 ta vazifa: farq katta ro‘yxatda yaqqol ko‘rinadi', en: '50 tasks in one click, so the difference shows on a big list' },
      { uz: 'Vazifalar brauzerda saqlanadi', en: 'Tasks are saved in the browser' },
    ],
    cover: {
      kind: 'image',
      image: {
        src: '/covers/task-manager.webp',
        alt: { uz: 'JAVOHIR Task Manager: uch ustunli kanban doska va render hisoblagichlari', en: 'JAVOHIR Task Manager: a three-column kanban board with render counters' },
      },
    },
    links: { demo: '/demo/task-manager' },
    caseStudy: {
      idea: {
        uz: 'useCallback va React.memo haqida o‘qish oson, ularning ta’sirini o‘z ko‘zing bilan ko‘rish boshqa narsa.',
        en: 'Reading about useCallback and React.memo is easy; seeing their effect with your own eyes is different.',
      },
      goal: {
        uz: 'Katta ro‘yxatda optimizatsiyadan oldingi va keyingi renderlar sonini yonma-yon ko‘rsatish.',
        en: 'Show render counts before and after optimisation, side by side, on a large list.',
      },
      approach: {
        uz: 'Har bir karta o‘zi necha marta chizilganini sanaydi. “Optimizatsiya” kaliti kartalarni React.memo bilan o‘raydi va callback’larni useCallback bilan barqaror qiladi. Shunda, masalan, yangi vazifa nomini yozayotganda kartalar umuman qayta chizilmaydi. Demo AI dasturlash agenti yordamida qurilgan.',
        en: 'Every card counts how many times it has rendered. The “Optimisation” switch wraps cards in React.memo and keeps callbacks stable with useCallback, so typing a new task name, for example, re-renders no cards at all. The demo was built with an AI coding agent.',
      },
      decisions: [
        {
          uz: 'Hisoblagich React Profiler o‘rniga sahifaning o‘zida: natijani har kim brauzerda, hech narsa o‘rnatmasdan ko‘radi.',
          en: 'The counter lives on the page instead of in the React Profiler, so anyone can see the result in a browser without installing anything.',
        },
        {
          uz: 'Sudrab tashlash sichqoncha uchun; telefon va klaviatura uchun har bir kartada ← → tugmalari bor.',
          en: 'Drag and drop is for the mouse; on phones and with a keyboard every card has ← → buttons.',
        },
      ],
      status: {
        uz: 'Ishlaydi: shu saytda ochiladi. Vazifalar faqat sizning brauzeringizda saqlanadi.',
        en: 'Works: it opens right on this site. Tasks are stored only in your browser.',
      },
    },
  },
  {
    id: 'traveluz',
    title: 'TravelUz',
    tagline: { uz: 'Sayohat platformasi g‘oyasi', en: 'Travel platform concept' },
    category: 'web',
    status: 'concept',
    summary: {
      uz: 'O‘zbekiston va boshqa yo‘nalishlardagi turlarni chiroyli kartalar orqali ko‘rsatadigan sayohat sayti konsepsiyasi.',
      en: 'A travel website concept that presents tours in Uzbekistan and beyond through clear, attractive cards.',
    },
    stack: ['React', 'JavaScript', 'Tailwind CSS'],
    features: [
      { uz: '12 dan ortiq tur uchun alohida kartalar', en: 'Separate cards for 12+ tours' },
      { uz: 'Dengiz va tog‘ sayohatlari', en: 'Sea and mountain trips' },
      { uz: 'Tarixiy joylar va shahar turlari', en: 'Historic sites and city tours' },
    ],
    cover: {
      kind: 'sketch',
      sketch: 'travel',
      alt: {
        uz: 'Chizma: dengiz, tog‘ va tarixiy shahar turlari kartalari',
        en: 'Drawing: tour cards for the sea, the mountains and a historic city',
      },
    },
    links: {},
    caseStudy: {
      idea: {
        uz: 'Sayohat tanlashda odam avval ko‘z bilan tanlaydi — shuning uchun turlar vizual va tez solishtiriladigan bo‘lishi kerak.',
        en: 'People choose trips with their eyes first, so tours should be visual and quick to compare.',
      },
      goal: {
        uz: 'Turlarni turkumlarga ajratib, har biri uchun qulay karta va tafsilot sahifasini loyihalash.',
        en: 'Group tours into categories and design a clear card and detail page for each.',
      },
      approach: {
        uz: 'React komponentlari va Tailwind CSS bilan responsive interfeys rejalashtirilgan.',
        en: 'A responsive interface with React components and Tailwind CSS is planned.',
      },
      status: {
        uz: 'Konsepsiya va ishlab chiqish rejasi.',
        en: 'Concept and development plan.',
      },
    },
  },
  {
    id: 'football-ai',
    title: 'Football AI',
    tagline: { uz: 'AI bilan futbol kontenti', en: 'Football content with AI' },
    category: 'creative',
    status: 'experiment',
    aiAssisted: true,
    summary: {
      uz: 'AI vositalari yordamida futbol taqqoslashlari va tahliliy qisqa videolar: Instagram Reels va YouTube Shorts formatida, o‘zbek auditoriyasi uchun.',
      en: 'Football comparisons and analysis as short videos made with AI tools — Instagram Reels and YouTube Shorts formats for an Uzbek audience.',
    },
    stack: ['AI tools', 'Python', 'FFmpeg', 'Neural TTS', 'SRT subtitles'],
    features: [
      { uz: 'Futbolchilarni pozitsiyalar bo‘yicha taqqoslash', en: 'Position-by-position player comparisons' },
      { uz: 'O‘zbek tilidagi ovoz va subtitrlar', en: 'Uzbek voice-over and subtitles' },
      { uz: '1080 × 1920 vertikal format', en: '1080 × 1920 vertical format' },
    ],
    cover: {
      kind: 'sketch',
      sketch: 'video',
      alt: {
        uz: 'Chizma: ikki jamoani taqqoslaydigan vertikal video, yonida ovoz va subtitrlar',
        en: 'Drawing: a vertical video comparing two teams, with voice and subtitles beside it',
      },
    },
    links: {},
    caseStudy: {
      idea: {
        uz: 'Futbol haqidagi taqqoslash videolari ko‘p, lekin o‘zbek tilida sifatlilari kam.',
        en: 'There are plenty of football comparison videos, but few good ones in Uzbek.',
      },
      goal: {
        uz: 'Ssenariy, ovoz, subtitr va montajni AI yordamida tez tayyorlanadigan jarayonga aylantirish.',
        en: 'Turn script, voice, subtitles and editing into a fast, AI-assisted workflow.',
      },
      approach: {
        uz: 'Masalan, “Real Madrid va Barcelona XI” taqqoslashi: 60 soniyali vertikal video, o‘zbekcha neyron ovoz va subtitrlar bilan.',
        en: 'For example, a “Real Madrid vs Barcelona XI” comparison: a 60-second vertical video with an Uzbek neural voice and subtitles.',
      },
      learned: [
        {
          uz: 'Qisqa video uchun ritm, matn va ovozni sinxronlash; mualliflik huquqiga e’tibor (foto manbalarini yozib borish).',
          en: 'Pacing, text and voice sync for short video, plus attention to copyright (keeping photo credits).',
        },
      ],
      status: {
        uz: 'Tajriba: bir nechta video tayyorlangan, kontent yo‘nalishi rivojlanmoqda.',
        en: 'Experiment: several videos are done and the content direction is developing.',
      },
    },
  },
]
